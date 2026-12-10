# Rumet (lider) — rehber

**Rolün:** Ekip lideri. PR'ları review eder ve **tek merge eden** sensin.

**Tur 1:** #8 E-posta ve şifre ile giriş → #5 Moderasyon (backend)  
**Tur 2:** #17 Örnek veri (seed) → #19 Sayfalama → #21 Upstream PR #51 incelemesi  
**Tur 3:** #26 Major sürüm yükseltme planı

**Claude ile çalışırken:** [`../ai-paket/rumet.md`](../ai-paket/rumet.md) dosyasını claude.ai'de yeni sohbete ekle. İçinde kurallar, mimari ve tüm görevlerinin tam metni var.


Liderlik de öğrenilecek bir beceri. Bu dosyanın ilk yarısı onun hakkında.

---

## Bölüm 1 — Liderin yapılacaklar listesi

### Bir kerelik
- [ ] Google ile giriş için bir OAuth istemcisi oluştur (Google Cloud Console → APIs & Services → Credentials →
      OAuth client ID → Web application). Authorized redirect URI: `http://localhost:3000/api/auth/google/callback`.
      `GOOGLE_CLIENT_ID` ve `GOOGLE_CLIENT_SECRET` değerlerini ekibe **özelden** gönder; gruba ya da repoya asla yazma.
      Bu olmadan kimse yerelde giriş yapamaz, çünkü şu an tek giriş yolu Google.
- [ ] Herkesin ilk gün kurulumu bitirdiğinden emin ol (README.md "Kontrol" adımı).
- [ ] Yakup'un #1'i merge olunca: Settings → Branches → `main` kuralı → **Require status checks to pass** → `backend`
      ve `frontend` job'larını seç.

### Her gün (10-15 dk)
- [ ] https://github.com/rumetsasmaz/CommunityHub/pulls — review bekleyen var mı?
- [ ] Panoda (https://github.com/users/rumetsasmaz/projects/1) 2 gündür kıpırdamayan kart var mı? Varsa o kişiye yaz.

### Her hafta
- [ ] Pazartesi 15 dk durum toplantısı, cuma 45 dk PR sunumları (README.md "Haftalık ritim")

---

## Bölüm 2 — Review nasıl yapılır

İyi review **soru sorar**, kodu baştan yazmaz. Amaç kişinin öğrenmesi.

### Kontrol listesi (her PR'da)
- [ ] PR şablonu dolu mu? `Closes #N` var mı? "Ne öğrendim" bölümü gerçekten onun cümleleri mi?
- [ ] Base: `rumetsasmaz/CommunityHub` ← `main`. (Upstream'e açılmış olmasın.)
- [ ] CI yeşil mi? (#1 merge olduktan sonra)
- [ ] **Files changed:** sadece görevle ilgili dosyalar mı? `.env`, `node_modules`, `dist`, `package-lock.json`'da açıklanamayan değişiklik var mı?
- [ ] Mevcut kalıplara uyuyor mu? (Command + handler, hook + apiClient; bkz. MIMARI.md §9-10)
- [ ] Yeni paket eklendiyse neden eklendiği açıklanmış mı?
- [ ] Commit'ler anlamlı mı, mesajlar Conventional Commits biçiminde mi?
- [ ] Yerelde çek ve dene (aşağıda).

### Yerelde denemek

```powershell
git fetch origin
git switch feat/clubs-frontend     # PR'ın branch'i
docker compose up --build
# dene, bitince:
git switch main
```

### Yorum örnekleri
- "Bu satırda `any` kullanmışsın, burada hangi tip gelmeli?" (soru)
- "`use-communities.ts`'te hata durumu nasıl ele alınmış, bakar mısın? Burada da aynısı lazım." (yönlendirme)
- "Bu kısım güzel olmuş, X'i Y ile çözmen iyi fikir." (övgü de review'un parçası)
- Cuma sunumu için: "Bu fonksiyonu cuma satır satır anlatır mısın?"

Değişiklik gerekiyorsa **Request changes**, tamamsa **Approve**.

---

## Bölüm 3 — Merge nasıl yapılır

1. CI yeşil, en az bir onay var (kendi PR'ların hariç), tüm yorumlar resolve edilmiş.
2. PR sayfasında "Merging is blocked — Cannot update this protected ref" yazacak. Bu normal: `main`'i sadece admin
   güncelleyebilsin diye kurduğumuz kural. **Merge without waiting for requirements to be met (bypass rules)**
   kutusunu işaretle. Bu kutu sadece sende görünür, ekip üyelerinde çıkmaz. Kutuyu 1. maddedeki kontroller
   bitmeden işaretleme; aksi halde kural bir anlam taşımaz.
3. **Squash and merge** (repo sadece buna izin veriyor). Bu, PR'daki tüm commit'leri `main`'de tek bir commit yapar.
4. Squash commit başlığını düzelt: `feat(clubs): kulüp ekranları (#12)` biçiminde, Conventional Commits.
   Açıklamadaki gereksiz satırları temizle.
5. Branch otomatik silinir, issue `Closes #N` sayesinde otomatik kapanır.
6. Gruba yaz: "#N merge oldu, herkes `git switch main` ve `git pull` yapsın. Branch'i açık olan `git merge main` yapsın."

### Merge sırası (çakışmaları azaltmak için)
1. Isınma PR'ları (#9, #10) — en hızlı
2. #1 CI — **sonraki her şeyden önce**
3. #3 Güvenlik (Şuayb, #1'den sonra `main`'i alıp çakışmayı çözmüş olmalı)
4. Gerisi hazır oldukça

### Kendi PR'ların
Kurallar senin için de geçerli: kendi branch'inde çalış, PR aç. Repo sahibi olduğun için onaysız merge edebilirsin
ama yapma: ekipten birini (tercihen Şuayb'ı) reviewer ekle. Senin kodunu okumak onlar için de öğrenme.

### Upstream'deki yenilikleri almak (ayda bir yeter)

```powershell
git remote add upstream https://github.com/HappyHackingSpace/CommunityHub.git   # ilk seferde
git fetch upstream
git switch -c chore/sync-upstream
git merge upstream/main
git push -u origin chore/sync-upstream
# → PR aç, CI'ı bekle, merge et
```

### Kim yanlışlıkla ne yaparsa
| Durum | Ne yap |
|---|---|
| Biri `.env`/şifre commit'ledi ve push etti | O şifreyi hemen değiştir (Google Console'da secret'ı yenile). Sonra dosyayı silen bir commit at. Geçmişten silmek ayrı bir iş; asıl önemli olan şifreyi değiştirmek. |
| Biri yanlış base'e (upstream'e) PR açtı | O PR'ı kapattır, bizim repoya tekrar açsın. |
| PR'da görevle ilgisiz yüzlerce satır var | Request changes: "Sadece görevle ilgili değişiklikleri bırak." `git restore --source main <dosya>` ile geri almasına yardım et. |
| Biri takıldı ve sessiz | Sorun çözme, soru sor: "Ne denedin? Hata mesajı ne diyor?" |

---

## Bölüm 4 — Görev #8: E-posta ve şifre ile giriş

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/8 · Branch: `feat/email-password-auth`
Upstream: [#36](https://github.com/HappyHackingSpace/CommunityHub/issues/36)

Projedeki en kapsamlı iş: veritabanı + backend + frontend. Bonus: bitince ekip Google hesabı olmadan da test
kullanıcılarıyla giriş yapabilecek, iki kullanıcılı testler kolaylaşacak.

### Oku ve anla
1. `backend/src/modules/iam/infrastructure/strategies/google.strategy.ts` → `presentation/controllers/auth.controller.ts`
   (`google/callback` ne döndürüyor, token nasıl üretiliyor?) → `frontend/src/app/auth/callback/page.tsx` →
   `frontend/src/auth.ts` (next-auth ayarı). Akışı kâğıda çiz.
2. `iam/domain/entities/user.entity.ts`, `infrastructure/persistence/typeorm/entities/user.orm-entity.ts`, `mappers/user.mapper.ts`
3. `iam/application/commands/register-user/` — var olan kayıt komutu ne yapıyor?
4. [MIMARI.md](../MIMARI.md) §8: migration'lar.

### Plan
1. User'a `passwordHash` (nullable — Google kullanıcılarında boş) → domain + ORM entity + mapper
2. Migration: `npm run migration:generate -- database/migrations/AddPasswordHashToUser` → **dosyayı oku** → `npm run migration:run`
3. `RegisterWithEmailCommand` + handler (bcrypt ile hash), `LoginWithEmailCommand` + handler (karşılaştır, JWT üret;
   Google akışındaki JWT üretimini yeniden kullan)
4. DTO'lar: e-posta biçimi, şifre en az 8 karakter (`class-validator`)
5. `POST /api/auth/register`, `POST /api/auth/login` → `@Public()`
6. Frontend: next-auth Credentials provider + giriş/kayıt formu
7. Testler: handler'lar için birim test (repository'yi mock'la)

### Bitmiş sayılır
Formdan kayıt, çıkış, tekrar giriş; yanlış şifre anlamlı hata; veritabanında şifre düz metin değil; Google girişi
hâlâ çalışıyor.

---

## Bölüm 5 — Görev #5: Moderasyon (backend kısmı)

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/5 · Branch: `feat/moderation-backend`

Bu görevin backend kısmı sende; frontend kısmı (raporla butonu, `/dashboard/moderation` sayfası) ikinci turda
Atacan'a ya da Yakup'a verilebilir. Backend'i bitirince issue'ya frontend için gerekli endpoint'leri yaz.

### Oku
- `security-moderation/presentation/controllers/moderation.controller.ts`: guard'lar `JwtAuthGuard, TenantContextCompleteGuard,
  TenantAccessGuard, RolesGuard`; rapor listesi `ADMIN`/`SUPER_ADMIN`, ban sadece `SUPER_ADMIN`.
- `application/commands/ban-user/` — unban için örnek kalıp.

### Yapılacak
1. `UnbanUserCommand` + handler + `POST /api/security-moderation/users/:userId/unban`
2. Banlı kullanıcıları listeleyen query (frontend paneli için)
3. Domain'de "zaten banlı değilse unban edilemez" gibi kuralları entity'de tut; test yaz.

---

## Bölüm 5b — Tur 2 ve Tur 3 görevlerin

| Sıra | Issue | Not |
|---|---|---|
| 3 | [#17 Örnek veri (seed)](https://github.com/rumetsasmaz/CommunityHub/issues/17) | Tur 2'nin **ilk** işi olsun: herkesin testini hızlandırır. #8 bittiyse seed kullanıcıları şifreyle girebilsin. |
| 4 | [#19 Sayfalama](https://github.com/rumetsasmaz/CommunityHub/issues/19) | Cevap şekli değişeceği için frontend'i de birlikte güncelle; Atacan/Yakup'un açık PR'larını etkileyebilir, merge zamanını ona göre seç. |
| 5 | [#21 Upstream PR #51](https://github.com/rumetsasmaz/CommunityHub/issues/21) | Başkasının PR'ını review etme alıştırması; ekibe örnek olur. |
| 6 | [#26 Major yükseltme planı](https://github.com/rumetsasmaz/CommunityHub/issues/26) | Önce sadece plan (`docs/upgrade-plan.md`). Yükseltmeyi Tur 3'ün sonuna, diğer PR'lar merge olduktan sonraya bırak. |

**Boşta kalan iş:** #5'in frontend kısmı (raporla butonu, `/dashboard/moderation` sayfası). Backend'i bitirince issue'ya endpoint'leri yaz;
erken biten kim olursa (muhtemelen Atacan ya da Yakup) ona ver.

---

## Bölüm 6 — Liderin kontrol soruları
- Bir PR'ı ne zaman reddedersin, ne zaman küçük notlarla onaylarsın?
- Squash merge ile normal merge arasındaki fark ne, biz neden squash kullanıyoruz?
- İki PR aynı dosyaya dokunuyorsa hangisini önce merge edersin, diğerine ne söylersin?
