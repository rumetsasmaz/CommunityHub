# Şuayb — görev rehberi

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

## Bölüm 0 — Kurulum ve mimariyi oturtma (1-2. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu".
2. [MIMARI.md](../MIMARI.md) §4'teki "Topluluk oluştur" akışını kodu açarak takip et.
3. §12'deki 6 soruyu cevapla ve cevaplarını `docs/learning/suayb.md`'ye yaz. Bu dosya #3 PR'ının içinde gidecek.

---

## Bölüm 1 — Görev #3: Güvenlik sertleştirme

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/3 · Branch: `fix/security-hardening`
Upstream karşılıkları: [#123](https://github.com/HappyHackingSpace/CommunityHub/issues/123),
[#38](https://github.com/HappyHackingSpace/CommunityHub/issues/38),
[#39](https://github.com/HappyHackingSpace/CommunityHub/issues/39)

### Neden bu görev?
Üç gerçek açık var. Her birini önce **sömürüp** (kendi bilgisayarında, yerel ortamda) neden tehlikeli olduğunu
görecek, sonra kapatıp kapandığını kanıtlayacaksın. Güvenlik işinin doğru yolu bu: önce kanıt, sonra düzeltme,
sonra tekrar kanıt.

### 1.1 Önce kanıtla (kod değiştirmeden)

| Açık | Nerede | Yerelde nasıl görürsün |
|---|---|---|
| Derlenmiş backend kodu herkese açık | `backend/src/main.ts`: `app.use(express.static(path.join(__dirname)))` | Tarayıcıda http://localhost:3000/main.js — sunucu kodun görünüyor mu? |
| Gelen veri doğrulanmıyor | Global `ValidationPipe` yok | `/api/reference`'tan `POST /api/communities`'e `name` alanı sayı ya da hiç olmadan istek at. Ne oluyor? |
| Rate limit uygulanmıyor | `app.module.ts`'te `ThrottlerModule` var ama `ThrottlerGuard` hiçbir yere bağlı değil | Aynı endpoint'e 100 kez istek at (PowerShell döngüsü ya da AI'a script yazdır). 429 geliyor mu? |

Her birinin ekran görüntüsünü al; PR açıklamasında "öncesi" olarak kullanacaksın.

AI'a örnek mesaj:
> `express.static(path.join(__dirname))` satırı derlenmiş bir NestJS uygulamasında neyi dışarı açar? Saldırgan bundan
> ne öğrenebilir? Önce kavramı açıkla, sonra düzeltme seçeneklerini karşılaştır.

### 1.2 Planla ve uygula — her açık ayrı commit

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

### 1.3 Karşılaştır
Upstream'de aynı iş için açılmış PR'ı oku: https://github.com/HappyHackingSpace/CommunityHub/pull/124
Senin çözümünden farkı ne? Hangisini neden daha iyi buluyorsun? PR açıklamana 3-4 cümle yaz.

### Bitmiş sayılır
- `http://localhost:3000/main.js` → 404
- Geçersiz body ile `POST /api/communities` → 400 ve anlamlı bir hata mesajı
- Hızlı tekrar eden isteklerde → 429
- Frontend'in temel akışları (giriş, topluluk oluşturma, görev oluşturma) hâlâ çalışıyor
- `npm run build` ve `npm run test` geçiyor, CI yeşil

### Öğreneceklerin
NestJS istek yaşam döngüsü (middleware → guard → pipe → controller), global provider'lar (`APP_GUARD`),
`class-validator`, OWASP'tan "Security Misconfiguration" ve "Improper Input Validation", rate limiting.

### Kontrol
- Bir istek NestJS'e girdiğinde middleware, guard, pipe ve interceptor hangi sırayla çalışır?
- `whitelist: true` olmasaydı saldırgan bir DTO'ya fazladan `role: "SUPER_ADMIN"` alanı gönderse ne olurdu?

---

## Bölüm 2 — Görev #6: API anahtarları

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/6 · Branch: `feat/api-keys`

### Neden bu görev?
Biri bu özelliği yazmış ama `iam.module.ts`'te kapatmış:
`// ApiKeysController, // Temporarily disabled: API key endpoints`
Gerçek işlerde en sık karşılaşılan durum budur: **yarım kalmış, açıklaması olmayan kod.** Önce dedektif olacaksın.

### 2.1 Dedektiflik (kod değiştirmeden)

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

### 2.2 Uygula
1. Sorunları düzelt ve controller'ı aç → `fix(iam): ApiKeysController'ı tekrar etkinleştir`
2. Anahtar oluştur → o anahtarla `curl` ile korumalı bir endpoint'e istek at → çalışıyor mu?
3. Anahtarı iptal et → aynı istek 401 alıyor mu?
4. Frontend: `frontend/src/app/settings/page.tsx`'e "API anahtarları" bölümü. Gizli anahtar **sadece oluşturulduğu
   anda bir kez** gösterilmeli. Neden?

### Bitmiş sayılır
Arayüzden oluşturulan anahtarla curl isteği çalışıyor; iptal edilen anahtar 401 alıyor; veritabanında secret
düz metin olarak durmuyor. Kontrol için repo kökünde `docker compose exec postgres psql -U postgres -d communityhub`
komutunu çalıştır, `\dt` ile tabloları listele, API anahtarı tablosuna `SELECT` at. Sadece oku, hiçbir şeyi silme.

### Öğreneceklerin
Başkasının kodunu `git log`/`git blame` ile araştırmak, Passport stratejileri, JWT ile API key farkı,
gizli bilgileri hash'leyerek saklamak, scope tabanlı yetkilendirme.

### Kontrol
- JWT ile giriş ve API key ile giriş arasındaki fark ne? Hangisi ne zaman kullanılır?
- Secret neden veritabanında hash'li tutuluyor ve kullanıcıya neden bir kez gösteriliyor?

---

## Tur 2 ve Tur 3 görevleri

Her görevde aynı döngü: **oku → planla (issue'ya yorum olarak yaz) → küçük adımlarla uygula → Draft PR → review**.
Ayrıntılar issue'larda ve AI paketinde.

| Sıra | Issue | Sana not |
|---|---|---|
| 3 | [#18 Ortak hata formatı](https://github.com/rumetsasmaz/CommunityHub/issues/18) | #3'te `ValidationPipe` ile başladığın işin devamı: hatalar istemciye nasıl dönüyor? Frontend'deki etkisini de dene. |
| 4 | [#20 Bildirim handler'ları](https://github.com/rumetsasmaz/CommunityHub/issues/20) | Olay tabanlı mimariye giriş. `participant-added.handler.ts` örnek; her handler'a test. |
| 5 | [#7 Gerçek zamanlı bildirimler](https://github.com/rumetsasmaz/CommunityHub/issues/7) | #20'nin üstüne kurulur: artık oluşan bildirimleri tarayıcıya canlı taşıyacaksın. Frontend kısmında takılırsan Atacan'la eşli çalış. |
| 6 | [#23 Backend e2e testleri](https://github.com/rumetsasmaz/CommunityHub/issues/23) | En zor test işi. Yakup'un CI'ına yeni bir job ekleyeceksin; onunla konuş. |

---

## Takıldığında
1. Hata mesajını oku (5 dk). 2. AI'a tamamını ver, "önce açıkla" de. 3. 30 dk geçtiyse gruba yaz.
