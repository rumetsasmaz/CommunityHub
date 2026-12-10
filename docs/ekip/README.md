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
| [AI-ILE-CALISMA.md](AI-ILE-CALISMA.md) | AI'ı açmadan önce. Sohbetin başına yapıştırılacak metin ve iyi prompt örnekleri |
| [kisiler/](kisiler/) | Herkesin kendi dosyası: görevleri, sırası, adım adım ne yapacağı |

Repo kökündeki [`CLAUDE.md`](../../CLAUDE.md) AI'ın uyması gereken kuralları içerir. Claude Code onu kendisi okur.

## Kim ne yapıyor

| Kişi | Rehberi | Görevler (sırayla) |
|---|---|---|
| Atacan | [kisiler/atacan.md](kisiler/atacan.md) | #10 Isınma PR'ı → #4 Kulüp ekranları |
| Yakup | [kisiler/yakup.md](kisiler/yakup.md) | #9 Isınma PR'ı → #1 CI ve health → #2 Domain testleri |
| Şuayb | [kisiler/suayb.md](kisiler/suayb.md) | #3 Güvenlik → #6 API anahtarları |
| Rumet (lider) | [kisiler/rumet.md](kisiler/rumet.md) | Review + merge, #8 E-posta girişi, #5 Moderasyon |
| Sonraki tur | — | #7 Gerçek zamanlı bildirimler |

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

**Yeni bir iş almak:** Elindeki görev merge olunca kendi turundaki ya da bir sonraki turdaki atanmamış bir issue'yu seç,
issue'ya "Bunu alıyorum" yaz ve lider seni atayana kadar bekle. Her seferinde bir görev: elinde açık bir PR varken
yenisine başlama. Kolay → Orta → Zor sırasıyla ilerle.

**İlk önce yapılması faydalı olanlar:** #17 örnek veri (herkesin testini kolaylaştırır), #18 hata formatı
(frontend'deki hata mesajlarını düzeltir), #22 API dokümanı (frontend yazan herkes kullanır).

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

## Haftalık ritim

- **Pazartesi, 15 dk:** Herkes 3 şey söyler: ne yaptım, ne yapacağım, nerede takıldım.
- **Cuma, 45 dk:** PR sunumları. Herkes kodunu ekranda açıp anlatır. AI'ın yazdığı bir parçayı satır satır açıklar.
- **4. haftanın sonu:** Birleşmiş `main` ile uçtan uca demo ve retro (ne iyi gitti, ne zor oldu, neyi değiştiririz).
