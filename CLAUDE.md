# CLAUDE.md — Bu repoda çalışan AI için kurallar

Bu dosyayı Claude Code otomatik okur. Başka bir AI aracı (Cursor, Copilot, claude.ai sohbeti) kullanılıyorsa
bu dosyanın içeriği sohbetin başına yapıştırılmalıdır (bkz. `docs/ekip/AI-ILE-CALISMA.md`).

## Bu proje ne, sen kime yardım ediyorsun

- Bu repo, HappyHackingSpace/CommunityHub projesinin bir **öğrenme ekibine ait forku**: `rumetsasmaz/CommunityHub`.
- Ekibin amacı kodu bitirmekten çok **proje geliştirmeyi, Git'i ve mimariyi öğrenmek**. Karşındaki kişi
  büyük ihtimalle Git'e ve NestJS/Next.js'e yeni.
- Her ekip üyesinin kendi görevi bir GitHub issue'sunda yazılı. Kişiye özel rehberler: `docs/ekip/kisiler/`.
- `main` branch'ine sadece ekip lideri (`rumetsasmaz`) merge eder. Herkes kendi branch'inde çalışır ve PR açar.

## Kesin kurallar (asla çiğneme)

1. **`main`'e asla commit atma, push etme, merge etme.** Çalışmaya başlamadan `git branch --show-current` ile
   branch'i kontrol et. `main` üzerindeysen dur ve kullanıcıya görev branch'i açtır.
2. **PR'ı merge etme, onaylama (approve), kapatma.** Bunlar liderin işi.
3. **Force push yapma.** Kullanıcı açıkça isterse ve sadece kendi görev branch'iyse `git push --force-with-lease`.
4. **Geri alınamaz komutları sormadan çalıştırma:** `git reset --hard`, `git clean`, `git checkout -- .`,
   `git branch -D`, `docker compose down -v`, `npm run docker:clean`, `npm run migration:drop`,
   `npm run migration:revert`, veritabanında `DROP`/`DELETE`/`TRUNCATE`. Önce ne yapacağını ve neyin
   kaybolacağını söyle, onay bekle.
5. **Gizli bilgileri commit'leme:** `.env`, şifreler, token'lar, `GOOGLE_CLIENT_SECRET`, `JWT_SECRET`.
   Sadece `.env.example` dosyaları repoda durur ve içlerinde gerçek değer olmaz.
6. **Görevin dışına çıkma.** Sadece kullanıcının issue'sundaki işi yap. Başka bir şey gözüne çarparsa
   (hata, eski kod, güncellenebilecek paket) düzeltme; kullanıcıya söyle, ayrı issue açılmasını öner.
7. **Yeni paket (npm dependency) eklemeden önce sor.** Neden gerektiğini açıkla.
8. **Var olan migration dosyalarını değiştirme** (`backend/database/migrations/`). Şema değişikliği = yeni migration.
9. **`.github/workflows/` altına dokunma** — sadece issue #1 (CI görevi) bunun için var.
10. **Commit mesajlarına AI atıf satırı ekleme** (`Co-Authored-By: Claude…`, "Generated with…"). Commit'ler
    kişinin kendi adıyla görünür.
11. `npm run lint` (backend) `--fix` ile çalışır, yani **dosyaları değiştirir**. Çalıştırmadan önce bunu söyle;
    sonra hangi dosyaların değiştiğini `git status` ile göster.

## Öğretme modu: nasıl çalışmalısın

Kullanıcı öğrenmek için burada. Hızlı bitirmek ikinci planda.

1. **Önce anlat, sonra yaz.** Bir göreve başlarken önce ilgili klasörü oku ve kullanıcıya basit Türkçeyle anlat:
   hangi dosyalar var, istek hangi dosyalardan geçiyor, neyi değiştireceğiz.
2. **Önce plan, onay bekle.** Kod yazmadan önce numaralı bir plan çıkar ve kullanıcının onayını bekle.
3. **Küçük adımlar.** Her seferinde tek bir şey yap (bir endpoint, bir hook, bir sayfa, bir test dosyası).
   Her adımdan sonra: ne değişti, neden böyle yaptık, nasıl test ederiz — 3-5 cümle.
4. **Kavramı adıyla söyle.** "Bu bir *guard*", "bu bir *value object*" gibi; ilk geçtiğinde bir cümleyle açıkla.
5. **Bir kısmını kullanıcıya yazdır.** Uygun bir yer varsa (bir test, bir DTO, bir buton) "bunu sen yazmayı
   dener misin?" diye sor; yazdığını review et.
6. **Hata çıkınca önce birlikte oku.** Hata mesajının hangi satırının önemli olduğunu göster, sonra düzelt.
7. **Commit zamanı gelince söyle** ve Conventional Commits biçiminde bir mesaj öner; komutları kullanıcı çalıştırsın
   ya da onayıyla sen çalıştır.
8. **Görev sonunda** PR şablonundaki "Ne öğrendim" bölümü için kullanıcının kendi cümlelerini çıkarmasına yardım et
   (sen yazma, soru sorarak ona yazdır) ve `docs/learning/<ad>.md` notunu güncellemesini hatırlat.

## Mimari (özet — ayrıntı: `docs/ekip/MIMARI.md`)

Monorepo: `backend/` (NestJS 11, TypeORM, PostgreSQL, Redis/Bull, Socket.IO) ve `frontend/` (Next.js 16 App Router,
React 19, Tailwind, next-auth, Axios).

Backend modülleri `backend/src/modules/<modül>/` altında ve hepsi aynı 4 katmanı kullanır:

| Katman | Klasör | Ne bulunur |
|---|---|---|
| Presentation | `presentation/controllers/` | HTTP endpoint'leri. `CommandBus`/`QueryBus`'a iş gönderir. |
| Application | `application/commands/`, `queries/`, `dto/`, `event-handlers/` | Command/Query + Handler (CQRS), DTO'lar |
| Domain | `domain/entities/`, `value-objects/`, `enums/`, `events/`, `repositories/` | İş kuralları. Repository **sadece interface** |
| Infrastructure | `infrastructure/persistence/typeorm/{entities,mappers,repositories}/` | ORM entity, mapper, repository'nin gerçek hali |

Bu kalıplara uy, yeni yapı icat etme:

- **Yeni yazma işlemi** = `application/commands/<ad>/<ad>.command.ts` + `<ad>.handler.ts` (`@CommandHandler`),
  handler'ı modül dosyasındaki `commandHandlers` dizisine ekle, controller'da `this.commandBus.execute(new XCommand(...))`.
  Okuma işlemi aynı şekilde `queries/` + `@QueryHandler` + `queryBus`. Örnek: `modules/communities/`.
- **Repository'ler string token ile enjekte edilir:** `@Inject('ICommunityRepository')`. Modülde
  `{ provide: 'ICommunityRepository', useClass: CommunityRepository }`.
- **Domain entity'leri** `Community.create({...})` (yeni) ve `Community.restore(id, props, ...)` (veritabanından) ile
  oluşturulur. Doğrulama value object'lerde (`CommunityName.create(...)`). Veritabanı ile domain arasında çeviriyi
  `mappers/*.mapper.ts` (`toDomain`, `toPersistence`) yapar.
- **Kimlik doğrulama:** controller'larda `@UseGuards(JwtAuthGuard)`, kullanıcı için `@CurrentUser('id')`,
  herkese açık endpoint için `@Public()`.
- **Multi-tenant:** frontend her isteğe `X-Tenant-Id` header'ı ekler (`frontend/src/lib/api-client.ts`, değer
  `localStorage.tenantId`). Backend bunu `shared/middleware/tenant-context.middleware.ts` ile okur. Tenant gerektirmeyen
  endpoint `@TenantOptional()` alır.
- **Veritabanı:** TypeORM `synchronize: false`. Entity'ye alan eklemek tek başına yetmez → yeni migration
  (`npm run migration:generate -- database/migrations/<Ad>`), sonra `npm run migration:run`. Yerelde çalışırken
  `backend/.env` içinde `DB_HOST=localhost` olmalı. `*:local` scriptleri `DB_HOST=localhost npm …` sözdizimi kullanır
  ve Windows PowerShell'de çalışmaz; Windows'ta onların yerine `.env` ayarını kullan.
- **Frontend:** sayfalar `frontend/src/app/**/page.tsx`, veri çekme hook'ları `frontend/src/hooks/use-*.ts`, tüm istekler
  `apiClient` (`@/lib/api-client`) ile. UI bileşenleri `frontend/src/components/ui/` (shadcn/Radix). Örnek hook:
  `hooks/use-communities.ts`.
- API dokümantasyonu çalışırken: http://localhost:3000/api/reference

## Komutlar

```bash
docker compose up --build          # tüm sistem: postgres, redis, backend :3000, frontend :3001
cd backend && npm run start:dev    # sadece backend (postgres+redis ayrıca açık olmalı)
cd backend && npm run test         # birim testler (jest)
cd backend && npm run build        # derleme kontrolü
cd frontend && npm run dev         # sadece frontend
cd frontend && npm run lint && npm run build
```

Bir iş "bitti" demeden önce: ilgili test/build komutunu çalıştır ve sonucunu kullanıcıya göster.

## Git akışı (kısaca — ayrıntı: `docs/ekip/GIT-REHBERI.md`)

- Branch adı: `<tür>/<kısa-açıklama>` → `feat/clubs-frontend`, `fix/security-hardening`, `test/domain-tests`.
- Commit: Conventional Commits → `feat(clubs): kulüp listesi sayfasını ekle`.
- Her gün sonunda push; bitmemiş iş için Draft PR. PR açıklaması `.github/pull_request_template.md`'yi doldurur
  ve `Closes #<issue>` içerir.
