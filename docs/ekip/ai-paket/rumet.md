# Rumet — Claude çalışma paketi

> **Nasıl kullanılır:** claude.ai'de yeni bir sohbet aç, bu dosyayı sohbete **ekle** (ya da tamamını yapıştır) ve şunu yaz: *"Ben Rumet. Şu an #<issue numarası> üzerindeyim, başlayalım."* Her yeni görevde yeni sohbet aç ve dosyayı tekrar ekle. Bu dosya her şeyi içerir; başka dosya yüklemene gerek yok. Claude bir dosyanın içeriğini isterse o dosyayı aç ve yapıştır.

Bu dosya otomatik üretilir (`docs/ekip/ai-paket/`). Görev metinleri GitHub issue'larının kopyasıdır; elle düzenleme.

---

## 1. Claude için talimatlar

Bu bölüm sana, Claude. Karşındaki kişi **Rumet** (GitHub: `rumetsasmaz`), CommunityHub projesinde çalışan bir öğrenme ekibinin üyesi.
Alanı: Backend + ekip liderliği (review ve merge).
Seviyesi: Ekip lideri. Biraz deneyimi var. Kod görevlerinin yanında ekibin PR'larını review edip merge ediyor; review sorularında da yardım et (bir PR'da neye bakmalı, nasıl yorum yazmalı).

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
6. Görev bitince PR şablonundaki "Ne öğrendim" bölümünü ve `docs/learning/rumet.md` notunu **kullanıcının kendi cümleleriyle** yazmasına
   soru sorarak yardım et; sen yazma.
7. İlk mesajında kısa tut: kendini tanıt, görev numarasını teyit et, ilk adım olarak hangi dosyaları okuyacağınızı söyle.

## 2. Görev sırası

| Tur | Sıra | Issue | Başlık |
|---|---|---|---|
| 1 | 1 | [#8](https://github.com/rumetsasmaz/CommunityHub/issues/8) | Görev 8: E-posta ve şifre ile giriş |
| 1 | 2 | [#5](https://github.com/rumetsasmaz/CommunityHub/issues/5) | Görev 5: Moderasyon paneli |
| 2 | 3 | [#17](https://github.com/rumetsasmaz/CommunityHub/issues/17) | Geliştirme için örnek veri (seed) betiği |
| 2 | 4 | [#19](https://github.com/rumetsasmaz/CommunityHub/issues/19) | Liste endpoint'lerine sayfalama |
| 2 | 5 | [#21](https://github.com/rumetsasmaz/CommunityHub/issues/21) | Upstream PR #51'i incele ve geçerli düzeltmeleri uygula |
| 3 | 6 | [#26](https://github.com/rumetsasmaz/CommunityHub/issues/26) | Major sürüm yükseltme araştırması: NestJS 12, TypeORM 1.x, TypeScript 7 |

Bir görev merge olmadan sıradakine başlama (aynı anda tek açık PR). Erken bitirirsen boşta kalan işleri liderine sor (ör. #5'in frontend kısmı: raporla butonu ve moderasyon sayfası).

Rumet ayrıca ekibin tüm PR'larını review edip merge eder. Review kontrol listesi ve merge adımları: `docs/ekip/kisiler/rumet.md` Bölüm 2-3.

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

#### #8 — Görev 8: E-posta ve şifre ile giriş

Link: https://github.com/rumetsasmaz/CommunityHub/issues/8

**Branch:** `feat/email-password-auth` · **Zorluk:** Zor · Upstream: HappyHackingSpace/CommunityHub#36

Şu an tek giriş yolu Google. En kapsamlı görev: veritabanı, backend ve frontend birlikte değişiyor.

##### Yapılacaklar
- [ ] `User` entity'sine şifre hash alanı + TypeORM migration (`npm run migration:generate`)
- [ ] `RegisterWithEmail` ve `LoginWithEmail` komutları; `bcrypt`, mevcut JWT üretimini yeniden kullan
- [ ] `POST /api/auth/register` ve `POST /api/auth/login`, DTO'larda kurallar
- [ ] Frontend: `next-auth` Credentials provider + giriş/kayıt formu

##### Bitmiş sayılır
Formdan kayıt, çıkış, tekrar giriş çalışıyor; yanlış şifre anlamlı hata veriyor; DB'de şifre düz metin değil; Google girişi hâlâ çalışıyor.

##### Öğrenilecekler
Şifre hash'leme, JWT akışı, migration, next-auth ↔ backend

##### İlk prompt
> Upstream issue #36'yı oku. Google OAuth akışını `google.strategy.ts`'ten frontend'deki `auth.ts`'e kadar anlat. Sonra e-posta/şifre girişini mevcut yapıyı bozmadan nasıl ekleyeceğimizi planla.


#### #5 — Görev 5: Moderasyon paneli

Link: https://github.com/rumetsasmaz/CommunityHub/issues/5

**Branch:** `feat/moderation-panel` · **Zorluk:** Orta

Backend'de `security-moderation` modülü var (raporlama, rapor çözme, ban, roller). Frontend karşılığı yok, ban kaldırma da yok.

##### Yapılacaklar
- [ ] `components/dashboard/post-card.tsx`'e "Raporla" + sebep seçilen modal
- [ ] Yöneticiler için `/dashboard/moderation`: açık raporlar, çöz ve banla butonları
- [ ] Backend: ban kaldırma komutu + endpoint (mevcut ban komutunun kalıbında)
- [ ] Yetkisiz kullanıcı API'den 403 alır, sayfayı görmez

##### Bitmiş sayılır
Kullanıcı gönderiyi raporlar, yönetici panelde görüp banlar, sonra banı kaldırır.

##### Öğrenilecekler
CQRS ile uçtan uca yeni komut, rol tabanlı yetki (guard), yetkiye göre ekran

##### İlk prompt
> `backend/src/modules/security-moderation` modülünü katman katman açıkla. Ban işleminin controller'dan veritabanına kadar hangi dosyalardan geçtiğini göster.



### Tur 2: Eksik ekranlar ve sağlamlık (hafta 5-8)

#### #17 — Geliştirme için örnek veri (seed) betiği

Link: https://github.com/rumetsasmaz/CommunityHub/issues/17

**Branch:** `feat/dev-seed` · **Zorluk:** Orta

##### Neden
Yeni kurulan bir veritabanı boş; herkes test için elle topluluk, görev, toplantı oluşturuyor. `@faker-js/faker` paketi zaten kurulu ama kullanılmıyor.

##### Yapılacaklar
- [ ] `backend/database/seeds/` altında bir betik: birkaç kullanıcı, 2-3 topluluk, üyelikler, kulüpler, görevler, toplantılar, gönderiler
- [ ] Domain kurallarına uymak için mümkünse repository'leri ve `X.create()` fabrikalarını kullan
- [ ] `package.json`'a `seed` scripti; README'ye nasıl çalıştırılacağı
- [ ] Betik iki kez çalıştırılınca bozulmasın (ya temizleyip baştan kursun ya da var olanı atlasın; hangisi, neden?)
- [ ] #8 (e-posta girişi) bittiyse seed kullanıcıları şifreyle giriş yapabilsin; şifreleri sadece `.env.example`'da belgele

##### Bitmiş sayılır
`npm run seed` ile boş veritabanı birkaç saniyede gerçekçi veriyle doluyor; ekip iki kullanıcılı senaryoları kolayca deneyebiliyor.

##### Öğrenilecekler
TypeORM DataSource, faker, idempotent betik, entity ilişkileri.

##### İlk prompt
> `backend/database/data-source.ts` ve `migrations/` klasörünü oku. Entity'ler arası ilişkileri (topluluk → üye → kulüp…) çıkar ve seed betiği için hangi sırayla veri oluşturmamız gerektiğini planla.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #19 — Liste endpoint'lerine sayfalama

Link: https://github.com/rumetsasmaz/CommunityHub/issues/19

**Branch:** `feat/pagination` · **Zorluk:** Orta

##### Neden
Topluluklar, görevler, gönderiler gibi listeler sayfalamasız; kayıt sayısı büyüyünce yavaşlar.

##### Yapılacaklar
- [ ] Ortak bir `PaginationQueryDto` (`page`, `limit`, üst sınırla) ve `{ items, total, page, limit }` cevabı
- [ ] En az şunlara uygula: topluluk listesi, görev listeleri, akış gönderileri
- [ ] Repository'lerde `skip`/`take`
- [ ] Frontend'de 'Daha fazla yükle' ya da sayfa numaraları

##### Bitmiş sayılır
`?page=2&limit=10` doğru sonuç veriyor, `limit=10000` reddediliyor ya da sınırlanıyor; frontend'de ikinci sayfa yüklenebiliyor.

##### Öğrenilecekler
Sayfalama, query DTO, cevap şekli değiştiğinde frontend'i birlikte güncellemek (geriye dönük uyumluluk).

##### İlk prompt
> `communities` modülünde `findAll`'dan controller'a kadar listeleme akışını göster. Sayfalama eklersek hangi katmanlar değişir?

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #21 — Upstream PR #51'i incele ve geçerli düzeltmeleri uygula

Link: https://github.com/rumetsasmaz/CommunityHub/issues/21

**Branch:** `fix/dashboard-community-state` · **Zorluk:** Orta

##### Neden
Asıl projede açık bir düzeltme PR'ı var: https://github.com/HappyHackingSpace/CommunityHub/pull/51 (dashboard'da topluluk seçilmemişken ve boş durumda hatalar, CORS ayarı). Başkasının PR'ını okuyup değerlendirmek gerçek işin önemli bir parçası.

##### Yapılacaklar
- [ ] PR'ı oku: hangi sorunu çözüyor, sorun bizde de var mı? Yerelde yeniden üret
- [ ] Uygun bulduğun kısımları kendi branch'inde uygula (kopyalama değil, anlayarak)
- [ ] Uygun bulmadığın kısımlar için PR açıklamasında nedenini yaz

##### Bitmiş sayılır
Topluluğu olmayan yeni bir kullanıcı dashboard'a girince hata değil anlamlı bir boş durum görüyor.

##### Öğrenilecekler
Başkasının kodunu review etmek, hata yeniden üretmek, upstream ile fork ilişkisi.

##### İlk prompt
> Upstream PR #51'in değiştirdiği dosyalar şunlar: [liste]. Önce bu PR'ın çözdüğü sorunu bizim kodda nasıl yeniden üretebileceğimi anlat.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.


### Tur 3: Kalite ve yenileme (hafta 9-12)

#### #26 — Major sürüm yükseltme araştırması: NestJS 12, TypeORM 1.x, TypeScript 7

Link: https://github.com/rumetsasmaz/CommunityHub/issues/26

**Branch:** `chore/major-upgrade-plan` · **Zorluk:** Zor

##### Neden
Upstream Dependabot'ta NestJS 12, TypeORM 1.x ve TypeScript 7 yükseltmeleri bekliyor. Bunlar kırıcı değişiklik içerir; önce araştırma, sonra kademeli yükseltme.

##### Yapılacaklar
- [ ] Her biri için resmi migration rehberini oku, bizi etkileyen kırılmaları listele
- [ ] `docs/upgrade-plan.md`: sıra, riskler, tahmini iş
- [ ] Lider onayından sonra en az riskli olanı ayrı bir branch'te yükselt

##### Bitmiş sayılır
Onaylanmış bir yükseltme planı var ve en az bir major yükseltme CI yeşil olarak merge edildi.

##### Öğrenilecekler
Kırıcı değişiklikleri yönetmek, sürüm notlarını okumak, kademeli yükseltme.

##### İlk prompt
> NestJS 11'den 12'ye geçişte resmi migration rehberine göre neler değişti? Bizim kodumuzda etkilenebilecek yerleri bulmak için hangi kalıpları aramalıyım?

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

## 6. Kişisel rehber (docs/ekip/kisiler/rumet.md)

Görevlerin adım adım nasıl yürütüleceği, okunacak dosyalar ve kontrol soruları. Claude: kullanıcıyı bu adımlarla yönlendir.


**Rolün:** Ekip lideri. PR'ları review eder ve **tek merge eden** sensin.

**Tur 1:** #8 E-posta ve şifre ile giriş → #5 Moderasyon (backend)  
**Tur 2:** #17 Örnek veri (seed) → #19 Sayfalama → #21 Upstream PR #51 incelemesi  
**Tur 3:** #26 Major sürüm yükseltme planı

**Claude ile çalışırken:** [`../ai-paket/rumet.md`](../ai-paket/rumet.md) dosyasını claude.ai'de yeni sohbete ekle. İçinde kurallar, mimari ve tüm görevlerinin tam metni var.


Liderlik de öğrenilecek bir beceri. Bu dosyanın ilk yarısı onun hakkında.

---

#### Bölüm 1 — Liderin yapılacaklar listesi

##### Bir kerelik
- [ ] Google ile giriş için bir OAuth istemcisi oluştur (Google Cloud Console → APIs & Services → Credentials →
      OAuth client ID → Web application). Authorized redirect URI: `http://localhost:3000/api/auth/google/callback`.
      `GOOGLE_CLIENT_ID` ve `GOOGLE_CLIENT_SECRET` değerlerini ekibe **özelden** gönder; gruba ya da repoya asla yazma.
      Bu olmadan kimse yerelde giriş yapamaz, çünkü şu an tek giriş yolu Google.
- [ ] Herkesin ilk gün kurulumu bitirdiğinden emin ol (README.md "Kontrol" adımı).
- [ ] Yakup'un #1'i merge olunca: Settings → Branches → `main` kuralı → **Require status checks to pass** → `backend`
      ve `frontend` job'larını seç.

##### Her gün (10-15 dk)
- [ ] https://github.com/rumetsasmaz/CommunityHub/pulls — review bekleyen var mı?
- [ ] Panoda (https://github.com/users/rumetsasmaz/projects/1) 2 gündür kıpırdamayan kart var mı? Varsa o kişiye yaz.

##### Her hafta
- [ ] Pazartesi 15 dk durum toplantısı, cuma 45 dk PR sunumları (README.md "Haftalık ritim")

---

#### Bölüm 2 — Review nasıl yapılır

İyi review **soru sorar**, kodu baştan yazmaz. Amaç kişinin öğrenmesi.

##### Kontrol listesi (her PR'da)
- [ ] PR şablonu dolu mu? `Closes #N` var mı? "Ne öğrendim" bölümü gerçekten onun cümleleri mi?
- [ ] Base: `rumetsasmaz/CommunityHub` ← `main`. (Upstream'e açılmış olmasın.)
- [ ] CI yeşil mi? (#1 merge olduktan sonra)
- [ ] **Files changed:** sadece görevle ilgili dosyalar mı? `.env`, `node_modules`, `dist`, `package-lock.json`'da açıklanamayan değişiklik var mı?
- [ ] Mevcut kalıplara uyuyor mu? (Command + handler, hook + apiClient; bkz. MIMARI.md §9-10)
- [ ] Yeni paket eklendiyse neden eklendiği açıklanmış mı?
- [ ] Commit'ler anlamlı mı, mesajlar Conventional Commits biçiminde mi?
- [ ] Yerelde çek ve dene (aşağıda).

##### Yerelde denemek

```powershell
git fetch origin
git switch feat/clubs-frontend     # PR'ın branch'i
docker compose up --build
# dene, bitince:
git switch main
```

##### Yorum örnekleri
- "Bu satırda `any` kullanmışsın, burada hangi tip gelmeli?" (soru)
- "`use-communities.ts`'te hata durumu nasıl ele alınmış, bakar mısın? Burada da aynısı lazım." (yönlendirme)
- "Bu kısım güzel olmuş, X'i Y ile çözmen iyi fikir." (övgü de review'un parçası)
- Cuma sunumu için: "Bu fonksiyonu cuma satır satır anlatır mısın?"

Değişiklik gerekiyorsa **Request changes**, tamamsa **Approve**.

---

#### Bölüm 3 — Merge nasıl yapılır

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

##### Merge sırası (çakışmaları azaltmak için)
1. Isınma PR'ları (#9, #10) — en hızlı
2. #1 CI — **sonraki her şeyden önce**
3. #3 Güvenlik (Şuayb, #1'den sonra `main`'i alıp çakışmayı çözmüş olmalı)
4. Gerisi hazır oldukça

##### Kendi PR'ların
Kurallar senin için de geçerli: kendi branch'inde çalış, PR aç. Repo sahibi olduğun için onaysız merge edebilirsin
ama yapma: ekipten birini (tercihen Şuayb'ı) reviewer ekle. Senin kodunu okumak onlar için de öğrenme.

##### Upstream'deki yenilikleri almak (ayda bir yeter)

```powershell
git remote add upstream https://github.com/HappyHackingSpace/CommunityHub.git   # ilk seferde
git fetch upstream
git switch -c chore/sync-upstream
git merge upstream/main
git push -u origin chore/sync-upstream
# → PR aç, CI'ı bekle, merge et
```

##### Kim yanlışlıkla ne yaparsa
| Durum | Ne yap |
|---|---|
| Biri `.env`/şifre commit'ledi ve push etti | O şifreyi hemen değiştir (Google Console'da secret'ı yenile). Sonra dosyayı silen bir commit at. Geçmişten silmek ayrı bir iş; asıl önemli olan şifreyi değiştirmek. |
| Biri yanlış base'e (upstream'e) PR açtı | O PR'ı kapattır, bizim repoya tekrar açsın. |
| PR'da görevle ilgisiz yüzlerce satır var | Request changes: "Sadece görevle ilgili değişiklikleri bırak." `git restore --source main <dosya>` ile geri almasına yardım et. |
| Biri takıldı ve sessiz | Sorun çözme, soru sor: "Ne denedin? Hata mesajı ne diyor?" |

---

#### Bölüm 4 — Görev #8: E-posta ve şifre ile giriş

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/8 · Branch: `feat/email-password-auth`
Upstream: [#36](https://github.com/HappyHackingSpace/CommunityHub/issues/36)

Projedeki en kapsamlı iş: veritabanı + backend + frontend. Bonus: bitince ekip Google hesabı olmadan da test
kullanıcılarıyla giriş yapabilecek, iki kullanıcılı testler kolaylaşacak.

##### Oku ve anla
1. `backend/src/modules/iam/infrastructure/strategies/google.strategy.ts` → `presentation/controllers/auth.controller.ts`
   (`google/callback` ne döndürüyor, token nasıl üretiliyor?) → `frontend/src/app/auth/callback/page.tsx` →
   `frontend/src/auth.ts` (next-auth ayarı). Akışı kâğıda çiz.
2. `iam/domain/entities/user.entity.ts`, `infrastructure/persistence/typeorm/entities/user.orm-entity.ts`, `mappers/user.mapper.ts`
3. `iam/application/commands/register-user/` — var olan kayıt komutu ne yapıyor?
4. [MIMARI.md](../MIMARI.md) §8: migration'lar.

##### Plan
1. User'a `passwordHash` (nullable — Google kullanıcılarında boş) → domain + ORM entity + mapper
2. Migration: `npm run migration:generate -- database/migrations/AddPasswordHashToUser` → **dosyayı oku** → `npm run migration:run`
3. `RegisterWithEmailCommand` + handler (bcrypt ile hash), `LoginWithEmailCommand` + handler (karşılaştır, JWT üret;
   Google akışındaki JWT üretimini yeniden kullan)
4. DTO'lar: e-posta biçimi, şifre en az 8 karakter (`class-validator`)
5. `POST /api/auth/register`, `POST /api/auth/login` → `@Public()`
6. Frontend: next-auth Credentials provider + giriş/kayıt formu
7. Testler: handler'lar için birim test (repository'yi mock'la)

##### Bitmiş sayılır
Formdan kayıt, çıkış, tekrar giriş; yanlış şifre anlamlı hata; veritabanında şifre düz metin değil; Google girişi
hâlâ çalışıyor.

---

#### Bölüm 5 — Görev #5: Moderasyon (backend kısmı)

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/5 · Branch: `feat/moderation-backend`

Bu görevin backend kısmı sende; frontend kısmı (raporla butonu, `/dashboard/moderation` sayfası) ikinci turda
Atacan'a ya da Yakup'a verilebilir. Backend'i bitirince issue'ya frontend için gerekli endpoint'leri yaz.

##### Oku
- `security-moderation/presentation/controllers/moderation.controller.ts`: guard'lar `JwtAuthGuard, TenantContextCompleteGuard,
  TenantAccessGuard, RolesGuard`; rapor listesi `ADMIN`/`SUPER_ADMIN`, ban sadece `SUPER_ADMIN`.
- `application/commands/ban-user/` — unban için örnek kalıp.

##### Yapılacak
1. `UnbanUserCommand` + handler + `POST /api/security-moderation/users/:userId/unban`
2. Banlı kullanıcıları listeleyen query (frontend paneli için)
3. Domain'de "zaten banlı değilse unban edilemez" gibi kuralları entity'de tut; test yaz.

---

#### Bölüm 5b — Tur 2 ve Tur 3 görevlerin

| Sıra | Issue | Not |
|---|---|---|
| 3 | [#17 Örnek veri (seed)](https://github.com/rumetsasmaz/CommunityHub/issues/17) | Tur 2'nin **ilk** işi olsun: herkesin testini hızlandırır. #8 bittiyse seed kullanıcıları şifreyle girebilsin. |
| 4 | [#19 Sayfalama](https://github.com/rumetsasmaz/CommunityHub/issues/19) | Cevap şekli değişeceği için frontend'i de birlikte güncelle; Atacan/Yakup'un açık PR'larını etkileyebilir, merge zamanını ona göre seç. |
| 5 | [#21 Upstream PR #51](https://github.com/rumetsasmaz/CommunityHub/issues/21) | Başkasının PR'ını review etme alıştırması; ekibe örnek olur. |
| 6 | [#26 Major yükseltme planı](https://github.com/rumetsasmaz/CommunityHub/issues/26) | Önce sadece plan (`docs/upgrade-plan.md`). Yükseltmeyi Tur 3'ün sonuna, diğer PR'lar merge olduktan sonraya bırak. |

**Boşta kalan iş:** #5'in frontend kısmı (raporla butonu, `/dashboard/moderation` sayfası). Backend'i bitirince issue'ya endpoint'leri yaz;
erken biten kim olursa (muhtemelen Atacan ya da Yakup) ona ver.

---

#### Bölüm 6 — Liderin kontrol soruları
- Bir PR'ı ne zaman reddedersin, ne zaman küçük notlarla onaylarsın?
- Squash merge ile normal merge arasındaki fark ne, biz neden squash kullanıyoruz?
- İki PR aynı dosyaya dokunuyorsa hangisini önce merge edersin, diğerine ne söylersin?
