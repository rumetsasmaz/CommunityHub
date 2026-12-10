# Atacan — Claude çalışma paketi

> **Nasıl kullanılır:** claude.ai'de yeni bir sohbet aç, bu dosyayı sohbete **ekle** (ya da tamamını yapıştır) ve şunu yaz: *"Ben Atacan. Şu an #<issue numarası> üzerindeyim, başlayalım."* Her yeni görevde yeni sohbet aç ve dosyayı tekrar ekle. Bu dosya her şeyi içerir; başka dosya yüklemene gerek yok. Claude bir dosyanın içeriğini isterse o dosyayı aç ve yapıştır.

Bu dosya otomatik üretilir (`docs/ekip/ai-paket/`). Görev metinleri GitHub issue'larının kopyasıdır; elle düzenleme.

---

## 1. Claude için talimatlar

Bu bölüm sana, Claude. Karşındaki kişi **Atacan** (GitHub: `Atacanow`), CommunityHub projesinde çalışan bir öğrenme ekibinin üyesi.
Alanı: Frontend (Next.js + React).
Seviyesi: Git'e ve proje geliştirmeye yeni başlıyor. TypeScript/React deneyimi az. Her kavramı ilk geçtiği yerde basitçe açıkla, Git komutlarını tek tek ne yaptıklarıyla birlikte ver.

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
6. Görev bitince PR şablonundaki "Ne öğrendim" bölümünü ve `docs/learning/atacan.md` notunu **kullanıcının kendi cümleleriyle** yazmasına
   soru sorarak yardım et; sen yazma.
7. İlk mesajında kısa tut: kendini tanıt, görev numarasını teyit et, ilk adım olarak hangi dosyaları okuyacağınızı söyle.

## 2. Görev sırası

| Tur | Sıra | Issue | Başlık |
|---|---|---|---|
| 1 | 1 | [#10](https://github.com/rumetsasmaz/CommunityHub/issues/10) | Görev 0: Isınma PR'ı (Atacan) |
| 1 | 2 | [#4](https://github.com/rumetsasmaz/CommunityHub/issues/4) | Görev 4: Kulüpler ekranları |
| 2 | 3 | [#14](https://github.com/rumetsasmaz/CommunityHub/issues/14) | Kullanıcı profil sayfası ve rozetler |
| 2 | 4 | [#16](https://github.com/rumetsasmaz/CommunityHub/issues/16) | alert() yerine toast bildirimleri, yükleniyor ve hata durumları |
| 2 | 5 | [#12](https://github.com/rumetsasmaz/CommunityHub/issues/12) | Toplantı detay sayfasını tamamla |
| 3 | 6 | [#28](https://github.com/rumetsasmaz/CommunityHub/issues/28) | Mobil uyum ve erişilebilirlik gözden geçirmesi |
| 3 | 7 | [#27](https://github.com/rumetsasmaz/CommunityHub/issues/27) | Türkçe / İngilizce dil desteği (i18n) |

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

#### #10 — Görev 0: Isınma PR'ı (Atacan)

Link: https://github.com/rumetsasmaz/CommunityHub/issues/10

**Zorluk:** Kolay · **Kod yok** · Bu görevde amaç Git ve GitHub akışını bir kez baştan sona yaşamak.

##### Adımlar
1. Forku klonla:
   ```bash
   git clone https://github.com/rumetsasmaz/CommunityHub.git
   cd CommunityHub
   ```
2. Kendi branch'ini aç:
   ```bash
   git switch -c docs/learning-atacan
   ```
3. Projeyi AI ile oku. Örnek mesaj:
   > Bu repo bir monorepo. backend/ ve frontend/ klasörlerini incele ve bana projenin ne yaptığını, backend'in hangi modüllerden oluştuğunu ve bir modülün içindeki domain / application / infrastructure / presentation klasörlerinin ne işe yaradığını basitçe anlat.
4. `docs/learning/atacan.md` dosyasını oluştur ve kendi cümlelerinle yaz:
   - Proje ne yapıyor? (2-3 cümle)
   - Öğrendiğin 3 şey
   - Anlamadığın 1 şey (soru olarak)
5. Commit at ve push et:
   ```bash
   git add docs/learning/atacan.md
   git commit -m "docs(learning): atacan öğrenme notları"
   git push -u origin docs/learning-atacan
   ```
6. GitHub'da çıkan **Compare & pull request** butonuyla PR aç. Şablonu doldur, `Closes #10` yaz.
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


#### #4 — Görev 4: Kulüpler ekranları

Link: https://github.com/rumetsasmaz/CommunityHub/issues/4

**Branch:** `feat/clubs-frontend` · **Zorluk:** Orta

Backend'de kulüpler modülü tam (13 endpoint: oluşturma, listeleme, başvuru, onay, duyurular). Frontend'de hiç kulüp ekranı yok.

##### Yapılacaklar
- [ ] `frontend/src/hooks/use-clubs.ts` (`use-communities.ts` kalıbında)
- [ ] `/dashboard/clubs` (liste + oluştur) ve `/dashboard/clubs/[clubId]` (detay, üyeler, duyurular, katıl)
- [ ] Kulüp lideri için bekleyen başvurular ve onay butonu
- [ ] `components/layout/left-sidebar.tsx`'e Kulüpler linki

##### Bitmiş sayılır
Kullanıcı A kulüp oluşturur, B başvurur, A onaylar ve duyuru yazar; hepsi arayüzden.

##### Öğrenilecekler
Next.js App Router, dinamik route, hook ile veri çekme, API'yi `/api/reference`'tan okumak

##### İlk prompt
> `frontend/src/hooks/use-communities.ts` ve `app/dashboard/members/page.tsx` nasıl çalışıyor, veri akışını anlat. Sonra `backend/src/modules/clubs/presentation/controllers/clubs.controller.ts`'e bakarak kulüp ekranları için plan çıkar.



### Tur 2: Eksik ekranlar ve sağlamlık (hafta 5-8)

#### #14 — Kullanıcı profil sayfası ve rozetler

Link: https://github.com/rumetsasmaz/CommunityHub/issues/14

**Branch:** `feat/user-profile-page` · **Zorluk:** Kolay

##### Neden
Bir kullanıcının adına tıklayınca gidilecek bir sayfa yok. Backend'de `GET /users/:id` ve `GET /gamification/badges/:userId` hazır ama kullanılmıyor.

##### Yapılacaklar
- [ ] `app/users/[userId]/page.tsx`: ad, avatar, topluluklar, rozetler
- [ ] Üyeler sayfası, liderlik tablosu ve gönderi kartlarındaki kullanıcı adlarını bu sayfaya link yap
- [ ] Kendi profilindeysen 'Düzenle' butonu mevcut `/profile` sayfasına gitsin

##### Bitmiş sayılır
Üyeler listesinden birine tıklayınca profili ve rozetleri görünüyor.

##### Öğrenilecekler
Dinamik route, `next/link`, bir bileşeni birçok yerde yeniden kullanmak.

##### İlk prompt
> `frontend/src/app/profile/page.tsx` ve `hooks/use-user-profile.ts` nasıl çalışıyor anlat. Başka bir kullanıcının profilini göstermek için neyi yeniden kullanabiliriz?

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #16 — alert() yerine toast bildirimleri, yükleniyor ve hata durumları

Link: https://github.com/rumetsasmaz/CommunityHub/issues/16

**Branch:** `feat/toast-and-states` · **Zorluk:** Kolay

##### Neden
`components/dashboard/task-detail-drawer.tsx` içinde `alert('Help request sent!')` gibi tarayıcı uyarıları var. Hata ve yükleniyor durumları her sayfada farklı ele alınıyor.

##### Yapılacaklar
- [ ] Bir toast çözümü seç (shadcn/ui'nin önerdiği `sonner` gibi; **yeni paket = önce lidere sor**)
- [ ] Tüm `alert(` kullanımlarını toast'a çevir
- [ ] Ortak `<LoadingState>`, `<ErrorState>`, `<EmptyState>` bileşenleri (`components/ui/skeleton.tsx` zaten var) ve sayfalarda kullan

##### Bitmiş sayılır
Projede `alert(` kalmadı; her liste sayfası yükleniyor/boş/hata durumlarını aynı bileşenlerle gösteriyor.

##### Öğrenilecekler
Ortak UI bileşeni tasarlamak, kullanıcı deneyimi (UX) temelleri.

##### İlk prompt
> `frontend/src` içinde `alert(` ve `isLoading` kullanılan yerleri bul. Hepsini tek tip hale getirmek için bir bileşen planı öner.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #12 — Toplantı detay sayfasını tamamla

Link: https://github.com/rumetsasmaz/CommunityHub/issues/12

**Branch:** `feat/meeting-details` · **Zorluk:** Orta

##### Neden
Backend'de toplantılar için 13 endpoint hiçbir ekranda kullanılmıyor: kaynaklar (link/dosya), RSVP cevapları, katılım listesi, aksiyon maddeleri, notu göreve çevirme, gündem ve not düzenleme/silme. `frontend/src/app/dashboard/calendar/page.tsx` 921 satır ve bunların hiçbirini göstermiyor.

##### Yapılacaklar
- [ ] Toplantı detayını ayrı bir sayfaya taşı: `app/dashboard/meetings/[meetingId]/page.tsx` (calendar sayfası küçülsün)
- [ ] `hooks/use-meetings.ts`'e eksik çağrılar: `GET /meetings/:id/resources|rsvp|attendance|action-items`, kaynak ekle/düzenle/sil, gündem ve not düzenle/sil
- [ ] Notu göreve çevir butonu: `POST /meetings/notes/:noteId/convert-to-task`
- [ ] Kullanıcının katılım geçmişi: `GET /meetings/attendance/history` (profil sayfasında ya da ayrı sekmede)

##### Bitmiş sayılır
Bir toplantıda kaynak eklenip silinebiliyor, RSVP cevapları ve katılımcılar görünüyor, bir not tek tıkla göreve dönüşüyor ve görevler sayfasında beliriyor.

##### Öğrenilecekler
Büyük bir sayfayı bileşenlere bölmek, dinamik route, birden fazla isteği bir sayfada yönetmek.

##### İlk prompt
> `frontend/src/app/dashboard/calendar/page.tsx` 921 satır. Bu dosyanın hangi bölümlerden oluştuğunu çıkar ve toplantı detayını ayrı bir sayfaya taşımak için plan yap. `backend/src/modules/meetings/presentation/controllers/meetings.controller.ts`'teki kullanılmayan endpoint'leri listele.

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.


### Tur 3: Kalite ve yenileme (hafta 9-12)

#### #28 — Mobil uyum ve erişilebilirlik gözden geçirmesi

Link: https://github.com/rumetsasmaz/CommunityHub/issues/28

**Branch:** `feat/responsive-a11y` · **Zorluk:** Orta

##### Neden
Arayüz masaüstü için yapılmış; dar ekranda sol menü, görev panosu ve takvim taşıyor olabilir. Erişilebilirlik (klavye, ekran okuyucu) hiç gözden geçirilmedi.

##### Yapılacaklar
- [ ] Tarayıcının mobil görünümünde (375px) her sayfayı dolaş, sorunları ekran görüntüsüyle issue'ya yorum olarak ekle
- [ ] Sol menü mobilde açılır/kapanır olsun
- [ ] Görev ve takvim sayfaları dar ekranda okunur olsun
- [ ] Butonlarda erişilebilir ad (`aria-label`), formlarda `label`, klavyeyle gezinme; Lighthouse erişilebilirlik puanını öncesi/sonrası kaydet

##### Bitmiş sayılır
Tüm sayfalar 375px genişlikte yatay kaydırma olmadan kullanılabiliyor; Lighthouse erişilebilirlik puanı yükseldi (PR'da öncesi/sonrası).

##### Öğrenilecekler
Responsive tasarım (Tailwind breakpoint'leri), erişilebilirlik temelleri, Lighthouse.

##### İlk prompt
> `components/layout/left-sidebar.tsx` ve `app/dashboard/layout.tsx`'i oku. Mobilde açılır/kapanır menü için Tailwind ile nasıl bir yapı kurarız?

Başlamadan önce: `docs/ekip/AI-ILE-CALISMA.md` başlangıç metni + `docs/ekip/MIMARI.md`.

#### #27 — Türkçe / İngilizce dil desteği (i18n)

Link: https://github.com/rumetsasmaz/CommunityHub/issues/27

**Branch:** `feat/i18n` · **Zorluk:** Orta

##### Neden
Arayüz metinleri kodun içine İngilizce gömülü (ör. 'To Do', 'Start Mission'). Topluluğumuz Türkçe konuşuyor.

##### Yapılacaklar
- [ ] Next.js App Router için bir i18n çözümü seç ve karşılaştır (`next-intl` gibi; **yeni paket = önce lidere sor**)
- [ ] Metinleri `messages/tr.json` ve `messages/en.json`'a taşı; önce dashboard ve görevler
- [ ] Ayarlar sayfasına dil seçimi

##### Bitmiş sayılır
Dil seçimi değişince dashboard ve görevler sayfası tamamen Türkçe/İngilizce görünüyor.

##### Öğrenilecekler
Uluslararasılaştırma, metinleri koddan ayırmak, App Router'da layout.

##### İlk prompt
> `frontend/src/app/dashboard/tasks/page.tsx`'teki kullanıcıya görünen tüm metinleri listele. i18n için bunları nasıl bir anahtar yapısına koymalıyız?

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

## 6. Kişisel rehber (docs/ekip/kisiler/atacan.md)

Görevlerin adım adım nasıl yürütüleceği, okunacak dosyalar ve kontrol soruları. Claude: kullanıcıyı bu adımlarla yönlendir.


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

#### Bölüm 0 — Kurulum (1. gün)

1. [README.md](../README.md)'deki "İlk gün kurulumu"nu yap.
2. http://localhost:3001 ve http://localhost:3000/api/reference açılıyor mu? Açılıyorsa grupta söyle.
3. VS Code'da projeyi aç: `code .`

**Kontrol:** `git remote -v` ne yazıyor? `docker compose up` ne başlatıyor (kaç servis)?

---

#### Bölüm 1 — Görev #10: Isınma PR'ı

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

#### Bölüm 2 — Görev #4: Kulüp ekranları

Issue: https://github.com/rumetsasmaz/CommunityHub/issues/4 · Branch: `feat/clubs-frontend`

##### Neden bu görev?
Backend'de kulüp sistemi hazır ama kullanıcı bunu hiçbir yerden göremiyor. Sen backend'e dokunmadan, hazır
API'yi kullanan ekranlar yazacaksın. Projede çok benzer bir örnek var (topluluklar), onun kalıbını izleyeceksin.

##### 2.1 Önce oku ve anla (kod yok, ~1 gün)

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

##### 2.2 Planla (kod yok)

Bu planı AI ile birlikte netleştir, sonra issue'ya yorum olarak yaz ki Rumet görsün:

1. `frontend/src/hooks/use-clubs.ts` — listeleme + oluşturma
2. `frontend/src/app/dashboard/clubs/page.tsx` — liste ve "Kulüp oluştur" butonu/formu
3. `frontend/src/app/dashboard/clubs/[clubId]/page.tsx` — detay: bilgiler, üyeler, duyurular, "Katıl" butonu
4. Hook'a: başvur, üyeleri getir, duyuruları getir, duyuru oluştur
5. Lider için: bekleyen başvurular listesi + onay butonu
6. Sol menüye "Kulüpler" linki

##### 2.3 Uygula — her madde ayrı commit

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

##### 2.4 Bitirmeden önce

```powershell
cd frontend
npm run lint
npm run build
```

İkisi de hatasız bitmeli. Sonra PR'ı **Ready for review** yap.

##### Bitmiş sayılır
Kullanıcı A kulüp oluşturur, B başvurur, A onaylar ve duyuru yazar, B duyuruyu görür. Hepsi arayüzden.

##### Öğreneceklerin
Next.js App Router ve dinamik route (`[clubId]`), React state/effect, custom hook, REST API kullanmak,
API dokümantasyonu okumak, bir özelliği küçük commit'lere bölmek.

##### Kontrol (cuma toplantısında anlatacaksın)
- `app/dashboard/clubs/[clubId]/page.tsx` dosyasında `clubId` değerini nereden alıyorsun?
- "Katıl" butonuna basınca hangi dosyalardan hangi sırayla geçiliyor (frontend → backend → veritabanı)?
- Hook yazmak yerine `apiClient`'ı doğrudan sayfada çağırsaydık ne kaybederdik?

---

#### Tur 2 ve Tur 3 görevleri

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

#### Takıldığında

1. Hata mesajını oku, hangi dosya/satır olduğuna bak (5 dk).
2. AI'a hatanın tamamını ver ve "önce açıkla" de.
3. 30 dakikayı geçtiyse gruba yaz: ne yapıyordun, ne oldu, hata mesajı, `git status` çıktısı.
