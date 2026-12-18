const PROJECTS = [
  {
    id:"bewegende-kat", title:"Bewegende kat", level:"Beginner", minutes:10, tag:"Animatie",
    summary:"Laat de kat bewegen met de pijltjestoetsen.",
    learn:["gebeurtenissen","herhalen","beweging"],
    steps:[
      {title:"Startblok", text:"Sleep uit Gebeurtenissen: 'wanneer op groene vlag wordt geklikt'.", blocks:["Gebeurtenissen: wanneer ⚑ wordt aangeklikt"]},
      {title:"Herhaal altijd", text:"Gebruik een 'herhaal'-lus zodat de kat blijft reageren.", blocks:["Besturen: herhaal","Besturen: als < > dan"]},
      {title:"Pijltjestoetsen", text:"Voeg binnen de lus: als toets pijltje rechts ingedrukt? neem 10 stappen. Doe hetzelfde voor links met -10.", blocks:["Waarnemen: toets [pijltje rechts] ingedrukt?","Beweging: neem 10 stappen","Beweging: neem -10 stappen (voor links)"]},
      {title:"Test", text:"Klik op de groene vlag en gebruik de pijltjestoetsen." , blocks:["Klik ⚑ om te testen"]}
    ]
  },
  {
    id:"dansfeest", title:"Dansfeest", level:"Beginner", minutes:15, tag:"Animatie",
    summary:"Laat een sprite dansen met muziek en uiterlijken.",
    learn:["uiterlijken","geluid","wacht"],
    steps:[
      {title:"Kies een sprite", text:"Kies een sprite met meerdere uiterlijken (costumes).", blocks:["Kies een sprite rechtsonder"]},
      {title:"Dans-lus", text:"Wanneer vlag geklikt: herhaal 10 keer: volgend uiterlijk, wacht 0.2 sec.", blocks:["Gebeurtenissen: wanneer ⚑ wordt aangeklikt","Besturen: herhaal 10","Uiterlijken: volgend uiterlijk","Besturen: wacht 0.2 sec"]},
      {title:"Muziek", text:"Voeg een geluidsblok toe: start geluid 'dance celebrate'.", blocks:["Geluid: start geluid [dance celebrate]"]},
      {title:"Maak af", text:"Probeer verschillende wachten en voeg een tweede sprite toe." , blocks:["Tip: gebruik 'herhaal' voor eindeloos dansen"]}
    ]
  },
  {
    id:"raad-het-getal", title:"Raad het getal", level:"Beginner", minutes:20, tag:"Games",
    summary:"De computer kiest een getal en jij raadt.",
    learn:["variabelen","als/dan","vraag"],
    steps:[
      {title:"Maak variabelen", text:"Maak variabelen 'geheim' en 'gok'.", blocks:["Variabelen: maak een variabele [geheim]","Variabelen: maak een variabele [gok]"]},
      {title:"Kies geheim getal", text:"Zet geheim op 'willekeurig getal tussen 1 en 10'.", blocks:["Variabelen: maak [geheim] [willekeurig getal tussen 1 en 10]"]},
      {title:"Vraag de speler", text:"Gebruik 'vraag ... en wacht' en zet gok op 'antwoord'.", blocks:["Waarnemen: vraag [Raad het getal 1-10] en wacht","Variabelen: maak [gok] [antwoord]"]},
      {title:"Controleer", text:"Als gok = geheim: zeg 'Goed!'. Anders: zeg 'Probeer opnieuw'. Zet dit in een herhaal tot gok = geheim.", blocks:["Besturen: herhaal tot <(gok) = (geheim)>","Besturen: als <(gok) = (geheim)> dan","Uiterlijken: zeg [Goed geraden!]"]}
    ]
  },
  {
    id:"pong", title:"Pong", level:"Gemiddeld", minutes:30, tag:"Games",
    summary:"Stuiter een bal met een paddle.",
    learn:["beweging","aanraken","score"],
    steps:[
      {title:"Paddle besturen", text:"Maak een paddle-sprite. Gebruik pijltjes om y te veranderen.", blocks:["wanneer ⚑ aangeklikt","herhaal: als toets [pijltje omhoog] ingedrukt? verander y met 10"]},
      {title:"Bal bewegen", text:"Laat de bal bewegen en stuiteren aan de rand.", blocks:["Beweging: neem 10 stappen","Beweging: keer om aan de rand"]},
      {title:"Stuiter op paddle", text:"Als bal paddle raakt: draai richting en neem stappen.", blocks:["Waarnemen: raak ik [paddle]?","Beweging: draai ↻ (180) graden"]},
      {title:"Score", text:"Maak variabele 'score'. Verander score als de bal de paddle raakt.", blocks:["Variabelen: maak [score] 0","Variabelen: verander [score] met 1"]}
    ]
  },
  {
    id:"vangspel", title:"Vangspel", level:"Gemiddeld", minutes:30, tag:"Games",
    summary:"Vang vallende objecten en tel punten.",
    learn:["willekeurig","variabelen","botsing"],
    steps:[
      {title:"Vanger", text:"Beweeg de vanger onderaan met pijltjestoetsen (verander x).", blocks:["herhaal: als toets pijl rechts? verander x met 10"]},
      {title:"Vallend object", text:"Laat een appel steeds van boven naar beneden vallen.", blocks:["Beweging: ga naar x: (willekeurig -200 tot 200) y: 180","herhaal: verander y met -5"]},
      {title:"Vangen", text:"Als appel vanger raakt: verhoog score en zet appel terug bovenaan.", blocks:["als <raak ik [vanger]?> dan","verander [score] met 1","ga naar x: willekeurig y: 180"]},
      {title:"Game over", text:"Als y < -170: zeg 'Game over' en stop.", blocks:["als <(y-positie) < (-170)> dan: zeg [Game over] / stop alle"]}
    ]
  },
  {
    id:"animatieverhaal", title:"Animatieverhaal", level:"Beginner", minutes:20, tag:"Creatief",
    summary:"Maak een kort verhaal met twee sprites.",
    learn:["zeg/wacht","achtergronden","berichten"],
    steps:[
      {title:"Achtergrond", text:"Kies een achtergrond (bv. klaslokaal of bos).", blocks:["Kies een achtergrond"]},
      {title:"Gesprek", text:"Laat sprite 1 zeggen: 'Hallo!' (2 sec) en dan sprite 2 antwoorden.", blocks:["Uiterlijken: zeg [Hallo!] 2 sec"]},
      {title:"Berichten", text:"Gebruik 'zend signaal' en 'wanneer ik signaal ontvang' om sprites af te wisselen.", blocks:["Gebeurtenissen: zend signaal [bericht1]","Gebeurtenissen: wanneer ik signaal [bericht1] ontvang"]},
      {title:"Scène wissel", text:"Wissel achtergrond na een signaal.", blocks:["Uiterlijken: verander achtergrond naar [volgende achtergrond]"]}
    ]
  },
  {
    id:"tekenmachine", title:"Tekenmachine", level:"Beginner", minutes:15, tag:"Creatief",
    summary:"Teken met de pen door te bewegen.",
    learn:["pen","beweging","toetsen"],
    steps:[
      {title:"Pen aan", text:"Voeg de Pen-uitbreiding toe (linksonder). Gebruik 'wis alles' en 'pen neer'.", blocks:["Pen: wis alles","Pen: pen neer"]},
      {title:"Bewegen met pijlen", text:"Met pijltjestoetsen verander je x/y.", blocks:["als toets pijl rechts: verander x met 5","als toets pijl omhoog: verander y met 5"]},
      {title:"Kleur veranderen", text:"Druk op spatie om penkleur te veranderen.", blocks:["wanneer [spatiebalk] ingedrukt","Pen: verander penkleur met 10"]}
    ]
  },
  {
    id:"quiz", title:"Quiz", level:"Beginner", minutes:20, tag:"Educatie",
    summary:"Stel vragen en geef punten.",
    learn:["vraag","als/dan","variabelen"],
    steps:[
      {title:"Score", text:"Maak variabele 'score' en zet op 0.", blocks:["Variabelen: maak [score] 0"]},
      {title:"Vraag stellen", text:"Vraag: 'Hoeveel is 5 + 3?' en wacht.", blocks:["Waarnemen: vraag [Hoeveel is 5 + 3?] en wacht"]},
      {title:"Controleren", text:"Als antwoord = 8: zeg 'Goed!' en verander score met 1. Anders: zeg 'Helaas'.", blocks:["als <(antwoord) = [8]> dan","verander [score] met 1"]},
      {title:"Meer vragen", text:"Herhaal voor 3 vragen en zeg daarna de score.", blocks:["zeg (voeg [Je score is ] en (score) samen)"]}
    ]
  },
  {
    id:"muziekspeler", title:"Muziekspeler", level:"Beginner", minutes:15, tag:"Creatief",
    summary:"Speel verschillende geluiden met toetsen.",
    learn:["geluid","gebeurtenissen"],
    steps:[
      {title:"Geluiden kiezen", text:"Open het tabblad Geluiden en voeg een paar geluiden toe.", blocks:["Tabblad: Geluiden -> kies een geluid"]},
      {title:"Toetsen koppelen", text:"Wanneer toets a ingedrukt: start geluid 'pop'. Maak zo meerdere toetsen.", blocks:["Gebeurtenissen: wanneer [a] ingedrukt","Geluid: start geluid [pop]"]},
      {title:"Uitproberen", text:"Speel een ritme door toetsen te drukken.", blocks:["Tip: combineer met 'wacht' en 'herhaal' voor een beat"]}
    ]
  },
  {
    id:"timer", title:"Timer", level:"Gemiddeld", minutes:20, tag:"Tools",
    summary:"Maak een afteltimer.",
    learn:["variabelen","herhaal tot","wacht"],
    steps:[
      {title:"Variabele tijd", text:"Maak variabele 'tijd' en zet op 10.", blocks:["maak variabele [tijd]","maak [tijd] 10"]},
      {title:"Aftellen", text:"Herhaal tot tijd = 0: wacht 1 sec, verander tijd met -1.", blocks:["herhaal tot <(tijd) = (0)>","wacht 1 sec","verander [tijd] met -1"]},
      {title:"Klaar", text:"Na de lus: zeg 'Tijd is om!' en speel een geluid.", blocks:["zeg [Tijd is om!]","start geluid [gong]"]}
    ]
  },
  {
    id:"doolhof", title:"Doolhof", level:"Gemiddeld", minutes:30, tag:"Games",
    summary:"Beweeg door een doolhof zonder de muur te raken.",
    learn:["aanraken","besturing","als/dan"],
    steps:[
      {title:"Teken doolhof", text:"Maak een achtergrond met muren (één kleur).", blocks:["Kies/teken achtergrond met muren"]},
      {title:"Speler bewegen", text:"Bestuur de speler met pijltjestoetsen.", blocks:["wanneer ⚑ aangeklikt","herhaal: als toets pijl rechts? verander x met 5 (enz.)"]},
      {title:"Muur detecteren", text:"Als de speler de muurkleur raakt: ga terug naar start.", blocks:["als <raak ik kleur [muur]?> dan","ga naar x: -180 y: -120"]},
      {title:"Finish", text:"Als je het doel raakt: zeg 'Gewonnen!'.", blocks:["als <raak ik [doel]?> dan","zeg [Gewonnen!] 2 sec"]}
    ]
  },
  {
    id:"virtueel-huisdier", title:"Virtueel huisdier", level:"Beginner", minutes:20, tag:"Creatief",
    summary:"Maak een huisdier dat reageert op klikken.",
    learn:["gebeurtenissen","uiterlijken","geluid"],
    steps:[
      {title:"Kies een dier", text:"Kies een sprite zoals een kat of hond.", blocks:["Kies een sprite"]},
      {title:"Reageer op klik", text:"Wanneer op deze sprite wordt geklikt: zeg 'Hallo!' en speel geluid.", blocks:["Gebeurtenissen: wanneer op deze sprite wordt geklikt","zeg [Hallo!] 2 sec","start geluid [meow]"]},
      {title:"Verander uiterlijk", text:"Laat het dier van uiterlijk veranderen.", blocks:["volgend uiterlijk","wacht 0.3 sec"]},
      {title:"Honger variabele", text:"Maak variabele 'honger' en laat die oplopen/afnemen met knoppen.", blocks:["maak variabele [honger]","wanneer toets [h] ingedrukt: verander [honger] met -1"]}
    ]
  },
  {
    id:"ruimte-ontwijker", title:"Ruimte-ontwijker", level:"Gemiddeld", minutes:30, tag:"Games",
    summary:"Ontwijk vallende asteroïden met je ruimteschip.",
    learn:["klonen","random","botsing"],
    steps:[
      {title:"Ruimteschip", text:"Beweeg het schip links/rechts met pijltjestoetsen.", blocks:["als toets pijl links: verander x met -10"]},
      {title:"Asteroïde", text:"Laat een asteroïde van boven naar beneden vallen op een willekeurige x.", blocks:["ga naar x: (willekeurig -200 tot 200) y: 180","herhaal: verander y met -5"]},
      {title:"Botsing", text:"Als asteroïde schip raakt: stop spel.", blocks:["als <raak ik [schip]?> dan","zeg [Game over]","stop alle"]},
      {title:"Score", text:"Tel punten hoe langer je overleeft.", blocks:["verander [score] met 1","wacht 1 sec"]}
    ]
  },
  {
    id:"klikker", title:"Klikker-spel", level:"Beginner", minutes:15, tag:"Games",
    summary:"Klik op de sprite om punten te scoren.",
    learn:["variabelen","gebeurtenissen"],
    steps:[
      {title:"Score variabele", text:"Maak variabele 'score'.", blocks:["maak variabele [score]","maak [score] 0"]},
      {title:"Klikken", text:"Wanneer op sprite geklikt: verander score met 1.", blocks:["wanneer op deze sprite wordt geklikt","verander [score] met 1"]},
      {title:"Beweeg", text:"Laat de sprite naar een willekeurige plek gaan na elke klik.", blocks:["ga naar willekeurige positie"]}
    ]
  },
  {
    id:"weer-verhaal", title:"Weer-verhaal", level:"Beginner", minutes:15, tag:"Creatief",
    summary:"Verander achtergrond en tekst op basis van een keuze.",
    learn:["uiterlijken","berichten","als/dan"],
    steps:[
      {title:"Vraag", text:"Vraag 'Wat voor weer is het? (zon/regen)'", blocks:["vraag [Wat voor weer is het? zon/regen] en wacht"]},
      {title:"Kies", text:"Als antwoord = zon: verander achtergrond naar strand. Als regen: naar regen.", blocks:["als <(antwoord) = [zon]> dan","verander achtergrond naar [strand]"]},
      {title:"Reageer", text:"Laat de sprite iets zeggen passend bij het weer.", blocks:["zeg [Fijne zonnige dag!] 2 sec"]}
    ]
  },
  {
    id:"naam-animatie", title:"Naam-animatie", level:"Beginner", minutes:10, tag:"Creatief",
    summary:"Animeer de letters van je naam.",
    learn:["uiterlijken","gebeurtenissen","lussen"],
    steps:[
      {title:"Letters", text:"Maak sprites voor elke letter van je naam.", blocks:["Kies letter-sprites"]},
      {title:"Effect", text:"Wanneer op letter geklikt: verander kleureffect en draai.", blocks:["wanneer op deze sprite wordt geklikt","verander [kleur] effect met 25","draai ↻ 15 graden"]},
      {title:"Herhaal", text:"Gebruik een herhaal-lus voor een dans-effect.", blocks:["herhaal 10","verander kleureffect met 25","wacht 0.1 sec"]}
    ]
  },
  {
    id:"rekenquiz", title:"Rekenquiz", level:"Beginner", minutes:20, tag:"Educatie",
    summary:"Maak een simpele rekensom-quiz.",
    learn:["variabelen","vraag","als/dan"],
    steps:[
      {title:"Som maken", text:"Maak variabelen a en b met willekeurige getallen.", blocks:["maak [a] (willekeurig getal tussen 1 en 10)","maak [b] (willekeurig getal tussen 1 en 10)"]},
      {title:"Vraag", text:"Vraag naar de som (a + b).", blocks:["vraag (voeg (a) en (voeg [ + ] en (b)) samen) en wacht"]},
      {title:"Controle", text:"Als antwoord juist is: zeg Goed! en geef punt.", blocks:["als <(antwoord) = ((a) + (b))> dan","verander [score] met 1"]}
    ]
  }
];

const store = {
  key: 'easyscratchy-progress-v1',
  load(){ try { return JSON.parse(localStorage.getItem(this.key)||'{}'); } catch { return {}; } },
  save(v){ localStorage.setItem(this.key, JSON.stringify(v)); },
  isDone(id){ return !!this.load()[id]; },
  toggle(id){ const s=this.load(); s[id]=!s[id]; this.save(s); return s[id]; },
  count(){ return Object.values(this.load()).filter(Boolean).length; }
};

function esc(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
function byId(id){ return PROJECTS.find(p=>p.id===id); }
function nextProjectLink(id){
  const i = PROJECTS.findIndex(p=>p.id===id);
  const next = PROJECTS[i+1];
  if(!next) return '<a class="btn" href="#/projects">🎉 Je bent bij het einde</a>';
  return `<a class="btn" href="#/project/${next.id}">Volgende: ${esc(next.title)} →</a>`;
}

function projectCard(p){
  const done = store.isDone(p.id);
  return `<a class="project-card" href="#/project/${p.id}">
    <div class="tag">${esc(p.tag)} · ${esc(p.level)}</div>
    <h3>${done ? '✅ ' : ''}${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p>
    <div class="meta"><span>⏱ ${p.minutes} min</span><span>🧩 blokken</span></div>
  </a>`;
}

function renderHome(){
  const done = store.count();
  return `
  <section class="hero hero-split">
    <div>
      <p class="eyebrow">EASYSCRATCHY · LEREN DOOR TE BOUWEN</p>
      <h1>Leer programmeren met <span style="color:#f08a24">Scratch</span>.</h1>
      <p class="lead">Stap voor stap projecten met blokken. Geen typefouten, wel echte programmeerlogica.</p>
      <div class="toolbar">
        <a class="btn brand" href="#/projects">Bekijk projecten</a>
        <a class="btn" href="#/project/${PROJECTS[0].id}">Start met eerste project</a>
      </div>
      <p class="muted"><span class="progress-pill">✅ ${done} / ${PROJECTS.length} projecten klaar</span></p>
    </div>
    <div class="panel" style="padding:20px">
      <p class="eyebrow">Kies je leerroute</p>
      <h2 style="margin:0 0 8px">Ook de andere versies</h2>
      <p class="muted">Zelfde idee, andere taal. Je kan altijd wisselen.</p>
      <div style="display:grid;gap:10px;margin-top:12px">
        <a class="project-card" href="../python/" target="_blank" rel="noopener"><strong>🐍 EasyCodey (Python)</strong><p>Schrijven met code. Voor echte programma's, tools en AI.</p></a>
        <a class="project-card" href="../javascript/" target="_blank" rel="noopener"><strong>🟨 EasyJavaScripty</strong><p>Code voor websites en interactieve apps.</p></a>
      </div>
    </div>
  </section>
  <section class="panel" style="padding:22px;margin-top:20px">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:end;flex-wrap:wrap">
      <div><p class="eyebrow">Projecten</p><h2 style="margin:0">Begin meteen</h2></div>
      <a class="btn" href="#/projects">Alles zien</a>
    </div>
    <div class="project-grid">${PROJECTS.slice(0,6).map(projectCard).join('')}</div>
  </section>`;
}

function renderProjects(){
  return `<section class="panel" style="padding:22px">
    <p class="eyebrow">Alle projecten</p>
    <h1 style="margin:0 0 8px">Scratch projecten</h1>
    <p class="muted">Kies een project en bouw het stap voor stap in Scratch. ${store.count()} / ${PROJECTS.length} klaar.</p>
    <div class="project-grid">${PROJECTS.map(projectCard).join('')}</div>
  </section>`;
}

function renderProject(id){
  const p = byId(id);
  if(!p) return `<div class="empty"><h2>Project niet gevonden</h2><a class="btn" href="#/projects">Terug</a></div>`;
  const done = store.isDone(p.id);
  const steps = p.steps.map((s,i)=>`<div class="step"><h3>Stap ${i+1}: ${esc(s.title)}</h3><p class="muted">${esc(s.text)}</p><ul>${s.blocks.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>`).join('');
  return `<section class="panel" style="padding:22px">
    <p class="eyebrow">${esc(p.tag)} · ${esc(p.level)} · ${p.minutes} min</p>
    <h1 style="margin:0 0 8px">${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <p class="muted"><strong>Je leert:</strong> ${p.learn.map(esc).join(', ')}</p>
    <div class="toolbar">
      <button class="btn brand" id="toggle-done">${done ? '✅ Klaar (klik om ongedaan te maken)' : 'Markeer als klaar'}</button>
      <a class="btn" href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noopener">Open Scratch editor ↗</a>
      <a class="btn" href="#/projects">Alle projecten</a>
      ${nextProjectLink(p.id)}
    </div>
  </section>
  <section style="margin-top:18px"><h2>Stappen</h2>${steps}</section>
  <section class="panel" style="padding:22px;margin-top:18px">
    <h2 style="margin:0 0 6px">Probeer zelf in Scratch</h2>
    <p class="muted">Open de Scratch-editor en bouw dit project met de stappen hierboven. Je kunt daar meteen testen met de groene vlag.</p>
    <div class="toolbar">
      <a class="btn brand" href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noopener">🚀 Open Scratch en bouwen</a>
      <a class="btn" href="https://scratch.mit.edu/ideas" target="_blank" rel="noopener">Meer Scratch-ideeën</a>
    </div>
    <div class="note">Tip: Scratch werkt met blokken. Sleep de blokken zoals in de stappen. Je hoeft niets te typen.</div>
  </section>`;
}

function route(){
  const hash = location.hash || '#/';
  const main = document.getElementById('main');
  const [path, id] = hash.replace(/^#\//,'').split('/');
  document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('active', a.getAttribute('href')===`#/${path==='project'? 'projects': path}` || (path==='' && a.getAttribute('href')==='#/')));
  if(path==='' || path === undefined){ main.innerHTML = renderHome(); return; }
  if(path==='projects'){ main.innerHTML = renderProjects(); return; }
  if(path==='project'){ main.innerHTML = renderProject(id); const btn=document.getElementById('toggle-done'); if(btn) btn.addEventListener('click', ()=>{ store.toggle(id); route(); }); return; }
  main.innerHTML = `<div class="empty"><h2>Pagina niet gevonden</h2><a class="btn" href="#/">Naar home</a></div>`;
}

window.addEventListener('hashchange', route);
document.getElementById('menu-toggle').addEventListener('click', ()=>{
  const nav = document.getElementById('site-nav');
  const open = nav.classList.toggle('open');
  document.getElementById('menu-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
});
route();
