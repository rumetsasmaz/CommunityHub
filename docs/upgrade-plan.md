# Major sürüm yükseltme planı (#26)

> Hazırlanma: 10 Aralık 2026. Sürüm numaraları o günkü `npm outdated` çıktısından; kaynaklar en altta.
> Bu belge **plan**dır, kod değişikliği içermez. Her adım ayrı bir branch ve PR olur.

## Özet

| Konu | Karar |
|---|---|
| **TypeScript 7** | **Şimdilik hayır → TypeScript 6.** TS 7'nin programatik API'si yok. ts-jest, typescript-eslint ve Next.js'in tip kontrolü bu API'ye dayanıyor. NestJS 12'nin CLI/schematics paketi de TypeScript 6 istiyor. 7.1 çıkınca yeniden değerlendirilecek. |
| **NestJS 11 → 12** | **Evet**, CommonJS olarak kalarak. Kod değişikliği az bekleniyor. |
| **TypeORM 0.3 → 1.0** | **Evet, ama ayrı bir adımda.** Bizim kodda 2 kesin kırılma var, bir varsayılan değişikliğin de 23 sorguda etkisi kontrol edilmeli. |
| **Diğer major'lar** | Paket paket; bazıları kaldırılabilir (kullanılmıyor). |
| **Sıra** | Hazırlık → minor/patch (#25) → TS 6 → NestJS 12 → TypeORM 1.0 → diğerleri → frontend → Docker image'ları |

**Ön koşul:** CI (#1) merge olmuş ve yeşil olmalı. Her adımın "bozmadık" kanıtı CI.

---

## Şu anki ve hedef sürümler

### Backend
| Paket | Kurulu | Son | Not |
|---|---|---|---|
| `@nestjs/*` (core, common, cqrs, config, jwt, passport, swagger, schedule, event-emitter, websockets, testing, bull, typeorm, platform-*) | 11.x (config 4.x, schedule 6.x, event-emitter 3.x) | 12.x | NestJS 12'de tüm `@nestjs/*` paketlerinin sürüm numarası hizalandı |
| `@nestjs/typeorm` | **11.0.0** | 12.0.3 | ⚠️ TypeORM 1.0 ile **11.0.0 açılışta çöker**, en az 11.0.1 gerekir |
| `typeorm` | 0.3.31 | 1.1.4 | |
| `typescript` | 5.9.2 | 7.0.2 | Hedef: **6.x** |
| `@nestjs/cli`, `@nestjs/schematics` | 11.x | 12.x | Schematics 12, TypeScript 6 istiyor |
| `eslint`, `@eslint/js` | 9.x | 10.x | |
| `nestjs-cls` | 6.0.1 | 7.1.0 | Tenant bağlamının temeli (28 kullanım). Dikkatli. |
| `uuid` | 13.0.0 | 14.0.3 | 21 import |
| `ioredis` | 5.8.2 | 6.1.1 | **Kodda kullanılmıyor → kaldırılabilir** |
| `nodemailer` | 7.0.13 | 10.6.6 | **Kodda kullanılmıyor → kaldırılabilir** |
| `@types/node` | 22.x | 26.x | Kullandığımız Node sürümüyle eşleşmeli (Docker: Node 24 → `@types/node@24`) |

### Frontend
| Paket | Kurulu | Son | Not |
|---|---|---|---|
| `typescript` | 5.9.3 | 7.0.2 | Hedef: **6.x** (Next.js tip kontrolü API'ye dayanıyor) |
| `next` | 16.2.10 | 16.5.1 | Minor (#25) |
| `next-auth` | 5.0.0-beta.30 | "latest" 4.24.15 | ⚠️ **Tuzak:** npm'deki "latest" etiketi 4.x'i gösteriyor, çünkü v5 hâlâ beta. `npm install next-auth@latest` **geriye gider**. Doğrusu `next-auth@beta`. |
| `lucide-react` | 0.562.0 | 1.89.0 | İkon adları değişmiş olabilir; sürüm notları okunmalı |
| `motion` | 12.x | 15.x | Animasyon kütüphanesi; sürüm notları okunmalı |
| `eslint` | 10.6.0 | 10.16.0 | Frontend lint bugün bozuk (eslint-plugin-react uyumsuz); ayrı düzeltilmeli |

### Docker image'ları
| Image | Şu an | Teklif | Not |
|---|---|---|---|
| `postgres` | 18-alpine | 19-alpine | ⚠️ **Major PostgreSQL yükseltmesi veri klasörünü uyumsuz yapar.** Var olan volume'le doğrudan açılmaz; dump/restore ya da `pg_upgrade` gerekir. Yerelde `docker compose down -v` ile sıfırlamak kolay, ama üretimde ayrı bir operasyon. |
| `redis` | 7-alpine | 8-alpine | Lisans ve davranış değişiklikleri sürüm notlarından kontrol edilmeli |
| `node` (Dockerfile) | 24-alpine | 25-alpine | **25 tek sayılı, kısa ömürlü (LTS değil).** 24'te kalınmalı. |

---

## Adımlar

### Adım 0: Hazırlık (yükseltmeden önce)
- [ ] CI (#1) merge edilmiş ve yeşil
- [ ] **CI'da Node 24 kullanılmalı.** NestJS 12 paketleri ESM; Jest onları ancak Node 24.9+ ile yükleyebiliyor. Node 20 ile kurulan bir CI yükseltmeden sonra `ERR_REQUIRE_ASYNC_MODULE` ile kırılır. (Yakup'a not: #1'de `node-version: 24`.)
- [ ] Kırık 2 test dosyası (`communities`) düzeltilmiş ya da açıkça atlanıyor
- [ ] Uçtan uca bir "duman testi" listesi (e2e #23 yoksa elle): giriş, topluluk oluşturma, görev oluşturma, toplantı, bildirim
- [ ] Açık PR'lar az olsun: yükseltme PR'ı `package-lock.json`'ı tamamen değiştirir ve her açık PR'la çakışır

### Adım 1: Minor/patch güncellemeleri (#25)
Major'lardan önce. Böylece major adımında görülen bir sorunun sebebi daha net olur.

### Adım 2: TypeScript 6 (backend ve frontend ayrı PR)
- `npm i -D typescript@^6`
- TS 6, TS 7'de kaldırılacak seçenekler için uyarı verir. Bu uyarıları şimdi temizlemek TS 7'ye geçişi kolaylaştırır.
- Kontrol (`backend/tsconfig.json`, 10 Aralık itibarıyla):
  - `"baseUrl": "./"` + `paths`: TS 7'de `baseUrl` hata olacak. Projedeki `src/...` mutlak importları buna dayanıyor; TS 6'dayken `paths`'e taşınmalı (Jest'teki `moduleNameMapper` de buna göre güncellenmeli).
  - `"moduleResolution": "nodenext"`, `"module": "nodenext"`, `"target": "ES2023"`: TS 7 ile uyumlu ✅
  - `strict` ayarlanmamış (sadece `strictNullChecks: true`). TS 7'de `strict` varsayılan olarak açık; o gün çok sayıda yeni tip hatası çıkabilir. Ya `"strict": false` açıkça yazılmalı ya da kademeli olarak `strict`'e geçilmeli (ayrı iş).
  - `experimentalDecorators` ve `emitDecoratorMetadata` açık: NestJS için şart. TS 6'da sorun yok.
- Frontend: `"moduleResolution": "bundler"`, `"strict": true` ✅; `"target": "ES2017"` sorun değil.
- **Risk:** Düşük-orta. **Doğrulama:** `tsc`, build, testler.

### Adım 3: NestJS 12 (backend)
Resmi yol: `nest upgrade` (tüm `@nestjs/*` paketlerini 12'ye, Jest'i 30'a, TypeScript'i 6'ya taşır). CLI'ın kendisi Node 22.22.3+ ya da 24.15+ istiyor.

| Değişiklik | Bizi etkiliyor mu? |
|---|---|
| Paketler ESM oldu; CommonJS uygulama değişmeden çalışır (`require(esm)`) | Evet ama kod değişikliği yok. ESM'e geçmek **isteğe bağlı**, bu adıma dahil değil. |
| Node 20.19+ / 22.12+ gerekli | Docker Node 24 ✅, yerel Node 24 ✅ |
| Lifecycle hook'ların sırası değişti | Taramada kodda `onModuleInit` vb. bulunmadı ✅ |
| `@nestjs/config` doğrulaması Standard Schema'ya geçti, Joi v18+ | `validationSchema` ve Joi kullanılmıyor ✅ |
| `@Optional()` kalıtımı değişti | Kullanılmıyor ✅ |
| Pipe `ArgumentMetadata` generic oldu | Özel pipe yok ✅ |
| `ConsoleLogger` yapılandırılmış parametreler varsayılan açık | `ConsoleLogger` doğrudan kullanılmıyor; log çıktısının biçimi değişebilir |
| Terminus eski `HealthIndicator` API'si kaldırıldı | Şu an kullanılmıyor. **Yakup #1'de health için Terminus kullanırsa yeni `HealthIndicatorService` API'sini kullanmalı.** |
| `ValidationPipe` / class-validator | Desteklenmeye devam ediyor ✅ (Şuayb'ın #3'ü etkilenmez) |
| Jest | Node 24.9+ gerekli (Adım 0) |
| Sürüm notlarında belirtilmeyenler: `@nestjs/cqrs`, `bull`, `throttler`, `swagger`, `schedule` | Yükseltme sonrası duman testiyle kontrol |

- **Risk:** Orta. **Doğrulama:** build, testler, duman testi, WebSocket bağlantısı (bildirimler), Swagger sayfası (`/api/reference`).

### Adım 4: TypeORM 1.0 (backend)
Önce `@nestjs/typeorm`'un 11.0.1+ olduğundan emin ol (Adım 3'te 12'ye çıkmış olacak). Sonra resmi codemod'u önizle ve uygula:
```powershell
npx @typeorm/codemod v1 src/ --dry   # önce sadece önizleme
npx @typeorm/codemod v1 src/
```
Codemod'un otomatik yapamadıklarını `TODO` yorumu olarak bırakıyor; hepsi PR'da çözülmeli.

**Bizim kodda kesin kırılmalar (tarama ile bulundu):**
| Dosya | Sorun | Düzeltme |
|---|---|---|
| `tasks/.../repositories/task-tag.repository.ts:27` | TypeORM `Repository.findByIds()` kaldırıldı | `findBy({ id: In(tagIds) })` |
| `tasks/.../repositories/task-tag.repository.ts:20,40,54,63,72` | String `relations: ['tags']` kaldırıldı | `relations: { tags: true }` |

(Not: `tag.repository.ts` içindeki `findByIds` bizim kendi metodumuz ve QueryBuilder kullanıyor; etkilenmiyor.)

**Davranış değişikliği: `where`'de `undefined`/`null` artık hata fırlatıyor.**
- `invalidWhereValuesBehavior` varsayılanı `throw` oldu. 0.3'te `where: { email: undefined }` koşulu **sessizce yok sayardı** ve bu da yanlış kaydı döndürebilirdi. 1.0'da hata verir.
- `find/findOne/findBy/count` + `where` kullanan **23 yer** var. QueryBuilder'ın `.where()`'i etkilenmiyor.
- **Öneri:** Varsayılanı (`throw`) koruyun. Bu, gizli hataları ortaya çıkarır. Testler ve duman testiyle kırılan yerleri düzeltin. Geçici bir kaçış yolu olarak `invalidWhereValuesBehavior: { null: 'ignore', undefined: 'ignore' }` var, ama kalıcı çözüm olarak kullanılmamalı.

**Etkilemeyenler (taramada bulunmadı):** global `getRepository`/`createConnection`, `join` find seçeneği, `onConflict`, `printSql`, `@RelationCount`, `readonly` kolon, kaldırılan lock modları. 20 `@ManyToOne`'ın hiçbiri `nullable: false` değil, yani INNER JOIN değişikliği bizi etkilemiyor.

**Kontrol edilecekler:**
- `select: false` (#8'deki `password_hash`): `addSelect` ile girişin hâlâ çalıştığı #8'in testleriyle ve elle doğrulanmalı.
- Migration'lar: sürüm notlarına göre eski migration dosyaları değişmeden çalışıyor, ama `migration:run` ve `migrationsRun` boş bir veritabanında denenmeli.
- `database/data-source.ts`: `DataSource` zaten kullanılıyor ✅

- **Risk:** Orta-yüksek. **Doğrulama:** tüm testler, boş veritabanında migration, duman testi (özellikle görevler, etiketler ve giriş).

### Adım 5: Diğer backend major'ları (her biri ayrı küçük PR)
1. **Kaldır:** `ioredis`, `nodemailer`, `@types/nodemailer` (kodda kullanılmıyor). En kolay ve en güvenli kazanım.
2. `uuid` 14: 21 importu var; sürüm notlarında import biçimi değişikliği var mı kontrol edilmeli.
3. `nestjs-cls` 7: Tenant bağlamı buna dayanıyor. Ayrı PR, dikkatli duman testi (başka topluluğun verisini görememek dahil).
4. `eslint` 10 + `@eslint/js` 10: Lint kuralları değişebilir; sadece yapılandırma ve otomatik düzeltmeler, ayrı PR.

### Adım 6: Frontend major'ları
1. TypeScript 6 (Adım 2)
2. `lucide-react` 1.x: kaldırılan veya yeniden adlandırılan ikonlar `npm run build`'de görünür
3. `motion` 15: animasyonlu bileşenler elle kontrol edilmeli
4. `next-auth`: `beta` etiketinde kalınmalı (yukarıdaki tuzak)
5. ESLint'in bugünkü uyumsuzluğu ayrı düzeltilmeli

### Adım 7: Docker image'ları
- `node`: **24'te kal** (LTS). 25'e geçme.
- `redis` 8: sürüm notları okunduktan sonra, ayrı PR
- `postgres` 19: **en son ve ayrı bir karar.** Yerelde volume'ü sıfırlamayı gerektirir (ekibe duyuru şart); üretimde dump/restore planı gerekir.

---

## Kim yapar, ne zaman (öneri)
| Adım | Öneri | Zaman |
|---|---|---|
| 0 | Yakup (#1) + Rumet | Tur 1 sonu |
| 1 | Yakup (#25) | Tur 3 başı |
| 2-4 | Rumet (bu issue), her adım ayrı PR | Tur 3, diğer PR'lar merge olduktan sonra |
| 5-7 | Bölünebilir; erken bitiren alır | Tur 3 sonu |

## Liderin vermesi gereken kararlar
- [ ] TypeScript 7'yi 7.1'e kadar ertelemeyi onayla
- [ ] `ioredis` ve `nodemailer`'ı kaldırmayı onayla (ileride e-posta gönderimi planlanıyorsa nodemailer tutulabilir)
- [ ] PostgreSQL 19'a geçilip geçilmeyeceği ve ne zaman

---

## Kaynaklar
- NestJS v11 → v12 geçiş rehberi: https://docs.nestjs.com/migration-guide
- NestJS v12.0.0 sürüm notları: https://github.com/nestjs/nest/releases/tag/v12.0.0
- TypeORM 0.3 → 1.0 yükseltme rehberi: https://typeorm.io/docs/releases/1.0/upgrading-from-0.3/
- TypeORM 1.0 sürüm notları: https://typeorm.io/docs/releases/1.0/release-notes/
- TypeScript 7.0 duyurusu (8 Temmuz 2026): https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/

Resmi kaynaklarda **bulunamayanlar** (yükseltme sırasında elle kontrol edilmeli): TypeScript 7'nin `experimentalDecorators`/`emitDecoratorMetadata` desteği (NestJS'in bağımlılık enjeksiyonu buna dayanır); ts-jest ve ts-node'un TS 7 desteği; `@nestjs/cqrs`, `bull`, `throttler`, `swagger` ve `schedule` paketlerinin v12'deki ayrıntılı değişiklikleri; TypeORM 1.0'da `simple-array` ve `findOne()`'ın seçeneksiz çağrısı.
