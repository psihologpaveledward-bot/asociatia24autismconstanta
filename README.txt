Asociația 24 — Pachet site static
===============================

Ce include:
- index.html
- styles.css
- script.js
- folder assets/ (logo + placeholders)
- README.txt (instrucțiuni rapide)

Cum public pe o platformă gratuită (ex: Netlify / GitHub Pages / Vercel):
1. Descarcă arhiva `asociatia24_site.zip`.
2. Creează un cont gratuit la Netlify (https://netlify.com) sau GitHub.
3. Netlify: trage și plasează folderul dezarhivat în zona "Drag & drop a site folder" din dashboard — site-ul va fi public în câteva secunde.
   GitHub Pages: creează un repository, încarcă fișierele (upload) și activează Pages din setări (branch: main / folder: root).
   Vercel: importă un repository Git sau folosește "Deploy" -> "Upload" pentru un site static.
4. Înlocuiește fișierele placeholder:
   - `assets/logo-placeholder.svg` -> cu logo-ul tău (păstrează numele sau actualizează tag-ul <img> din index.html).
   - În `index.html` actualizează emailul, IBAN-ul, link-ul de donații (`#donateLink`) și imaginile din folderul `assets`.
5. Daca vrei formular funcțional: configurează Netlify Forms, Formspree, sau un serviciu similar și setează atributul `action` în formular.

Dacă vrei, te pot pregăti pas-cu-pas pentru upload (să-ți notez exact ce apeși în Netlify).  
