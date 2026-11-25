# EasyCodey — publicatie op GitHub en Render

**Laatst bijgewerkt:** 18 november 2026
**Projectmap:** `C:\Users\Home\Desktop\FLL`

Dit document beschrijft hoe EasyCodey lokaal is voorbereid en hoe de publicatie naar GitHub en Render verloopt. Geheime waarden (tokens, sleutels, toegangscodes) staan **niet** in dit bestand.

## Status: live

| Onderdeel | Status |
|---|---|
| GitHub-repository | ✅ https://github.com/yousefabujarad2014-beep/easycodey (openbaar) |
| GitHub Pages | ✅ https://yousefabujarad2014-beep.github.io/easycodey/ |
| Laatste code-build | ✅ laatste commit op `main` (v17 + doneren in de app + eigenaarsdiploma + robuustere tellers); alle tests en audits groen |
| Doneren in de app (v17) | ✅ zichtbare **♥**-knop (tooltip **Doneer**) opent het IBAN-venster met kopieerknop, ook zonder server op GitHub Pages |
| Eigenaarsdiploma (v17) | ✅ **Diploma Bedrijfseigenaar** staat op `#/diploma` voor het ingelogde eigenaarsaccount, buiten het beheerpaneel |
| Chique huisstijl + nieuw logo | ✅ ivoor/diepgroen/goud, Fraunces en eigen monogram |
| Editor (v16) | ✅ regelnummers, code-kleuren, cursorpositie, telefoontoetsenbalk, **Bekijk regel N** en slimme inspringing (Enter na `:`, Shift+Tab) |
| Privacy en leesbaarheid (v16) | ✅ privacyoverzicht, alles wissen met twee bevestigingen, tekstgrootte en meer contrast |
| Netwerkbadge (v16) | ✅ duidelijke online/offline melding; werk blijft bewaard |
| AI-intake en betrouwbaarheid (v16) | ✅ eerst vragen waar je hulp bij nodig hebt, drie automatische pogingen, kortere antwoorden |
| Zoekbalkfix (v16) | ✅ je gebruikersnaam verschijnt na verversen niet meer in het zoekveld, ook niet als de browser het veld pas later of bij focus vult |
| Optionele accounts | ✅ `#/profiel`, snelle aanmelding met naam + wachtwoord, optioneel contact en JSON-back-up |
| Chatknop na inloggen | ✅ footer, zwevende knop en chatkaart op het profiel (geen dubbele knop in de header) |
| Eigenaarspaneel | ✅ `#/eigenaar`, eigenaarslogin zonder code, lokale profielen, voortgang, mededeling, app-status en download |
| Inzichten | ✅ ingebouwde anonieme teller voor unieke bezoekers, bezoeken, unieke installaties en APK-downloads; opt-out per toestel |
| Eigen teller (optioneel) | ✅ gratis Cloudflare Worker + D1 in `worker/`, met automatische terugval op Abacus |
| Gratis Android-download | ✅ `/download/` met ondertekende APK 1.0.0, SHA-256, installatie-uitleg en FAQ — zonder Google Play |
| Invoerhulp | ✅ `input()` toont de vraag en een tekstvak in het venster bovenaan |
| Programmeer-editor | ✅ `#/programmeren`, Pyodide in de browser |
| Installeerbare app (PWA) | ✅ manifest, service worker, offline-cache en **volledig automatische updates** |
| Privacybeleid | ✅ `/privacy/` met uitleg over lokale opslag, geen verkoop en contact |
| Google Play (TWA) | ⏳ technisch voorbereid: TWA-project, keystore, `assetlinks.json`, AAB, iconen, screenshots en store-tekst. Publicatie wacht op een Play Developer-account |
| Render (online AI-coach) | ⏳ optioneel voor een eigen server of OpenAI-sleutel; de gratis online AI werkt al zonder server |

Op GitHub Pages draait alleen de statische site. De **gratis online AI-coach werkt daar wel**: hij gebruikt een gratis AI-dienst waarvoor geen account of sleutel nodig is. Alleen de server-doneerlink valt weg; de IBAN komt uit `site-config.json`. Werkt de gratis AI even niet, dan gebruikt de site automatisch de offline coach. Het Python-Python-ruimte, de programmeer-editor, alle 161 projecten en de installeerbare app werken volledig.

---

## 1. Lokale hulpmiddelen

Git en GitHub CLI zijn portable geïnstalleerd, zonder admin-rechten en buiten de projectmap:

| Tool | Versie | Pad |
|---|---|---|
| GitHub CLI | 2.103.3 | `C:\Users\Home\AppData\Local\Programs\EasyCodeTools\gh\bin\gh.exe` |
| Git (MinGit) | 2.56.0.4 | `C:\Users\Home\AppData\Local\Programs\EasyCodeTools\git\cmd\git.exe` |

De mappen:

```
C:\Users\Home\AppData\Local\Programs\EasyCodeTools\
├── gh\          GitHub CLI
├── git\         Portable Git
└── PUBLICATIE.md  Kopie van dit document
```

Deze tools staan bewust buiten de projectmap, zodat ze niet in de repository terechtkomen.

### Tools gebruiken in een PowerShell-sessie

```powershell
$env:Path = "$env:LOCALAPPDATA\Programs\EasyCodeTools\gh\bin;$env:LOCALAPPDATA\Programs\EasyCodeTools\git\cmd;$env:Path"
gh --version
git --version
```

---

## 2. GitHub-login

De login loopt via de officiële device-flow van GitHub CLI:

```powershell
gh auth login --hostname github.com --git-protocol https --web
```

1. Open **https://github.com/login/device**
2. Voer de eenmalige code in die in de chat of op het klembord staat.
3. Log in en keur **GitHub CLI** goed.
4. Controleer daarna:

```powershell
gh auth status
```

### Status

- [ ] GitHub CLI geautoriseerd
- [ ] Repository aangemaakt
- [ ] Bestanden gecommit en gepusht

> De eenmalige code verloopt na ongeveer 15 minuten. Start het commando opnieuw als de code niet meer werkt. Deel de code niet en bewaar hem niet in dit bestand.

---

## 3. Repository aanmaken en pushen

Zodra `gh auth status` een account toont, gebeurt dit automatisch:

```powershell
$env:Path = "$env:LOCALAPPDATA\Programs\EasyCodeTools\gh\bin;$env:LOCALAPPDATA\Programs\EasyCodeTools\git\cmd;$env:Path"

cd C:\Users\Home\Desktop\FLL
git init -b main
git add .
git commit -m "EasyCodey: 161 Python-projecten met AI-coach"
gh repo create easycodey --public --source=. --remote=origin --push
```

Instellingen:

- **Repositorynaam:** `easycodey`
- **Zichtbaarheid:** openbaar (eenvoudiger voor de gratis Render-tier)
- **Branch:** `main`

Na het pushen staat de code op:

```
https://github.com/<gebruikersnaam>/easycodey
```

### Controleren

```powershell
git status
git log --oneline -1
gh repo view --web
```

---

## 4. Deployen naar Render

EasyCodey heeft **geen build-stap**.

- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Runtime:** Node

Gebruik op Render `npm install` als build-stap. `npm run build` bestaat wel, maar genereert alleen de vaste pagina's en sitemap; die staan al in de repository. `npm install` is veilig omdat er geen dependencies zijn.

### Optie A — Blueprint (aanbevolen)

`render.yaml` staat in de repository. Na het pushen:

1. Open **https://render.com/deploy**
2. Kies **New Blueprint** en koppel de repository `easycodey`.
3. Render leest `render.yaml`.
4. Vul de geheime variabelen in het dashboard in.
5. Deploy.

Of gebruik de directe link (vul je GitHub-gebruikersnaam in):

```
https://render.com/deploy?repo=https://github.com/<gebruikersnaam>/easycodey
```

### Optie B — Handmatige Web Service

1. Ga naar **https://dashboard.render.com**
2. Kies **New → Web Service**
3. Koppel de repository.
4. Runtime **Node**
5. Build Command `npm install`
6. Start Command `npm start`
7. Voeg de omgevingsvariabelen toe.
8. Deploy.

---

## 5. Omgevingsvariabelen op Render

| Variabele | Verplicht | Omschrijving |
|---|---|---|
| `OPENAI_API_KEY` | Nee | Sleutel voor de AI-coach. Zonder sleutel werkt de offline coach. |
| `OPENAI_MODEL` | Nee | Standaard `gpt-4o-mini`. |
| `OPENAI_BASE_URL` | Nee | Standaard `https://api.openai.com/v1`. |
| `ACCESS_CODE` | Nee | Vraagt bezoekers een toegangscode voor de AI-coach. |
| `RATE_LIMIT` | Nee | Maximaal AI-verzoeken per uur per IP, standaard 30. |
| `DONATE_URL` | Nee | Optionele externe doneerlink (Ko-fi, Buy Me a Coffee, PayPal.me, Stripe). Zonder link blijft de doneerknop zichtbaar zolang er een geldig IBAN is. |
| `DONATE_LABEL` | Nee | Tekst op de externe doneerknop. |
| `DONATE_NOTE` | Nee | Toelichting in het doneervenster. |
| `DONATE_IBAN` | Nee | IBAN voor donaties per bankoverschrijving, standaard `BE69 0638 3621 2278`. |
| `DONATE_NAME` | Nee | Naam van de rekeninghouder, standaard `Yousef Abujarad (EasyCodey)`. |
| `DONATE_BANK` | Nee | Banknaam, standaard `Belfius`. |
| `SITE_URL` | Nee | Publieke URL voor `robots.txt` en `sitemap.xml`, standaard `https://yousefabujarad2014-beep.github.io/easycodey`. |
| `PORT` | Automatisch | Render zet deze zelf. |
| `HOST` | Nee | Standaard `0.0.0.0`; niet op `127.0.0.1` zetten. |

Zet sleutels **alleen** in het Render-dashboard, nooit in de repository. `.env` staat in `.gitignore`.

---

## 6. Na de deploy testen

- [ ] Startpagina laadt met 161 projecten en covers.
- [ ] `/projecten/` toont alle 161 projecten, gegroepeerd per categorie.
- [ ] `/idee/<id>/` toont een eigen titel, description en canonical.
- [ ] `/idee/<id>` zonder slash stuurt door naar `/idee/<id>/`.
- [ ] **👀 Bekijk de demo** op een vaste pagina toont de korte demo in de pagina; **🚀 Gebruik de code** opent `?play=1` en voert de code uit.
- [ ] Zoeken, categorie, niveau, duur, vaardigheden, verbergen en sorteren werken.
- [ ] Filters staan in de URL en blijven na verversen bewaard.
- [ ] Projectpagina toont stappen, code en tips.
- [ ] Stappen afvinken werkt en blijft bewaard na herladen.
- [ ] Project afronden geeft confetti en de afgeronde status.
- [ ] Voortgang resetten werkt.
- [ ] Leerpad toont alle niveaus.
- [ ] Mijn ideeën: genereren, openen, verwijderen, exporteren en importeren.
- [ ] AI-coach begrijpt eerst de vraag, vat samen wat je bedoelt en stelt zo nodig 1 of 2 korte vragen vóór de oplossing.
- [ ] AI-coach geeft standaard een gratis online antwoord, zonder account of sleutel.
- [ ] Na elk antwoord verschijnen vervolgvragen, waaronder **Ik bedoelde iets anders**; bij een fout verschijnt **Opnieuw proberen met AI**.
- [ ] **Ik bedoelde iets anders** vult het invoerveld met “Ik bedoelde iets anders. Ik bedoelde eigenlijk: ” en verstuurt nog niets.
- [ ] Het AI-gesprek blijft na verversen bewaard per profiel; **Gesprek wissen** ruimt het op.
- [ ] Een Python-fout (bijv. `print(naam)`) verschijnt in eenvoudig Nederlands met regelnummer, codefragment en tip; **✦ Vraag EasyCoach om hulp** opent de coach met de fout erbij.
- [ ] Online AI uitzetten in de instellingen geeft de offline coach met eigen uitleg en code.
- [ ] Met `OPENAI_API_KEY`: streaming antwoorden via de eigen server en foutfallback.
- [ ] Met `ACCESS_CODE`: zonder code geen AI-antwoord via de eigen server.
- [ ] Het installatievenster toont bij een in-app browser (WhatsApp/Instagram) een waarschuwing en legt uit dat “Beveiligd en privé” de installatie niet blokkeert.
- [ ] Rate limiting geeft 429 na het maximum.
- [ ] Python-Python-ruimte opent en `print("Hallo")` geeft uitvoer.
- [ ] **Programmeren** opent `#/programmeren` en `print("Hallo")` geeft uitvoer.
- [ ] Editor bewaart code na herladen en **Download .py** levert een bestand op.
- [ ] Editor toont **regelnummers** en **code-kleuren**; de cursorindicator toont **Regel N, kolom M**.
- [ ] De **telefoontoetsenbalk** voegt `:`, haakjes, aanhalingstekens, `=`, `#`, 4 spaties en Enter in zonder het toetsenbord te sluiten.
- [ ] **Enter** na een dubbele punt zet automatisch vier spaties klaar; Enter neemt de inspringing over en **Shift+Tab** haalt vier spaties weg.
- [ ] De **Enter-knop** op de telefoontoetsenbalk springt ook automatisch in.
- [ ] Bij een fout op regel 2 toont **Bekijk regel 2** de juiste regel en selecteert die.
- [ ] In **Instellingen** toont het **privacyoverzicht** hoeveel profielen, voortgang, ideeën, chatberichten en editortekens lokaal staan.
- [ ] **🧹 Al mijn gegevens wissen** vraagt twee bevestigingen (waaronder het typen van `WISSEN`), wist alles en meldt daarna dat alles gewist is.
- [ ] **Tekstgrootte** Normaal/Groot/Extra groot werkt en blijft bewaard; bij meer contrast wordt de rand dikker.
- [ ] De **online/offline badge** verschijnt bij offline, legt uit dat werk bewaard blijft en meldt **Weer online** als je terug bent.
- [ ] De **AI-intake** staat klaar bij een nieuw gesprek, verdwijnt na de eerste vraag en komt terug na **Gesprek wissen**.
- [ ] De AI-coach probeert het bij drukte automatisch drie keer en houdt antwoorden kort.
- [ ] Na verversen staat je **gebruikersnaam niet in het zoekveld** en niet in de URL, ook niet als het veld focus heeft of de browser pas later invult.
- [ ] Invoerhulp is zichtbaar bij het Python-ruimte en op een projectpagina; `input()` toont de vraag en een tekstvak in het venster bovenaan.
- [ ] **📥 Offline klaarzetten** laadt Python één keer en toont daarna **✅ Python werkt nu ook offline**; na een app-update blijft dat zo.
- [ ] `#/profiel` laadt en legt uit dat een e-mailadres of telefoonnummer optioneel is.
- [ ] Account aanmaken met naam + wachtwoord, uitloggen, opnieuw inloggen en een fout wachtwoord geven de juiste melding.
- [ ] Na inloggen verschijnt de chatknop in de footer en als zwevende knop; op mobiel en laptop. De header heeft geen tweede chatknop.
- [ ] De chatknop opent EasyCoach; de chatkaart op `#/profiel` werkt ook.
- [ ] Elk account heeft eigen voortgang; **Back-up downloaden** en **Back-up herstellen** werken.
- [ ] Header en footer linken naar **Mijn profiel**.
- [ ] `#/eigenaar` vraagt om de eigenaarscode of het eigenaars-wachtwoord en toont daarna het aantal lokale profielen, de voortgang, de mededeling en **Alles downloaden**.
- [ ] Na **Vergrendelen** opent je **eigenaars-wachtwoord** het paneel opnieuw; een verkeerde code geeft een duidelijke foutmelding.
- [ ] Inloggen met de **eigenaarsnaam en het eigenaars-wachtwoord** op `#/profiel` geeft het label **Eigenaar** en opent `#/eigenaar` zonder code.
- [ ] **Inzicht en updates** toont app-versie, service worker, offline bestanden, opslag, starttijd en de laatste update.
- [ ] Het installatievenster noemt je **browser en toestel**, toont alleen de passende stap en heeft **✅ Is het gelukt?** met de bevestiging **Ik zie EasyCodey in mijn apps**.
- [ ] Toegankelijkheid: de springlink **Ga naar de inhoud** werkt, Tab blijft binnen een open venster en gaat na sluiten terug naar de knop, en **aria-expanded** klopt op de AI-knoppen.
- [ ] **Bezoekcijfers** tonen getallen voor unieke bezoekers, bezoeken, unieke installaties en APK-downloads; **Cijfers verversen** haalt de nieuwste stand op.
- [ ] **Cijferverloop** toont vandaag, sinds 7 dagen en sinds je vorige bezoek; de momentopname blijft alleen op dit toestel.
- [ ] De opt-out op het profiel en **Stop met meten** in het eigenaarspaneel zetten de telling uit; er wordt dan niets verstuurd.
- [ ] Met `counterApi` in `site-config.json` gebruikt de app de eigen Cloudflare-teller; zonder `counterApi` valt hij terug op Abacus.
- [ ] `/download/` laadt het meetscript en telt een klik op de APK als `/event/apk-download`.
- [ ] Projectpagina: **👀 Bekijk de demo**, **📖 Bekijk de code**, **🚀 Gebruik de code**, **⌨ Programmeer zelf**, **Download .py** en **Kopieer alle code** werken.
- [ ] **Probeer de demo** toont de korte demo, **Bekijk de code** toont de code en **Gebruik de code** voert het volledige project uit in het Python-ruimte.
- [ ] Doneerknop verschijnt en toont het Belfius IBAN; **Kopieer IBAN** werkt.
- [ ] `/doneren/` toont IBAN **BE69 0638 3621 2278**, rekeninghouder **Yousef Abujarad (EasyCodey)**, bank **Belfius**, BIC **GKCCBEBB** en de transparantie.
- [ ] De doneerpagina linkt terug naar de app, contact en alle projecten.
- [ ] Mobiel en donker thema zien er goed uit.
- [ ] `/manifest.webmanifest` geeft 200 met `application/manifest+json`.
- [ ] `/sw.js` geeft 200 en de service worker is actief in DevTools.
- [ ] **📲 Installeer als app** toont de uitleg; op Chrome/Edge verschijnt **Installeer nu**.
- [ ] Het venster toont maar één platformstap, altijd een knop, een duidelijke uitleg als er geen prompt is en **✅ Is het gelukt?**.
- [ ] Open de site in WhatsApp of Instagram: het venster waarschuwt dat installeren alleen in Chrome of Safari kan.
- [ ] Het hulpblok legt uit dat “Beveiligd en privé” en het slotje alleen over HTTPS gaan en de installatie niet blokkeren.
- [ ] Het installatievenster toont de automatische update-uitleg en de beveiligde live-link, zonder handmatige updateknop.
- [ ] De app controleert automatisch op updates bij de start, elke 15 minuten, bij terugkeer naar de app en zodra je weer online bent.
- [ ] De app opent in een eigen venster met het EasyCodey-icoon en het nieuwe logo.
- [ ] Na één keer online gewerkt te hebben: site en Python werken offline.
- [ ] `/robots.txt` en `/sitemap.xml` tonen de juiste live-URL.
- [ ] `/sitemap.xml` bevat 168 URL's: startpagina, overzicht, installatiepagina, downloadpagina, contactpagina, doneerpagina en 161 projecten.
- [ ] `/contact/` toont telefoon/WhatsApp **+32 466 47 66 52** en e-mail **yousefabujarad2014@gmail.com**.
- [ ] `/server.js`, `/package.json`, alle `*.md` en `/.env` geven 404.
- [ ] Site is aangemeld bij Google Search Console (zie `GOOGLE.md`).

> **Na een update:** code en styles worden network-first opgehaald. De app controleert bij de start, elke 15 minuten, bij terugkeer naar de app, bij `pageshow` en zodra je weer online bent. Een nieuwe service worker neemt automatisch over en de pagina herlaadt. Je hoeft zelf niets te doen. Bij een grote wijziging verhoog je `VERSION` in `sw.js`; de oude cache wordt dan opgeruimd.

---

## 7. Beperkingen van de gratis Render-tier

- De service gaat na ongeveer 15 minuten zonder verkeer in slaapstand.
- De eerste aanvraag daarna kan 30–60 seconden duren.
- Beperkt aantal gratis uren per maand.
- Geen permanente schijf; gebruik geen server-side bestandsopslag voor gebruikersdata.
- Voortgang, eigen projecten en editor-code staan in `localStorage` van de browser en zijn per apparaat.
- De editor en het Python-Python-ruimte laden Pyodide (±10 MB) de eerste keer vanaf een CDN.

---

## 8. Veiligheid en privacy

- Geen tokens, wachtwoorden of API-sleutels in de repository.
- `.env`, `node_modules/` en logbestanden zijn uitgesloten via `.gitignore`.
- De server blokkeert publieke toegang tot `server.js`, `package.json`, `render.yaml`, alle `*.md`, `.env*`, `scripts/` en `.git/`.
- Lokale accounts staan in `localStorage`; het wachtwoord is bedoeld om gebruikers op hetzelfde apparaat te scheiden, niet als sterke beveiliging. Met `ACCOUNTS_ENABLED=1` zijn er ook serveraccounts met scrypt-hash, sessie-cookie en verificatiecode; `data/accounts.json` is uitgesloten via `.gitignore`.
- Een GitHub-token of Render-API-sleutel wordt nooit in dit document of in de projectmap opgeslagen.
- Deel een eenmalige device-code niet en gebruik hem alleen op GitHub.

---

## 9. Problemen oplossen

### `gh auth login` geeft "error connecting to github.com"

- Controleer de internetverbinding.
- Probeer opnieuw; de device-flow kan tijdelijk vastlopen.
- Controleer of de eenmalige code nog geldig is (ongeveer 15 minuten).
- Test de verbinding:

```powershell
curl.exe -s -o NUL -w "%{http_code}`n" https://github.com
curl.exe -s -o NUL -w "%{http_code}`n" https://github.com/login/device
```

### Git vraagt om inloggegevens

```powershell
gh auth setup-git
```

### Render kan de repository niet vinden

- Controleer of de repository openbaar is, of geef Render toegang tot de privérepository.
- Controleer of de repositorynaam en gebruikersnaam kloppen.

### Site toont een lege pagina

- Open de site via de server (`npm start`), niet via `file://`.
- De site gebruikt ES-modules; die werken niet als `index.html` direct wordt geopend.

---

## 10. Handige commando's

```powershell
# Tools in deze sessie
$env:Path = "$env:LOCALAPPDATA\Programs\EasyCodeTools\gh\bin;$env:LOCALAPPDATA\Programs\EasyCodeTools\git\cmd;$env:Path"

# Projectcontrole en pagina's genereren
cd C:\Users\Home\Desktop\FLL
npm run build
npm start

# GitHub
gh auth status
gh repo view --web
git status
git log --oneline -3

# Nieuwe wijzigingen pushen
git add .
git commit -m "Beschrijving van de wijziging"
git push
```

---

## 11. Vindbaar maken op Google

Na de eerste succesvolle deploy:

1. Open **https://search.google.com/search-console**.
2. Voeg je live-URL toe als property.
3. Verifieer met de HTML-tag of het HTML-bestand.
4. Meld `sitemap.xml` aan (168 URL's).
5. Vraag indexering aan voor de startpagina en enkele projectpagina's.

De volledige uitleg over de vaste projectpagina's, de app en de checklist staat in **`GOOGLE.md`**.

---

## 12. Google Play

EasyCodey is technisch klaar om als Android-app via Google Play te installeren:

- **TWA-project** gegenereerd met Bubblewrap (package `be.easycodey.app`).
- **Upload-keystore** aangemaakt buiten de repository.
- **`/.well-known/assetlinks.json`** met de SHA-256 van de uploadsleutel.
- **Store-assets**: app-icoon 512, feature graphic 1024×500 en vijf telefoonscreenshots 1080×1920.
- **Store listing-tekst** in het Nederlands, plus de privacybeleid-URL `/privacy/`.

De app zelf bouwen en uploaden staat stap voor stap in **`PLAYSTORE.md`**.

> Publiceren kan pas met een **Google Play Developer-account** (eenmalig $25) en een geslaagde
> identiteitsverificatie. Daarna: AAB uploaden, Play App Signing-fingerprint toevoegen aan
> `assetlinks.json`, store listing invullen en ter review indienen.
