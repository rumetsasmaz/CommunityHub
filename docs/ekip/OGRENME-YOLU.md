# Öğrenme yolu

Bu belge, görevlerini yaparken **neyi öğrenmen gerektiğini** ve **nereden öğreneceğini** gösterir.
AI kodu yazabilir, ama bu kavramları bilmezsen yazdığını anlayamaz, review edemez, cuma toplantısında anlatamazsın.

## Nasıl kullanılır

1. Bir göreve başlamadan önce aşağıdaki "Kim neyi ne zaman okumalı" tablosunda o görevin konularına bak.
2. Her konuda sırayla oku:
   - **Ne?** bölümü: kısa açıklama
   - **Projede nerede?** bölümü: dosyaları gerçekten aç
   - **Oku** bölümündeki kaynaklar
3. **Kendini dene** sorularını kâğıda bakmadan cevaplayabiliyorsan o konu tamam. Cevapları `docs/learning/<adın>.md`
   notuna yaz; PR'daki "Ne öğrendim" bölümü buradan çıkar.
4. Bir konuyu anlamadıysan AI'a şöyle sor: *"<konu>'yu bu projedeki <dosya> üzerinden, örnekle anlat. Kod yazma."*

Her konu 30-90 dakika sürer. Hepsini ilk haftada bitirmeye çalışma; görevin geldikçe oku.
Kaynakların çoğu İngilizce. Takıldığın paragrafı AI'a Türkçe özetletebilirsin, ama önce kendin oku.

---

## Kim neyi ne zaman okumalı

Numaralar aşağıdaki konu numaraları. **Herkes** satırı ilk hafta herkes içindir.

| Kim | Ne zaman | Konular |
|---|---|---|
| **Herkes** | 1. hafta | 1 Git ve GitHub · 2 TypeScript · 3 HTTP ve REST · 6 Mimari (katmanlar, CQRS, DDD) |
| **Atacan** | #4 öncesi | 11 React · 12 Next.js |
| | #14, #16, #12 | 11, 12 tekrar · 3 (durum kodları) |
| | #28, #27 | 15 Responsive ve erişilebilirlik · 16 i18n |
| **Yakup** | #1 öncesi | 13 Docker · 14 CI ve GitHub Actions · 4 NestJS temelleri (controller kısmı) |
| | #2 öncesi | 10 Test ve Jest · 6 (entity ve value object kısmı) |
| | #22, #15, #13 | 4 (OpenAPI) · 11, 12 · 3 |
| | #25, #24 | 17 Paket yönetimi · 10 (frontend testi) |
| **Şuayb** | #3 öncesi | 4 NestJS temelleri · 5 İstek yaşam döngüsü · 9 Web güvenliği |
| | #6 öncesi | 8 Kimlik doğrulama · 1 (git log, git blame) |
| | #18, #20, #7 | 5 (exception filter) · 18 Kuyruklar ve WebSocket |
| | #23 | 10 (e2e) · 7 Veritabanı |
| **Rumet** | #8 öncesi | 7 Veritabanı ve migration · 8 Kimlik doğrulama · 9 Web güvenliği · 10 Test |
| | #5, #17, #19 | 6 (CQRS) · 7 (ilişkiler, sayfalama) |
| | #21, #26 | 1 (başkasının PR'ını review) · 17 Paket yönetimi |
| | Her zaman | 1 (review, merge, conflict) |

---

## 1. Git ve GitHub

**Ne?** Git, kodun geçmişini tutar. Branch ile herkes ayrı kolda çalışır, Pull Request ile değişiklikler review edilip
ortak koda (`main`) alınır.

**Projede nerede?** Her görev bir branch ve bir PR. Kurallarımız: [GIT-REHBERI.md](GIT-REHBERI.md).
- PR #31'de (#8) her mantıklı adım ayrı bir commit ve her commit derlenebilir durumda. `git log main..feat/email-password-auth`
  ile bak.
- PR açıklamasında "Bu PR dışında bulunan sorunlar" bölümü var. Görevin dışında bir şey görünce düzeltmek yerine not etmek,
  PR'ı küçük ve review edilebilir tutar.

**Oku**
- Pro Git kitabı (Türkçe), 1-3. bölümler: https://git-scm.com/book/tr/v2
- Branch ve merge: https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging
- Pull Request nedir: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- Commit mesajı kuralları (Türkçe): https://www.conventionalcommits.org/tr/v1.0.0/

**Kendini dene**
- Merge conflict neden çıkar? Çözmek için hangi adımları izlersin?
- "Squash and merge" PR'daki 5 commit'e ne yapar? Neden onu kullanıyoruz?
- `git log -S "kelime"` ve `git blame dosya` ne işe yarar? (Şuayb, #6'da kullanacaksın.)

---

## 2. TypeScript

**Ne?** JavaScript'e tip ekler. Kod çalışmadan önce "burada sayı bekliyordum, metin geldi" gibi hataları yakalar.

**Projede nerede?** Her yerde.
- #8'de `googleId: string` alanını `googleId?: GoogleId` yaptık ve TypeScript, `googleId`'nin her zaman dolu sanıldığı
  yeri (`user.mapper.ts`) hemen gösterdi. Tip sistemi bir değişikliğin nereleri etkilediğini bulmanın en hızlı yolu.
- `string | null` (union), `?.` (optional chaining) ve `??` (nullish coalescing) aynı değişiklikte kullanıldı.

**Oku**
- Günlük tipler: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html

**Kendini dene**
- `name?: string` ile `name: string | null` arasındaki fark ne?
- `user.googleId?.value ?? null` ifadesini parça parça açıkla.
- Neden `any` kullanmaktan kaçınıyoruz?

---

## 3. HTTP ve REST

**Ne?** Frontend ile backend HTTP ile konuşur: metot (GET/POST/PUT/PATCH/DELETE), adres, gövde, durum kodu.

**Projede nerede?** Tüm controller'lar. API'nin hepsini canlı görmek için: http://localhost:3000/api/reference
#8'deki endpoint'lerin durum kodları iyi bir özet:

| Kod | Anlamı | #8'deki örnek |
|---|---|---|
| 200 | Tamam | Doğru şifreyle giriş |
| 201 | Oluşturuldu | Kayıt |
| 400 | İstek hatalı | Şifre 8 karakterden kısa |
| 401 | Kim olduğunu kanıtlayamadın | Yanlış şifre |
| 403 | Kim olduğunu biliyoruz ama izin yok | Askıya alınmış hesap |
| 409 | Çakışma | Aynı e-postayla ikinci kayıt |
| 429 | Çok fazla istek | Rate limit (#3 ekleyecek) |
| 500 | Sunucu hatası | Kodda bir şey patladı (olmaması gerekir) |

**Oku**
- HTTP'ye genel bakış: https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview
- Durum kodları: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

**Kendini dene**
- 401 ile 403 arasındaki fark ne?
- Bir kaydı güncellemek için PUT mı PATCH mi? Fark ne?
- Tarayıcının geliştirici araçlarında (F12 → Network) bir isteğin metodunu, durum kodunu ve gövdesini bul.

---

## 4. NestJS temelleri

**Ne?** Backend'in framework'ü. Kod modüllere bölünür. Controller'lar istek karşılar, provider'lar (servis, repository,
handler) işi yapar. NestJS gereken nesneleri otomatik oluşturup verir: buna **Dependency Injection (DI)** denir.

**Projede nerede?**
- Modül: `backend/src/modules/iam/iam.module.ts`. #8'de yeni handler'ları ve `AuthTokenService`'i buraya kaydettik.
  Kaydetmeyi unutsaydık NestJS "provider bulunamadı" hatası verirdi.
- DI: `@Inject('IUserRepository')`. Handler bir arayüz ister, modül hangi sınıfın verileceğini söyler.
- Decorator'lar: `@Controller('auth')`, `@Post('login')`, `@Body()`, `@Public()`

**Oku**
- İlk adımlar: https://docs.nestjs.com/first-steps
- Controller'lar: https://docs.nestjs.com/controllers
- Provider'lar ve DI: https://docs.nestjs.com/providers
- Modüller: https://docs.nestjs.com/modules
- API dokümanı (OpenAPI/Swagger, #22): https://docs.nestjs.com/openapi/introduction

**Kendini dene**
- `@Controller('auth')` + `@Post('login')` hangi adrese karşılık gelir? `/api` öneki nereden geliyor?
- DI olmasaydı handler, repository'yi nasıl oluştururdu? Bunun test yazmaya etkisi ne olurdu?

---

## 5. NestJS istek yaşam döngüsü

**Ne?** Bir istek controller'a varmadan önce sırayla şu katmanlardan geçer: **middleware → guard → interceptor → pipe →
controller → interceptor → exception filter**. Güvenlik ve doğrulama bu katmanlarda yapılır.

**Projede nerede?**
- Middleware: `shared/middleware/tenant-context.middleware.ts` (`X-Tenant-Id` header'ını okur)
- Guard: `JwtAuthGuard` (token yoksa 401), `RolesGuard`
- Pipe: #8'de `/auth/register` ve `/auth/login` endpoint'lerine yerel `ValidationPipe` koyduk, çünkü projede global bir tane
  yok. `"roles":["SUPER_ADMIN"]` gönderen istek bu pipe sayesinde 400 aldı. #3 global olanı ekleyecek.
- Exception filter: projede hiç yok, #18 ekleyecek.

**Oku**
- Yaşam döngüsü (önce bunu oku): https://docs.nestjs.com/faq/request-lifecycle
- Middleware: https://docs.nestjs.com/middleware
- Guard: https://docs.nestjs.com/guards
- Pipe: https://docs.nestjs.com/pipes
- Doğrulama (class-validator): https://docs.nestjs.com/techniques/validation
- Interceptor: https://docs.nestjs.com/interceptors
- Exception filter: https://docs.nestjs.com/exception-filters

**Kendini dene**
- Yanlış şifreyle `POST /api/auth/login` isteği hangi katmanlardan geçip 401'e dönüşüyor?
- `whitelist` ve `forbidNonWhitelisted` seçenekleri ne yapar? İkisi olmasa ne olurdu?
- Bir guard ile bir pipe arasındaki görev farkı ne?

---

## 6. Mimari: katmanlar, CQRS, DDD

**Ne?** Kod sorumluluklara göre katmanlara ayrılır: presentation, application, domain ve infrastructure.
- **CQRS:** Yazma işleri (command) ile okuma işleri (query) ayrı sınıflarda durur.
- **DDD:** İş kuralları domain'de, entity ve value object'lerde yaşar.

**Projede nerede?** Ayrıntılı anlatım: [MIMARI.md](MIMARI.md). #8'den örnekler:
- **Domain bağımsızlığı:** Şifreyi hash'leme işini `User` entity'sine değil handler'a koyduk. Domain bcrypt'i bilmez, sadece
  hazır hash'i alır. Böylece domain test edilmesi kolay, saf bir kod olarak kalır.
- **Factory method:** `User.create(...)` (Google) ve `User.createWithEmail(...)` (e-posta). Nesneyi oluşturmanın adı
  anlamlı birden fazla yolu var.
- **Repository arayüzü:** `IUserRepository`'ye `findByEmailWithPassword` ekledik; gerçek sorgu infrastructure'da.
- **Domain event:** `UserRegisteredEvent`
- **DRY:** JWT üretimi üç yerde lazımdı; kopyalamak yerine `AuthTokenService`'e taşıdık.

**Oku**
- NestJS CQRS: https://docs.nestjs.com/recipes/cqrs
- CQRS (Martin Fowler): https://martinfowler.com/bliki/CQRS.html
- Value Object: https://martinfowler.com/bliki/ValueObject.html
- Repository: https://martinfowler.com/eaaCatalog/repository.html
- Bounded Context (neden modüllere bölüyoruz): https://martinfowler.com/bliki/BoundedContext.html
- Factory Method: https://refactoring.guru/design-patterns/factory-method

**Kendini dene**
- Entity ile value object arasındaki fark ne? Projeden birer örnek ver.
- Handler neden `UserRepository` sınıfını değil `IUserRepository` arayüzünü istiyor?
- Bir iş kuralını (ör. "şifre en az 8 karakter") nereye koyarsın: DTO'ya mı, value object'e mi, handler'a mı? Neden?

---

## 7. Veritabanı, ORM ve migration

**Ne?**
- PostgreSQL verileri tablolarda tutar.
- TypeORM, tabloları TypeScript sınıfı gibi kullanmamızı sağlar (ORM).
- **Migration**, şemayı sürümlü ve herkes için aynı şekilde değiştiren adımdır.

**Projede nerede?** `backend/database/migrations/`, `*.orm-entity.ts`, `*.mapper.ts`. #8'de yaşadıklarımız:
- **`synchronize: false`:** Entity'ye alan eklemek tabloyu değiştirmez, migration gerekir.
- **Üretilen migration okunmalı:** TypeORM'un ürettiği migration'da alakasız iki satır vardı (`clubs` tablosu). Okuyup sildik.
- **NULL ve UNIQUE:** `google_id` hem NULL olabilir hem UNIQUE kalabilir, çünkü PostgreSQL birden fazla NULL'u çakışma
  saymaz.
- **`select: false`:** `password_hash` normal sorgularda okunmaz. Giriş kontrolü onu `addSelect` ile açıkça ister.
- **Silmeden önce bak:** Yerel veritabanı eskiydi ve migration hata verdi. Silmek yerine yanına yeni bir veritabanı açtık.

**Oku**
- SQL ve PostgreSQL temelleri: https://www.postgresqltutorial.com/ (SELECT, WHERE, JOIN, constraint bölümleri)
- TypeORM entity: https://typeorm.io/docs/entity/entities/
- TypeORM migration: https://typeorm.io/docs/migrations/why/

**Kendini dene**
- Migration'ın `up` ve `down` metotları ne yapar? #8'deki `down` neden başarısız olabilir?
- Kodda bir entity'ye alan ekledin ama migration yazmadın. Uygulamayı çalıştırınca ne olur?
- `findOne({ where: { email } })` arka planda hangi SQL'e dönüşür?

---

## 8. Kimlik doğrulama: OAuth, JWT, şifre hash'leme

**Ne?**
- **OAuth (Google ile giriş):** Kimliği Google doğrular, biz sonucunu alırız.
- **JWT:** Kullanıcının kim olduğunu taşıyan, imzalı bir metin. Her istekte `Authorization: Bearer <token>` olarak gider.
- **Şifre hash'leme:** Şifre asla saklanmaz, bcrypt gibi yavaş ve tek yönlü bir fonksiyonla hash'lenir.

**Projede nerede?**
- Google akışı: `google.strategy.ts` → `auth.controller.ts` → frontend `auth/callback/page.tsx` → `frontend/src/auth.ts`
- JWT üretimi: `iam/application/services/auth-token.service.ts`; doğrulama: `jwt.strategy.ts`
- #8: `register-with-email.handler.ts` (bcrypt, cost 12), `login-with-email.handler.ts`
- **Hesap bağlama:** E-postayla kayıtlı kişi Google ile girerse yeni hesap açılmıyor, Google hesabı bağlanıyor.
- **API anahtarları (#6):** JWT'ye alternatif, makineler için kimlik doğrulama.

**Oku**
- JWT'ye giriş: https://jwt.io/introduction (token'ı jwt.io'ya yapıştırıp içini görebilirsin; **gerçek kullanıcıların
  token'larını yapıştırma**)
- Şifre saklama (OWASP): https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- Kimlik doğrulama (OWASP): https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- NestJS kimlik doğrulama: https://docs.nestjs.com/security/authentication
- next-auth (Auth.js): https://authjs.dev/getting-started

**Kendini dene**
- JWT şifrelenmiş mi, sadece imzalı mı? İçine neden şifre gibi gizli bilgi koymayız?
- bcrypt neden kasıtlı olarak yavaş? "cost 12" ne demek?
- Neden bcrypt'e 72 karakterden uzun şifre vermiyoruz?

---

## 9. Web güvenliği

**Ne?** Saldırganın bakış açısıyla düşünmek. OWASP Top 10, en sık görülen web açıklarının listesi.

**Projede nerede?**
- **#3 açıkları:** Derlenmiş kodun dışarı açık olması (`express.static`), doğrulama eksikliği, rate limit eksikliği
- **#8'de uygulananlar:**
  - **Hesap tahmini (user enumeration):** "E-posta yok" ile "şifre yanlış" ayrımı yapılmıyor; ikisi de aynı 401 mesajını
    alıyor.
  - **Timing attack:** Kullanıcı yokken de bcrypt çalışıyor, yoksa cevap süresi bilgi sızdırır.
  - **Mass assignment:** İsteğe fazladan `roles` alanı eklemek `whitelist` sayesinde reddediliyor.
- **Bulunan açık:** Yeni kullanıcıların `global_role` varsayılanı `'ADMIN'` (ayrı issue olarak ele alınacak)
- **CORS:** `backend/src/main.ts` içinde `enableCors`

**Oku**
- OWASP Top 10: https://owasp.org/Top10/
- CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
- Rate limiting (NestJS): https://docs.nestjs.com/security/rate-limiting

**Kendini dene**
- OWASP Top 10'dan üç maddeyi bu projedeki bir örnekle eşleştir.
- CORS neyi engeller, neyi engellemez? (İpucu: curl ile yapılan istekler CORS'a takılmaz. Neden?)

---

## 10. Test

**Ne?**
- **Birim test:** Tek bir parçayı (bir handler, bir value object) tek başına dener.
- **E2E test:** Uygulamayı gerçekten çalıştırıp HTTP isteği atar.
- **Mock:** Gerçek bağımlılığın (veritabanı gibi) yerine geçen sahte nesne.

**Projede nerede?**
- `communities/domain/**/*.spec.ts` (eski örnekler)
- #8: `iam/domain/entities/user.entity.spec.ts` ve `iam/application/commands/email-auth.handlers.spec.ts`. Repository
  yerine `jest.fn()` ile mock verdik, böylece veritabanı olmadan handler'ı test ettik.
- #8'de bulunan: Jest `src/...` importlarını çözemiyordu (`moduleNameMapper` eklendi). `communities` modülündeki 2 test
  dosyası zaten kırık (#1 ve #2'yi ilgilendiriyor).

**Oku**
- Jest'e giriş: https://jestjs.io/docs/getting-started
- Mock fonksiyonlar: https://jestjs.io/docs/mock-functions
- NestJS'te test (birim ve e2e): https://docs.nestjs.com/fundamentals/testing

**Kendini dene**
- Testte bcrypt'i neden düşük maliyetle (4) çalıştırdık?
- Bir handler'ı test ederken repository'yi neden mock'luyoruz? Neyi test etmemiş oluyoruz?
- İyi bir test adı nasıl olmalı? `email-auth.handlers.spec.ts`'teki isimlere bak.

---

## 11. React

**Ne?** Arayüzü bileşenlerden kuran kütüphane. **State** (`useState`) değişince ekran yeniden çizilir. **Effect**
(`useEffect`) dış dünyayla (API, tarayıcı) senkronize olmak içindir. **Hook** `use` ile başlayan, mantığı paylaşan
fonksiyondur.

**Projede nerede?**
- `frontend/src/hooks/use-communities.ts` (hook örneği)
- #8'de yazılan `app/login/page.tsx`: form state'i, `isSubmitting`, `error` ve mod değiştirme (giriş/kayıt)

**Oku**
- React'i öğren (sırayla, ilk 3 bölüm): https://react.dev/learn
- Effect'ler: https://react.dev/learn/synchronizing-with-effects

**Kendini dene**
- `useState` ile normal bir değişken arasındaki fark ne?
- `useEffect`'in bağımlılık dizisi (`[]`) ne işe yarar? Boş bırakırsan ne olur?
- Giriş formunda gönderim sırasında buton neden `disabled`?

---

## 12. Next.js (App Router) ve next-auth

**Ne?** React üzerine kurulu framework. **Klasör = URL:** `app/login/page.tsx` → `/login`. Bazı bileşenler sunucuda,
bazıları tarayıcıda (`"use client"`) çalışır.

**Projede nerede?**
- `frontend/src/app/**/page.tsx`, dinamik route örneği: `app/dashboard/clubs/[clubId]/page.tsx` (#4 ile gelecek)
- next-auth: `frontend/src/auth.ts`. Backend'in JWT'si "credentials" ile oturuma çevriliyor. #8'de `/login` sayfası aynı
  yolu kullandı.
- **#8'deki tuzak:** Ortak `apiClient` 401 cevabında kullanıcıyı çıkış yaptırıyor. Giriş sayfasında kullansaydık, yanlış
  şifre yazan kişi hata mesajını göremeden atılırdı. **Ortak kodu kullanmadan önce ne yaptığını oku.**

**Oku**
- Next.js'e başlangıç: https://nextjs.org/docs/app/getting-started
- Sunucu ve istemci bileşenleri: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Dinamik route'lar: https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes
- Auth.js (next-auth): https://authjs.dev/getting-started

**Kendini dene**
- Bir sayfa dosyası neden `"use client"` ile başlar? Ne zaman başlamaz?
- `app/users/[userId]/page.tsx` sayfasında `userId`'yi nasıl okursun?
- Google ile girişte token frontend'e nasıl ulaşıyor? Adım adım anlat.

---

## 13. Docker ve Docker Compose

**Ne?** Uygulamayı ve bağımlılıklarını (PostgreSQL, Redis) her bilgisayarda aynı şekilde çalışan **konteynerlere** koyar.
Compose, birden fazla konteyneri tek dosyayla yönetir.

**Projede nerede?**
- `docker-compose.yml` (postgres, redis, backend, frontend, pgadmin), `backend/Dockerfile`, `frontend/Dockerfile`
- Volume: veritabanı verisinin konteyner silinse de kalması. #8'de 5 ay önceki bir volume'ün hâlâ durduğunu gördük.

**Oku**
- Docker'a başlangıç: https://docs.docker.com/get-started/
- Docker Compose: https://docs.docker.com/compose/

**Kendini dene**
- Image ile container arasındaki fark ne?
- `docker compose down` ile `docker compose down -v` farkı ne? Hangisi veri siler?
- Postgres konteynerde 5432 portunda ama bilgisayardan neden 5433'ten bağlanıyoruz?

---

## 14. CI ve GitHub Actions

**Ne?** Her PR'da kodun otomatik olarak derlenip test edilmesi (Continuous Integration). Kırmızı ✗, merge etme demektir.

**Projede nerede?** `.github/workflows/`: şu an boş, #1 ilk workflow'u ekleyecek. #8'de bulunan ve #1'in karşılaşacağı
mevcut sorunlar:
- `communities` modülünde 2 kırık test dosyası
- Frontend'de ESLint çalışmıyor (ESLint 10 ile React eklentisi uyumsuz)
- `next build`, `/dashboard` sayfasında duruyor (#21)

**Oku**
- GitHub Actions'a hızlı başlangıç: https://docs.github.com/en/actions/writing-workflows/quickstart

**Kendini dene**
- `npm ci` ile `npm install` farkı ne? CI'da neden `npm ci`?
- Var olan kırık testler varken CI'ı nasıl kurarsın: önce testleri mi düzeltirsin, yoksa CI'ı mı eklersin? Artıları/eksileri?

---

## 15. Responsive tasarım ve erişilebilirlik

**Ne?** Arayüzün telefonda da çalışması (responsive) ve klavye ya da ekran okuyucu kullananların da kullanabilmesi
(erişilebilirlik, a11y).

**Projede nerede?** Tailwind sınıfları (`sm:`, `md:`), #8'deki giriş formunda `<label htmlFor>`, `autoComplete` ve
`role="alert"`. İlgili görev: #28.

**Oku**
- Tailwind responsive: https://tailwindcss.com/docs/responsive-design
- Erişilebilirlik (MDN): https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility

**Kendini dene**
- `md:flex` sınıfı hangi ekran genişliğinden itibaren uygulanır?
- Bir input'un `<label>`'ı neden önemli?

---

## 16. Çoklu dil (i18n)

**Ne?** Arayüz metinlerini koddan ayırıp dil dosyalarına taşımak. İlgili görev: #27.

**Oku**
- next-intl: https://next-intl.dev/docs/getting-started

**Kendini dene**
- Backend'den gelen hata mesajları (#8'de Türkçe) ile arayüz metinleri (İngilizce) karışık. Bunu nasıl çözersin?

---

## 17. Paket yönetimi ve sürümler

**Ne?** `package.json` hangi paketleri istediğimizi, `package-lock.json` tam olarak hangi sürümlerin kurulduğunu tutar.
Sürüm numarası `major.minor.patch` biçimindedir (semver).

**Projede nerede?** `backend/package.json`, `frontend/package.json`. #8'de yeni paket eklemedik: `bcrypt` zaten kuruluydu.
Önce var olana bak. İlgili görevler: #25, #26.

**Oku**
- Semantic Versioning (Türkçe): https://semver.org/lang/tr/
- npm ve semver: https://docs.npmjs.com/about-semantic-versioning

**Kendini dene**
- `"^16.2.10"` hangi sürümlerin kurulmasına izin verir?
- Major sürüm yükseltmesi neden ayrı bir görev olarak planlanıyor?

---

## 18. Kuyruklar, olaylar ve WebSocket

**Ne?** Yavaş işleri (bildirim göndermek) arka plana atmak için **kuyruk** (Bull + Redis). Sunucunun tarayıcıya kendiliğinden
mesaj göndermesi için **WebSocket** (Socket.IO). Modüllerin birbirini bilmeden haberleşmesi için **domain event**'ler.

**Projede nerede?** [MIMARI.md §7](MIMARI.md): `notifications/application/event-handlers/`, `infrastructure/queue/`,
`infrastructure/websocket/`. İlgili görevler: #20, #7.

**Oku**
- NestJS kuyruklar: https://docs.nestjs.com/techniques/queues
- NestJS gateway (WebSocket): https://docs.nestjs.com/websockets/gateways
- Socket.IO: https://socket.io/docs/v4/

**Kendini dene**
- HTTP ile WebSocket arasındaki temel fark ne?
- Bildirim göndermeyi neden doğrudan handler'da değil de kuyrukta yapıyoruz?
- Aynı olayı iki farklı handler dinleyebilir mi? Projeden örnek ver.

---

## Bonus: bu projede yaşanan "gerçek hayat" dersleri

Bunlar kitapta değil, işin içinde öğrenilir. Her biri #8 sırasında yaşandı:

1. **Üretilen kodu oku.** TypeORM'un ürettiği migration'da alakasız satırlar vardı.
2. **Silmeden önce bak.** Eski bir veritabanı vardı; silmek yerine yanına yenisi açıldı.
3. **Ortak kodun yan etkilerini bil.** `apiClient` 401'de herkesi çıkış yaptırıyordu.
4. **Görevin dışındaki sorunu düzeltme, not et.** Kırık testler, ESLint, dashboard build hatası ve `ADMIN` varsayılanı
   PR'a not olarak yazıldı.
5. **Var olanı yeniden kullan.** `bcrypt` zaten kuruluydu, next-auth akışı zaten token kabul ediyordu.
6. **Her commit derlenebilir olsun.** Böylece geçmişte herhangi bir commit'e dönmek güvenli.
