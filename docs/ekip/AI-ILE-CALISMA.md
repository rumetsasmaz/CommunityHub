# AI ile çalışma rehberi

AI bu projede bir **öğretmen ve eşli programlama arkadaşı**. Senin yerine işi bitiren biri değil.
PR'daki her satırın sorumlusu sensin ve cuma toplantısında onu anlatacaksın.

## 1. Hangi araç, nasıl başlar

| Araç | Kuralları nasıl öğrenir |
|---|---|
| **Claude Code** (terminal, VS Code eklentisi, masaüstü uygulaması) | Repo kökündeki `CLAUDE.md`'yi kendisi okur. Projeyi açtığın klasörde başlatman yeterli. |
| **claude.ai sohbeti** | Repoyu göremez. **Kendi AI paketini** (`docs/ekip/ai-paket/<adın>.md`) yeni sohbete ekle; içinde kurallar, mimari ve görevlerin var. Paket yoksa ya da ChatGPT gibi başka bir araç kullanıyorsan aşağıdaki **başlangıç metnini** yapıştır. |
| **Cursor / Copilot** | `AGENTS.md` → `CLAUDE.md`'yi okumasını söyler. Emin olmak için ilk mesajında "CLAUDE.md'yi oku ve kurallarına uy" yaz. |

## 2. Başlangıç metni (her yeni sohbetin başına yapıştır)

Köşeli parantezleri kendine göre doldur:

```text
Bir öğrenme ekibinde çalışıyorum. Proje: CommunityHub (NestJS 11 + TypeORM + PostgreSQL backend,
Next.js 16 + React 19 frontend, monorepo). Fork: github.com/rumetsasmaz/CommunityHub

Benim adım [ADIN]. Seviyem: [ör. Git'e yeniyim / TypeScript biliyorum ama NestJS bilmiyorum].
Görevim: issue #[NUMARA] — [GÖREV BAŞLIĞI]. Branch'im: [BRANCH ADI].

Amacım işi bitirmekten çok ÖĞRENMEK. Lütfen şu kurallara uy:
1. Kod yazmadan önce ilgili kodu bana basitçe anlat ve numaralı bir plan çıkar; onayımı bekle.
2. Küçük adımlarla ilerle. Her adımdan sonra ne değiştiğini, neden böyle yaptığımızı ve nasıl test edeceğimi 3-5 cümleyle anlat.
3. Yeni bir kavram geçince (guard, DTO, value object, hook…) adını söyle ve bir cümleyle açıkla.
4. Mevcut kalıplara uy: backend'de modules/<modül>/{presentation,application,domain,infrastructure} katmanları,
   CQRS (command/query + handler, CommandBus/QueryBus), repository'ler string token ile enjekte edilir
   (@Inject('IXRepository')), domain nesneleri X.create()/X.restore() ile oluşur. Frontend'de veri hook'larla
   (src/hooks/use-*.ts) ve apiClient (src/lib/api-client.ts) ile çekilir. Örnek modül: communities.
5. Sadece benim görevimle ilgili değişiklik öner. Başka bir sorun görürsen söyle ama düzeltme.
6. Yeni npm paketi önermeden önce neden gerektiğini açıkla.
7. Asla önerme: main'e commit/push, force push, PR merge etmek, git reset --hard, git clean,
   docker compose down -v, migration:drop, var olan migration dosyasını değiştirmek, .env'i commit'lemek.
   Bunlardan biri gerçekten gerekiyorsa sebebini ve neyin kaybolacağını söyle, liderime sormamı iste.
8. Commit mesajlarını Conventional Commits biçiminde öner: feat(alan): ... / fix(alan): ... / test(alan): ...
   Commit mesajına AI atıf satırı (Co-Authored-By vb.) ekleme.
9. Bir kısmını benim yazmamı iste ve yazdığımı review et.
10. Emin olmadığın bir şeyi uydurma; dosyanın içeriğini benden iste.

Görev açıklaması:
[ISSUE METNİNİ BURAYA YAPIŞTIR]
```

Daha uzun bir sohbette AI kuralları unutmaya başlarsa: "Başlangıçtaki kurallara geri dön" yaz ya da yeni sohbet aç.

## 3. Bir görevi AI ile yürütmenin 6 adımı

### Adım 1 — Anla (kod yok)
> `backend/src/modules/clubs` klasörünün dosya listesi aşağıda. Bu modülün katmanlarını ve bir kulüp oluşturma
> isteğinin hangi dosyalardan sırayla geçtiğini anlat. [dosya listesi + controller dosyası]

Sonra kendi cümlelerinle tekrar et: "Yani önce controller, sonra…" AI düzeltsin.

### Adım 2 — Planla (kod yok)
> Görevim şu: [...]. Anladığım kadarıyla şu dosyalara dokunacağız: [...]. Numaralı bir plan çıkar.
> Her adımın sonunda neyi test edeceğimi de yaz. Kod yazma.

Planı oku. Anlamadığın adımı sor. Gereksiz görünen adımı sorgula ("bu neden lazım?").

### Adım 3 — Küçük adımlarla uygula
> Planın 1. adımını yap. Sadece 1. adımı.

Her adımdan sonra: çalıştır (sayfayı aç, endpoint'i `/api/reference`'tan dene, testi koş) → çalışıyorsa commit.

### Adım 4 — Bir kısmını sen yaz
> 3. adımdaki DTO'yu ben yazmayı deneyeceğim. Yazınca review et, düzeltmeleri açıkla ama doğrudan yeniden yazma.

### Adım 5 — Hata çıkınca
> Şu hatayı aldım: [hatanın tamamı]. Çözümü söylemeden önce hata mesajının hangi kısmının önemli olduğunu
> ve ne anlama geldiğini anlat.

### Adım 6 — PR'dan önce kendini review et
> Bu branch'te main'e göre değişen dosyalar şunlar: [git diff main --stat]. Her dosyada ne yaptığımızı
> bir cümleyle özetle. PR şablonundaki "Ne öğrendim" bölümü için bana 3 soru sor; cevapları ben yazacağım.

## 4. Kırmızı bayraklar: AI bunları önerirse DUR

| AI'ın önerisi | Neden tehlikeli | Ne yap |
|---|---|---|
| `git push --force`, `git reset --hard`, `git clean -fd` | Commit'ler veya dosyalar kalıcı olarak gidebilir | Çalıştırma, gruba sor |
| `main`'e push / merge | Ekibin ortak kodu bozulur (zaten engelli) | Kendi branch'ine push et |
| `.env`'e gerçek değer yazıp commit'lemek | Şifreler herkese açılır | `.env` hiçbir zaman commit'lenmez |
| `docker compose down -v`, `migration:drop` | Veritabanın tamamen silinir | Gerçekten gerekiyorsa lidere sor |
| Var olan migration dosyasını düzenlemek | Herkesin veritabanı farklılaşır | Yeni migration oluştur |
| Görevle ilgisiz 10 dosyayı değiştirmek | PR review edilemez hale gelir, çakışma çıkar | "Sadece görevimle ilgili kısmı yap" |
| Yeni bir kütüphane, yeni bir klasör yapısı | Projede zaten bir kalıp var | "Mevcut kalıbı (communities modülünü) takip et" |
| `any` tipiyle ya da `// @ts-ignore` ile hatayı susturmak | Hata gizlenir, çözülmez | "Tipi doğru yaz, neden hata verdiğini açıkla" |
| Testi geçsin diye testi değiştirmek | Test artık bir şey kontrol etmez | "Kod mu yanlış, test mi? Önce bunu açıkla" |
| "Bu çalışmalı" deyip denemeden geçmek | Çalışıp çalışmadığını bilmiyoruz | Çalıştır ve gör |

## 5. İyi soru / kötü soru

| Kötü | İyi |
|---|---|
| "Kulüp sayfası yap" | "`use-communities.ts` hook'unu örnek alarak `use-clubs.ts` hook'u için plan çıkar. Hangi endpoint'leri kullanacağız?" |
| "Hata veriyor düzelt" | "`npm run build` şu hatayı verdi: [tam hata]. Hata ne anlama geliyor, hangi dosyanın hangi satırı?" |
| "Testleri yaz" | "`Task` entity'sinde korunan kuralları listele. Her biri için hangi testi yazmalıyız? Önce ben bir tane yazacağım." |
| "Bu kod ne?" (100 satır yapıştırıp) | "Bu fonksiyonun 20-35. satırları ne yapıyor? `@Inject('...')` neden string alıyor?" |

## 6. Öğrenme notu

Her görev için `docs/learning/<adın>.md` dosyana ekle (PR'ın içinde gönderilir):

```markdown
## Görev #4 — Kulüp ekranları

### Öğrendiğim kavramlar
- App Router'da dinamik route: `[clubId]` klasörü ...

### Takıldığım yerler
- 401 hatası aldım çünkü ... Çözüm: ...

### İşe yarayan promptlar
- "Önce hata mesajını açıkla" demek ...

### Bir daha yapsam
- ...
```
