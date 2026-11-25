# EasyCodey — eindrapport

**Datum:** 18 november 2026
**Map:** `C:\Users\Home\Desktop\FLL`
**Status:** inhoudelijk klaar, live op GitHub Pages (versie v17)

---

## 1. Wat is EasyCodey?

EasyCodey is een Nederlandstalige website waarmee je Python leert door echte projecten te bouwen. Je kiest een project, volgt een stappenplan met uitleg en code, vinkt stappen af en vraagt de AI-coach om hulp als je vastloopt.

De site is gebouwd zonder framework en zonder build-stap: vanilla JavaScript (ES-modules), één Node.js-server zonder externe dependencies en alle projectdata lokaal in `data/`.

---

## 2. Wat er gebouwd is

### Wat is nieuw in v17
- **Doneren vanuit de app**: een zichtbare **♥**-knop (tooltip **Doneer**) opent het IBAN-venster met kopieerknop, ook op GitHub Pages zonder server.
- **Eigenaarsdiploma** op `#/diploma`, bereikbaar buiten het beheerpaneel voor het ingelogde eigenaarsaccount.
- **Robuustere tellers**: cache-busting tegen oude Abacus-fouten en een duidelijke uitleg wanneer alle cijfers op 0 staan.

### Wat is nieuw in v16
- **Editor met regelnummers, code-kleuren, cursorpositie en een telefoontoetsenbalk.**
- **Bekijk regel N** springt bij een fout naar de juiste regel.
- **Privacy-overzicht en wissen** in de instellingen, met twee bevestigingen.
- **Tekstgrootte**: Normaal, Groot of Extra groot, plus ondersteuning voor meer contrast.
- **Online/offline badge** bovenaan, met de melding dat werk bewaard blijft.
- **AI-intake** die eerst vraagt waar je hulp bij nodig hebt.
- **Betrouwbaardere AI**: drie pogingen en kortere antwoorden.
- **Optionele eigen teller** via een gratis Cloudflare Worker + D1 (`worker/`), met terugval op Abacus.
- **Zoekbalkfix**: je gebruikersnaam verschijnt na verversen niet meer in het zoekveld, ook niet als de browser het veld pas later of bij focus vult.

### Projectbibliotheek
- **161 projecten** met **711 stappen**.
- Verdeling over 10 categorieën:

| Categorie | Projecten |
|---|---:|
| 🎮 Games | 36 |
| 🌐 Web | 22 |
| 🪟 GUI | 15 |
| 🤖 Data & AI | 12 |
| 🧰 Handige tools | 14 |
| âš™ï¸ Automatisering | 10 |
| 🔐 Security | 14 |
| 🔬 Wetenschap | 18 |
| 🎨 Kunst & Creatief | 10 |
| 🎓 Onderwijs | 10 |
| **Totaal** | **161** |

- Elk project heeft: `id`, `title`, `emoji`, `category`, `level` (Beginner/Gemiddeld/Gevorderd), `time`, `summary`, `description`, minimaal 3 leerdoelen, minimaal 3 stappen met titel/uitleg/code, tips en geldige `next`-links.
- Alle `next`-links worden bij het laden gecontroleerd en aangevuld door `data/index.js`.

### Afbeeldingen
- 10 lokale SVG-omslagen in `assets/covers/` (één per categorie).
- Projecten kunnen optioneel een eigen `image`-veld hebben.
- Zonder eigen afbeelding gebruikt de site automatisch de categorie-cover.
- AI-projecten krijgen dus altijd een passende cover.
- Alle afbeeldingen hebben duidelijke alt-tekst en `loading="lazy"` op de kaarten.
- Geen externe afbeeldingsdiensten.

### Chique huisstijl en logo
- Warm ivoor, diepgroen en goud als vaste kleurenpalet, met donkere code- en footerblokken.
- **Fraunces** voor koppen en **Plus Jakarta Sans** voor tekst; **JetBrains Mono** voor code.
- Verfijnde kaarten, ronde knoppen, zachte schaduwen, gouden randen en een subtiele korrel/gloed op de achtergrond.
- Nieuw logo: een diepgroen vierkant met dunne gouden rand, een ivoren serif **E** en een gouden punt. Het logo staat in de header, op de offlinepagina en als favicon (`assets/icons/logo.svg`).
- De app-iconen (`icon.svg`, `maskable.svg` en de PNG's) zijn opnieuw getekend in dezelfde stijl.
- De bestaande klassen, routes en functionaliteit zijn ongewijzigd gebleven; de nieuwe laag verfijnt alleen de weergave.
- `theme-color` blijft in het lichte thema **`#f7f5ef`**; donker gebruikt **`#12110f`**.

### Homepagina (`#/`)
- Zoeken op titel, samenvatting, beschrijving, categorie, vaardigheden en tips.
- Categorie-chips met aantallen per categorie.
- Filters op niveau, tijdsduur en meerdere vaardigheden tegelijk.
- "Alleen niet afgerond" en sorteren op aanbevolen, kortste duur, moeilijkheid en A-Z.
- Resultaatenteller, filters wissen, lege staat en "🎲 Verras me".
- Filters staan in de URL, bijvoorbeeld `#/?q=weer&categorie=Web&niveau=Gemiddeld&duur=kort`.
- Eerste 30 resultaten, daarna "Meer laden" in stappen van 30.
- Statistieken: aantal projecten, categorieën, afgeronde projecten en totale voortgang.
- Sneltoets `/` focust het zoekveld.
- **App-entry** bovenaan: een opvallend blok dat uitlegt dat je je leerpad overal mee naartoe kunt nemen, met knoppen naar de editor en het installeren van de app.
- De hero-knop **👀 Snel proberen** opent de Python-uitvoer.

### Projectpagina (`#/idee/:id`)
- Omslagafbeelding, titel, categorie, niveau, duur en aantal stappen.
- Uitleg, leerdoelen en tips.
- Stappenplan met codeblokken en een kopieerknop per blok.
- Elke stap heeft een afvinkknop; de keuze wordt direct in `localStorage` opgeslagen.
- Voortgangsring en voortgangsbalk.
- "Markeer als afgerond" en "Voortgang resetten".
- Zijbalk met projectgegevens, vervolgprojecten en "Vraag AI om hulp".
- Per stap: "Vraag AI over deze stap", inclusief project- en stapcontext.
- Actiebalk met **👀 Bekijk de demo**, **📖 Bekijk de code**, **🚀 Gebruik de code**, **⌨ Programmeer zelf**, **Download .py** en **Kopieer alle code**.
- **Probeer de demo** toont meteen een korte, interactieve demo in de pagina, ook offline en zonder Python.
- **Bekijk de code** toont in dezelfde plek alle code en uitleg, stap voor stap.
- **Gebruik de code** start het echte Python-programma met Pyodide.
- **Programmeer zelf** opent de editor met alle stappen als één programma, met commentaar per stap.
- **Invoerhulp** onder de actiebalk: legt uit dat je bij `input()` je antwoord typt in het venster bovenaan je scherm, waarin ook de **vraag van het programma** staat, en daarna op **Enter** drukt.
- **Demo-weergave**: de pagina opent standaard in een korte demo zonder code. De knoppen **👀 Bekijk de demo** en **📖 Bekijk de code** zijn samen de schakelaar. De demo is een snelle indruk; het echte programma start je met **🚀 Gebruik de code**. De code blijft altijd in de HTML staan voor SEO en tests.
- Elke preview is een echte, offline demo die bij het onderwerp past: Snake, Tetris, Pong, Galgje, rekenmachine, weer, portscanner, molecuulmassa, warmteverspreiding enz. Alle 161 projecten hebben een preview; waar nodig via een passende categorie-fallback.
- Dezelfde uitleg staat op elke vaste projectpagina en in het Python-Python-ruimte.
- Confetti bij het afronden van een project (met respect voor `prefers-reduced-motion`).

### Leerpad (`#/leerpad`)
- Alle projecten gegroepeerd per niveau: Beginner, Gemiddeld, Gevorderd.
- Voortgang per project zichtbaar met een vinkje.
- Categorie-filter en totale voortgang.
- Filter staat in de URL (`#/leerpad?categorie=Games`).

### Mijn ideeën (`#/mijn-ideeen`)
- Overzicht van zelfgemaakte AI-projecten uit `localStorage`.
- Project openen, verwijderen en opnieuw bekijken.
- Exporteren als JSON-bestand (`easycodey-eigen-ideeen.json`).
- Importeren van een eerder geëxporteerd JSON-bestand.
- Geïmporteerde projecten worden gevalideerd en schoongemaakt: ongeldige velden, categorieën en niveaus worden hersteld en projecten met minder dan 3 geldige stappen worden geweigerd.
- Duidelijke waarschuwing dat projecten per browser/apparaat zijn opgeslagen.

### Optioneel account (`#/profiel`)
- Een account is **optioneel**; zonder account werkt EasyCodey gewoon als gast.
- Aanmelden met een gebruikersnaam, een wachtwoord van 8 tot 64 tekens met letters en cijfers, en verplicht een e-mailadres of telefoonnummer (bij voorkeur beide).
- Lokale contactgegevens blijven op dit apparaat. Met `ACCOUNTS_ENABLED=1` kun je ook een online account met serveropslag aanmaken.
- Inloggen op naam + wachtwoord, met **Toon/Verberg** voor het wachtwoordveld; uitloggen en een account verwijderen.
- Elk account heeft eigen voortgang, eigen projecten en eigen editor-code via `easycodey.v1.profile.<id>`.
- Bij het aanmaken kun je de huidige gastvoortgang meenemen.
- Oude accounts met een PIN blijven werken: de PIN wordt automatisch als wachtwoord gelezen.
- **Back-up downloaden** bewaart voortgang, eigen projecten en editor-code als JSON; **Back-up herstellen** zet het bestand terug.
- De header heeft een **👤-icoon** en de footer een link **Mijn profiel**.
- Duidelijke uitleg dat accounts alleen op dit apparaat staan en dat het wachtwoord geen sterke beveiliging is.

### Privacy, tekst en netwerk
- **Privacy-overzicht:** in **Instellingen** staat hoeveel profielen, projecten met voortgang, eigen ideeën, chatberichten en editortekens lokaal bewaard zijn, en hoeveel ruimte dat inneemt.
- **Alles wissen:** met **🧹 Al mijn gegevens wissen** verwijdert de app alle lokale gegevens na twee bevestigingen (een vraag en het typen van `WISSEN`). Daarna start de app schoon en meldt hij dat alles gewist is.
- **Tekstgrootte en contrast:** kies **Normaal**, **Groot** of **Extra groot**; de app volgt ook `prefers-contrast: more` en `prefers-reduced-motion`.
- **Online/offline badge:** bovenaan verschijnt een duidelijke melding als je offline bent, met de uitleg dat je werk bewaard blijft. Kom je terug online, dan meldt de app dat alles weer werkt.

### Eigenaarspaneel (`#/eigenaar`)
- De eigenaar logt in op **Mijn profiel** met de eigenaarsnaam en het eigenaars-wachtwoord. Dat account wordt bij de eerste login lokaal aangemaakt, dus het werkt op elk toestel. Het profiel krijgt het label **Eigenaar** en het beheer opent zonder code.
- Alternatief: de eigenaarscode **of** het eigenaars-wachtwoord op `#/eigenaar`; de ontgrendeling geldt voor de sessie. Na **Vergrendelen** werkt het wachtwoord opnieuw.
- **Inzicht en updates:** app-versie, actieve service worker, aantal offline bestanden, opslaggebruik, starttijd van de app en de laatste automatische update.
- **Bezoekcijfers:** de ingebouwde anonieme teller toont meteen unieke bezoekers (één per toestel/browser), bezoeken, unieke installaties en APK-downloads. Geen account nodig en cookieloos.
- **Eigen teller (optioneel):** een gratis Cloudflare Worker met D1 kan de anonieme teller overnemen; het adres staat in `site-config.json` bij `counterApi`. Zonder dat adres valt de app terug op Abacus. Er is geen externe meetdienst meer; bezoekers kunnen telling uitzetten via **Mijn profiel → Privacy en statistieken**.
- Toont het aantal lokale profielen en totalen voor gestarte/afgeronde projecten, stappen en eigen ideeën.
- Profielentabel met naam, verplicht e-mailadres of telefoonnummer, aanmaakdatum, laatste activiteit en voortgang.
- **Voortgang wissen** en **Verwijderen** per profiel, met bevestiging.
- Mededeling opslaan/wissen; gebruikers zien die bovenaan de app en kunnen hem sluiten.
- **Alles downloaden** exporteert alle lokale profielen en hun data als JSON.
- Wachtwoorden zijn nooit zichtbaar. Zonder serveraccounts zie je alleen dit apparaat; een online account verschijnt als lokaal spiegelprofiel.

### Chatknop na inloggen
- Zodra een account actief is, verschijnt een link in de footer en een zwevende knop rechtsonder.
- Op `#/profiel` staat een grote **Chat met EasyCoach**-kaart.
- De knop werkt op Android en op de laptop en opent het bestaande AI-paneel.
- De begroeting en het gebruikersavatar gebruiken de naam en initiaal van het actieve account.
- Zonder actief account blijven alle chatknoppen verborgen.
- De header heeft **geen** tweede chatknop: dat voorkomt dubbele knoppen en houdt de navigatie rustig.

### AI-coach EasyCoach
- Zijpaneel met streaming antwoorden, zoals een chatgesprek.
- **Standaard gratis online AI** via Pollinations (`text.pollinations.ai`, model `openai`). Geen account en geen sleutel nodig; werkt ook op GitHub Pages.
- **Eerst begrijpen, dan doen:** de coach vat in één zin samen wat je bedoelt. Ontbreekt het doel, de code of de foutmelding, dan stelt hij maximaal 2 korte vragen en geeft hij nog geen volledige oplossing. Is de vraag duidelijk, dan bevestigt hij dat en komt pas daarna de uitleg of code.
- Nederlandse systeemprompt met een vaste antwoordstijl: eerst het directe antwoord, korte alinea's, code in een `python`-blok, geen tabellen, en altijd één concrete volgende stap.
- Project- en stapcontext wordt met elk verzoek meegestuurd.
- Na elk antwoord verschijnen **vervolgvragen** als knoppen, bijvoorbeeld “Leg dit simpeler uit”.
- **AI-intake:** bij een nieuw gesprek vraagt de coach eerst waar je hulp bij nodig hebt. Na je eerste vraag verdwijnt die hulp; na **Gesprek wissen** komt hij terug.
- **Betrouwbaar:** de coach probeert een verzoek automatisch drie keer (met korte pauzes) voordat hij terugvalt op de offline coach. Antwoorden blijven kort, ongeveer 150 woorden.
- Het gesprek wordt **lokaal per profiel bewaard** (max. 40 berichten). Na verversen of opnieuw openen staat het er nog; **Gesprek wissen** ruimt het op.
- **Ik bedoelde iets anders** vult het invoerveld met “Ik bedoelde iets anders. Ik bedoelde eigenlijk: ” en stuurt nog niets. Zo kun je eerst rustig typen wat je wél bedoelde.
- Bij een netwerkfout of als de gratis dienst te druk is: duidelijke melding, offline antwoord en een knop **Opnieuw proberen met AI**.
- Offline coach werkt zonder internet of met de online AI uitgezet:
  - legt een specifieke stap uit;
  - herkent 11 veelvoorkomende foutmeldingen (NameError, SyntaxError, TypeError enz.);
  - legt 14 Python-begrippen uit met codevoorbeeld;
  - helpt een project kiezen en geeft een algemene aanpak.
- Instellingen in de browser: online AI aan/uit, eigen API-sleutel, model, basis-URL en toegangscode.
- De sleutel wordt nooit in de code opgeslagen; server-side via `.env` of omgevingsvariabelen heeft de voorkeur.
- Optionele toegangscode (`ACCESS_CODE`) en rate limiting per IP (`RATE_LIMIT`, standaard 30 per uur) voor een eigen server.

### AI-ideeëngenerator
- Beschrijf een onderwerp, niveau, tijdsduur en optioneel een categorie.
- Met AI: streaming JSON-antwoord wordt geparsed naar een compleet project.
- Zonder AI: de offline generator maakt direct een bruikbaar project met 4 stappen.
- Het resultaat wordt opgeslagen in `localStorage` en geopend in de detailpagina.
- Ongeldige of onvolledige AI-antwoorden vallen terug op de offline generator.

### Python-Python-ruimte
- Bereikbaar via **â–¶ Snel proberen** in de hero en **Probeer Python** in de footer.
- Python draait via Pyodide (WebAssembly) volledig in de browser.
- De runtime wordt pas geladen als iemand het Python-ruimte opent en op **Uitvoeren** klikt.
- Zes voorbeelden: hallo wereld, rekenen, loops, lijsten, functies en "Raad het getal" zonder `input()`.
- Uitvoer en foutmeldingen verschijnen direct in het paneel.
- Een Python-fout wordt in **eenvoudig Nederlands** uitgelegd met het **regelnummer**, het stukje code, wat er misgaat en een concrete tip. De technische melding blijft eronder staan voor gevorderden.
- Bij een Python-fout verschijnt **✦ Vraag EasyCoach om hulp**, zodat je met één klik verder kunt.
- Bij een fout verschijnt ook **Bekijk regel N**; in de editor springt die naar de juiste regel.
- `input()` toont bovenaan je scherm een venster met de **vraag van het programma** en een tekstvak. De statusregel zegt **“Typ je antwoord in het venster bovenaan…”**.
- Bij het Python-ruimte, op de SPA-projectpagina en op elke vaste projectpagina staat dezelfde invoerhulp.
- Geen code of uitvoer gaat naar de server.
- Bij een netwerkfout verschijnt een duidelijke melding; de rest van de site blijft werken.
- **📥 Offline klaarzetten** laadt de Python-runtime één keer en bewaart hem in een vaste cache. Daarna verschijnt **✅ Python werkt nu ook offline**, ook na een app-update.

### Programmeer-editor (`#/programmeren`)
- Volledige editor met een groot codeveld en een apart uitvoerpaneel.
- **Regelnummers** in een gutter en **code-kleuren** voor trefwoorden, strings, getallen, commentaar en functies. De kleuren staan in een laag achter de echte textarea, zodat typen, undo, selecteren en plakken gewoon blijven werken. Lukt het kleuren niet, dan blijft de code leesbaar.
- Een **cursorindicator** onder de code toont **Regel N, kolom M**.
- Een **toetsenbalk voor je telefoon** met `:`, haakjes, aanhalingstekens, `=`, `#`, 4 spaties en Enter. Het toetsenbord blijft open tijdens het typen.
- **Bekijk regel N** bij een Python-fout: de editor springt naar de regel die Python noemt en selecteert die regel. De uitleg in eenvoudig Nederlands blijft staan.
- **Slimme inspringing:** **Enter** na een dubbele punt zet automatisch vier spaties klaar, neemt de inspringing van de vorige regel over en **Shift+Tab** haalt vier spaties weg. De Enter-knop op de telefoontoetsenbalk doet hetzelfde.
- **â–¶ Uitvoeren** en **Ctrl + Enter** voeren de code uit via dezelfde Pyodide-runtime.
- **Download .py** bewaart het programma als Python-bestand.
- **Kopieer** zet de code op het klembord.
- Automatisch bewaren in `localStorage`; de code staat na herladen nog in de editor.
- Editor-code is gekoppeld aan het project waarvoor je hem opende. Typ je daarna in de algemene editor (`#/programmeren`), dan wordt die code niet per ongeluk aan het oude project gekoppeld; **Programmeer zelf** laadt altijd de juiste projectcode.
- Voorbeelden laden, uitvoer wissen, **Tab** invoegen als vier spaties en de editor leegmaken.
- **Projectcode opnieuw laden** en **Terug naar project** in de projectbalk.
- Op mobiel staat de navigatie op een eigen scrollbare rij en wordt de editor één kolom.

### Installeerbare app (PWA)
- `manifest.webmanifest` met naam, korte naam, beschrijving, start-URL, kleuren en snelkoppelingen naar **Programmeren**, **Leerpad** en **Mijn ideeën**.
- Vier PNG-app-iconen (192 en 512 px, gewoon en maskable) plus een Apple-touch-icoon.
- `sw.js` bewaart de app-shell (42 bestanden) bij de eerste installatie.
- **Network-first** voor navigatie én same-origin code/styles, **cache-first** voor afbeeldingen, lettertypen en de CDN. Zo zie je nooit een oude versie.
- De service worker registreert met `updateViaCache: "none"` en controleert automatisch op een nieuwe versie: bij de start, elke 15 minuten, bij terugkeer naar de app (`visibilitychange`/`focus`), bij `pageshow` en zodra je weer online bent. Een nieuwe versie wordt automatisch overgenomen en de pagina herlaadt.
- Er is **geen handmatige updateknop** meer: de app werkt zichzelf volledig automatisch bij.
- HTTP wordt automatisch naar HTTPS omgeleid (behalve op localhost). Het installatievenster en de installatiepagina leggen uit dat je altijd de beveiligde live-link moet gebruiken.
- De Python-runtime en lettertypen komen in een aparte runtime-cache, zodat Python na de eerste keer offline werkt.
- `offline.html` verschijnt als een pagina niet in de cache staat.
- **📲 Installeer als app** in de header en footer, met uitleg per platform en een **Installeer nu**-knop zodra de browser dat ondersteunt.
- Het installatievenster herkent je **browser en toestel** en toont alleen de stap die daarbij past. Een knop **Is het gelukt?** zegt eerlijk of de app al geïnstalleerd is, met de mogelijkheid **Ik zie EasyCodey in mijn apps** te bevestigen. Die bevestiging wordt lokaal bewaard.
- In een geïnstalleerde app verdwijnt de installeerknop en opent de site in een eigen venster.
- Werkt op GitHub Pages zonder server; de service worker draait alleen via `https://` of `localhost`.

### Gratis Android-app (APK)
- `/download/` biedt de ondertekende Android-app aan als APK: versie 1.0.0, 1,89 MB, pakket `be.easycodey.app`, Android 7.0+.
- Geen Google Play-account of betaling nodig. De APK is ondertekend met de uploadsleutel en de fingerprint staat in `/.well-known/assetlinks.json`, dus de TWA opent zonder adresbalk.
- De pagina toont de **SHA-256**, een **QR-code** voor je telefoon, installatiestappen, uitleg over Play Protect, een hashcontrole voor Windows/macOS/Linux en veelgestelde vragen.
- De inhoud (projecten, editor, accounts) werkt automatisch bij via de website. Alleen een nieuwe Android-schil vraagt een nieuwe APK.
- Bereikbaar via de footer **⬇ Android-app**, het installatievenster en `/installeren/`.

### Donaties
- Doneerknop in de header en footer, met een link naar de volledige pagina `/doneren/`.
- De knop verschijnt zodra er een geldig IBAN of een externe doneerlink is ingesteld.
- IBAN **BE69 0638 3621 2278**, houder **Yousef Abujarad (EasyCodey)**, bank **Belfius**, BIC **GKCCBEBB**.
- De pagina `/doneren/` legt uit hoe je overschrijft, waar het geld naartoe gaat en wat de transparantie is.
- Link, label en toelichting komen via `/api/config` uit omgevingsvariabelen; op GitHub Pages uit `site-config.json`.
- Ondersteunt daarnaast elke https-link, bijvoorbeeld Ko-fi, Buy Me a Coffee, PayPal.me of Stripe.
- De site verwerkt zelf geen betalingen en bewaart geen betaalgegevens.

### Vindbaarheid
- `/robots.txt` staat indexering toe en verwijst naar de sitemap.
- `/sitemap.xml` bevat **168 URL's**: startpagina, projectoverzicht, installatiepagina, downloadpagina, contactpagina, doneerpagina en alle 161 projecten.
- Elk project heeft een vaste pagina op `/idee/<id>/` met eigen titel, meta-description, canonical, Open Graph en JSON-LD (`LearningResource` + `BreadcrumbList`).
- `/projecten/` is een indexeerbaar overzicht per categorie met zoekveld (`CollectionPage` + `ItemList`).
- `/contact/` is de Nederlandstalige contactpagina met telefoon/WhatsApp **+32 466 47 66 52** en e-mail **yousefabujarad2014@gmail.com** (`ContactPage` + `Organization`).
- Titel, description, canonical, Open Graph, Twitter-kaarten en JSON-LD staan ook in `index.html`.
- Het nieuwe logo (`assets/icons/logo.svg`) is het favicon en de app-iconen zijn opnieuw gegenereerd.
- Documentatie en scripts zijn niet publiek bereikbaar.
- Uitleg staat in `GOOGLE.md`.

### Overig
- Licht/donker thema met systeemvoorkeur als startwaarde.
- Skeleton-loading, toetsenbordnavigatie, focusstijlen en `aria`-attributen.
- Responsieve layout voor mobiel, tablet en desktop.
- SPA-routing met hash-routes, dus geen server-configuratie per route nodig.
- Nederlandse teksten en foutmeldingen.

---

## 3. Bestandsstructuur

```
FLL/
├── index.html                 Basislayout, header, AI-paneel, instellingen, generator
├── styles.css                 Alle styling, thema's, covers en responsive regels
├── app.js                     Routing, filters, detailpagina, editor, voortgang, events, AI-paneel
├── manifest.webmanifest       App-manifest: naam, iconen, snelkoppelingen, venster
├── sw.js                      Service worker: offline-cache en app-shell
├── offline.html               Offline-pagina
├── js/
│   ├── ai.js                  Streaming, markdown, offline coach en generator
│   └── store.js               localStorage: voortgang, instellingen, thema, editor, eigen projecten
├── data/
│   ├── index.js               Datalaag: normaliseren, categorieën, covers, next-links
│   ├── helper.js              Compacte helpers voor projecten en stappen
│   └── ideas-01.js t/m ideas-07.js
├── assets/covers/             10 lokale SVG-omslagen
├── assets/icons/              Logo (`logo.svg`) en app-iconen: 192, 512, maskable en Apple
├── assets/qr/                 QR-code naar de live site voor installatie op Android
├── assets/easycodey.ico       Icoon voor de Windows-snelkoppeling
├── scripts/check-data.mjs     Controle van projectdata, manifest, offline-cache, pagina's en sitemap
├── scripts/build-pages.mjs    Genereert 161 vaste projectpagina's, het overzicht, de installatie-, contact- en doneerpagina en de sitemap
├── scripts/make-icons.mjs     App-iconen opnieuw maken met headless Chrome
├── idee/<id>/index.html       161 vaste, indexeerbare projectpagina's
├── projecten/index.html       Overzicht van alle projecten per categorie
├── installeren/index.html     Installatie-uitleg per platform met QR-code
├── contact/index.html         Nederlandstalige contactpagina met telefoon, WhatsApp en e-mail
├── doneren/index.html         Doneerpagina met IBAN, rekeninghouder, bank, BIC en transparantie
├── sitemap.xml                Startpagina, overzicht, installeren, download, contact, doneren en 161 projectpagina's (168 URL's)
├── server.js                  Statische server + AI-proxy (geen dependencies)
├── package.json               Scripts: start, dev, check, pages, build, icons
├── render.yaml                Render Blueprint
├── .env.example               Voorbeeldconfiguratie
├── .gitignore                 Sluit .env, node_modules en logs uit
├── README.md                  Handleiding voor gebruik en deployment
├── APP.md                     EasyCodey als app installeren en offline gebruiken
├── EINDRAPPORT.md             Overzicht van de oplevering en testresultaten
├── PUBLICATIE.md              Stap-voor-stap publicatie op GitHub en Render
├── GOOGLE.md                  Openbaar maken en laten indexeren door Google
├── EasyCodey.url              Snelkoppeling naar de beveiligde live-app
├── start-easycodey.bat        Opent de beveiligde live-app (lokaal met `local`)
└── start-easycodey-local.bat  Start de lokale ontwikkelserver
```

---

## 4. Uitgevoerde tests

| Test | Resultaat |
|---|---|
| `npm run check` | ✅ 161 projecten, 711 stappen, 161 pagina's, 168 sitemap-URL's, 0 fouten |
| Datacontrole op dubbele id's, verplichte velden, stappen, tips, `next`-links en covers | ✅ |
| Syntaxcontrole `node --check` op `app.js`, `server.js`, `js/ai.js`, `js/store.js` | ✅ |
| Startpagina `/` | ✅ 200, `text/html` |
| `app.js`, `styles.css`, `data/index.js`, `data/ideas-07.js`, `js/ai.js`, `js/store.js` | ✅ 200 met juist `Content-Type` |
| Alle 10 categorie-covers | ✅ 200, `image/svg+xml` |
| `/api/config` | ✅ 200, `application/json`, inclusief doneervelden |
| `/robots.txt` | ✅ 200, `text/plain`, verwijst naar de sitemap |
| `/sitemap.xml` | ✅ 200, geldige XML met 168 URL's en `SITE_URL` |
| Doneerknop zonder `DONATE_URL` | ✅ verborgen |
| Doneerknop met `DONATE_URL` | ✅ zichtbaar, link en label kloppen |
| Python-Python-ruimte (headless Chrome, Pyodide) | ✅ `print("Test", 2 + 3)` geeft `Test 5` |
| Python-uitvoer sluiten en heropenen | ✅ werkt, runtime blijft geladen |
| Programmeer-editor `#/programmeren` | ✅ editor, actieve nav, juiste titel |
| Editor-uitvoer (headless Chrome, Pyodide) | ✅ `print("Editor test", 2 + 3)` geeft `Editor test 5` |
| Editor automatisch bewaren | ✅ code staat direct in `localStorage` |
| Editor: projectcode na eigen code | ✅ algemene editorcode wordt niet aan het oude project gekoppeld |
| Editor na herladen | ✅ code blijft bewaard, ook bij een project |
| Editor Ctrl + Enter | ✅ `print("Sneltoets", 6 * 7)` geeft `Sneltoets 42` |
| Editor voorbeelden, uitvoer wissen en downloaden | ✅ |
| Projectacties op detailpagina | ✅ **👀 Bekijk de demo**, **📖 Bekijk de code**, **🚀 Gebruik de code**, **⌨ Programmeer zelf**, **Download .py**, **Kopieer alle code** |
| Projectcode in de editor | ✅ alle stappen met commentaar en projectbanner |
| Kopiëren naar klembord | ✅ volledige projectcode op het klembord |
| Download `.py` vanaf detail en editor | ✅ bestanden bevatten de juiste code |
| Mobiele navigatie en editorlayout | ✅ nav op eigen rij, editor één kolom |
| Live GitHub Pages: editor, hero-link en projectacties | ✅ 9/9 live checks geslaagd |
| Manifest, iconen en snelkoppelingen | ✅ 4 PNG-iconen (192/512, maskable) met juiste afmetingen |
| Service worker actief en pagina onder controle | ✅ scope `/`, app-shell uit cache |
| Offline-cache gevuld | 42 bestanden |
| Installatie-uitleg in de app | ✅ 3 platformstappen, sluit correct |
| **Probeer de demo** op een projectpagina | ✅ korte demo in de pagina; **Bekijk de code** toont alle code; **Gebruik de code** start Pyodide |
| **Programmeer zelf** met autoplay | ✅ volledige code (24 regels) en directe Pyodide-uitvoer via `?play=1` |
| Site herladen zonder internet | ✅ laadt uit de cache |
| Python uitvoeren zonder internet | ✅ werkt na eenmalig laden |
| PWA-testsuite lokaal | ✅ 21/21 checks geslaagd |
| Chrome-installeerbaarheid | ✅ geen installability errors |
| PWA-testsuite op de live site | 13/13 checks geslaagd |
| Live: manifest, iconen en service worker | ✅ `application/manifest+json`, scope `/easycodey/` |
| Live: offline-cache en offline Python | 42 bestanden, Pyodide werkt offline |
| Live: wachtwoordaccount en chatknop | ✅ 8/8 live checks: aanmaken, inloggen, chatknop en updatecontrole |
| Nieuwe flows lokaal | 46/46 checks: invoerhulp, app-entry, springlink, wachtwoordaccounts, chatknop, back-up, automatische updates, HTTPS, installatievenster met browserherkenning en bevestiging, en eigenaarspaneel |
| AI-coach en installatiehulp lokaal | 29/29 checks: gratis online AI geeft een echt streaming antwoord, providerkeuze en statuslabel, vervolgvragen, offline modus met eigen uitleg en code, in-app-browserwaarschuwing, uitleg over Beveiligd en prive en cacheversie v16 |
| AI-gesprek, foutuitleg en toegankelijkheid lokaal | 13/13 checks: gesprek bewaard na verversen, “Ik bedoelde iets anders” vult het invoerveld, NameError/SyntaxError/TypeError in eenvoudig Nederlands met regelnummer, focusbeheer en aria-expanded |
| Eigenaarslogin en inzichten lokaal | 43/43 checks: login Yousef Abujarad, Eigenaar-label, beheer zonder code, wachtwoord op de vergrendelpoort, app-status, bezoekcijfers, eigen teller, opt-out, stop met meten, beschermd eigenaarsaccount en filters |
| Gratis APK-download | ✅ `/download/` met versie 1.0.0, 1,98 MB, SHA-256, installatie-uitleg, FAQ en een bereikbare APK |
| Ingebouwde anonieme teller | 9/9 checks: bezoek en unieke bezoeker op een vaste projectpagina, niet dubbel bij herladen, gedeelde unieke-vlag met de SPA, APK-download, geen tweede unieke bezoeker op de downloadpagina, installatie één keer per toestel en geen dubbele installatiemelding |
| Editor, privacy en netwerk (v16) | 25/25 checks: regelnummers, code-kleuren, cursorpositie, invoegknop, Tab, **Bekijk regel N**, tekstgrootte, privacyoverzicht, alles wissen, online/offline badge, AI-intake en de wissen-melding |
| Zoekfix en slimme inspringing | 14/14 checks: autofill met focus en late autofill worden opgeruimd, de URL blijft schoon, echt typen werkt, Enter na `:` zet vier spaties, Enter neemt inspringing over, de telefoon-Enter doet hetzelfde, Shift+Tab haalt spaties weg en Ctrl+Enter voert nog uit |
| Zoekbalkfix | ✅ autofill wordt genegeerd, ook met focus in het veld en bij late autofill; een profielnaam wordt niet als zoekopdracht bewaard en de URL blijft schoon |
| Optionele eigen teller (Cloudflare Worker + D1) | ✅ `worker/` met `/hit`, `/counts`, `/health`, dedupe per toestel en automatische terugval op Abacus; `counterApi` wordt door `check-data` gevalideerd |
| Invoer-pop-up met de echte vraag | ✅ 2/2 checks: vraag zichtbaar en antwoord bereikt Python |
| Chique huisstijl in headless Chrome | ✅ Fraunces/Plus Jakarta Sans geladen, groen-goud-palet, geen horizontale overflow |
| Nieuw logo en app-iconen | ✅ `logo.svg`, 4 PNG-iconen en Apple-touch-icoon opnieuw gegenereerd |
| Vaste pagina's lokaal | 103/103 checks geslaagd, inclusief Probeer de demo / Bekijk de code, Snake-preview en de downloadpagina met QR |
| App-preview per project | ✅ 66/66 checks: app-stand standaard, preview zichtbaar, code verborgen, tabwissel, juiste thema per categorie |
| Weerbaarheid bij laadfouten | ✅ 14/14 checks: code-vangnet zonder `previews.js`, werkende tabs, herstelscherm zonder `app.js`, daarna normale start |
| Snake-preview | ✅ canvas, D-pad en toetsen; interactief in de browser |
| Alle 161 projecten | ✅ elk project heeft een preview (135 eigen demo's + 26 nieuwe demo's; 0 fallbacks over) |
| Projectpagina `/idee/dobbelsteen-simulator/` | ✅ eigen titel, description, canonical, H1, 3 stappen en 3 codeblokken |
| Projectpagina zonder slash | ✅ 301 naar de map met slash |
| Overzicht `/projecten/` | ✅ 161 links, 10 categorieën, zoekfilter en `CollectionPage` |
| Sitemap lokaal | ✅ geldige XML, 168 URL's, productie-startpagina aanwezig |
| Demo en echte code vanaf vaste pagina | ✅ demo in de pagina; **Gebruik de code** opent `?play=1` met volledige code en Pyodide-uitvoer |
| Thema op vaste pagina | ✅ wisselt en wordt bewaard in `localStorage` |
| Mobiel overzicht | ✅ geen horizontale overflow, één kolom |
| Installatiepagina `/installeren/` | ✅ 10 secties, keuzeknoppen per toestel, "Is het gelukt?", eigen titel en canonical |
| QR-code op installatiepagina | ✅ laadt als SVG en is zichtbaar op mobiel |
| Installatiepagina mobiel | ✅ geen horizontale overflow, één kolom |
| Contactpagina `/contact/` | ✅ telefoon/WhatsApp, e-mail, eigen titel, canonical en JSON-LD |
| Contactpagina mobiel | ✅ drie kaarten in één kolom, geen overflow |
| Doneerpagina `/doneren/` | ✅ IBAN, rekeninghouder, bank, BIC, kopieerknop en JSON-LD (`DonateAction`) |
| Doneerpagina mobiel | ✅ twee blokken in één kolom, geen overflow |
| Doneermodal in de app | ✅ toont IBAN en houder en linkt naar `/doneren/` |
| SPA-fallback voor onbekend pad | ✅ 200, levert `index.html` |
| `/api/chat` zonder sleutel | ✅ 401 met `no-key` |
| Toegangscode zonder code | ✅ 401 met `access-code` |
| Toegangscode met juiste code | ✅ verzoek toegestaan |
| Rate limiting | ✅ 429 na het ingestelde maximum |
| `/server.js`, `/package.json`, `/render.yaml`, alle `*.md`, `/.env.example`, `/scripts/check-data.mjs`, `/.git/config` | ✅ 404 (geblokkeerd) |
| Path traversal (`/../server.js`, `/%2e%2e/server.js`) | ✅ 404 |
| Oude projectnaam en oude coachnaam | ✅ geen verwijzingen meer |
| Import van kapotte JSON (lege stappen, ongeldige categorie/duur, dubbele id's) | ✅ schoongemaakt of geweigerd |
| Startpagina in headless Chrome | ✅ 30 kaarten, 30 covers, geen `undefined` |
| Projectpagina `#/idee/raad-het-getal` | ✅ 5 stappen, 5 codeblokken, 1 cover, juiste titel |
| Leerpad `#/leerpad` | ✅ 161 projecten gegroepeerd per niveau |
| Mijn ideeën `#/mijn-ideeen` | ✅ lege staat zonder projecten, 1 kaart met testproject |
| Filters via URL (`q`, `categorie`, `niveau`) | ✅ 2 resultaten, zoekveld en actieve chips kloppen |
| Filters wissen | ✅ 161 projecten, 30 kaarten, URL terug naar `#/` |
| Categorie Games + meer laden | ✅ 36 resultaten, 30 → 36 kaarten |
| Verras me | ✅ navigeert naar een bestaande projectpagina |
| Voortgang: 2 van 5 stappen | ✅ 40% en 2 afgevinkte stappen |
| Stap afvinken | ✅ opgeslagen als `[0,1,2]`, weergave 60% |
| Project afronden | ✅ alle 5 stappen opgeslagen, knop uitgeschakeld, 30 confettistukjes |
| Voortgang resetten | ✅ opslag leeg en 0 afgevinkte stappen |
| Onbekende route | ✅ "Niet gevonden"-pagina |

### Handmatig te testen na deployment
- Zoeken en alle filters combinieren.
- URL verversen: filters en voortgang moeten bewaard blijven.
- Alle stappen afvinken en de confetti/afgeronde status controleren.
- AI-coach zonder sleutel (offline) en met sleutel (online).
- Eigen project genereren, exporteren en op een ander apparaat importeren.
- Smal scherm en donker thema.

---

## 5. Opslag en privacy

- Voortgang, thema, AI-instellingen, eigen projecten en de editor-code staan in `localStorage`.
- Zonder account gebruikt de site de gastsleutel `easycodey.v1`; met een account `easycodey.v1.profile.<id>`.
- Accounts staan onder `easycodey.profiles.v1`, het actieve account onder `easycodey.activeProfile.v1`.
- Standaard zijn er **geen serveraccounts, geen database en geen server-side opslag** van gebruikersdata. Met `ACCOUNTS_ENABLED=1` bewaart `server.js` online accounts in `data/accounts.json` met scrypt-hashes.
- Het lokale wachtwoord houdt accounts op hetzelfde apparaat uit elkaar, maar is geen sterke beveiliging tegen iemand met toegang tot het apparaat.
- **Voortgang is per apparaat en per browser.** Op een ander apparaat begin je leeg, tenzij je een back-up herstelt.
- Met **Back-up downloaden/herstellen** op `#/profiel` verplaats je voortgang, eigen projecten en editor-code.
- Eigen projecten kun je daarnaast exporteren/importeren op **Mijn ideeën**.
- De API-sleutel hoort bij voorkeur in `.env` of in de Render-omgevingsvariabelen, niet in de broncode.
- `.env` staat in `.gitignore` en wordt nooit gecommit.
- De server blokkeert publieke toegang tot `server.js`, `package.json`, `render.yaml`, `README.md`, `.env*`, `scripts/` en `.git/`.

---

## 6. Lokaal draaien

Vereist: Node.js 18 of nieuwer.

```bash
npm start
```

Open daarna **http://localhost:4173**.

> Open de site via de server, niet via `file://`. De site gebruikt ES-modules; die werken niet als je `index.html` direct opent.

Op Windows opent `start-easycodey.bat` standaard de beveiligde live-app. Gebruik `start-easycodey.bat local` of `start-easycodey-local.bat` voor de lokale ontwikkelversie.

Datacontrole en pagina's genereren:

```bash
npm run build
```

`npm run build` = `npm run pages` (161 vaste pagina's, overzicht en sitemap) + `npm run check` (alle controles).

---

## 7. Deployen naar Render

EasyCodey heeft **geen build-stap**.

- **Build Command:** `npm install`
- **Start Command:** `npm start`

Gebruik op Render `npm install` als build-stap. `npm run build` bestaat wel, maar genereert alleen de vaste pagina's en sitemap; die staan al in de repository. `npm install` is veilig omdat er geen dependencies zijn.

### Via GitHub (aanbevolen)

1. Maak een GitHub-repository.
2. Upload de inhoud van deze map. Gebruik GitHub Desktop als `git` niet geïnstalleerd is.
3. Ga naar [render.com](https://render.com) en kies **New → Web Service**.
4. Koppel de repository.
5. Kies runtime **Node**.
6. Vul Build Command `npm install` en Start Command `npm start` in.
7. Voeg optioneel omgevingsvariabelen toe.
8. Deploy.

### Via render.yaml (Blueprint)

`render.yaml` staat klaar. Kies **New → Blueprint**, koppel de repository en vul daarna de geheime variabelen in het Render-dashboard in.

### Omgevingsvariabelen

| Variabele | Verplicht | Omschrijving |
|---|---|---|
| `OPENAI_API_KEY` | Nee | Sleutel voor de AI-coach. Zonder sleutel werkt de offline coach. |
| `OPENAI_MODEL` | Nee | Modelnaam, standaard `gpt-4o-mini`. |
| `OPENAI_BASE_URL` | Nee | OpenAI-compatibele basis-URL, standaard `https://api.openai.com/v1`. |
| `ACCESS_CODE` | Nee | Vraagt bezoekers om een toegangscode voor de AI-coach. |
| `RATE_LIMIT` | Nee | Maximaal aantal AI-verzoeken per uur per IP, standaard 30. |
| `DONATE_URL` | Nee | Optionele externe doneerlink. Zonder link blijft de doneerknop zichtbaar zolang er een geldig IBAN is. |
| `DONATE_LABEL` | Nee | Tekst op de externe doneerknop, standaard "Doneer". |
| `DONATE_NOTE` | Nee | Extra toelichting in het doneervenster. |
| `DONATE_IBAN` | Nee | IBAN voor donaties per bankoverschrijving, standaard `BE69 0638 3621 2278`. |
| `DONATE_NAME` | Nee | Naam van de rekeninghouder, standaard `Yousef Abujarad (EasyCodey)`. |
| `DONATE_BANK` | Nee | Banknaam, standaard `Belfius`. |
| `SITE_URL` | Nee | Publieke URL voor `robots.txt` en `sitemap.xml`, standaard `https://yousefabujarad2014-beep.github.io/easycodey`. |
| `PORT` | Automatisch | Render zet deze zelf; `server.js` gebruikt `process.env.PORT`. |
| `HOST` | Nee | Standaard `0.0.0.0`; niet op `127.0.0.1` zetten op Render. |

### Gratis Render-tier

- De service gaat na ongeveer 15 minuten zonder verkeer in slaapstand.
- De eerste aanvraag daarna kan 30–60 seconden duren.
- Er is een beperkt aantal gratis uren per maand.
- Op de gratis Render-plan is er geen permanente schijf; laat serveraccounts daar uit of koppel eerst een persistente schijf/database.
- `localStorage` in de browser blijft gewoon werken.

---

## 8. Een project toevoegen

Voeg een project toe aan een van de bestanden in `data/`:

```js
import { idea, step } from "./helper.js";

idea(
  "mijn-project",
  "Mijn project",
  "🚀",
  "Games",
  "Beginner",
  "45 min",
  "Eén zin voor op de kaart.",
  "Langere uitleg voor de detailpagina.",
  ["lists", "loops", "functies"],
  [
    step("Titel van de stap", "Wat je doet en waarom.", 'print("Hallo")'),
    step("Tweede stap", "Uitleg.", "for i in range(3):\n    print(i)"),
    step("Derde stap", "Uitleg.", "print('Klaar')")
  ],
  ["Tip 1", "Tip 2"],
  ["bestaand-project-id"]
);
```

Daarna:

```bash
npm run build
```

`npm run build` genereert de vaste pagina's en de sitemap en controleert daarna op dubbele id's, ontbrekende velden, kapotte tekencodering, te weinig stappen, ongeldige `next`-links, ontbrekende covers, ontbrekende projectpagina's en URL's die niet in de sitemap staan.

Een eigen afbeelding toevoegen kan met een `image`-veld, bijvoorbeeld `assets/covers/mijn-project.svg`. Zonder `image` gebruikt EasyCodey de cover van de categorie.

---

## 9. Publicatie en wat nog moet gebeuren

De site staat live:

| Onderdeel | Status |
|---|---|
| GitHub-repository | ✅ https://github.com/yousefabujarad2014-beep/easycodey |
| GitHub Pages | ✅ https://yousefabujarad2014-beep.github.io/easycodey/ |
| Windows-snelkoppelingen | ✅ bureaublad + startmenu |
| Python-Python-ruimte op de live site | ✅ |
| Programmeer-editor op de live site | ✅ |
| Installeerbare app (PWA) | ✅ manifest, service worker, offline-cache en **volledig automatische updates** |
| Chique huisstijl + logo | ✅ ivoor/diepgroen/goud en eigen monogram |
| Optionele profielen + back-up | ✅ `#/profiel`, lokale profielen, optioneel contact en JSON-back-up |
| Eigenaarspaneel | ✅ `#/eigenaar`, lokale statistieken, mededeling en download |
| Invoerhulp bij `input()` | ✅ de vraag en het tekstvak verschijnen in het venster bovenaan |
| 161 vaste projectpagina's + overzicht | ✅ `/idee/<id>/` en `/projecten/` |
| Installatiepagina met QR-code | ✅ `/installeren/` |
| Contactpagina | ✅ `/contact/` met telefoon/WhatsApp en e-mail |
| Doneerpagina | ✅ `/doneren/` met IBAN, houder, bank, BIC en transparantie |
| Privacybeleid | ✅ `/privacy/` met lokale opslag, geen verkoop en contact |
| Sitemap met 168 URL's | ✅ gegenereerd door `npm run pages` |
| Google Play (TWA) | ⏳ technisch klaar: TWA-project, keystore, `assetlinks.json`, AAB, iconen, screenshots en store-tekst. Publicatie wacht op een Play Developer-account |
| Online AI-coach | gratis online AI standaard; eigen server of OpenAI-sleutel optioneel |
| Doneren | ✅ Belfius IBAN via `site-config.json` en de doneerpagina |

Wat optioneel nog kan:

1. Render Web Service of Blueprint koppelen voor de online AI-coach (`npm install`, `npm start`).
2. `OPENAI_API_KEY`, `SITE_URL` en eventueel `DONATE_URL` in Render instellen.
3. Site aanmelden bij Google Search Console en de sitemap met 168 URL's insturen; zie `GOOGLE.md`.
4. Optioneel: eigen domein koppelen.

---

## 10. Bekende beperkingen

- Optionele lokale profielen, maar geen accounts op een server en geen automatische synchronisatie tussen apparaten. Gebruik de back-up om te verhuizen.
- De gratis Render-tier heeft een slaapstand en beperkte uren.
- AI-antwoorden kunnen fouten bevatten; de site vraagt gebruikers code altijd zelf te testen.
- De offline coach is bewust algemeen en kan niet meedenken over willekeurige eigen code.
- De rate limiter houdt tellers in het geheugen; na een herstart begint de telling opnieuw.
- Er is geen automatische testrunner; `npm run check` controleert de data en de app-bestanden, niet de UI.
- Het Python-Python-ruimte en de editor hebben een eenmalige download van ongeveer 10 MB nodig.
- `input()` opent een venster bovenaan het scherm met de **vraag van het programma** en een tekstvak. Een oneindige loop stopt pas als je het tabblad of venster sluit.
- Editor-code en profielen staan per browser/apparaat in `localStorage`; zonder serveraccounts is er geen account op een server of automatische synchronisatie.
- De geïnstalleerde app deelt de opslag met de website in dezelfde browser, maar niet met andere apparaten.
- Offline werkt alles behalve de online AI-coach en doneren; de offline coach blijft beschikbaar.
- De service worker werkt alleen via `https://` of `localhost`, niet als los bestand (`file://`).
- De vaste projectpagina's worden statisch gegenereerd. Na een datawijziging moet je `npm run pages` of `npm run build` opnieuw uitvoeren.
- De hash-routes van de interactieve app staan niet in de sitemap; Google indexeert de vaste pagina's op `/idee/<id>/`.
- Donaties lopen via een bankoverschrijving of externe aanbieder; de site verwerkt zelf geen betalingen.


