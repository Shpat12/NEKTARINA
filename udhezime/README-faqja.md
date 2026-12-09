# Faqja e Nektarina Sweets

Dosja `website` është faqja e plotë. Kur e ngarkoni online, ngarkoni **vetëm** përmbajtjen e saj: `index.html`, `css`, `js`, `img`. Ky udhëzim mbetet jashtë faqes.

Faqja  Nuk ka nevojë për program apo databazë, sepse janë vetëm skedarë të thjeshtë.

## Si ta shikoni në kompjuter

Hapni skedarin `index.html` me dy klikime. Hapet në shfletues (Chrome, Edge…).

## Çka ka brenda

| Skedari | Çka është |
|---|---|
| `index.html` | Faqja (tekstet, çmimet, linket) |
| `css/style.css` | Pamja (ngjyrat, madhësitë, telefoni) |
| `js/main.js` | Butonat (WhatsApp, menuja, kopjimi i IBAN-it) |
| `img/` | Fotot dhe logoja |

## Ku është faqja në internet

Faqja është publikuar në **Cloudflare** (falas), te adresa:
**https://www.nektarinasweets.workers.dev**

Llogaria e Cloudflare-it është e lidhur me emailin e Nektarinës.

**Si ndryshohet faqja online:**
1. Ndryshoni skedarët në dosjen `website`.
2. Bëni zip përmbajtjen e saj: zgjidhni `index.html`, `css`, `js`, `img`, klikoni me të djathtën dhe zgjidhni *Send to → Compressed (zipped) folder*.
3. Te Cloudflare hapni **Workers & Pages** → Worker-i **www**, dhe me butonin për ngarkimin e versionit të ri (Static Assets) ngarkoni zip-in.
4. Hapni faqen dhe shtypni **Ctrl + F5**.

**Nëse e ndërroni adresën** (p.sh. kur të blini domain-in `nektarinasweets.com`): hapni `index.html`, kërkoni (Ctrl+F) `https://www.nektarinasweets.workers.dev/` dhe ndërrojeni me adresën e re **në të gjitha vendet**. Janë 5 vende në krye të faqes. Kështu, kur ndahet linku në WhatsApp, Facebook ose Instagram, del fotoja me logon.

Faqja punon edhe në çdo hosting tjetër: ngarkohet e gjithë dosja ashtu siç është.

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
