# Cosmobila — site de prezentare

Site static (Astro + Tailwind CSS), optimizat SEO și mobile-first, pentru **Cosmobila** (Future Furniture SRL). Găzduire pe **GitHub Pages**.

## Tehnologii
- **Astro** (Static Site Generation) + **Tailwind CSS** (paletă scandinavă, tokeni în `tailwind.config.mjs`)
- Animații la scroll (fade-up blând prin IntersectionObserver) + **View Transitions** între pagini
- Galerie Masonry cu filtrare pe categorii + lightbox (JS vanilla, zero dependențe)
- Formular de contact prin **Web3Forms**, hartă **Google Maps**
- Imagini **WebP** procesate automat (vezi mai jos), lazy-loading

## Structură
```
public/portofoliu/{bucatarii,living,dressing,dormitoare}/   imagini WebP (full + thumb)
public/CNAME                domeniul custom
src/data/site.ts            ⚠ DATE DE COMPLETAT (contact, fiscale, chei)
src/data/portfolio.json     manifestul galeriei (generat automat)
src/pages/                  index, portofoliu, despre, contact, 404, sitemap.xml
src/components/             Header, Footer, Hero, Gallery, ContactForm etc.
_work/                      scripturi procesare imagini (NU se publică)
.github/workflows/deploy.yml  publicare automată pe gh-pages
```

## ⚠ De completat înainte de publicare — `src/data/site.ts`
Toate câmpurile marcate cu `⚠` sunt placeholdere:
- [ ] **domain** + `public/CNAME` + `astro.config.mjs` → domeniul real RoTLD
- [ ] **telefon**, **email**, **adresă**
- [ ] **date fiscale**: CUI și nr. Reg. Comerțului (Future Furniture SRL)
- [ ] **web3formsKey** → cont gratuit pe [web3forms.com](https://web3forms.com) (formularul afișează un avertisment până atunci)
- [ ] **mapsEmbed** → Google Maps → Share → *Embed a map* → copiază URL-ul din `src`
- [ ] linkuri **social** (Facebook confirmat, Instagram/TikTok opțional)

## Comenzi
```bash
npm install      # instalare dependențe
npm run dev      # server local (http://localhost:4321)
npm run build    # generează /dist
npm run preview  # previzualizează build-ul
```

## Reprocesarea imaginilor
Pozele sursă sunt în `date_cosmobila/`. Pentru a re-genera galeria:
```bash
python _work/process_images.py
```
Convertește în WebP (2 dimensiuni), aplică retuș subtil (white-balance + luminozitate)
și rescrie `src/data/portfolio.json`. Categorisirea (index → categorie) e în acel script.

## Publicare pe GitHub Pages
1. Inițializează git și urcă pe GitHub (ramura `main`):
   ```bash
   git init && git add . && git commit -m "Site Cosmobila"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. Workflow-ul `.github/workflows/deploy.yml` rulează automat și publică `/dist` pe ramura **gh-pages**.
3. În **Settings → Pages**: Source = *Deploy from a branch*, Branch = **gh-pages** / root.
4. La **Custom domain** pune domeniul tău (același ca în `CNAME`) și bifează *Enforce HTTPS*.
5. La registrarul RoTLD: setează DNS-ul (`A` către IP-urile GitHub Pages + `CNAME www` către `<user>.github.io`).
