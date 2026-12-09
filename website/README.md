# Faqja e Nektarina Sweets

Kjo dosje është faqja e plotë. Nuk ka nevojë për program apo databazë, sepse janë vetëm skedarë të thjeshtë.

## Si ta shikoni në kompjuter

Hapni skedarin `index.html` me dy klikime. Hapet në shfletues (Chrome, Edge…).

## Çka ka brenda

| Skedari | Çka është |
|---|---|
| `index.html` | Faqja (tekstet, çmimet, linket) |
| `css/style.css` | Pamja (ngjyrat, madhësitë, telefoni) |
| `js/main.js` | Butonat (WhatsApp, menuja, kopjimi i IBAN-it) |
| `img/` | Fotot dhe logoja |

## Si ta vendosni në internet (hostimi)

1. Ngarkoni **të gjithë dosjen** (`index.html`, `css`, `js`, `img`) te hostingu i biznesit, në dosjen kryesore të faqes (zakonisht quhet `public_html` ose `www`).
2. Strukturën mbajeni siç është. Mos i ndani skedarët nëpër dosje të tjera.
3. Kur ta keni adresën e faqes, p.sh. `https://www.emri-juaj.com`, hapni `index.html` dhe te rreshti:
   ```html
   <meta property="og:image" content="img/og-image.jpg">
   ```
   shkruajeni adresën e plotë:
   ```html
   <meta property="og:image" content="https://www.emri-juaj.com/img/og-image.jpg">
   ```
   Kështu, kur e ndani linkun në WhatsApp, Facebook ose Instagram, del foto me logon.
4. Linkun e faqes vendoseni në bio të Instagram-it dhe në Facebook.

## Ndryshime të shpeshta

Hapni `index.html` me Notepad ose me ndonjë program tjetër për tekst, kërkoni tekstin (Ctrl+F) dhe ndryshojeni.

**Çmimet.** Kërkoni emrin e pakos, p.sh. `Mix i shijeve`. Çdo çmim duhet ndryshuar në **dy vende**:
```html
<span class="pr">15€</span>   ← çmimi që shihet në faqe
data-wa="... Mix i shijeve (19 pjesë – 15€)."   ← mesazhi që shkon në WhatsApp
```

**Orari.** Nëse ndryshon orari, ndryshojeni në 3 vende:
1. `js/main.js`, rreshti `var ORARI = ...`: ditët dhe orët. Nga ky rresht del etiketa lart "Hapur tani / Mbyllur tani".
2. `index.html`: kërkoni `E Martë – E Shtunë` dhe ndryshojeni kudo ku del.
3. `index.html`: `openingHoursSpecification` në krye, që e lexon Google.

**Numri i WhatsApp-it.** Ndryshohet në `js/main.js`, te `var WHATSAPP = '38345404819';`. Shkruhet me 383 përpara, pa 0 në fillim dhe pa hapësira.

**Fotot.** Zëvendësoni foton në dosjen `img/` me një foto tjetër **me të njëjtin emër**, p.sh. `bakllava.jpg`. Fotot mbajini nën 1 MB.

**Animacionet.** Faqja ka animacione të lehta për të gjithë: hyrja e tekstit dhe fotove, fotot që notojnë dhe kartat që dalin kur zbret poshtë. I bën karta grafike, ndaj nuk e rëndojnë kompjuterin.

## Linket që përdor faqja

- Instagram: https://www.instagram.com/nektarinasweets/
- Facebook: https://www.facebook.com/NgaNektarina/
- Wolt: https://wolt.com/sq/xkx/pristina/venue/nektarina-sweets
- Telefon / WhatsApp / Viber: 045 404 819
- Fondacioni Freskia: https://www.fondacionifreskia.org (IBAN XK05 1701 0016 0007 4675)
