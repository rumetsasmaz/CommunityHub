"""Her ekip üyesi için Claude'a tek dosyada verilecek çalışma paketini üretir.
Kullanım (repo kökünde): python docs/ekip/ai-paket/uret.py .
Issue metinleri ya da görev sırası değişince tekrar çalıştır ve PR aç.
Görev metinleri GitHub issue'larından çekilir (gh CLI)."""
import json, os, subprocess, sys

REPO = "rumetsasmaz/CommunityHub"
root = sys.argv[1]
claude_md = open(os.path.join(root, "CLAUDE.md"), encoding="utf-8").read()
claude_md = claude_md.split("\n", 1)[1]  # ilk başlığı at

P = {
 "atacan": dict(ad="Atacan", gh="Atacanow", alan="Frontend (Next.js + React)",
   seviye="Git'e ve proje geliştirmeye yeni başlıyor. TypeScript/React deneyimi az. Her kavramı ilk geçtiği yerde basitçe açıkla, Git komutlarını tek tek ne yaptıklarıyla birlikte ver.",
   tur={1:[10,4], 2:[14,16,12], 3:[28,27]}),
 "yakup": dict(ad="Yakup", gh="yakupturhan0", alan="Git/GitHub otomasyonu, testler, frontend",
   seviye="Git'e ve proje geliştirmeye yeni başlıyor. Her kavramı ilk geçtiği yerde basitçe açıkla, Git komutlarını tek tek ne yaptıklarıyla birlikte ver.",
   tur={1:[9,1,2], 2:[22,15,13], 3:[25,24]}),
 "suayb": dict(ad="Şuayb", gh="suaybsavcu", alan="Backend (NestJS)",
   seviye="Biraz programlama ve Git bilgisi var, NestJS ve bu mimaride yeni. Temel Git'i tekrar anlatma ama NestJS kavramlarını (guard, pipe, DI, CQRS) açıkla.",
   tur={1:[3,6], 2:[18,20,7], 3:[23]}),
 "rumet": dict(ad="Rumet", gh="rumetsasmaz", alan="Backend + ekip liderliği (review ve merge)",
   seviye="Ekip lideri. Biraz deneyimi var. Kod görevlerinin yanında ekibin PR'larını review edip merge ediyor; review sorularında da yardım et (bir PR'da neye bakmalı, nasıl yorum yazmalı).",
   tur={1:[8,5], 2:[17,19,21], 3:[26]}),
}
TUR = {1:"Tur 1: Temeller (hafta 1-4)", 2:"Tur 2: Eksik ekranlar ve sağlamlık (hafta 5-8)", 3:"Tur 3: Kalite ve yenileme (hafta 9-12)"}

def issue(n):
    r = subprocess.run(["gh","issue","view",str(n),"-R",REPO,"--json","title,body,url"],
                       capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(r.stdout)

cache = {}
for p in P.values():
    for lst in p["tur"].values():
        for n in lst:
            if n not in cache: cache[n] = issue(n)

os.makedirs(os.path.join(root, "docs/ekip/ai-paket"), exist_ok=True)
for key, p in P.items():
    order = [n for t in (1,2,3) for n in p["tur"][t]]
    s = []
    s.append(f"# {p['ad']} — Claude çalışma paketi\n")
    s.append("> **Nasıl kullanılır:** claude.ai'de yeni bir sohbet aç, bu dosyayı sohbete **ekle** (ya da tamamını yapıştır) ve "
             f"şunu yaz: *\"Ben {p['ad']}. Şu an #<issue numarası> üzerindeyim, başlayalım.\"* Her yeni görevde yeni sohbet aç ve dosyayı tekrar ekle. "
             "Bu dosya her şeyi içerir; başka dosya yüklemene gerek yok. Claude bir dosyanın içeriğini isterse o dosyayı aç ve yapıştır.\n")
    s.append("Bu dosya otomatik üretilir (`docs/ekip/ai-paket/`). Görev metinleri GitHub issue'larının kopyasıdır; elle düzenleme.\n")
    s.append("---\n\n## 1. Claude için talimatlar\n")
    s.append(f"""Bu bölüm sana, Claude. Karşındaki kişi **{p['ad']}** (GitHub: `{p['gh']}`), CommunityHub projesinde çalışan bir öğrenme ekibinin üyesi.
Alanı: {p['alan']}.
Seviyesi: {p['seviye']}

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
6. Görev bitince PR şablonundaki "Ne öğrendim" bölümünü ve `docs/learning/{key}.md` notunu **kullanıcının kendi cümleleriyle** yazmasına
   soru sorarak yardım et; sen yazma.
7. İlk mesajında kısa tut: kendini tanıt, görev numarasını teyit et, ilk adım olarak hangi dosyaları okuyacağınızı söyle.
""")
    s.append("## 2. Görev sırası\n")
    s.append("| Tur | Sıra | Issue | Başlık |\n|---|---|---|---|")
    k = 1
    for t in (1,2,3):
        for n in p["tur"][t]:
            s.append(f"| {t} | {k} | [#{n}]({cache[n]['url']}) | {cache[n]['title']} |")
            k += 1
    s.append("\nBir görev merge olmadan sıradakine başlama (aynı anda tek açık PR). Erken bitirirsen boşta kalan işleri liderine sor "
             "(ör. #5'in frontend kısmı: raporla butonu ve moderasyon sayfası).\n")
    if key == "rumet":
        s.append("Rumet ayrıca ekibin tüm PR'larını review edip merge eder. Review kontrol listesi ve merge adımları: `docs/ekip/kisiler/rumet.md` Bölüm 2-3.\n")
    s.append("---\n\n## 3. Proje kuralları ve mimari (CLAUDE.md)\n")
    s.append(claude_md.replace("\n# ", "\n### ").replace("\n## ", "\n### "))
    s.append("\n---\n\n## 4. Görev metinleri\n")
    for t in (1,2,3):
        s.append(f"\n### {TUR[t]}\n")
        for n in p["tur"][t]:
            iss = cache[n]
            body = iss["body"].replace("\n### ", "\n##### ").replace("\r\n", "\n")
            s.append(f"#### #{n} — {iss['title']}\n\nLink: {iss['url']}\n\n{body}\n")
    s.append("---\n\n## 5. Git hızlı başvuru\n")
    s.append("""```powershell
git switch main; git pull                 # görev başında: main'i güncelle
git switch -c <branch-adı>                # görev branch'i aç (adı issue'da yazıyor)
git status                                # ne değişti?
git add -p                                # değişiklikleri parça parça seç
git commit -m "feat(alan): ne yaptın"     # Conventional Commits
git push -u origin <branch-adı>           # ilk push; sonra sadece: git push
git merge main                            # main ilerlediyse branch'ini güncelle (önce: git switch main; git pull; git switch <branch>)
```
Asla: `main`'e push, `git push --force`, `git reset --hard`, `.env` commit'lemek. Ayrıntı: `docs/ekip/GIT-REHBERI.md`.
""")
    guide = open(os.path.join(root, f"docs/ekip/kisiler/{key}.md"), encoding="utf-8").read()
    guide = guide.split("\n", 1)[1].replace("\n### ", "\n##### ").replace("\n## ", "\n#### ")
    s.append("\n---\n\n## 6. Kişisel rehber (docs/ekip/kisiler/" + key + ".md)\n")
    s.append("Görevlerin adım adım nasıl yürütüleceği, okunacak dosyalar ve kontrol soruları. Claude: kullanıcıyı bu adımlarla yönlendir.\n")
    s.append(guide)
    out = os.path.join(root, f"docs/ekip/ai-paket/{key}.md")
    open(out, "w", encoding="utf-8", newline="\n").write("\n".join(s))
    print(out, os.path.getsize(out), "bytes", "issues:", order)
