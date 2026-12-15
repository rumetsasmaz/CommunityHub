# Mimari rehberi: proje nasıl çalışıyor

Bu belgeyi okuduktan sonra şunu yapabilmelisin: tarayıcıda bir butona basıldığında hangi dosyaların sırayla
çalıştığını, kodu açıp parmağınla takip ederek anlatmak.

## 1. Büyük resim

```
┌──────────── Tarayıcı ────────────┐         ┌──────────────── Backend (NestJS, :3000) ─────────────────┐
│ Next.js frontend (:3001)         │  HTTP   │ Controller → Command/Query → Handler → Domain → Repository │──▶ PostgreSQL
│ sayfa → hook → apiClient (Axios) │ ──────▶ │                                                            │
│                                  │ ◀────── │         olay (event) → Bull kuyruğu (Redis) → WebSocket ───┼──▶ tarayıcıya bildirim
└──────────────────────────────────┘  JSON   └────────────────────────────────────────────────────────────┘
```

| Parça | Teknoloji | Klasör |
|---|---|---|
| Frontend | Next.js 16 (App Router), React 19, Tailwind, Radix/shadcn, next-auth | `frontend/src/` |
| Backend API | NestJS 11, TypeScript | `backend/src/` |
| Veritabanı | PostgreSQL + TypeORM | şema: `backend/database/migrations/` |
| Arka plan işleri | Redis + Bull | `backend/src/modules/notifications/infrastructure/queue/` |
| Anlık bildirim | Socket.IO (WebSocket) | `backend/src/modules/notifications/infrastructure/websocket/` |
| Hepsini çalıştıran | Docker Compose | `docker-compose.yml` |

## 2. Backend: modüller

`backend/src/modules/` altında 8 modül var. Her biri bir iş alanı:

| Modül | Ne yapar |
|---|---|
| `iam` | Kullanıcılar, Google ile giriş, JWT, roller, API anahtarları (*Identity and Access Management*) |
| `communities` | Topluluk oluşturma, üyelik başvurusu/onayı. **En sade modül — öğrenmeye buradan başla.** |
| `clubs` | Topluluk içindeki kulüpler, üyeleri, duyuruları |
| `meetings` | Toplantılar, gündem, katılım, RSVP, notlar |
| `tasks` | Görevler, alt görevler, etiketler, gönüllülük |
| `activity-feed` | Akıştaki gönderiler, beğeniler |
| `notifications` | Bildirimler, tercihler, kuyruk ve WebSocket |
| `security-moderation` | Raporlama, ban, moderasyon |

Ortak kod `backend/src/shared/` altında: tenant (topluluk) bağlamı, guard'lar, decorator'lar, temel `BaseEntity`.

## 3. Bir modülün içi: 4 katman

Her modül aynı yapıya sahip. Birini öğrenen hepsini okuyabilir.

```
modules/communities/
├── presentation/controllers/        ① Dış dünya ile konuşan kapı
├── application/                     ② Ne yapılacağını organize eden katman
│   ├── commands/<iş>/  *.command.ts + *.handler.ts   (yazma işleri)
│   ├── queries/<iş>/   *.query.ts   + *.handler.ts   (okuma işleri)
│   └── dto/                         (dışarıdan gelen/giden veri şekli)
├── domain/                          ③ İş kuralları — projenin kalbi
│   ├── entities/                    (Community, CommunityMember)
│   ├── value-objects/               (CommunityName, CommunityDescription)
│   ├── enums/, events/
│   └── repositories/                (sadece interface!)
├── infrastructure/persistence/typeorm/   ④ Veritabanı ile konuşan katman
│   ├── entities/  *.orm-entity.ts   (tablonun TypeScript hali)
│   ├── mappers/   *.mapper.ts       (domain ↔ tablo çevirisi)
│   └── repositories/                (interface'in gerçek hali)
└── communities.module.ts            Hepsini birbirine bağlayan dosya
```

**Neden böyle bölünmüş?** Her katman tek bir şeyden sorumlu. Domain katmanı NestJS'i de veritabanını da bilmez;
yarın PostgreSQL yerine başka bir veritabanı gelse sadece ④ değişir. Bu yaklaşımın adları:
**Clean / Hexagonal Architecture**, **Domain-Driven Design (DDD)** ve **CQRS**. Aşağıda hepsi örnekle anlatılıyor.

## 4. Bir isteği baştan sona takip et: "Topluluk oluştur"

Kodu açıp bu adımları sırayla takip et. Her adımda dosyayı gerçekten aç.

### Frontend tarafı

**1. Sayfa** — `frontend/src/app/create-community/page.tsx`
Kullanıcı formu doldurup gönderir. Sayfa `apiClient.post("/communities", {...})` çağırır.
Cevapta gelen `tenantId`'yi `localStorage`'a yazar (bkz. §6).

**2. API istemcisi** — `frontend/src/lib/api-client.ts`
Axios'un bir kopyası. Her istekten önce bir **interceptor** çalışır ve şunları ekler:
- `Authorization: Bearer <token>` — kim olduğunu kanıtlar (next-auth oturumundan)
- `X-Tenant-Id: <id>` — hangi topluluk adına işlem yaptığını söyler

Cevap 401 gelirse kullanıcıyı otomatik çıkış yaptırır.

> Çoğu sayfa `apiClient`'ı doğrudan değil bir **hook** üzerinden kullanır: `frontend/src/hooks/use-communities.ts`.
> Hook; veriyi çeker, `isLoading` ve `error` durumlarını tutar ve sayfaya hazır fonksiyonlar (`applyToJoin` gibi) verir.

### Backend tarafı

**3. `main.ts`** — `backend/src/main.ts`
Uygulamanın başlangıç noktası. Tüm route'ların başına `/api` ekler (`setGlobalPrefix`), CORS'u açar,
WebSocket adaptörünü kurar, `/api/reference` dokümantasyonunu oluşturur.

**4. Middleware** — `backend/src/shared/middleware/tenant-context.middleware.ts`
Her istek controller'a varmadan önce buradan geçer. `X-Tenant-Id` header'ını okuyup o isteğin "bağlamına" kaydeder.

**5. Controller** — `backend/src/modules/communities/presentation/controllers/communities.controller.ts`

```ts
@Controller('communities')          // → /api/communities
@UseGuards(JwtAuthGuard)            // token yoksa 401
export class CommunitiesController {
  constructor(private readonly commandBus: CommandBus, private readonly queryBus: QueryBus, ...) {}

  @Post()                           // POST /api/communities
  @TenantOptional()                 // bu endpoint tenant istemez (topluluk henüz yok!)
  async createCommunity(@Body() dto: CreateCommunityDto, @CurrentUser('id') userId: string) {
    ...
    const communityId = await this.commandBus.execute(new CreateCommunityCommand(dto.name, ...));
```

Controller **iş yapmaz**, işi bir **command** olarak paketleyip `CommandBus`'a verir. Bus, o command'ı
hangi handler'ın işleyeceğini bilir.

- `@Body() dto` — isteğin gövdesi, `CreateCommunityDto` şeklinde
- `@CurrentUser('id')` — JWT'den çıkarılan kullanıcı id'si
- **Guard** (`JwtAuthGuard`): isteğe "girebilir misin?" diye soran kapı görevlisi

**6. Command** — `application/commands/create-community/create-community.command.ts`
Sadece veri taşıyan basit bir sınıf: "şu isimle, şu açıklamayla bir topluluk oluşturulsun".

**7. Handler** — `application/commands/create-community/create-community.handler.ts`

```ts
@CommandHandler(CreateCommunityCommand)
export class CreateCommunityHandler {
  constructor(@Inject('ICommunityRepository') private readonly communityRepository: ICommunityRepository, ...) {}

  async execute(command) {
    const community = Community.create({ name: command.name, ... });   // domain nesnesi oluştur
    await this.communityRepository.create(community);                    // kaydet
    // kurucuyu aktif üye yap, kullanıcıya FOUNDER rolü ver
    return community.id;
  }
}
```

Handler işin **akışını** yönetir: domain nesnesini oluşturur, repository ile kaydeder, gerekirse başka
repository'leri de kullanır. Dikkat: handler `ICommunityRepository` **interface'ini** ister, gerçek sınıfı değil.

**8. Domain entity** — `domain/entities/community.entity.ts`
`Community.create({...})` içinde `CommunityName.create(props.name)` çağrılır. Kurallar burada:
isim boş olamaz, çok uzun olamaz vb. Kural bozulursa hata fırlatılır ve hiçbir şey kaydedilmez.

- `create(...)` → **yeni** bir topluluk (id üretilir, kurallar kontrol edilir)
- `restore(id, props, ...)` → veritabanından **okunan** bir topluluğu tekrar nesneye çevirmek

**9. Value object** — `domain/value-objects/community-name.vo.ts`
"Topluluk adı" sadece bir string değil; kuralları olan küçük bir nesne. Testleri yanında:
`community-name.vo.spec.ts` — kuralları okumanın en kolay yolu testlerine bakmak.

**10. Repository (gerçek hali)** — `infrastructure/persistence/typeorm/repositories/community.repository.ts`

```ts
async create(community: Community): Promise<void> {
  const ormEntity = CommunityMapper.toPersistence(community);   // domain → tablo satırı
  await this.repository.save(ormEntity);                         // TypeORM → SQL INSERT
}
```

**11. Mapper** — `infrastructure/persistence/typeorm/mappers/community.mapper.ts`
`toPersistence` (domain → ORM entity) ve `toDomain` (ORM entity → domain) çevirisi. Value object'ler
burada düz string'e, düz string'ler tekrar value object'e dönüşür.

**12. ORM entity** — `infrastructure/persistence/typeorm/entities/community.orm-entity.ts`
Veritabanı tablosunun TypeScript karşılığı (`@Entity`, `@Column`). Tablonun gerçek şeması migration'larda.

**13. Bağlantılar** — `communities.module.ts`

```ts
providers: [
  ...commandHandlers,                                              // handler'ları NestJS'e tanıt
  { provide: 'ICommunityRepository', useClass: CommunityRepository },  // interface ↔ gerçek sınıf eşlemesi
]
```

İşte 7. adımdaki `@Inject('ICommunityRepository')`'nin cevabı: NestJS bu string'i görünce `CommunityRepository`
sınıfından bir nesne verir. Buna **Dependency Injection (DI)** denir.

Cevap aynı yoldan geri döner: handler `community.id` döndürür → controller JSON olarak gönderir →
`apiClient` alır → sayfa kullanıcıyı yönlendirir.

## 5. Okuma işlemi (query) farkı

Yazma işleri **command**, okuma işleri **query**. Örnek: `GET /api/communities`

```
controller.getCommunities() → queryBus.execute(new GetAllCommunitiesQuery(page, limit))
  → GetAllCommunitiesHandler → communityRepository.findPage(skip, take) → mapper.toDomain() → controller DTO'ya çevirir
```

Bu ayrıma **CQRS** (*Command Query Responsibility Segregation*) denir. Faydası: okuma ve yazma kodu birbirine
karışmaz, her işin kendi küçük dosyası olur.

### Liste döndüren endpoint'lerde sayfalama

Hiçbir liste "hepsini" döndürmez; kayıt sayısı büyüyünce yavaşlar. Ortak kalıp `src/shared/pagination/pagination.ts`:

```ts
@Get()
async list(@Query(paginationPipe) query: PaginationQueryDto) {      // ?page=2&limit=10
  const { data, total } = await this.queryBus.execute(new ListXQuery(query.page, query.limit));
  return new PaginatedResponseDto(data, total, query.page, query.limit);
}
// Repository: findAndCount({ skip: (page - 1) * limit, take: limit, order: { createdAt: 'DESC' } })
```

- Cevap her zaman `{ data: [...], meta: { page, limit, total, totalPages, hasNext, hasPrev } }`.
- `limit` en fazla 100; fazlası ve geçersiz değerler 400 döner. Ek filtreler için DTO'yu genişlet
  (örnek: `GetSocialPostsQueryDto extends PaginationQueryDto`).
- Frontend tarafında tip: `Paginated<T>` (`frontend/src/lib/pagination.ts`). Örnek "Load more": `use-activity-feed.ts`.

## 6. Multi-tenant: "hangi topluluk adına?"

Bir kullanıcı birden fazla topluluğa üye olabilir. Her topluluk bir **tenant**. Verilerin karışmaması için
her istek "hangi tenant adına" olduğunu söyler:

1. Topluluk oluşturulunca backend bir `tenantId` üretir (controller'da `uuidv7()`).
2. Frontend bunu `localStorage.tenantId` olarak saklar (`components/providers/tenant-provider.tsx`).
3. `api-client.ts` her isteğe `X-Tenant-Id` header'ını ekler.
4. Backend middleware'i bunu okur. `shared/guards/` altındaki guard'lar tenant gerektiren endpoint'lerde
   yoksa isteği reddeder. Gerekmeyen endpoint'ler `@TenantOptional()` ya da `@Public()` ile işaretlenir.

## 7. Olaylar ve bildirimler (asenkron yol)

Bazı işler hemen değil arka planda yapılır. Örnek: bir toplantıya katılımcı eklenince o kişiye bildirim gitmesi.

```
meetings modülü ParticipantAddedEvent olayını yayınlar
  └─▶ notifications/application/event-handlers/participant-added.handler.ts
        → application/services/notification.service.ts        → bildirimi veritabanına kaydeder
        → infrastructure/queue/notification-queue.service.ts  → Bull kuyruğuna (Redis) iş ekler
        → infrastructure/queue/notification.processor.ts      → kuyruktaki işi işler
        → infrastructure/websocket/notification-websocket.service.ts
          (gateway: notifications.gateway.ts, namespace /notifications) → kullanıcı bağlıysa anında iletir
```

Aynı olayı birden fazla handler dinleyebilir ve birbirlerini bilmezler. Örneğin `MeetingCreatedEvent`'i hem
`meetings/application/event-handlers/meeting-created.handler.ts` (hatırlatıcıları planlar) hem de
`notifications/application/event-handlers/meeting-created.handler.ts` dinler. `meetings` modülü bildirim sisteminin
varlığından habersizdir; böylece modüller birbirine sıkı bağlanmaz.

`notifications/application/event-handlers/` klasöründe hangi olayların bildirime dönüştüğünü görebilirsin.
Bugün gerçekten bildirim oluşturanlar: katılımcı eklendi, görev atandı, göreve yorum eklendi. `meeting-created`,
`help-needed` ve `mentor-assigned` handler'ları şimdilik sadece log yazıyor; bunlar ileride iyi birer görev olur.

Neden kuyruk? Bildirim göndermek yavaş olabilir (e-posta gibi); kullanıcı "toplantı oluştur" cevabını beklerken
bunu beklemek zorunda kalmasın.

## 8. Veritabanı ve migration'lar

- TypeORM `synchronize: false` ile çalışır: kodda bir entity'ye alan eklemek tabloyu **değiştirmez**.
- Tablo değişiklikleri **migration** dosyalarıyla yapılır: `backend/database/migrations/`.
  Migration = "veritabanını bu halden şu hale getiren" SQL adımları. Herkesin veritabanı aynı adımlarla güncellenir.
- Yeni alan eklerken: ORM entity'yi değiştir → `npm run migration:generate -- database/migrations/AlanAdi`
  → oluşan dosyayı **oku** → `npm run migration:run`. Var olan migration dosyalarını asla değiştirme.

## 9. Yeni bir özellik eklerken kontrol listesi (backend)

- [ ] Hangi modüle ait? Önce o modülün controller'ını ve var olan bir command'ını oku.
- [ ] Yazma mı okuma mı? → `commands/` mı `queries/` mı
- [ ] `<ad>.command.ts` (veya `.query.ts`) ve `<ad>.handler.ts` oluştur
- [ ] Handler'ı modül dosyasındaki `commandHandlers` / `queryHandlers` dizisine ekle (unutulursa "handler not found" hatası)
- [ ] Gelen veri için DTO (`application/dto/`), `class-validator` kurallarıyla
- [ ] İş kuralı varsa domain entity'ye ya da value object'e koy, handler'a değil
- [ ] Controller'a endpoint: doğru HTTP metodu, guard, `@TenantOptional()` gerekiyor mu?
- [ ] Şema değiştiyse migration
- [ ] Test: en azından domain kuralı için `.spec.ts`
- [ ] `npm run build` ve `npm run test` geçiyor; `/api/reference`'ta endpoint görünüyor

## 10. Frontend: yeni bir ekran eklerken

- [ ] Route = klasör: `frontend/src/app/dashboard/clubs/page.tsx` → `/dashboard/clubs`.
      Dinamik: `app/dashboard/clubs/[clubId]/page.tsx` → `/dashboard/clubs/123`
- [ ] Veriyi bir hook'tan al: `frontend/src/hooks/use-<ad>.ts` (`use-communities.ts` kalıbında)
- [ ] İstekler hep `apiClient` ile (token ve tenant header'ı otomatik eklenir)
- [ ] Hazır UI bileşenleri: `frontend/src/components/ui/` (Button, Card, Dialog…)
- [ ] Tarayıcı tarafında çalışan dosyalar `"use client"` ile başlar (state, effect, tıklama içeriyorsa)
- [ ] Yükleniyor ve hata durumlarını göster
- [ ] `npm run lint` ve `npm run build` geçiyor

## 11. Sözlük

| Terim | Kısa açıklama | Projede örnek |
|---|---|---|
| Controller | HTTP isteğini karşılayan sınıf | `communities.controller.ts` |
| Decorator | `@` ile başlayan, sınıfa/metoda özellik ekleyen işaret | `@Post()`, `@UseGuards()` |
| Guard | İsteğin devam edip edemeyeceğine karar veren kapı | `JwtAuthGuard`, `TenantRequiredGuard` |
| Pipe | Gelen veriyi dönüştüren/doğrulayan katman | `ValidationPipe` (issue #3'te eklenecek) |
| Middleware | Her istekte controller'dan önce çalışan kod | `tenant-context.middleware.ts` |
| Interceptor | İstek/cevabın etrafına sarılan kod (log, dönüşüm) | `api-key-usage-logger.interceptor.ts`, Axios interceptor'ları |
| DTO | Data Transfer Object: dışarıyla taşınan verinin şekli | `create-community.dto.ts` |
| Command / Query | "Şunu yap" / "şunu getir" mesajı | `CreateCommunityCommand` |
| Handler | Command/query'yi işleyen sınıf | `CreateCommunityHandler` |
| Entity | Kimliği (id) olan domain nesnesi | `Community` |
| Value Object | Kimliği olmayan, kuralları olan değer | `CommunityName` |
| Repository | Veriyi kaydeden/getiren nesne (domain'de interface) | `ICommunityRepository` |
| Mapper | İki veri şekli arasında çeviri | `CommunityMapper` |
| ORM | Tabloları sınıf gibi kullanmamızı sağlayan araç | TypeORM |
| Migration | Veritabanı şemasını değiştiren sürümlü adım | `1783204790489-InitialSchema.ts` |
| Dependency Injection | İhtiyaç duyulan nesneyi NestJS'in otomatik vermesi | `@Inject('ICommunityRepository')` |
| Domain Event | "Şu oldu" mesajı | `MeetingCreatedEvent`, `ParticipantAddedEvent` |
| Tenant | Verileri ayrı tutulan topluluk | `X-Tenant-Id` |
| JWT | Kullanıcının kim olduğunu taşıyan imzalı token | `Authorization: Bearer …` |
| Hook (React) | `use` ile başlayan, state/veri mantığını paylaşan fonksiyon | `useCommunities()` |
| App Router | Next.js'te klasör = URL sistemi | `app/dashboard/page.tsx` |

## 12. Kendini test et

Bu soruları kodu açarak cevaplayabiliyorsan mimariyi anladın demektir:

1. `GET /api/communities/:id` isteği hangi handler'a gidiyor? Dosya yolunu söyle.
2. Topluluk adının en fazla kaç karakter olabileceği nerede yazıyor?
3. `ICommunityRepository` yerine `CommunityRepository` sınıfının kullanılacağını NestJS nereden biliyor?
4. Frontend'de bir isteğe `X-Tenant-Id` header'ını kim ekliyor?
5. Yeni bir handler yazıp modüle eklemeyi unutursan ne olur?
6. `Community.create` ile `Community.restore` arasındaki fark ne?
