# Git rehberi

Bu rehber Git'i hiç bilmeyen birinin ekipte rahatça çalışabilmesi için yazıldı. Komutları ezberleme;
her birinin **ne yaptığını** anla. Takıldığında §7'ye bak.

## 1. Kavramlar: kafandaki resim

Git, bir klasördeki dosyaların **geçmişini** tutan bir araçtır. Her kaydettiğin an (commit) bir fotoğraf gibidir;
istediğin zaman geri bakabilir, karşılaştırabilirsin.

| Terim | Ne demek | Benzetme |
|---|---|---|
| **Repository (repo)** | Projenin tüm dosyaları + tüm geçmişi | Bir kitabın bütün taslakları |
| **Commit** | Değişikliklerin kaydedilmiş bir fotoğrafı, bir mesajla | "Bölüm 3'ü yazdım" notlu kayıt |
| **Branch** | Ana çizgiden ayrılan, kendi commit'lerini biriktirdiğin kol | Kitabın kendi kopyanda denediğin bir bölüm |
| **`main`** | Herkesin ortak kabul ettiği, çalışan ana branch | Yayınlanmış kitap |
| **Remote / `origin`** | Repo'nun GitHub'daki kopyası | Ortak rafta duran kitap |
| **`upstream`** | Bizim forkladığımız asıl proje (HappyHackingSpace) | Kitabın orijinal yayınevi |
| **Fork** | Başkasının reposunun senin (bizim) hesabındaki kopyası | Kendi baskımız |
| **Clone** | GitHub'daki repoyu bilgisayarına indirmek | Raftan kitabı alıp eve götürmek |
| **Push** | Yerel commit'lerini GitHub'a göndermek | Eve götürdüğün değişiklikleri rafa geri koymak |
| **Pull** | GitHub'daki yeni commit'leri bilgisayarına almak | Raftaki yeni bölümleri kendi kopyana eklemek |
| **Pull Request (PR)** | "Benim branch'imdeki değişiklikleri `main`'e alır mısınız?" isteği | Editöre "bu bölümü kitaba ekleyelim mi?" demek |
| **Review** | PR'daki kodun başka biri tarafından okunup yorumlanması | Editörün okuyup not düşmesi |
| **Merge** | Bir branch'in değişikliklerini diğerine birleştirmek | Bölümün kitaba eklenmesi |
| **Conflict** | İki kişi aynı satırı farklı değiştirdiğinde Git'in "hangisi?" diye sorması | İki yazarın aynı paragrafı farklı yazması |

Üç yer var ve dosyaların hangisinde olduğunu bilmek her şeyi kolaylaştırır:

```
 Çalışma klasörü  ──git add──▶  Staging (sahne)  ──git commit──▶  Yerel repo  ──git push──▶  GitHub (origin)
 (dosyaları düzenlediğin yer)   (commit'e girecekler)              (senin geçmişin)              (ortak geçmiş)
```

## 2. İlk kurulum (bir kez)

```powershell
git config --global user.name "Adın Soyadın"
git config --global user.email "github-e-postan@ornek.com"   # GitHub hesabındaki e-posta
git clone https://github.com/rumetsasmaz/CommunityHub.git
cd CommunityHub
git remote -v        # origin → rumetsasmaz/CommunityHub görmelisin
```

> `git clone` sana repo'yu indirir ve `origin` adında bir remote'u otomatik ekler.

## 3. Her görevin başında

```powershell
git switch main              # ana branch'e geç
git pull                     # GitHub'daki en yeni main'i al
git switch -c feat/clubs-frontend   # yeni branch aç ve ona geç (-c = create)
git branch --show-current    # şu an hangi branch'teyim? → feat/clubs-frontend
```

**Neden önce `pull`?** Branch'ini eski bir `main`'den açarsan, başkalarının bitirdiği işler sende olmaz ve
sonradan çakışma çıkar.

Branch adı her zaman issue'nda yazıyor. Biçim: `<tür>/<kısa-açıklama>`

| Tür | Ne için |
|---|---|
| `feat/` | Yeni özellik |
| `fix/` | Hata düzeltme |
| `test/` | Test ekleme |
| `docs/` | Doküman |
| `ci/` | Otomasyon, GitHub Actions |
| `chore/` | Bakım işleri |

## 4. Çalışırken: küçük adım, sık commit

```powershell
git status                   # ne değişti? hangi dosyalar staging'de?
git diff                     # değişikliklerin satır satır hali (q ile çık)
git add frontend/src/hooks/use-clubs.ts    # bu dosyayı commit'e dahil et
git add -p                   # değişiklikleri parça parça göster, her birine y/n de (en güvenlisi)
git commit -m "feat(clubs): use-clubs hook'unu ekle"
```

**`git add .` kullanma** (ya da kullanmadan önce mutlaka `git status` ile bak). Yanlışlıkla `.env`,
log dosyası ya da ilgisiz bir değişiklik commit'e girebilir.

### İyi commit mesajı

Biçim (Conventional Commits): `<tür>(<alan>): <ne yaptın, emir kipiyle>`

```
feat(clubs): kulüp detay sayfasını ekle
fix(auth): token süresi dolunca girişe yönlendir
test(tasks): Task entity durum geçişlerini test et
docs(learning): atacan öğrenme notları
```

Kötü örnekler: `update`, `fix`, `asdasd`, `son hali`, `çalışıyor artık`.
Bir commit **tek bir şey** anlatmalı. "Hook'u ekle ve sayfayı yap ve menüyü düzelt" = üç commit.

## 5. GitHub'a gönder ve PR aç

```powershell
git push -u origin feat/clubs-frontend     # ilk push (-u: bu branch'i origin'deki ile eşle)
git push                                   # sonraki push'lar için bu yeterli
```

İlk push'tan sonra GitHub'da repo sayfasında sarı bir **Compare & pull request** butonu çıkar.

1. **Base: `main`** ← **compare: `feat/clubs-frontend`** olduğundan emin ol. (Base asla `HappyHackingSpace/...` olmasın!
   Fork'larda GitHub bazen varsayılan olarak asıl projeyi seçer. Seçili değilse `rumetsasmaz/CommunityHub` seç.)
2. Başlık: commit mesajı gibi. Örn. `feat(clubs): kulüp ekranları`
3. Açıklama: şablon otomatik gelir. Hepsini doldur. `Closes #4` yaz (issue numaran) — merge olunca issue kendiliğinden kapanır.
4. İş bitmediyse **Create draft pull request** seç. Bitince PR sayfasında **Ready for review**.
5. Sağdan **Reviewers** → `rumetsasmaz`.

### Review'dan sonra

Yorumları oku. Her biri için ya düzelt ya da neden öyle bıraktığını cevap olarak yaz.
Düzeltmek için **aynı branch'te** değiştir, commit at, `git push`. PR otomatik güncellenir; yeni PR açma.

### Merge olduktan sonra

```powershell
git switch main
git pull                       # senin işin artık main'de
git branch -d feat/clubs-frontend   # yerel branch'i sil (GitHub'dakini otomatik siliniyor)
```

## 6. `main` ilerlediyse branch'imi nasıl güncellerim?

Sen çalışırken başkasının PR'ı merge olduysa, senin branch'in geride kalır. PR sayfası "This branch is out-of-date"
diyebilir ya da conflict gösterebilir.

```powershell
git switch main
git pull
git switch feat/clubs-frontend
git merge main                 # main'deki yenilikleri kendi branch'ine al
git push
```

> İleride `git rebase` de öğreneceğiz; başlangıçta `merge` daha güvenli çünkü geçmişi değiştirmez ve force push gerektirmez.

### Conflict (çakışma) çıkarsa

Git sana hangi dosyada olduğunu söyler. Dosyayı açınca şunu görürsün:

```
<<<<<<< HEAD
senin branch'indeki hali
=======
main'den gelen hali
>>>>>>> main
```

1. Panik yok, hiçbir şey kaybolmadı.
2. İki tarafı da **oku**. Neden ikisi de değişmiş? Hangisi doğru, yoksa ikisi birleşmeli mi?
3. Doğru hali bırak, `<<<<<<<`, `=======`, `>>>>>>>` satırlarını sil.
4. `git add <dosya>` → `git commit` (mesaj hazır gelir) → `git push`.
5. Emin değilsen o kodu yazan kişiye sor. AI'a sorarken iki tarafı da göster ve **önce açıklamasını** iste.

Vazgeçmek istersen (merge'ün ortasındaysan): `git merge --abort` → her şey merge'den önceki haline döner.

## 7. Sık yaşanan sorunlar

| Durum | Ne yap |
|---|---|
| `main` üzerindeyken commit attım | Push etme! `git switch -c feat/dogru-ad` → commit'in yeni branch'e taşınır. Sonra `git switch main` ve `git reset --hard origin/main` (lidere sor). |
| Push reddedildi: `protected branch` | `main`'e push etmeye çalıştın. Doğru: kendi branch'ine push et. |
| Push reddedildi: `fetch first` / `non-fast-forward` | GitHub'daki branch'inde sende olmayan commit var. `git pull` sonra `git push`. |
| Commit mesajını yanlış yazdım (henüz push etmedim) | `git commit --amend -m "doğru mesaj"` |
| Bir dosyadaki değişikliği geri almak istiyorum | `git restore <dosya>` — **dikkat:** o dosyadaki kaydedilmemiş değişiklikler gider. |
| Yanlış dosyayı `git add` ettim | `git restore --staged <dosya>` (dosya değişmez, sadece staging'den çıkar) |
| Değişikliklerimi kaybetmeden branch değiştirmem lazım | `git stash` → branch değiştir → geri dönünce `git stash pop` |
| `.env`'i yanlışlıkla commit'ledim | Push ettiysen **hemen** lidere yaz. İçindeki şifreler değiştirilmeli. |
| Ne yaptığımı anlamadım, her şey karıştı | Hiçbir komut çalıştırma. `git status` ve `git log --oneline -5` çıktısını gruba at. |

## 8. Yararlı okuma komutları (hiçbir şeyi değiştirmezler)

```powershell
git status                     # şu anki durum
git log --oneline --graph -15  # son 15 commit, branch'lerle
git diff main                  # main'e göre benim branch'imde ne değişti
git show <commit-id>           # bir commit'te ne değişti
git blame <dosya>              # her satırı kim, hangi commit'te yazdı
```

## 9. Asla yapma

- `main`'de çalışmak ya da `main`'e push etmeye uğraşmak
- `git push --force` (kendi branch'inde bile lidere sormadan)
- `.env`, şifre, token commit'lemek
- Başkasının branch'ine onun haberi olmadan push etmek
- Anlamadığın bir Git komutunu AI söyledi diye çalıştırmak — önce "bu komut ne yapacak, geri alınabilir mi?" diye sor
