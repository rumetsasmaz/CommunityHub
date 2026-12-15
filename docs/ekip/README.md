# Ekip rehberi — buradan başla

Bu fork bir öğrenme projesi. Amacımız CommunityHub'ın eksiklerini tamamlarken **gerçek bir ekipte nasıl
çalışıldığını** öğrenmek: Git, branch, Pull Request, code review, mimari, test, CI.

AI kullanıyoruz ama kuralımız tek: **anlamadığın kodu commit etme.** Her PR'da yazdığın her satırı
"bu ne, neden burada" diye anlatabilmelisin.

## Bu klasörde ne var

| Dosya | Ne zaman oku |
|---|---|
| [GIT-REHBERI.md](GIT-REHBERI.md) | İlk gün. Git'in ne olduğu, her komutun ne yaptığı, günlük akış, sorun çıkınca ne yapılır |
| [MIMARI.md](MIMARI.md) | İlk hafta. Proje nasıl çalışıyor, bir istek hangi dosyalardan geçiyor, terimler sözlüğü |
| [OGRENME-YOLU.md](OGRENME-YOLU.md) | Görevlerin için öğrenmen gereken 18 konu: kim neyi ne zaman okumalı, resmi kaynaklar, kendini test etme soruları |
| [AI-ILE-CALISMA.md](AI-ILE-CALISMA.md) | AI'ı açmadan önce. Sohbetin başına yapıştırılacak metin ve iyi prompt örnekleri |
| [kisiler/](kisiler/) | Herkesin kendi dosyası: görevleri, sırası, adım adım ne yapacağı |
| [ai-paket/](ai-paket/) | **Claude'a verilecek tek dosya.** Kurallar + mimari + o kişinin tüm görevlerinin tam metni + kişisel rehberi |

Repo kökündeki [`CLAUDE.md`](../../CLAUDE.md) AI'ın uyması gereken kuralları içerir. Claude Code onu kendisi okur.

### Claude ile çalışmaya başlamak (claude.ai)

1. `docs/ekip/ai-paket/<adın>.md` dosyasını indir (GitHub'da dosyayı aç → sağ üstte **Download raw file**) ya da klonladığın repodan al.
2. claude.ai'de **yeni sohbet** aç, dosyayı sohbete ekle.
3. Yaz: *"Ben <adın>. Şu an #<issue numarası> üzerindeyim, başlayalım."*
4. Her yeni görevde yeni sohbet aç. Dosya güncellenmiş olabilir; önce `git pull` yap ya da tekrar indir.

Claude Code kullanıyorsan buna gerek yok: repo klasöründe başlat, `CLAUDE.md`'yi kendisi okur. İlk mesajda
`docs/ekip/ai-paket/<adın>.md` dosyasını da okumasını söyle.

## Kim ne yapıyor

Herkesin 12 haftalık görev sırası belli ve issue'lar atanmış durumda. Sırayla ilerle; bir görev merge olmadan
sıradakine başlama.

| Kişi | Tur 1 (hafta 1-4) | Tur 2 (hafta 5-8) | Tur 3 (hafta 9-12) |
|---|---|---|---|
| [Atacan](kisiler/atacan.md) | #10 Isınma → #4 Kulüp ekranları | #14 Profil → #16 Toast/durumlar → #12 Toplantı detayı | #28 Mobil uyum → #27 TR/EN |
| [Yakup](kisiler/yakup.md) | #9 Isınma → #1 CI ve health → #2 Domain testleri | #22 API dokümanı → #15 Topluluk ayarları → #13 Görev filtreleri | #25 Paket güncellemeleri → #24 Frontend testleri |
| [Şuayb](kisiler/suayb.md) | #3 Güvenlik → #6 API anahtarları | #18 Hata formatı → #20 Bildirim handler'ları → #7 Canlı bildirimler | #23 Backend e2e testleri |
| [Rumet](kisiler/rumet.md) (lider) | Review + merge, #8 E-posta girişi → #5 Moderasyon (backend) | #17 Örnek veri → #19 Sayfalama → #21 Upstream PR #51 | #26 Major yükseltme planı |
| Boşta | #5'in frontend kısmı (raporla butonu, moderasyon sayfası): erken bitiren alır | | |

Görev panosu: https://github.com/users/rumetsasmaz/projects/1
Issue'lar: https://github.com/rumetsasmaz/CommunityHub/issues

## Yol haritası

İşler üç tura ayrıldı. Her tur bir GitHub milestone'u:
https://github.com/rumetsasmaz/CommunityHub/milestones

| Tur | Hafta | Odak | Issue'lar |
|---|---|---|---|
| **Tur 1: Temeller** | 1-4 | Isınma, CI, güvenlik, eksik ana ekranlar (kulüpler, bildirimler, moderasyon, API anahtarları), e-posta girişi | #1-#10 |
| **Tur 2: Eksik ekranlar ve sağlamlık** | 5-8 | Backend'i hazır olan ama ekranı olmayan özellikler (toplantı detayı, görev filtreleri, profil, topluluk ayarları), örnek veri, hata formatı, sayfalama, bildirimler, API dokümanı | #12-#22 |
| **Tur 3: Kalite ve yenileme** | 9-12 | e2e ve frontend testleri, paket güncellemeleri ve major yükseltmeler, Türkçe/İngilizce, mobil uyum | #23-#28 |

**Erken bitirirsen:** Sırandaki bir sonraki işe geç. Bütün sıran bittiyse "Boşta" satırındaki işi ya da yeni
açılacak issue'ları liderle konuş. Takvim esnek: biri yavaş kalırsa işler el değiştirebilir, bunu lider karar verir.

**Tur 2'de önce gelmesi faydalı olanlar:** #17 örnek veri (herkesin testini kolaylaştırır), #18 hata formatı
(frontend'deki hata mesajlarını düzeltir), #22 API dokümanı (frontend yazan herkes kullanır). Hepsi ilgili
kişinin sırasında Tur 2'nin başında.

## Ekip kuralları

1. **`main`'e kimse doğrudan push etmez.** Zaten engelli. Herkes kendi branch'inde çalışır.
2. **Sadece lider merge eder.** Sen PR açarsın, lider review eder, düzeltmeleri yaparsın, lider merge eder.
3. **Bir görev = bir branch = bir PR.** Branch adı issue'da yazıyor.
4. **Her gün sonunda push et**, iş bitmese bile. Bitmemiş iş için **Draft PR** aç ki ilerlemen görünsün.
5. **30 dakika takıldıysan yaz.** Grup kanalına: ne yapmaya çalıştın, ne oldu, hata mesajı ne.
6. **Gizli bilgi paylaşma.** `.env` dosyası, şifre, token ne repoya ne AI'a.
7. **Panoyu güncel tut.** Başlayınca kartı *Yapılıyor*'a, PR açınca *Review*'a taşı.

## Bir görevin yaşam döngüsü

```
Issue sana atanır
   ↓
main'i güncelle → görev branch'ini aç           (GIT-REHBERI.md §3)
   ↓
AI ile önce kodu OKU ve anlat(tır)              (AI-ILE-CALISMA.md)
   ↓
Plan çıkar → küçük adımlarla kodla → her adımda çalıştır → commit
   ↓
push → Draft PR → iş bitince "Ready for review"
   ↓
Lider review eder → yorumları düzelt → tekrar push
   ↓
Lider merge eder → main'e dön, güncelle, branch'i sil
   ↓
docs/learning/<adın>.md'ye öğrendiklerini ekle (PR'ın içinde)
```

## İlk gün kurulumu (herkes)

Gerekenler: [Git](https://git-scm.com/downloads), [Node.js 20+](https://nodejs.org/),
[Docker Desktop](https://www.docker.com/products/docker-desktop/), bir editör (VS Code), GitHub hesabı.

```powershell
git config --global user.name "Adın Soyadın"
git config --global user.email "github-e-postan@ornek.com"

git clone https://github.com/rumetsasmaz/CommunityHub.git
cd CommunityHub
Copy-Item .env.example .env
```

`.env` dosyasını aç ve `JWT_SECRET` değerine uzun rastgele bir metin yaz. Google ile giriş yapacaksanız
`GOOGLE_CLIENT_ID` ve `GOOGLE_CLIENT_SECRET` değerlerini liderden alın (grupta değil, özelden).

```powershell
docker compose up --build
```

İlk açılış birkaç dakika sürer. Sonra:

| Ne | Adres |
|---|---|
| Web uygulaması | http://localhost:3001 |
| API | http://localhost:3000/api |
| API dokümantasyonu | http://localhost:3000/api/reference |

Kapatmak için terminalde `Ctrl+C`, sonra `docker compose down`.

**Kontrol:** http://localhost:3000/api/reference açılıyorsa kurulum tamam. Açılmıyorsa terminaldeki son
20 satırı kopyalayıp gruba yaz.

### Örnek veri yükle (önerilir)

Boş bir veritabanında ekranlar da boş görünür. Tek komutla hazır kullanıcılar, bir topluluk, bir kulüp, görevler,
bir toplantı ve gönderiler oluştur. Backend açıkken, yeni bir terminalde:

```powershell
cd backend
npm run seed
```

Bilgisayarında Node yoksa aynı şeyi container'ın içinden de yapabilirsin: `docker compose exec backend npm run seed`

Sonra http://localhost:3001/login adresinden şu hesaplardan biriyle gir (şifre hepsinde `seed-sifre-123`):

| E-posta | Kim | Ne görürsün |
|---|---|---|
| `ayse@seed.test` | Topluluk ve kulüp kurucusu | Onay bekleyen başvurular, toplantı oluşturma |
| `mehmet@seed.test` | Onaylı üye, kulüp üyesi | Kendisine atanmış görev |
| `zeynep@seed.test` | Onaylı üye, kulübe başvurmuş | Bekleyen kulüp başvurusu |
| `can@seed.test` | Topluluğa başvurmuş, henüz onaylanmamış | Onay bekleme durumu |

**Moderasyon panelini denemek için** (`/dashboard/moderation`) bir hesabın global rolü `ADMIN` ya da `SUPER_ADMIN`
olmalı. Bu rolü veren bir ekran yok (bilerek: kimse kendine yetki veremesin). Yerelde Ayşe'yi süper admin yapmak için:

```powershell
docker compose exec postgres psql -U postgres -d communityhub_ekip -c "update users set roles = 'GUEST,FOUNDER,SUPER_ADMIN' where email = 'ayse@seed.test';"
```

`-d` kısmına kendi `.env` dosyandaki `DB_DATABASE` değerini yaz. Rol her istekte veritabanından okunduğu için yeniden
giriş gerekmez; sayfayı yenilemen yeterli. `ADMIN` raporları görüp çözebilir, ban koyup kaldırmak `SUPER_ADMIN` ister.

Betiği iki kez çalıştırmak güvenli: veri zaten varsa hiçbir şey yapmaz. Baştan kurmak için veritabanını sıfırla
(`docker compose down -v`, **veritabanını siler**) ve tekrar çalıştır. Betik veriyi gerçek API üzerinden oluşturduğu
için aynı zamanda API'nin baştan sona kullanım örneği: `backend/database/seeds/seed.mjs`.

## Haftalık ritim

- **Pazartesi, 15 dk:** Herkes 3 şey söyler: ne yaptım, ne yapacağım, nerede takıldım.
- **Cuma, 45 dk:** PR sunumları. Herkes kodunu ekranda açıp anlatır. AI'ın yazdığı bir parçayı satır satır açıklar.
- **4. haftanın sonu:** Birleşmiş `main` ile uçtan uca demo ve retro (ne iyi gitti, ne zor oldu, neyi değiştiririz).
