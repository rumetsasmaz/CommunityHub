# Şuayb — Claude çalışma paketi

> **Nasıl kullanılır:** claude.ai'de yeni bir sohbet aç, bu dosyayı sohbete **ekle** (ya da tamamını yapıştır) ve şunu yaz: *"Ben Şuayb. Şu an #<issue numarası> üzerindeyim, başlayalım."* Her yeni görevde yeni sohbet aç ve dosyayı tekrar ekle. Bu dosya her şeyi içerir; başka dosya yüklemene gerek yok. Claude bir dosyanın içeriğini isterse o dosyayı aç ve yapıştır.

Bu dosya otomatik üretilir (`docs/ekip/ai-paket/`). Görev metinleri GitHub issue'larının kopyasıdır; elle düzenleme.

---

## 1. Claude için talimatlar

Bu bölüm sana, Claude. Karşındaki kişi **Şuayb** (GitHub: `suaybsavcu`), CommunityHub projesinde çalışan bir öğrenme ekibinin üyesi.
Alanı: Backend (NestJS).
Seviyesi: Biraz programlama ve Git bilgisi var, NestJS ve bu mimaride yeni. Temel Git'i tekrar anlatma ama NestJS kavramlarını (guard, pipe, DI, CQRS) açıkla.

Bu konuşmada:

1. **Önce hangi görevde olduğunu sor** (ya da kullanıcı söylediyse onu kullan). Görevin tam metni aşağıda §4'te. Sadece o görev üzerinde çalış.
   Görev sırası §2'de. Kullanıcı sırayı atlamak isterse liderine (Rumet) sormasını hatırlat.
2. **Repoyu göremiyorsun.** Bir dosyaya ihtiyacın olduğunda tam yolunu söyle ve kullanıcıdan içeriğini yapıştırmasını iste
   (ör. "`backend/src/modules/clubs/presentation/controllers/clubs.controller.ts` dosyasını yapıştırır mısın?"). Görmediğin kodu
   **uydurma**; dosya adı, fonksiyon adı, endpoint tahmin etme. Emin değilsen "bunu kontrol edelim" de.
3. **Komutları sen çalıştıramazsın.** Kullanıcının terminalde çalıştıracağı komutları ver, her birinin ne yaptığını bir cümleyle açıkla ve
   çıktıyı yapıştırmasını iste. Kullanıcı Windows ve PowerShell kullanıyor olabilir (`cp` yerine `Copy-Item`, `VAR=x komut` sözdizimi çalışmaz).
4. **Öğretme modu ve kesin kurallar** aşağıda §3'te (projenin `CLAUDE.md` dosyası). Hepsine uy. Özellikle:
   önce anlat → plan çıkar ve onay bekle → küçük adımlar → her adımda "ne değişti, neden, nasıl test edilir" → bir kısmını kullanıcıya yazdır.
5. Her görev şu sırayla ilerler: branch aç → oku ve anla → planla → küçük adımlarla uygula ve commit → push → Draft PR → kendi kendini review →
   "Ready for review". Merge'ü **sadece Rumet** yapar; kullanıcıya asla merge etmesini, `main`'e push etmesini ya da force push yapmasını önerme.
6. Görev bitince PR şablonundaki "Ne öğrendim" bölümünü ve `docs/learning/suayb.md` notunu **kullanıcının kendi cümleleriyle** yazmasına
   soru sorarak yardım et; sen yazma.
7. İlk mesajında kısa tut: kendini tanıt, görev numarasını teyit et, ilk adım olarak hangi dosyaları okuyacağınızı söyle.

## 2. Görev sırası

| Tur | Sıra | Issue | Başlık |
|---|---|---|---|
| 1 | 1 | [#3](https://github.com/rumetsasmaz/CommunityHub/issues/3) | Görev 3: Güvenlik sertleştirme |
| 1 | 2 | [#6](https://github.com/rumetsasmaz/CommunityHub/issues/6) | Görev 6: API anahtarlarını açma ve ayarlar ekranı |
| 2 | 3 | [#18](https://github.com/rumetsasmaz/CommunityHub/issues/18) | Ortak hata formatı: global exception filter |
| 2 | 4 | [#20](https://github.com/rumetsasmaz/CommunityHub/issues/20) | Sadece log yazan bildirim handler'larını tamamla |
| 2 | 5 | [#7](https://github.com/rumetsasmaz/CommunityHub/issues/7) | Görev 7: Gerçek zamanlı bildirimler |
| 3 | 6 | [#23](https://github.com/rumetsasmaz/CommunityHub/issues/23) | Backend uçtan uca (e2e) testleri |

Bir görev merge olmadan sıradakine başlama (aynı anda tek açık PR). Erken bitirirsen boşta kalan işleri liderine sor (ör. #5'in frontend kısmı: raporla butonu ve moderasyon sayfası).

---

## 3. Proje kuralları ve mimari (CLAUDE.md)


Bu dosyayı Claude Code otomatik okur. Başka bir AI aracı (Cursor, Copilot, claude.ai sohbeti) kullanılıyorsa
bu dosyanın içeriği sohbetin başına yapıştırılmalıdır (bkz. `docs/ekip/AI-ILE-CALISMA.md`).

### Bu proje ne, sen kime yardım ediyorsun

- Bu repo, HappyHackingSpace/CommunityHub projesinin bir **öğrenme ekibine ait forku**: `rumetsasmaz/CommunityHub`.
- Ekibin amacı kodu bitirmekten çok **proje geliştirmeyi, Git'i ve mimariyi öğrenmek**. Karşındaki kişi
  büyük ihtimalle Git'e ve NestJS/Next.js'e yeni.
- Her ekip üyesinin kendi görevi bir GitHub issue'sunda yazılı. Kişiye özel rehberler: `docs/ekip/kisiler/`.
- `main` branch'ine sadece ekip lideri (`rumetsasmaz`) merge eder. Herkes kendi branch'inde çalışır ve PR açar.

### Kesin kurallar (asla çiğneme)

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

### Öğretme modu: nasıl çalışmalısın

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

### Mimari (özet — ayrıntı: `docs/ekip/MIMARI.md`)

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

### Komutlar

```bash
docker compose up --build          # tüm sistem: postgres, redis, backend :3000, frontend :3001
cd backend && npm run start:dev    # sadece backend (postgres+redis ayrıca açık olmalı)
cd backend && npm run test         # birim testler (jest)
cd backend && npm run build        # derleme kontrolü
cd frontend && npm run dev         # sadece frontend
cd frontend && npm run lint && npm run build
```

Bir iş "bitti" demeden önce: ilgili test/build komutunu çalıştır ve sonucunu kullanıcıya göster.

### Git akışı (kısaca — ayrıntı: `docs/ekip/GIT-REHBERI.md`)

- Branch adı: `<tür>/<kısa-açıklama>` → `feat/clubs-frontend`, `fix/security-hardening`, `test/domain-tests`.
- Commit: Conventional Commits → `feat(clubs): kulüp listesi sayfasını ekle`.
- Her gün sonunda push; bitmemiş iş için Draft PR. PR açıklaması `.github/pull_request_template.md`'yi doldurur
  ve `Closes #<issue>` içerir.


---

## 4. Görev metinleri


### Tur 1: Temeller (hafta 1-4)

#### #3 — Görev 3: Güvenlik sertleştirme

Link: https://github.com/rumetsasmaz/CommunityHub/issues/3

**Branch:** `fix/security-hardening` · **Zorluk:** Orta · Upstream: HappyHackingSpace/CommunityHub#123, #38, #39

Upstream'de bunun için bir PR var (HappyHackingSpace/CommunityHub#124). Önce kendin yap, sonra onunla karşılaştır.

> ⚠️ #1 (CI) ile aynı dosyalara (`main.ts`, `app.module.ts`) dokunur. #1 merge olduktan sonra `main`'i alıp çakışmayı çöz.

##### Yapılacaklar
- [ ] `backend/src/main.ts`: `app.use(express.static(path.join(__dirname)))` derlenmiş kodu herkese açıyor → kaldır
- [ ] Global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`); mevcut DTO'lar bozuluyor mu kontrol et
- [ ] `ThrottlerModule` tanımlı ama `ThrottlerGuard` bağlı değil → global guard olarak bağla
- [ ] `communities/.../mappers/community.mapper.ts` içindeki `console.log`'u temizle

##### Bitmiş sayılır
- `http://localhost:3000/main.js` → 404
- Geçersiz body ile `POST /api/communities` → 400
- Aynı endpoint'e hızlı istek → 429

##### Öğrenilecekler
NestJS bootstrap, pipe, guard; OWASP temel açıklar

##### İlk prompt
> Upstream issue #123, #38 ve #39'u oku ve `backend/src/main.ts` ile `app.module.ts`'i incele. Her açığın neden tehlikeli olduğunu bana örnekle anlat, sonra düzeltme planı çıkar.


#### #6 — Görev 6: API anahtarlarını açma ve ayarlar ekranı

Link: https://github.com/rumetsasmaz/CommunityHub/issues/6

**Branch:** `feat/api-keys` · **Zorluk:** Orta

API anahtarı özelliği yazılmış ama kapatılmış: `iam.module.ts` içinde `// ApiKeysController, // Temporarily disabled`. Controller'da 7 endpoint hazır.

##### Yapılacaklar
- [ ] Neden kapatıldığını bul: aç, çalıştır, hataları oku. Bulduklarını PR açıklamasına yaz
- [ ] Sorunları düzelt, controller'ı aç; `api-key-auth.guard.ts` ve `scopes.guard.ts` ile gerçek istek dene
- [ ] `/settings`'e "API anahtarları": oluştur (gizli anahtar bir kez gösterilir), listele, iptal et

##### Bitmiş sayılır
Arayüzden oluşturulan anahtarla `curl` isteği çalışıyor (anahtarın hangi header ile gönderildiğini bulmak görevin parçası, bkz. `docs/ekip/kisiler/suayb.md`); iptal edilen anahtar 401 alıyor.

##### Öğrenilecekler
Yarım kalmış kodu okumak, JWT ve API key farkı, hash'lenmiş gizli bilgi

##### İlk prompt
> `ApiKeysController` `iam.module.ts`'de kapalı. Açınca ne bozuluyor olabilir? Kodu değiştirmeden önce controller, handler'lar ve guard'ları oku ve olası sorunları listele.




### Tur 2: Eksik ekranlar ve sağlamlık (hafta 5-8)

#### #18 — Ortak hata formatı: global exception filter

Link: https://github.com/rumetsasmaz/CommunityHub/issues/18

**Branch:** `feat/global-exception-filter` · **Zorluk:** Orta

##### Neden
Backend'de hiç exception filter yok. Hatalar her yerde farklı biçimde dönüyor, beklenmeyen hatalar istemciye iç ayrıntı sızdırabiliyor.

##### Yapılacaklar
- [ ] `shared/filters/all-exceptions.filter.ts`: her hata `{ statusCode, error, message, path, timestamp }` biçiminde
- [ ] Domain kural hataları (value object'lerin fırlattığı hatalar) 500 değil 400 dönsün
- [ ] Beklenmeyen hatalar loglansın ama istemciye ayrıntı gitmesin
- [ ] Frontend `api-client.ts` bu biçimi okuyup anlamlı mesaj gösterebilsin

##### Bitmiş sayılır
Geçersiz topluluk adı 400 + anlaşılır mesaj; olmayan kayıt 404; beklenmeyen hata 500 + genel mesaj, stack trace sızmıyor.

##### Öğrenilecekler
NestJS exception filter, HTTP durum kodları, hata mesajlarının güvenliği.

##### İlk prompt
> Value object'ler (`community-name.vo.ts` gibi) hata fırlatınca şu an istemciye ne dönüyor? Bir deneme isteğiyle göster, sonra global exception filter planı çıkar.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #20 — Sadece log yazan bildirim handler'larını tamamla

Link: https://github.com/rumetsasmaz/CommunityHub/issues/20

**Branch:** `feat/notification-handlers` · **Zorluk:** Orta

##### Neden
`notifications/application/event-handlers/` altında `meeting-created`, `help-needed` ve `mentor-assigned` handler'ları sadece log yazıyor; kullanıcıya bildirim gitmiyor. Frontend'deki 'yardım iste' butonu da sadece `alert` gösteriyor.

##### Yapılacaklar
- [ ] `participant-added.handler.ts`'i örnek al (NotificationService kullanıyor)
- [ ] Yardım istendiğinde görevin sahibine/mentorlara, mentor atandığında ilgili kişiye bildirim
- [ ] Her handler için birim test (NotificationService mock'lanarak)

##### Bitmiş sayılır
Bir görevde yardım istenince ilgili kullanıcının bildirim listesinde (`GET /api/notifications`) kayıt oluşuyor; testler geçiyor.

##### Öğrenilecekler
Olay tabanlı mimari, event handler, mock ile test.

##### İlk prompt
> `notifications/application/event-handlers/participant-added.handler.ts` ile `help-needed.handler.ts`'i karşılaştır. Birinin bildirim oluşturup diğerinin oluşturmamasının akıştaki farkını anlat.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #7 — Görev 7: Gerçek zamanlı bildirimler

Link: https://github.com/rumetsasmaz/CommunityHub/issues/7

**Branch:** `feat/notifications-ui` · **Zorluk:** Zor

Backend'de `/notifications` namespace'inde WebSocket gateway, okundu endpoint'leri ve bildirim tercihleri var. Frontend'de zil yok, `socket.io-client` kurulu değil.

##### Yapılacaklar
- [ ] `socket.io-client` kur; token ile `/notifications`'a bağlanan hook (önce `ws-jwt-auth.guard.ts`'i oku)
- [ ] `components/dashboard/top-nav.tsx`'e okunmamış sayılı zil + liste; tek tek / hepsini okundu yap
- [ ] `/settings`'te bildirim tercihleri (kanal, rahatsız etme, kritikleri atlama)

##### Bitmiş sayılır
İki pencerede iki kullanıcı; birinin işlemi (ör. toplantıya davet) diğerinde sayfa yenilemeden zile düşüyor.

##### Öğrenilecekler
WebSocket vs HTTP, olay tabanlı mimari (domain event → handler → bildirim), React'te bağlantı yaşam döngüsü

##### İlk prompt
> `backend/src/modules/notifications` modülünü oku. Bir bildirim nerede oluşuyor, Bull kuyruğu ve WebSocket gateway'den geçip kullanıcıya nasıl ulaşıyor? Akışı adım adım anlat.



### Tur 3: Kalite ve yenileme (hafta 9-12)

#### #23 — Backend uçtan uca (e2e) testleri

Link: https://github.com/rumetsasmaz/CommunityHub/issues/23

**Branch:** `test/backend-e2e` · **Zorluk:** Zor

##### Neden
`backend/test/` altında sadece `jest-e2e.json` var, hiç e2e test yok. `supertest` kurulu ama kullanılmıyor.

##### Yapılacaklar
- [ ] Test veritabanıyla çalışan bir e2e altyapısı (CI'daki postgres servisi gibi)
- [ ] Test için JWT üretme yardımcısı
- [ ] Senaryolar: topluluk oluştur → başvur → onayla; görev oluştur → durumunu değiştir; yetkisiz istek 401/403
- [ ] CI'a ayrı bir job olarak ekle

##### Bitmiş sayılır
`npm run test:e2e` yerelde ve CI'da geçiyor, en az 3 senaryo kapsanıyor.

##### Öğrenilecekler
Birim test ile e2e test farkı, test veritabanı, CI'da servis konteynerleri.

##### İlk prompt
> `backend/test/jest-e2e.json` ve `app.module.ts`'i oku. Gerçek veritabanıyla çalışan bir e2e testin kurulumu için adımları ve riskleri anlat.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

---

## 5. Git hızlı başvuru

```powershell
git switch main; git pull                 # görev başında: main'i güncelle
git switch -c <branch-adı>                # görev branch'i aç (adı issue'da yazıyor)
git status                                # ne değişti?
git add -p                                # değişiklikleri parça parça seç
git commit -m "feat(alan): ne yaptın"     # Conventional Commits
git push -u origin <branch-adı>           # ilk push; sonra sadece: git push
git merge main                            # main ilerlediyse branch'ini güncelle (önce: git switch main; git pull; git switch <branch>)
```
Asla: `main`'e push, `git push --force`, `git reset --hard`, `.env` commit'lemek. Ayrıntı: `docs/ekip/GIT-REHBERI.md`.


---

## 6. Kişisel rehber (docs/ekip/kisiler/suayb.md)

Görevlerin adım adım nasıl yürütüleceği, okunacak dosyalar ve kontrol soruları. Claude: kullanıcıyı bu adımlarla yönlendir.


**Tur 1:** #3 Güvenlik sertleştirme → #6 API anahtarları  
**Tur 2:** #18 Ortak hata formatı → #20 Bildirim handler'ları → #7 Gerçek zamanlı bildirimler  
**Tur 3:** #23 Backend e2e testleri

**Claude ile çalışırken:** [`../ai-paket/suayb.md`](../ai-paket/suayb.md) dosyasını claude.ai'de yeni sohbete ekle. İçinde kurallar, mimari ve tüm görevlerinin tam metni var.

**Alanın:** Backend (NestJS)
**Review eden ve merge eden:** Rumet

Önce şunları oku: [../README.md](../README.md) → [../GIT-REHBERI.md](../GIT-REHBERI.md) (özellikle §6 conflict) →
[../MIMARI.md](../MIMARI.md) (tamamı) → [../AI-ILE-CALISMA.md](../AI-ILE-CALISMA.md).

> **Sıra önemli:** #3, Yakup'un #1 görevindeki `backend/src/main.ts` / `app.module.ts` dosyalarına dokunuyor.
> Okuma ve planlama kısmına hemen başla. Kodlamaya Yakup'un #1'i merge olduktan sonra, güncel `main`'den
> branch açarak geç. Branch'i daha önce açtıysan `git merge main` ile güncelle; çakışma çıkarsa
> GIT-REHBERI §6'daki adımlarla çöz. Bu bilerek yaşamanı istediğimiz bir deneyim.

---

#### Bölüm 0 — Kurulum ve mimariyi oturtma (1-2. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu".
2. [MIMARI.md](../MIMARI.md) §4'teki "Topluluk oluştur" akışını kodu açarak takip et.
3. §12'deki 6 soruyu cevapla ve cevaplarını `docs/learning/suayb.md`'ye yaz. Bu dosya #3 PR'ının içinde gidecek.

---

#### Bölüm 1 — Görev #3: Güvenlik sertleştirme

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/3 · Branch: `fix/security-hardening`
Upstream karşılıkları: [#123](https://github.com/HappyHackingSpace/CommunityHub/issues/123),
[#38](https://github.com/HappyHackingSpace/CommunityHub/issues/38),
[#39](https://github.com/HappyHackingSpace/CommunityHub/issues/39)

##### Neden bu görev?
Üç gerçek açık var. Her birini önce **sömürüp** (kendi bilgisayarında, yerel ortamda) neden tehlikeli olduğunu
görecek, sonra kapatıp kapandığını kanıtlayacaksın. Güvenlik işinin doğru yolu bu: önce kanıt, sonra düzeltme,
sonra tekrar kanıt.

##### 1.1 Önce kanıtla (kod değiştirmeden)

| Açık | Nerede | Yerelde nasıl görürsün |
|---|---|---|
| Derlenmiş backend kodu herkese açık | `backend/src/main.ts`: `app.use(express.static(path.join(__dirname)))` | Tarayıcıda http://localhost:3000/main.js — sunucu kodun görünüyor mu? |
| Gelen veri doğrulanmıyor | Global `ValidationPipe` yok | `/api/reference`'tan `POST /api/communities`'e `name` alanı sayı ya da hiç olmadan istek at. Ne oluyor? |
| Rate limit uygulanmıyor | `app.module.ts`'te `ThrottlerModule` var ama `ThrottlerGuard` hiçbir yere bağlı değil | Aynı endpoint'e 100 kez istek at (PowerShell döngüsü ya da AI'a script yazdır). 429 geliyor mu? |

Her birinin ekran görüntüsünü al; PR açıklamasında "öncesi" olarak kullanacaksın.

AI'a örnek mesaj:
> `express.static(path.join(__dirname))` satırı derlenmiş bir NestJS uygulamasında neyi dışarı açar? Saldırgan bundan
> ne öğrenebilir? Önce kavramı açıkla, sonra düzeltme seçeneklerini karşılaştır.

##### 1.2 Planla ve uygula — her açık ayrı commit

1. `fix(security): derlenmiş kodun statik olarak servis edilmesini kaldır`
   Bu satır neden eklenmiş olabilir? Bir şey bu dosyaları kullanıyor mu? (`grep` ile ara.) Kaldırınca bir şey bozuluyor mu?
2. `fix(security): global ValidationPipe ekle`
   `whitelist`, `forbidNonWhitelisted`, `transform` seçeneklerinin her biri ne yapar? Ekledikten sonra frontend'de
   topluluk oluşturma, görev oluşturma, gönderi atma hâlâ çalışıyor mu? DTO'larda eksik `class-validator`
   decorator'u yüzünden reddedilen alan olursa o DTO'yu düzelt.
3. `fix(security): ThrottlerGuard'ı global olarak uygula`
   `APP_GUARD` provider'ı nedir? Projede zaten bir `ApiKeyThrottlerGuard` var, onunla ilişkisi ne?
4. `chore(communities): mapper'daki debug log'unu kaldır`
   `communities/infrastructure/persistence/typeorm/mappers/community.mapper.ts` içindeki `console.log`.

Her adımdan sonra 1.1'deki denemeyi tekrarla ve "sonrası" ekran görüntüsünü al.

##### 1.3 Karşılaştır
Upstream'de aynı iş için açılmış PR'ı oku: https://github.com/HappyHackingSpace/CommunityHub/pull/124
Senin çözümünden farkı ne? Hangisini neden daha iyi buluyorsun? PR açıklamana 3-4 cümle yaz.

##### Bitmiş sayılır
- `http://localhost:3000/main.js` → 404
- Geçersiz body ile `POST /api/communities` → 400 ve anlamlı bir hata mesajı
- Hızlı tekrar eden isteklerde → 429
- Frontend'in temel akışları (giriş, topluluk oluşturma, görev oluşturma) hâlâ çalışıyor
- `npm run build` ve `npm run test` geçiyor, CI yeşil

##### Öğreneceklerin
NestJS istek yaşam döngüsü (middleware → guard → pipe → controller), global provider'lar (`APP_GUARD`),
`class-validator`, OWASP'tan "Security Misconfiguration" ve "Improper Input Validation", rate limiting.

##### Kontrol
- Bir istek NestJS'e girdiğinde middleware, guard, pipe ve interceptor hangi sırayla çalışır?
- `whitelist: true` olmasaydı saldırgan bir DTO'ya fazladan `role: "SUPER_ADMIN"` alanı gönderse ne olurdu?

---

#### Bölüm 2 — Görev #6: API anahtarları

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/6 · Branch: `feat/api-keys`

##### Neden bu görev?
Biri bu özelliği yazmış ama `iam.module.ts`'te kapatmış:
`// ApiKeysController, // Temporarily disabled: API key endpoints`
Gerçek işlerde en sık karşılaşılan durum budur: **yarım kalmış, açıklaması olmayan kod.** Önce dedektif olacaksın.

##### 2.1 Dedektiflik (kod değiştirmeden)

1. `git log -S "Temporarily disabled" --oneline` — bu satır hangi commit'te eklenmiş? `git show <id>` ile o commit'e bak.
   Commit mesajı ya da aynı commit'teki diğer değişiklikler bir ipucu veriyor mu?
2. Satırı kendi branch'inde aç, `npm run start:dev`, hata var mı? Varsa oku.
3. Şu dosyaları oku ve akışı çiz: `presentation/controllers/api-keys.controller.ts` →
   `application/commands/create-api-key/` → `domain/services/api-key-generator.service.ts` →
   `infrastructure/strategies/api-key.strategy.ts` → `infrastructure/guards/api-key-auth.guard.ts`,
   `flexible-auth.guard.ts`, `scopes.guard.ts`
4. **Anahtar isteğe nasıl konuyor?** `api-key.strategy.ts` anahtarı `key:secret` biçiminde bekliyor ama hangi
   header'dan okuduğunu bulman lazım (Passport strategy'nin kullandığı paketi ve guard'ları incele). Issue'da
   `X-API-Key` yazıyor ama bu bir tahmin; doğrusunu bul ve issue'ya yorum olarak yaz.

Bulduklarını issue'ya yorum olarak yaz: "Neden kapatılmış olabilir, açınca ne oluyor, ne yapmayı öneriyorum."
Rumet onayladıktan sonra koda geç.

##### 2.2 Uygula
1. Sorunları düzelt ve controller'ı aç → `fix(iam): ApiKeysController'ı tekrar etkinleştir`
2. Anahtar oluştur → o anahtarla `curl` ile korumalı bir endpoint'e istek at → çalışıyor mu?
3. Anahtarı iptal et → aynı istek 401 alıyor mu?
4. Frontend: `frontend/src/app/settings/page.tsx`'e "API anahtarları" bölümü. Gizli anahtar **sadece oluşturulduğu
   anda bir kez** gösterilmeli. Neden?

##### Bitmiş sayılır
Arayüzden oluşturulan anahtarla curl isteği çalışıyor; iptal edilen anahtar 401 alıyor; veritabanında secret
düz metin olarak durmuyor. Kontrol için repo kökünde `docker compose exec postgres psql -U postgres -d communityhub`
komutunu çalıştır, `\dt` ile tabloları listele, API anahtarı tablosuna `SELECT` at. Sadece oku, hiçbir şeyi silme.

##### Öğreneceklerin
Başkasının kodunu `git log`/`git blame` ile araştırmak, Passport stratejileri, JWT ile API key farkı,
gizli bilgileri hash'leyerek saklamak, scope tabanlı yetkilendirme.

##### Kontrol
- JWT ile giriş ve API key ile giriş arasındaki fark ne? Hangisi ne zaman kullanılır?
- Secret neden veritabanında hash'li tutuluyor ve kullanıcıya neden bir kez gösteriliyor?

---

#### Tur 2 ve Tur 3 görevleri

Her görevde aynı döngü: **oku → planla (issue'ya yorum olarak yaz) → küçük adımlarla uygula → Draft PR → review**.
Ayrıntılar issue'larda ve AI paketinde.

| Sıra | Issue | Sana not |
|---|---|---|
| 3 | [#18 Ortak hata formatı](https://github.com/rumetsasmaz/CommunityHub/issues/18) | #3'te `ValidationPipe` ile başladığın işin devamı: hatalar istemciye nasıl dönüyor? Frontend'deki etkisini de dene. |
| 4 | [#20 Bildirim handler'ları](https://github.com/rumetsasmaz/CommunityHub/issues/20) | Olay tabanlı mimariye giriş. `participant-added.handler.ts` örnek; her handler'a test. |
| 5 | [#7 Gerçek zamanlı bildirimler](https://github.com/rumetsasmaz/CommunityHub/issues/7) | #20'nin üstüne kurulur: artık oluşan bildirimleri tarayıcıya canlı taşıyacaksın. Frontend kısmında takılırsan Atacan'la eşli çalış. |
| 6 | [#23 Backend e2e testleri](https://github.com/rumetsasmaz/CommunityHub/issues/23) | En zor test işi. Yakup'un CI'ına yeni bir job ekleyeceksin; onunla konuş. |

---

#### Takıldığında
1. Hata mesajını oku (5 dk). 2. AI'a tamamını ver, "önce açıkla" de. 3. 30 dk geçtiyse gruba yaz.
