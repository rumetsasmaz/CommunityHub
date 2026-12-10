# Yakup — Claude çalışma paketi

> **Nasıl kullanılır:** claude.ai'de yeni bir sohbet aç, bu dosyayı sohbete **ekle** (ya da tamamını yapıştır) ve şunu yaz: *"Ben Yakup. Şu an #<issue numarası> üzerindeyim, başlayalım."* Her yeni görevde yeni sohbet aç ve dosyayı tekrar ekle. Bu dosya her şeyi içerir; başka dosya yüklemene gerek yok. Claude bir dosyanın içeriğini isterse o dosyayı aç ve yapıştır.

Bu dosya otomatik üretilir (`docs/ekip/ai-paket/`). Görev metinleri GitHub issue'larının kopyasıdır; elle düzenleme.

---

## 1. Claude için talimatlar

Bu bölüm sana, Claude. Karşındaki kişi **Yakup** (GitHub: `yakupturhan0`), CommunityHub projesinde çalışan bir öğrenme ekibinin üyesi.
Alanı: Git/GitHub otomasyonu, testler, frontend.
Seviyesi: Git'e ve proje geliştirmeye yeni başlıyor. Her kavramı ilk geçtiği yerde basitçe açıkla, Git komutlarını tek tek ne yaptıklarıyla birlikte ver.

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
6. Görev bitince PR şablonundaki "Ne öğrendim" bölümünü ve `docs/learning/yakup.md` notunu **kullanıcının kendi cümleleriyle** yazmasına
   soru sorarak yardım et; sen yazma.
7. İlk mesajında kısa tut: kendini tanıt, görev numarasını teyit et, ilk adım olarak hangi dosyaları okuyacağınızı söyle.

## 2. Görev sırası

| Tur | Sıra | Issue | Başlık |
|---|---|---|---|
| 1 | 1 | [#9](https://github.com/rumetsasmaz/CommunityHub/issues/9) | Görev 0: Isınma PR'ı (Yakup) |
| 1 | 2 | [#1](https://github.com/rumetsasmaz/CommunityHub/issues/1) | Görev 1: PR'larda otomatik kontrol (CI) ve health endpoint |
| 1 | 3 | [#2](https://github.com/rumetsasmaz/CommunityHub/issues/2) | Görev 2: Tasks ve meetings domain testleri |
| 2 | 4 | [#22](https://github.com/rumetsasmaz/CommunityHub/issues/22) | API dokümantasyonunu tamamla (Swagger/Scalar) |
| 2 | 5 | [#15](https://github.com/rumetsasmaz/CommunityHub/issues/15) | Topluluk detay ve ayarlar sayfası |
| 2 | 6 | [#13](https://github.com/rumetsasmaz/CommunityHub/issues/13) | Görevler: filtreler, arama, etiketler ve ek dosyalar |
| 3 | 7 | [#25](https://github.com/rumetsasmaz/CommunityHub/issues/25) | Bağımlılıkları güncelle (minor ve patch sürümler) |
| 3 | 8 | [#24](https://github.com/rumetsasmaz/CommunityHub/issues/24) | Frontend test altyapısı ve ilk testler |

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

#### #9 — Görev 0: Isınma PR'ı (Yakup)

Link: https://github.com/rumetsasmaz/CommunityHub/issues/9

**Zorluk:** Kolay · **Kod yok** · Bu görevde amaç Git ve GitHub akışını bir kez baştan sona yaşamak.

##### Adımlar
1. Forku klonla:
   ```bash
   git clone https://github.com/rumetsasmaz/CommunityHub.git
   cd CommunityHub
   ```
2. Kendi branch'ini aç:
   ```bash
   git switch -c docs/learning-yakup
   ```
3. Projeyi AI ile oku. Örnek mesaj:
   > Bu repo bir monorepo. backend/ ve frontend/ klasörlerini incele ve bana projenin ne yaptığını, backend'in hangi modüllerden oluştuğunu ve bir modülün içindeki domain / application / infrastructure / presentation klasörlerinin ne işe yaradığını basitçe anlat.
4. `docs/learning/yakup.md` dosyasını oluştur ve kendi cümlelerinle yaz:
   - Proje ne yapıyor? (2-3 cümle)
   - Öğrendiğin 3 şey
   - Anlamadığın 1 şey (soru olarak)
5. Commit at ve push et:
   ```bash
   git add docs/learning/yakup.md
   git commit -m "docs(learning): yakup öğrenme notları"
   git push -u origin docs/learning-yakup
   ```
6. GitHub'da çıkan **Compare & pull request** butonuyla PR aç. Şablonu doldur, `Closes #9` yaz.
7. Review'da gelen yorumu düzelt: dosyayı değiştir, yeniden commit + push. PR kendiliğinden güncellenir.
8. Merge olunca:
   ```bash
   git switch main
   git pull
   ```

##### Bitmiş sayılır
PR merge edildi ve sen bu adımları bir kâğıda bakmadan anlatabiliyorsun.

##### Öğrenilecekler
clone, branch, commit, push, pull request, review, merge


#### #1 — Görev 1: PR'larda otomatik kontrol (CI) ve health endpoint

Link: https://github.com/rumetsasmaz/CommunityHub/issues/1

**Branch:** `ci/pr-checks` · **Zorluk:** Kolay · Upstream: HappyHackingSpace/CommunityHub#40

Şu an PR açılınca hiçbir kontrol çalışmıyor. Bu iş ekibin geri kalanını korur, ilk merge edilecek iş bu.

##### Yapılacaklar
- [ ] `.github/workflows/ci.yml`: PR'da backend ve frontend için ayrı job (`npm ci`, `npm run lint`, `npm run build`, backend'de `npm run test`)
- [ ] `GET /api/health`: uygulama ve veritabanı ayakta mı (`@nestjs/terminus` ya da basit controller)
- [ ] `docker-compose.yml`'de backend servisine bu endpoint ile `healthcheck`

##### Bitmiş sayılır
- Bilerek hatalı commit atılan PR'da CI kırmızı, düzeltince yeşil
- `curl localhost:3000/api/health` → 200

##### Öğrenilecekler
GitHub Actions, CI, Docker healthcheck, NestJS controller

##### İlk prompt
> Bu monorepo'da `.github/workflows` klasörünü ve backend/frontend `package.json` scriptlerini oku. Her PR'da çalışacak bir CI workflow'u için plan çıkar, adımları bana açıkla.


#### #2 — Görev 2: Tasks ve meetings domain testleri

Link: https://github.com/rumetsasmaz/CommunityHub/issues/2

**Branch:** `test/domain-tests` · **Zorluk:** Kolay

Tüm projede 5 test dosyası var, hepsi `communities` modülünde. `tasks` ve `meetings` domain katmanı hiç test edilmiyor. Projeyi tanımak için en iyi başlangıç görevi.

##### Yapılacaklar
- [ ] Örnek kalıp: `backend/src/modules/communities/domain/entities/community.entity.spec.ts` ve `value-objects/community-name.vo.spec.ts`
- [ ] `tasks/domain/entities` ve `tasks/domain/value-objects` için `.spec.ts`
- [ ] `meetings/domain/value-objects` (`meeting-title`, `meeting-duration`, `recurrence-rule`) için testler
- [ ] Bulduğun hataları düzeltme, ayrı issue aç

##### Bitmiş sayılır
`npm run test` geçiyor, `npm run test:cov` çıktısında iki modülün domain klasörü kapsanıyor.

##### Öğrenilecekler
Jest, birim test, DDD'de entity ve value object farkı

##### İlk prompt
> `backend/src/modules/tasks/domain` klasörünü oku. Her entity ve value object'in hangi kuralları koruduğunu listele. Test yazmadan önce bana hangi durumları test etmemiz gerektiğini sor.



### Tur 2: Eksik ekranlar ve sağlamlık (hafta 5-8)

#### #22 — API dokümantasyonunu tamamla (Swagger/Scalar)

Link: https://github.com/rumetsasmaz/CommunityHub/issues/22

**Branch:** `docs/api-reference` · **Zorluk:** Kolay

##### Neden
64 DTO'nun sadece ~25'inde `@ApiProperty` var; `/api/reference` sayfasında birçok endpoint'in ne beklediği görünmüyor. Frontend yazan herkes buna bakıyor.

##### Yapılacaklar
- [ ] Her DTO alanına `@ApiProperty` (açıklama + örnek değer)
- [ ] Controller'lara `@ApiTags`, endpoint'lere `@ApiOperation` ve olası cevaplar için `@ApiResponse`
- [ ] Modül modül ilerle, her modül ayrı commit

##### Bitmiş sayılır
`/api/reference`'ta her endpoint'in istek ve cevap şekli örnekleriyle görünüyor.

##### Öğrenilecekler
OpenAPI/Swagger, DTO'ların rolü, tüm modüllerin yüzeyini tanımak (yeni başlayan için mükemmel tur).

##### İlk prompt
> `communities/application/dto/create-community.dto.ts`'te hangi decorator'lar var, her biri ne işe yarıyor? `@ApiProperty` eksik olan DTO'ları listele.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #15 — Topluluk detay ve ayarlar sayfası

Link: https://github.com/rumetsasmaz/CommunityHub/issues/15

**Branch:** `feat/community-settings` · **Zorluk:** Kolay

##### Neden
Topluluk oluşturulduktan sonra adı, açıklaması, logosu düzenlenemiyor. `GET /communities/:id` ve `PUT /communities/:id` hazır ama kullanılmıyor.

##### Yapılacaklar
- [ ] Topluluk detay görünümü: bilgiler + istatistikler (`GET /communities/:id/stats` zaten kullanılıyor mu kontrol et)
- [ ] Kurucu/admin için ayarlar formu: `PUT /communities/:id`
- [ ] Yetkisi olmayan kullanıcı ayarlar formunu görmesin

##### Bitmiş sayılır
Kurucu topluluğun adını ve açıklamasını değiştirebiliyor; normal üye ayarları göremiyor.

##### Öğrenilecekler
Formlar ve doğrulama, kullanıcı rolüne göre arayüz.

##### İlk prompt
> `frontend/src/app/create-community/page.tsx` formunu anlat. Aynı formu düzenleme için nasıl yeniden kullanabiliriz?

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #13 — Görevler: filtreler, arama, etiketler ve ek dosyalar

Link: https://github.com/rumetsasmaz/CommunityHub/issues/13

**Branch:** `feat/tasks-filters-tags` · **Zorluk:** Orta

##### Neden
Görev backend'inde hazır ama ekranda olmayan özellikler: bana atananlar, benim atadıklarım, herkese açık görevler, bunların arama uçları, etiket oluşturma/kaldırma, ek dosya yükleme ve alt görev durumu değiştirme.

##### Yapılacaklar
- [ ] Görevler sayfasına sekmeler: Bana atananlar (`GET /tasks/assigned-to-me`), Benim atadıklarım (`/tasks/assigned-by-me`), Herkese açık (`/tasks/public`)
- [ ] Arama kutusu: `/tasks/search/...` uçları (istek atmadan önce yazmanın bitmesini bekle: *debounce*)
- [ ] Etiketler: `GET/POST /tags`, görevden etiket kaldır `DELETE /tasks/:id/tags/:tagId`
- [ ] Alt görev durumu: `PATCH /subtasks/:id/status`
- [ ] Ek dosya: `POST /tasks/:id/attachments` (backend'in dosyayı nasıl beklediğini önce oku: multipart mı?)

##### Bitmiş sayılır
Üç sekme doğru görevleri listeliyor, arama çalışıyor, etiket eklenip kaldırılabiliyor, alt görev tamamlanabiliyor, bir göreve dosya eklenebiliyor.

##### Öğrenilecekler
URL query parametreleri, debounce, dosya yükleme (multipart/form-data), çoklu filtre durumu yönetmek.

##### İlk prompt
> `backend/src/modules/tasks/presentation/controllers/` altındaki controller'ları ve `frontend/src/hooks/use-tasks.ts`'i oku. Frontend'in kullanmadığı endpoint'leri listele ve her biri için hangi ekran öğesinin gerektiğini öner.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.


### Tur 3: Kalite ve yenileme (hafta 9-12)

#### #25 — Bağımlılıkları güncelle (minor ve patch sürümler)

Link: https://github.com/rumetsasmaz/CommunityHub/issues/25

**Branch:** `chore/deps-minor` · **Zorluk:** Kolay

##### Neden
Upstream'de onlarca güncelleme PR'ı birikmiş (Dependabot'u forkta kapattık). Güvenlik yamaları dahil küçük sürüm güncellemeleri genelde güvenlidir ama test edilmeden alınmaz.

##### Yapılacaklar
- [ ] Backend ve frontend'de `npm outdated` çıktısını incele
- [ ] Sadece minor/patch güncellemeler (ör. `next` 16.x içinde); major'lar ayrı issue
- [ ] `npm audit` ile bilinen açıklara bak
- [ ] Her klasör ayrı commit; build, test ve elle kısa bir deneme

##### Bitmiş sayılır
`npm outdated` minor/patch açısından temiz, `npm audit`'te yüksek seviye açık kalmadı, CI yeşil, uygulama çalışıyor.

##### Öğrenilecekler
Semantic versioning (major.minor.patch), `package-lock.json`'ın rolü, güvenli güncelleme.

##### İlk prompt
> `npm outdated` çıktısı aşağıda. Hangileri minor/patch, hangileri major? Her major için ne tür kırılmalar beklenir? [çıktı]

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #24 — Frontend test altyapısı ve ilk testler

Link: https://github.com/rumetsasmaz/CommunityHub/issues/24

**Branch:** `test/frontend-setup` · **Zorluk:** Orta

##### Neden
Frontend'de tek bir test yok.

##### Yapılacaklar
- [ ] Vitest + React Testing Library kurulumu (**yeni paketler = önce lidere sor**)
- [ ] İlk testler: `lib/formatters.ts` (saf fonksiyonlar), bir hook (`apiClient` mock'lanarak), bir bileşen (`community-card.tsx`)
- [ ] CI'daki frontend job'una `npm run test` ekle

##### Bitmiş sayılır
`npm run test` frontend'de geçiyor, CI'da çalışıyor, en az 3 test dosyası var.

##### Öğrenilecekler
Frontend test türleri, mock'lama, test edilebilir kod yazmak.

##### İlk prompt
> `frontend/src/lib/formatters.ts` ve `components/communities/community-card.tsx`'i oku. Hangileri kolay test edilir, hangileri neden zor?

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

## 6. Kişisel rehber (docs/ekip/kisiler/yakup.md)

Görevlerin adım adım nasıl yürütüleceği, okunacak dosyalar ve kontrol soruları. Claude: kullanıcıyı bu adımlarla yönlendir.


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

#### Bölüm 0 — Kurulum (1. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu"nu yap.
2. http://localhost:3001 ve http://localhost:3000/api/reference açılıyor mu?

**Kontrol:** `git remote -v` ne yazıyor? `docker compose up` kaç servis başlatıyor, her biri ne?

---

#### Bölüm 1 — Görev #9: Isınma PR'ı

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/9 · Branch: `docs/learning-yakup`

Kod yok. Issue'daki adımları takip et: projeyi AI ile oku, `docs/learning/yakup.md` dosyasına öğrendiğin
3 şeyi yaz, PR aç, review al, merge olsun. [MIMARI.md](../MIMARI.md) §1-4'ü de oku.

**Kontrol:**
- `git add` ile `git commit` arasındaki fark ne?
- `git push -u origin <branch>` komutundaki `-u` ne işe yarıyor?

---

#### Bölüm 2 — Görev #1: CI ve health endpoint

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/1 · Branch: `ci/pr-checks`

##### Neden bu görev?
Şu an biri bozuk kod içeren bir PR açsa kimse fark etmeyebilir. **CI (Continuous Integration)**, her PR açıldığında
GitHub'ın kodu kendi bilgisayarında derleyip testleri çalıştırması demek. Kırmızı ✗ = bir şey bozuk, merge etme.
Bu görevden sonra ekibin her PR'ı senin yazdığın kontrolden geçecek.

##### 2.1 Önce oku ve anla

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

##### 2.2 Planla

1. `.github/workflows/ci.yml` — iki job: `backend` ve `frontend`
   - backend: checkout → Node 20 → `npm ci` → `npm run build` → `npm run test`
   - frontend: checkout → Node 20 → `npm ci` → `npm run lint` → `npm run build`
   - Her job'da `working-directory` ile doğru klasöre geç; `cache-dependency-path` ile npm önbelleği.
2. Backend lint: mevcut kod lint hatası veriyorsa CI'a şimdilik koyma, issue'ya not düş (ayrı bir iş).
3. `GET /api/health` — `{ status: 'ok', db: 'up' }` döner. Veritabanı kontrolü için TypeORM `DataSource` ile
   `SELECT 1`. Ayrı bir paket (`@nestjs/terminus`) gerekirse önce Rumet'e sor.
4. `docker-compose.yml` → backend servisine `healthcheck` (postgres servisindeki örneğe bak).

##### 2.3 Uygula

| Adım | Commit mesajı örneği | Nasıl denersin |
|---|---|---|
| CI dosyası | `ci: PR'larda backend ve frontend kontrolü ekle` | Push et → Draft PR aç → **Checks** sekmesi |
| CI'ı kasten kır | (commit'leme) | Bir dosyaya bilerek tip hatası koy, push et, kırmızıyı gör, geri al |
| Health | `feat(api): /api/health endpoint'ini ekle` | `curl http://localhost:3000/api/health` |
| Healthcheck | `chore(docker): backend servisine healthcheck ekle` | `docker compose ps` → `healthy` yazmalı |

**Kendin yaz:** Health controller'ı (10-15 satır) AI'sız yazmayı dene, sonra review ettir.

##### Bitmiş sayılır
- PR'ın **Checks** sekmesinde iki job da yeşil.
- Bilerek bozulan bir commit'te kırmızı olduğunu gördün (PR açıklamasına ekran görüntüsü koy).
- `/api/health` 200 dönüyor, `docker compose ps`'te backend `healthy`.

##### Öğreneceklerin
CI kavramı, GitHub Actions YAML, `npm ci`, NestJS controller ve decorator'lar, Docker healthcheck.

##### Kontrol (cuma toplantısında anlatacaksın)
- Bir PR açıldığında GitHub'da tam olarak ne oluyor, adım adım?
- `@Controller('health')` + `@Get()` neden `/api/health` adresine denk geliyor? (`/api` nereden?)
- Health endpoint'ine `@Public()` gerekiyor mu? Neden?

---

#### Bölüm 3 — Görev #2: Domain testleri

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/2 · Branch: `test/domain-tests`

##### Neden bu görev?
Test yazmak bir kodu anlamanın en iyi yolu: bir kuralı test etmek için önce o kuralı bulman gerekir.
Şu an tüm projede 5 test dosyası var ve hepsi `communities` modülünde.

##### 3.1 Önce oku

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

##### 3.2 Uygula

Kolaydan zora: önce value object'ler, sonra `task.entity.ts`.

- Her dosya için bir `.spec.ts`, test ettiği dosyanın yanında.
- Her dosya ayrı commit: `test(tasks): TaskTitle value object testleri`
- İlk iki test dosyasını **kendin** yaz, AI sadece review etsin. Sonrakilerde AI'dan yardım alabilirsin.
- Her commit'ten önce: `cd backend` → `npm run test`

Test yazarken bir hata bulursan (kod beklenmedik bir şey yapıyorsa) **düzeltme**: testi `it.skip` ile işaretle,
yeni bir issue aç ve PR açıklamasına yaz. Bu da değerli bir sonuç.

##### Bitmiş sayılır
`npm run test` geçiyor. `npm run test:cov` çıktısında `tasks/domain` ve `meetings/domain/value-objects`
dosyaları görünüyor ve kapsanıyor.

##### Öğreneceklerin
Jest (`describe`, `it`, `expect`, `toThrow`), birim test, sınır değer testi, DDD'de entity vs value object.

##### Kontrol
- Bir value object neden "geçersiz" bir değerle oluşturulamıyor ve bu neden iyi bir şey?
- `npm run test:cov` çıktısındaki % değerleri ne anlama geliyor?

---

#### Tur 2 ve Tur 3 görevleri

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

#### Takıldığında
1. Hata mesajını oku (5 dk). 2. AI'a tamamını ver, "önce açıkla" de. 3. 30 dk geçtiyse gruba yaz.
