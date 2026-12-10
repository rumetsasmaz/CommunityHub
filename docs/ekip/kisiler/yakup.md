# Yakup — görev rehberi

**Tur 1:** #9 Isınma PR'ı → #1 CI ve health → #2 Domain testleri  
**Tur 2:** #22 API dokümanı → #15 Topluluk ayarları → #13 Görev filtreleri ve etiketler  
**Tur 3:** #25 Paket güncellemeleri → #24 Frontend testleri

**Claude ile çalışırken:** [`../ai-paket/yakup.md`](../ai-paket/yakup.md) dosyasını claude.ai'de yeni sohbete ekle. İçinde kurallar, mimari ve tüm görevlerinin tam metni var.

**Alanın:** Git/GitHub otomasyonu ve backend testleri
**Review eden ve merge eden:** Rumet

Bu dosya senin yol haritan. Adımları sırayla takip et; her bölümün sonundaki "kontrol" sorularına cevap
veremiyorsan bir sonrakine geçme, sor.

Önce şunları oku: [../README.md](../README.md) → [../GIT-REHBERI.md](../GIT-REHBERI.md) §1-5 →
[../AI-ILE-CALISMA.md](../AI-ILE-CALISMA.md) §1-2.

> **Önemli:** #1 ekibin ilk merge edilecek işi. Şuayb'ın #3 görevi seninle aynı dosyalara dokunuyor ve
> senin işin merge olunca başlayabilecek. O yüzden #1'i küçük tut ve erken bitir.

---

## Bölüm 0 — Kurulum (1. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu"nu yap.
2. http://localhost:3001 ve http://localhost:3000/api/reference açılıyor mu?

**Kontrol:** `git remote -v` ne yazıyor? `docker compose up` kaç servis başlatıyor, her biri ne?

---

## Bölüm 1 — Görev #9: Isınma PR'ı

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/9 · Branch: `docs/learning-yakup`

Kod yok. Issue'daki adımları takip et: projeyi AI ile oku, `docs/learning/yakup.md` dosyasına öğrendiğin
3 şeyi yaz, PR aç, review al, merge olsun. [MIMARI.md](../MIMARI.md) §1-4'ü de oku.

**Kontrol:**
- `git add` ile `git commit` arasındaki fark ne?
- `git push -u origin <branch>` komutundaki `-u` ne işe yarıyor?

---

## Bölüm 2 — Görev #1: CI ve health endpoint

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/1 · Branch: `ci/pr-checks`

### Neden bu görev?
Şu an biri bozuk kod içeren bir PR açsa kimse fark etmeyebilir. **CI (Continuous Integration)**, her PR açıldığında
GitHub'ın kodu kendi bilgisayarında derleyip testleri çalıştırması demek. Kırmızı ✗ = bir şey bozuk, merge etme.
Bu görevden sonra ekibin her PR'ı senin yazdığın kontrolden geçecek.

### 2.1 Önce oku ve anla

1. [GitHub Actions'a giriş](https://docs.github.com/en/actions/writing-workflows/quickstart) sayfasını oku (15 dk).
2. `.github/workflows/` klasörü forkta boş; eski deploy workflow'unu sildik. Onun `test` job'u iyi bir örnek,
   upstream'de duruyor:
   https://github.com/HappyHackingSpace/CommunityHub/blob/main/.github/workflows/backend-deploy.yml
3. `backend/package.json` ve `frontend/package.json` içindeki `scripts` bölümü: hangi komut ne yapıyor?
4. `backend/src/app.controller.ts` — en basit NestJS controller.
5. `docker-compose.yml` — `backend` servisi ve `postgres` servisindeki `healthcheck` örneği.

AI'a örnek mesaj:
> GitHub Actions'ta bir workflow dosyasının yapısını anlat: `on`, `jobs`, `runs-on`, `steps`, `uses`, `run` ne demek?
> Bir Node.js projesi için `npm ci` ile `npm install` arasındaki fark ne?

**Kontrol:**
- `on: pull_request` ne zaman tetiklenir?
- Backend `npm run lint` komutu dosyaları değiştirir mi? (İpucu: `package.json`'da `--fix` var.)
  CI'da dosya değiştiren bir komut çalıştırmak neden anlamsız?

### 2.2 Planla

1. `.github/workflows/ci.yml` — iki job: `backend` ve `frontend`
   - backend: checkout → Node 20 → `npm ci` → `npm run build` → `npm run test`
   - frontend: checkout → Node 20 → `npm ci` → `npm run lint` → `npm run build`
   - Her job'da `working-directory` ile doğru klasöre geç; `cache-dependency-path` ile npm önbelleği.
2. Backend lint: mevcut kod lint hatası veriyorsa CI'a şimdilik koyma, issue'ya not düş (ayrı bir iş).
3. `GET /api/health` — `{ status: 'ok', db: 'up' }` döner. Veritabanı kontrolü için TypeORM `DataSource` ile
   `SELECT 1`. Ayrı bir paket (`@nestjs/terminus`) gerekirse önce Rumet'e sor.
4. `docker-compose.yml` → backend servisine `healthcheck` (postgres servisindeki örneğe bak).

### 2.3 Uygula

| Adım | Commit mesajı örneği | Nasıl denersin |
|---|---|---|
| CI dosyası | `ci: PR'larda backend ve frontend kontrolü ekle` | Push et → Draft PR aç → **Checks** sekmesi |
| CI'ı kasten kır | (commit'leme) | Bir dosyaya bilerek tip hatası koy, push et, kırmızıyı gör, geri al |
| Health | `feat(api): /api/health endpoint'ini ekle` | `curl http://localhost:3000/api/health` |
| Healthcheck | `chore(docker): backend servisine healthcheck ekle` | `docker compose ps` → `healthy` yazmalı |

**Kendin yaz:** Health controller'ı (10-15 satır) AI'sız yazmayı dene, sonra review ettir.

### Bitmiş sayılır
- PR'ın **Checks** sekmesinde iki job da yeşil.
- Bilerek bozulan bir commit'te kırmızı olduğunu gördün (PR açıklamasına ekran görüntüsü koy).
- `/api/health` 200 dönüyor, `docker compose ps`'te backend `healthy`.

### Öğreneceklerin
CI kavramı, GitHub Actions YAML, `npm ci`, NestJS controller ve decorator'lar, Docker healthcheck.

### Kontrol (cuma toplantısında anlatacaksın)
- Bir PR açıldığında GitHub'da tam olarak ne oluyor, adım adım?
- `@Controller('health')` + `@Get()` neden `/api/health` adresine denk geliyor? (`/api` nereden?)
- Health endpoint'ine `@Public()` gerekiyor mu? Neden?

---

## Bölüm 3 — Görev #2: Domain testleri

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/2 · Branch: `test/domain-tests`

### Neden bu görev?
Test yazmak bir kodu anlamanın en iyi yolu: bir kuralı test etmek için önce o kuralı bulman gerekir.
Şu an tüm projede 5 test dosyası var ve hepsi `communities` modülünde.

### 3.1 Önce oku

1. Örnekler:
   - `backend/src/modules/communities/domain/value-objects/community-name.vo.spec.ts`
   - `backend/src/modules/communities/domain/entities/community.entity.spec.ts`
2. Test edeceğin dosyalar:
   - `backend/src/modules/tasks/domain/value-objects/` → `task-title`, `task-description`, `task-priority`, `tag-name`, `comment-content`
   - `backend/src/modules/tasks/domain/entities/task.entity.ts`
   - `backend/src/modules/meetings/domain/value-objects/` → `meeting-title`, `meeting-duration`, `recurrence-rule`
3. [MIMARI.md](../MIMARI.md) §3 ve §4 adım 8-9: entity ve value object nedir?

AI'a örnek mesaj:
> `task-title.vo.ts` dosyası aşağıda. Bu value object hangi kuralları koruyor? Her kural için bir test senaryosu
> listele (geçerli giriş, sınır değer, geçersiz giriş). Test kodunu yazma, ben yazacağım. [dosya]

### 3.2 Uygula

Kolaydan zora: önce value object'ler, sonra `task.entity.ts`.

- Her dosya için bir `.spec.ts`, test ettiği dosyanın yanında.
- Her dosya ayrı commit: `test(tasks): TaskTitle value object testleri`
- İlk iki test dosyasını **kendin** yaz, AI sadece review etsin. Sonrakilerde AI'dan yardım alabilirsin.
- Her commit'ten önce: `cd backend` → `npm run test`

Test yazarken bir hata bulursan (kod beklenmedik bir şey yapıyorsa) **düzeltme**: testi `it.skip` ile işaretle,
yeni bir issue aç ve PR açıklamasına yaz. Bu da değerli bir sonuç.

### Bitmiş sayılır
`npm run test` geçiyor. `npm run test:cov` çıktısında `tasks/domain` ve `meetings/domain/value-objects`
dosyaları görünüyor ve kapsanıyor.

### Öğreneceklerin
Jest (`describe`, `it`, `expect`, `toThrow`), birim test, sınır değer testi, DDD'de entity vs value object.

### Kontrol
- Bir value object neden "geçersiz" bir değerle oluşturulamıyor ve bu neden iyi bir şey?
- `npm run test:cov` çıktısındaki % değerleri ne anlama geliyor?

---

## Tur 2 ve Tur 3 görevleri

Tur 1'deki gibi her görevde aynı döngü: **oku → planla (issue'ya yorum olarak yaz) → küçük adımlarla uygula → Draft PR → review**.
Ayrıntılar issue'larda ve AI paketinde.

| Sıra | Issue | Sana not |
|---|---|---|
| 4 | [#22 API dokümanı](https://github.com/rumetsasmaz/CommunityHub/issues/22) | Bütün backend modüllerini gezeceksin; mimariyi oturtmanın en iyi yolu. Modül modül commit. |
| 5 | [#15 Topluluk ayarları](https://github.com/rumetsasmaz/CommunityHub/issues/15) | İlk frontend işin. `create-community/page.tsx` formunu örnek al. |
| 6 | [#13 Görev filtreleri ve etiketler](https://github.com/rumetsasmaz/CommunityHub/issues/13) | Orta zorlukta. #22'de yazdığın API dokümanı burada işine yarayacak. Dosya yükleme kısmını en sona bırak. |
| 7 | [#25 Paket güncellemeleri](https://github.com/rumetsasmaz/CommunityHub/issues/25) | Senin kurduğun CI burada kalkanın olacak: her güncellemeden sonra yeşil kalmalı. |
| 8 | [#24 Frontend testleri](https://github.com/rumetsasmaz/CommunityHub/issues/24) | #2'de backend testi yazmıştın; aynı fikir frontend'de. Yeni paketler için Rumet'in onayını al. |

---

## Takıldığında
1. Hata mesajını oku (5 dk). 2. AI'a tamamını ver, "önce açıkla" de. 3. 30 dk geçtiyse gruba yaz.
