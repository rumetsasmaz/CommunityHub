# Atacan — görev rehberi

**Tur 1:** #10 Isınma PR'ı → #4 Kulüp ekranları  
**Tur 2:** #14 Profil sayfası → #16 Toast ve durumlar → #12 Toplantı detayı  
**Tur 3:** #28 Mobil uyum → #27 Türkçe/İngilizce

**Claude ile çalışırken:** [`../ai-paket/atacan.md`](../ai-paket/atacan.md) dosyasını claude.ai'de yeni sohbete ekle. İçinde kurallar, mimari ve tüm görevlerinin tam metni var.

**Alanın:** Frontend (Next.js + React)
**Review eden ve merge eden:** Rumet

Bu dosya senin yol haritan. Adımları sırayla takip et; her bölümün sonundaki "kontrol" sorularına cevap
veremiyorsan bir sonrakine geçme, sor.

Önce şunları oku: [../README.md](../README.md) → [../GIT-REHBERI.md](../GIT-REHBERI.md) §1-5 →
[../AI-ILE-CALISMA.md](../AI-ILE-CALISMA.md) §1-2.

---

## Bölüm 0 — Kurulum (1. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu"nu yap.
2. http://localhost:3001 ve http://localhost:3000/api/reference açılıyor mu? Açılıyorsa grupta söyle.
3. VS Code'da projeyi aç: `code .`

**Kontrol:** `git remote -v` ne yazıyor? `docker compose up` ne başlatıyor (kaç servis)?

---

## Bölüm 1 — Görev #10: Isınma PR'ı

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/10

**Amaç:** Kod yazmadan Git ve GitHub akışını baştan sona bir kez yaşamak. Issue'daki adımları takip et.
Ek ipuçları:

- Branch adın: `docs/learning-atacan`
- AI'a projeyi okuturken başlangıç metnini ([AI-ILE-CALISMA.md §2](../AI-ILE-CALISMA.md)) kullan.
- [MIMARI.md](../MIMARI.md) §1-4'ü de oku; notuna oradan öğrendiklerini de yazabilirsin.
- PR açarken base'in `rumetsasmaz/CommunityHub` → `main` olduğuna dikkat et.
- Rumet yorum yazınca düzeltip tekrar push et. Bu, gerçek bir review döngüsü.

**Öğreneceklerin:** clone, branch, commit, push, PR, review, merge.

**Kontrol (cuma toplantısında anlatacaksın):**
- `git add` ile `git commit` arasındaki fark ne?
- PR'ın merge edildiğinde senin bilgisayarındaki `main` neden otomatik güncellenmiyor?

---

## Bölüm 2 — Görev #4: Kulüp ekranları

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/4 · Branch: `feat/clubs-frontend`

### Neden bu görev?
Backend'de kulüp sistemi hazır ama kullanıcı bunu hiçbir yerden göremiyor. Sen backend'e dokunmadan, hazır
API'yi kullanan ekranlar yazacaksın. Projede çok benzer bir örnek var (topluluklar), onun kalıbını izleyeceksin.

### 2.1 Önce oku ve anla (kod yok, ~1 gün)

Sırayla aç ve AI'a anlattır:

1. `frontend/src/lib/api-client.ts` — istekler nasıl gidiyor? Token ve `X-Tenant-Id` nereden geliyor?
2. `frontend/src/hooks/use-communities.ts` — hook ne döndürüyor? `isLoading`, `error` neden var?
3. `frontend/src/app/dashboard/members/page.tsx` — sayfa hook'u nasıl kullanıyor?
4. `frontend/src/components/layout/left-sidebar.tsx` — menü linkleri nasıl tanımlanmış?
5. `backend/src/modules/clubs/presentation/controllers/clubs.controller.ts` — hangi endpoint'ler var?
6. http://localhost:3000/api/reference → `clubs` bölümü: her endpoint ne istiyor, ne döndürüyor?

AI'a örnek mesaj:
> `use-communities.ts` dosyası aşağıda. Bu hook'u satır satır anlat: `useState`, `useEffect` neden kullanılmış,
> `"use client"` ne demek, hata olursa ne oluyor? [dosya içeriği]

**Kontrol:**
- `useEffect` içindeki kod ne zaman çalışır?
- Kulüp endpoint'leri `X-Tenant-Id` istiyor mu? (İpucu: controller'daki `@UseGuards(...)` satırında `TenantContextCompleteGuard` var.)
  Yani kulüp ekranları bir topluluk seçiliyken çalışır.

### 2.2 Planla (kod yok)

Bu planı AI ile birlikte netleştir, sonra issue'ya yorum olarak yaz ki Rumet görsün:

1. `frontend/src/hooks/use-clubs.ts` — listeleme + oluşturma
2. `frontend/src/app/dashboard/clubs/page.tsx` — liste ve "Kulüp oluştur" butonu/formu
3. `frontend/src/app/dashboard/clubs/[clubId]/page.tsx` — detay: bilgiler, üyeler, duyurular, "Katıl" butonu
4. Hook'a: başvur, üyeleri getir, duyuruları getir, duyuru oluştur
5. Lider için: bekleyen başvurular listesi + onay butonu
6. Sol menüye "Kulüpler" linki

### 2.3 Uygula — her madde ayrı commit

Her adımda: AI'a sadece o adımı yaptır → tarayıcıda aç ve dene → `git add -p` → commit.

| Adım | Commit mesajı örneği | Nasıl denersin |
|---|---|---|
| 1 | `feat(clubs): use-clubs hook'unu ekle` | Sayfada `console.log` ile veriyi gör, sonra log'u sil |
| 2 | `feat(clubs): kulüp listesi sayfasını ekle` | `/dashboard/clubs` aç |
| 3 | `feat(clubs): kulüp detay sayfasını ekle` | Bir kulübe tıkla |
| 4-5 | `feat(clubs): üyelik başvurusu ve onayı` | İki farklı kullanıcıyla dene (bkz. aşağı) |
| 6 | `feat(clubs): sol menüye kulüpler linki` | Menüden git |

**İki kullanıcıyla deneme:** Bir normal pencere + bir gizli pencere aç, iki farklı Google hesabıyla gir.
Biri kulüp oluştursun, diğeri başvursun, ilki onaylasın.

**Kendin yaz:** 6. adımı (menü linki) AI'sız yaz. Sonra AI'a review ettir.

Her gün sonunda `git push`. İlk push'tan sonra **Draft PR** aç (`Closes #4`).

### 2.4 Bitirmeden önce

```powershell
cd frontend
npm run lint
npm run build
```

İkisi de hatasız bitmeli. Sonra PR'ı **Ready for review** yap.

### Bitmiş sayılır
Kullanıcı A kulüp oluşturur, B başvurur, A onaylar ve duyuru yazar, B duyuruyu görür. Hepsi arayüzden.

### Öğreneceklerin
Next.js App Router ve dinamik route (`[clubId]`), React state/effect, custom hook, REST API kullanmak,
API dokümantasyonu okumak, bir özelliği küçük commit'lere bölmek.

### Kontrol (cuma toplantısında anlatacaksın)
- `app/dashboard/clubs/[clubId]/page.tsx` dosyasında `clubId` değerini nereden alıyorsun?
- "Katıl" butonuna basınca hangi dosyalardan hangi sırayla geçiliyor (frontend → backend → veritabanı)?
- Hook yazmak yerine `apiClient`'ı doğrudan sayfada çağırsaydık ne kaybederdik?

---

## Tur 2 ve Tur 3 görevleri

Tur 1'deki gibi her görevde aynı döngü: **oku → planla (issue'ya yorum olarak yaz) → küçük adımlarla uygula → Draft PR → review**.
Ayrıntılar issue'larda ve AI paketinde.

| Sıra | Issue | Sana not |
|---|---|---|
| 3 | [#14 Profil sayfası](https://github.com/rumetsasmaz/CommunityHub/issues/14) | #4'te öğrendiğin dinamik route'un aynısı. Kısa sürmeli; hızını burada göreceksin. |
| 4 | [#16 Toast ve durumlar](https://github.com/rumetsasmaz/CommunityHub/issues/16) | İlk kez **yeni paket** ekleyeceksin: önce issue'ya hangi paketi neden seçtiğini yaz, Rumet onaylasın. |
| 5 | [#12 Toplantı detayı](https://github.com/rumetsasmaz/CommunityHub/issues/12) | Büyük iş. `calendar/page.tsx` 921 satır; önce onu parçalara ayırma planı çıkar. PR'ı ikiye bölebilirsin (önce taşıma, sonra yeni özellikler). |
| 6 | [#28 Mobil uyum](https://github.com/rumetsasmaz/CommunityHub/issues/28) | Artık bütün sayfaları tanıyorsun. Önce sorunları ekran görüntüsüyle listele, sonra düzelt. |
| 7 | [#27 Türkçe/İngilizce](https://github.com/rumetsasmaz/CommunityHub/issues/27) | Paket seçimi yine Rumet onayıyla. Önce sadece dashboard; çalışınca diğer sayfalar. |

---

## Takıldığında

1. Hata mesajını oku, hangi dosya/satır olduğuna bak (5 dk).
2. AI'a hatanın tamamını ver ve "önce açıkla" de.
3. 30 dakikayı geçtiyse gruba yaz: ne yapıyordun, ne oldu, hata mesajı, `git status` çıktısı.
