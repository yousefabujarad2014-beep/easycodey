const PROJECTS = [
  {
    id: "hallo-naam",
    title: "Hallo, naam!",
    level: "Beginner", minutes: 10, tag: "Basis",
    summary: "Vraag een naam en toon een groet.",
    learn: ["variabelen", "console.log", "template strings"],
    steps: [
      { title: "Maak een variabele", text: "Een variabele bewaart een waarde. Met `let` maak je er een.", code: "let naam = \"Sam\";\nconsole.log(naam);" },
      { title: "Maak een groet", text: "Plak tekst aan elkaar met een template string.", code: "let naam = \"Sam\";\nconsole.log(`Hallo ${naam}! Welkom bij JavaScript.`);" },
      { title: "Probeer zelf", text: "Verander de naam en voeg een tweede zin toe.", code: "let naam = \"Jouw naam\";\nlet leeftijd = 12;\nconsole.log(`Hallo ${naam}!`);\nconsole.log(`Je bent ${leeftijd} jaar.`);" }
    ],
    starter: "let naam = \"Sam\";\nconsole.log(`Hallo ${naam}!`);\n"
  },
  {
    id: "teller",
    title: "Teller",
    level: "Beginner", minutes: 15, tag: "Basis",
    summary: "Tel omhoog en omlaag met variabelen.",
    learn: ["variabelen", "rekenen", "functies"],
    steps: [
      { title: "Begin bij 0", text: "We maken een teller en verhogen hem.", code: "let teller = 0;\nteller = teller + 1;\nconsole.log(teller);" },
      { title: "Gebruik een functie", text: "Een functie is een herbruikbaar stukje code.", code: "let teller = 0;\nfunction omhoog() {\n  teller++;\n  console.log('Teller: ' + teller);\n}\nomhoog();\nomhoog();\nomhoog();" },
      { title: "Omhoog en omlaag", text: "Voeg ook omlaag toe.", code: "let teller = 0;\nfunction omhoog(){ teller++; console.log('Teller: ' + teller); }\nfunction omlaag(){ teller--; console.log('Teller: ' + teller); }\nomhoog(); omhoog(); omlaag();" }
    ],
    starter: "let teller = 0;\nfunction omhoog(){ teller++; console.log('Teller: ' + teller); }\nomhoog();\nomhoog();\n"
  },
  {
    id: "raad-het-getal",
    title: "Raad het getal",
    level: "Beginner", minutes: 20, tag: "Games",
    summary: "De computer kiest een getal en jij raadt.",
    learn: ["Math.random", "if/else", "functies"],
    steps: [
      { title: "Willekeurig getal", text: "Math.random() geeft een getal tussen 0 en 1. Zo maak je 1 t/m 10.", code: "const geheim = Math.floor(Math.random() * 10) + 1;\nconsole.log('Geheim (test): ' + geheim);" },
      { title: "Vergelijken", text: "Met if/else geef je hints.", code: "const geheim = 7;\nconst gok = 5;\nif (gok === geheim) console.log('Goed!');\nelse if (gok < geheim) console.log('Hoger!');\nelse console.log('Lager!');" },
      { title: "Maak een gok-functie", text: "Zo kun je meerdere gokken testen.", code: "const geheim = Math.floor(Math.random() * 10) + 1;\nfunction gok(n) {\n  if (n === geheim) console.log(n + ': goed geraden!');\n  else if (n < geheim) console.log(n + ': hoger');\n  else console.log(n + ': lager');\n}\ngok(3); gok(7); gok(9);\nconsole.log('Het geheime getal was ' + geheim);" }
    ],
    starter: "const geheim = Math.floor(Math.random() * 10) + 1;\nfunction gok(n) {\n  if (n === geheim) console.log(n + ': 🎉 goed!');\n  else if (n < geheim) console.log(n + ': hoger...');\n  else console.log(n + ': lager...');\n}\ngok(5);\nconsole.log('(geheim was ' + geheim + ')');\n"
  },
  {
    id: "even-of-oneven",
    title: "Even of oneven",
    level: "Beginner", minutes: 10, tag: "Basis",
    summary: "Check of een getal even of oneven is.",
    learn: ["modulo %", "if/else"],
    steps: [
      { title: "De modulo", text: "`%` geeft de rest van een deling. Even getallen geven rest 0.", code: "console.log(10 % 2);\nconsole.log(7 % 2);" },
      { title: "Beslissen", text: "Gebruik if/else.", code: "let getal = 8;\nif (getal % 2 === 0) console.log(getal + ' is even');\nelse console.log(getal + ' is oneven');" },
      { title: "Voor meerdere getallen", text: "Gebruik een lus.", code: "for (let n = 1; n <= 10; n++) {\n  if (n % 2 === 0) console.log(n + ' = even');\n  else console.log(n + ' = oneven');\n}" }
    ],
    starter: "function check(getal) {\n  if (getal % 2 === 0) return 'even';\n  return 'oneven';\n}\nconsole.log(4, check(4));\nconsole.log(7, check(7));\n"
  },
  {
    id: "lijst-en-lus",
    title: "Boodschappenlijst",
    level: "Beginner", minutes: 15, tag: "Basis",
    summary: "Werk met arrays en loops.",
    learn: ["arrays", "for..of", "push"],
    steps: [
      { title: "Een lijst", text: "Een array bewaart meerdere waarden.", code: "const lijst = ['appels', 'brood', 'melk'];\nconsole.log(lijst);\nconsole.log(lijst[0]);" },
      { title: "Door de lijst lopen", text: "Met for..of bekijk je elk item.", code: "const lijst = ['appels', 'brood', 'melk'];\nfor (const item of lijst) {\n  console.log('- ' + item);\n}" },
      { title: "Items toevoegen", text: "Met push voeg je toe.", code: "const lijst = ['appels', 'brood'];\nlijst.push('melk');\nlijst.push('kaas');\nfor (const item of lijst) console.log('🛒 ' + item);\nconsole.log('Totaal: ' + lijst.length);" }
    ],
    starter: "const boodschappen = ['appels', 'brood', 'melk'];\nboodschappen.push('eieren');\nfor (const item of boodschappen) {\n  console.log('- ' + item);\n}\n"
  },
  {
    id: "rekenmachine",
    title: "Rekenmachine",
    level: "Beginner", minutes: 20, tag: "Tools",
    summary: "Maak functies voor + - * /.",
    learn: ["functies", "return", "switch"],
    steps: [
      { title: "Functies", text: "Een functie kan een resultaat teruggeven met return.", code: "function plus(a, b) { return a + b; }\nconsole.log(plus(3, 4));" },
      { title: "Meerdere bewerkingen", text: "Maak een functie per bewerking.", code: "const plus = (a,b)=>a+b;\nconst min = (a,b)=>a-b;\nconst keer = (a,b)=>a*b;\nconst deel = (a,b)=>a/b;\nconsole.log(plus(10,5));\nconsole.log(min(10,5));\nconsole.log(keer(10,5));\nconsole.log(deel(10,5));" },
      { title: "Eén reken-functie", text: "Kies de bewerking met een parameter.", code: "function reken(a, teken, b) {\n  if (teken === '+') return a + b;\n  if (teken === '-') return a - b;\n  if (teken === '*') return a * b;\n  if (teken === '/') return b === 0 ? 'Kan niet delen door 0' : a / b;\n  return 'Onbekend teken';\n}\nconsole.log(reken(8,'+',2));\nconsole.log(reken(8,'*',2));\nconsole.log(reken(8,'/',0));" }
    ],
    starter: "function reken(a, teken, b) {\n  if (teken === '+') return a + b;\n  if (teken === '-') return a - b;\n  if (teken === '*') return a * b;\n  if (teken === '/') return a / b;\n}\nconsole.log(reken(12, '+', 3));\n"
  },
  {
    id: "woord-omdraaien",
    title: "Woord omdraaien",
    level: "Beginner", minutes: 15, tag: "Tekst",
    summary: "Draai een woord om en check palindromen.",
    learn: ["strings", "split/reverse/join"],
    steps: [
      { title: "Tekst bewerken", text: "Je kunt een string splitsen in letters, omdraaien en terug plakken.", code: "const woord = 'hallo';\nconst omgedraaid = woord.split('').reverse().join('');\nconsole.log(omgedraaid);" },
      { title: "Palindroom", text: "Een palindroom leest hetzelfde vooruit en achteruit.", code: "function isPalindroom(woord) {\n  const om = woord.toLowerCase().split('').reverse().join('');\n  return woord.toLowerCase() === om;\n}\nconsole.log(isPalindroom('lepel'));\nconsole.log(isPalindroom('python'));" }
    ],
    starter: "function draaiOm(tekst) {\n  return tekst.split('').reverse().join('');\n}\nconsole.log(draaiOm('JavaScript'));\n"
  },
  {
    id: "dobbelsteen",
    title: "Dobbelsteen",
    level: "Beginner", minutes: 15, tag: "Games",
    summary: "Gooi een dobbelsteen en tel scores.",
    learn: ["random", "loops", "tellen"],
    steps: [
      { title: "Eén worp", text: "Kies een getal van 1 tot 6.", code: "const worp = Math.floor(Math.random() * 6) + 1;\nconsole.log('Je gooide: ' + worp);" },
      { title: "Meerdere worpen", text: "Gebruik een lus en tel het totaal.", code: "let totaal = 0;\nfor (let i = 1; i <= 5; i++) {\n  const worp = Math.floor(Math.random() * 6) + 1;\n  totaal += worp;\n  console.log('Worp ' + i + ': ' + worp);\n}\nconsole.log('Totaal: ' + totaal);" }
    ],
    starter: "function gooi() { return Math.floor(Math.random() * 6) + 1; }\nlet totaal = 0;\nfor (let i=0;i<3;i++){ const w=gooi(); totaal+=w; console.log('Worp:', w); }\nconsole.log('Totaal:', totaal);\n"
  },
  {
    id: "klok",
    title: "Digitale klok",
    level: "Gemiddeld", minutes: 20, tag: "Web",
    summary: "Toon de huidige tijd en update.",
    learn: ["Date", "functies", "strings"],
    mode: "web",
    steps: [
      { title: "De tijd lezen", text: "JavaScript heeft een Date-object.", code: "const nu = new Date();\nconsole.log(nu.getHours() + ':' + nu.getMinutes());" },
      { title: "Mooi opmaken", text: "Voeg nullen toe voor 09:05.", code: "function pad(n){ return String(n).padStart(2,'0'); }\nconst nu = new Date();\nconsole.log(pad(nu.getHours())+':'+pad(nu.getMinutes())+':'+pad(nu.getSeconds()));" }
    ],
    starter: "<!DOCTYPE html>\n<html><body style=\"font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0;background:#f7f5ef\">\n  <div style=\"text-align:center\">\n    <h1 id=\"klok\" style=\"font-size:64px;margin:0;color:#1f6a45\">00:00:00</h1>\n    <p>EasyJavaScripty klok</p>\n  </div>\n<script>\nfunction pad(n){return String(n).padStart(2,'0')}\nfunction tick(){\n  const nu=new Date();\n  document.getElementById('klok').textContent=pad(nu.getHours())+':'+pad(nu.getMinutes())+':'+pad(nu.getSeconds());\n}\ntick(); setInterval(tick,1000);\n</script>\n</body></html>"
  },
  {
    id: "klik-knop",
    title: "Klik-knop webpagina",
    level: "Gemiddeld", minutes: 20, tag: "Web",
    summary: "Maak een webpagina met een knop die reageert.",
    learn: ["HTML", "DOM", "events"],
    mode: "web",
    steps: [
      { title: "HTML basis", text: "Een webpagina heeft HTML.", code: "<h1>Hallo</h1>\n<button>Klik</button>" },
      { title: "JavaScript toevoegen", text: "Met een script reageer je op klikken.", code: "<button id='btn'>Klik mij</button>\n<p id='msg'></p>\n<script>\nlet n=0;\ndocument.getElementById('btn').onclick=()=>{\n n++; document.getElementById('msg').textContent='Je klikte '+n+' keer!';\n};\n</script>" }
    ],
    starter: "<!DOCTYPE html>\n<html><body style=\"font-family:system-ui;padding:40px;background:#faf8f3\">\n  <h1>Mijn klikker</h1>\n  <p id=\"msg\">Klik op de knop.</p>\n  <button id=\"btn\" style=\"padding:12px 18px;font-size:18px\">Klik mij!</button>\n<script>\nlet n=0;\ndocument.getElementById('btn').addEventListener('click',()=>{\n  n++;\n  document.getElementById('msg').textContent='Je klikte '+n+' keer!';\n});\n</script>\n</body></html>"
  },
  {
    id: "todo",
    title: "To-do lijst",
    level: "Gemiddeld", minutes: 30, tag: "Web",
    summary: "Maak een simpele takenlijst in de browser.",
    learn: ["DOM", "arrays", "events"],
    mode: "web",
    steps: [
      { title: "Lijst tonen", text: "We tonen items uit een array.", code: "const taken = ['Huiswerk', 'Lezen'];" },
      { title: "Toevoegen", text: "Lees input en voeg toe aan de lijst.", code: "// zie starter" }
    ],
    starter: "<!DOCTYPE html>\n<html><body style=\"font-family:system-ui;padding:30px;max-width:520px;margin:0 auto;background:#faf8f3\">\n  <h1>Mijn taken</h1>\n  <div style=\"display:flex;gap:8px\">\n    <input id=\"inp\" placeholder=\"Nieuwe taak...\" style=\"flex:1;padding:10px;font-size:16px\" />\n    <button id=\"add\" style=\"padding:10px 14px\">Toevoegen</button>\n  </div>\n  <ul id=\"list\"></ul>\n<script>\nconst taken=[];\nfunction render(){\n  const ul=document.getElementById('list');\n  ul.innerHTML='';\n  taken.forEach((t,i)=>{\n    const li=document.createElement('li');\n    li.textContent=t+' ';\n    li.style.margin='8px 0';\n    const b=document.createElement('button'); b.textContent='Klaar';\n    b.onclick=()=>{ taken.splice(i,1); render(); };\n    li.appendChild(b); ul.appendChild(li);\n  });\n}\ndocument.getElementById('add').onclick=()=>{\n  const v=document.getElementById('inp').value.trim();\n  if(!v) return; taken.push(v); document.getElementById('inp').value=''; render();\n};\n</script>\n</body></html>"
  },
  {
    id: "quiz",
    title: "Mini quiz",
    level: "Gemiddeld", minutes: 25, tag: "Web",
    summary: "Stel vragen en tel de score.",
    learn: ["objecten", "DOM", "logica"],
    mode: "web",
    steps: [
      { title: "Vragen bewaren", text: "Gebruik een array van objecten.", code: "const vragen = [\n  { v: 'Wat is 2+2?', opties: ['3','4','5'], goed: 1 }\n];" }
    ],
    starter: "<!DOCTYPE html>\n<html><body style=\"font-family:system-ui;padding:30px;max-width:560px;margin:0 auto;background:#faf8f3\">\n  <h1>Mini quiz</h1>\n  <p id=\"vraag\"></p>\n  <div id=\"opties\"></div>\n  <p id=\"score\"></p>\n<script>\nconst vragen=[\n  {v:'Wat doet console.log()?',o:['Toont tekst','Maakt een variabele','Stopt het programma'],g:0},\n  {v:'Welke waarde is een getal?',o:[\"'5'\",'5','vijf'],g:1},\n  {v:'Wat betekent === ?',o:['Is gelijk aan','Is groter dan','Plus'],g:0}\n];\nlet i=0,score=0;\nfunction toon(){\n  if(i>=vragen.length){ document.getElementById('vraag').textContent='Klaar!';\n    document.getElementById('opties').innerHTML='';\n    document.getElementById('score').textContent='Score: '+score+' / '+vragen.length; return; }\n  const q=vragen[i]; document.getElementById('vraag').textContent=q.v;\n  const box=document.getElementById('opties'); box.innerHTML='';\n  q.o.forEach((opt,idx)=>{ const b=document.createElement('button'); b.textContent=opt; b.style.display='block'; b.style.margin='8px 0'; b.style.padding='10px 14px';\n    b.onclick=()=>{ if(idx===q.g) score++; i++; toon(); }; box.appendChild(b); });\n  document.getElementById('score').textContent='Score: '+score+' / '+vragen.length;\n}\ntoon();\n</script>\n</body></html>"
  },
  {
    id: "temperatuur", title: "Temperatuur omrekenen", level: "Beginner", minutes: 15, tag: "Tools",
    summary: "Zet Celsius om naar Fahrenheit.",
    learn: ["functies", "rekenen", "return"],
    steps: [
      { title: "Formule", text: "Fahrenheit = Celsius * 9/5 + 32.", code: "const c = 20;\nconst f = c * 9/5 + 32;\nconsole.log(f);" },
      { title: "Functie maken", text: "Maak een herbruikbare functie.", code: "function naarF(c){ return c * 9/5 + 32; }\nconsole.log(naarF(0));\nconsole.log(naarF(20));\nconsole.log(naarF(100));" }
    ],
    starter: "function naarF(celsius) {\n  return celsius * 9/5 + 32;\n}\nconsole.log('0°C =', naarF(0), '°F');\nconsole.log('25°C =', naarF(25), '°F');\n"
  },
  {
    id: "wachtwoord-maker", title: "Wachtwoord maker", level: "Gemiddeld", minutes: 20, tag: "Tools",
    summary: "Genereer een willekeurig wachtwoord.",
    learn: ["strings", "random", "loops"],
    steps: [
      { title: "Kies tekens", text: "Maak een string met mogelijke tekens.", code: "const tekens = 'abcABC123!?';\nconsole.log(tekens.length);" },
      { title: "Bouw wachtwoord", text: "Kies steeds een willekeurig teken en plak aan elkaar.", code: "function maakWachtwoord(lengte){\n  const tekens='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?';\n  let out='';\n  for(let i=0;i<lengte;i++) out += tekens[Math.floor(Math.random()*tekens.length)];\n  return out;\n}\nconsole.log(maakWachtwoord(12));" }
    ],
    starter: "function maakWachtwoord(lengte=12){\n  const tekens='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?-';\n  let out='';\n  for(let i=0;i<lengte;i++) out += tekens[Math.floor(Math.random()*tekens.length)];\n  return out;\n}\nconsole.log(maakWachtwoord(10));\nconsole.log(maakWachtwoord(16));\n"
  },
  {
    id: "woorden-tellen", title: "Woorden tellen", level: "Beginner", minutes: 15, tag: "Tekst",
    summary: "Tel hoeveel woorden in een zin zitten.",
    learn: ["strings", "split", "length"],
    steps: [
      { title: "Split een zin", text: "split maakt een lijst van woorden.", code: "const zin = 'Ik leer JavaScript';\nconsole.log(zin.split(' '));" },
      { title: "Tel", text: "Gebruik length.", code: "const zin = 'Ik leer JavaScript met EasyJavaScripty';\nconst woorden = zin.trim().split(/\\s+/);\nconsole.log('Aantal woorden:', woorden.length);" }
    ],
    starter: "function telWoorden(zin){\n  return zin.trim().split(/\\s+/).filter(Boolean).length;\n}\nconsole.log(telWoorden('Hallo wereld'));\nconsole.log(telWoorden('JavaScript is leuk om te leren'));\n"
  },
  {
    id: "steen-papier-schaar", title: "Steen papier schaar", level: "Gemiddeld", minutes: 20, tag: "Games",
    summary: "Speel steen-papier-schaar tegen de computer.",
    learn: ["random", "if/else", "functies"],
    steps: [
      { title: "Computerkeuze", text: "Kies willekeurig uit een lijst.", code: "const opties = ['steen','papier','schaar'];\nconst cpu = opties[Math.floor(Math.random()*opties.length)];\nconsole.log(cpu);" },
      { title: "Winnaar bepalen", text: "Vergelijk keuzes.", code: "function winnaar(jij, cpu){\n  if(jij===cpu) return 'gelijk';\n  if((jij==='steen'&&cpu==='schaar')||(jij==='papier'&&cpu==='steen')||(jij==='schaar'&&cpu==='papier')) return 'jij wint';\n  return 'computer wint';\n}\nconsole.log(winnaar('steen','schaar'));" }
    ],
    starter: "const opties = ['steen','papier','schaar'];\nfunction speel(jij){\n  const cpu = opties[Math.floor(Math.random()*opties.length)];\n  let uitkomst='computer wint';\n  if(jij===cpu) uitkomst='gelijk';\n  else if((jij==='steen'&&cpu==='schaar')||(jij==='papier'&&cpu==='steen')||(jij==='schaar'&&cpu==='papier')) uitkomst='jij wint';\n  console.log('Jij: ' + jij + ' | Computer: ' + cpu + ' => ' + uitkomst);\n}\nspeel('steen');\nspeel('papier');\nspeel('schaar');\n"
  },
  {
    id:"tafels", title:"Tafels oefenen", level:"Beginner", minutes:15, tag:"Educatie",
    summary:"Print de tafels van een getal.",
    learn:["loops","rekenen","functies"],
    steps:[{title:"Een tafel",text:"Gebruik een for-lus.",code:"for(let i=1;i<=10;i++){ console.log('3 x '+i+' = '+(3*i)); }"}],
    starter:"function tafel(van){\n  for(let i=1;i<=10;i++) console.log(van + ' x ' + i + ' = ' + (van*i));\n}\ntafel(7);\n"
  },
  {
    id:"namen-lijst", title:"Namen sorteren", level:"Beginner", minutes:15, tag:"Basis",
    summary:"Sorteer een lijst namen alfabetisch.",
    learn:["arrays","sort"],
    steps:[{title:"Sorteren",text:"Arrays hebben een sort() functie.",code:"const namen=['Sam','Amina','Bo','Lina'];\nnamen.sort();\nconsole.log(namen);"}],
    starter:"const namen = ['Noor','Ali','Zara','Ben','Mila'];\nnamen.sort();\nconsole.log('Gesorteerd:');\nfor(const n of namen) console.log('- ' + n);\n"
  },
  {
    id:"kleur-mixer", title:"Kleur mixer", level:"Gemiddeld", minutes:20, tag:"Web",
    summary:"Meng RGB-kleuren met sliders.",
    learn:["DOM","inputs","stijl"], mode:"web",
    steps:[{title:"Sliders",text:"Gebruik input type range voor R, G en B.",code:"<input type='range' min='0' max='255'>"}],
    starter:"<!DOCTYPE html>\n<html><body style='font-family:system-ui;padding:30px;background:#faf8f3'>\n  <h1>Kleur mixer</h1>\n  <label>R <input id='r' type='range' min='0' max='255' value='31'></label><br>\n  <label>G <input id='g' type='range' min='0' max='255' value='106'></label><br>\n  <label>B <input id='b' type='range' min='0' max='255' value='69'></label>\n  <div id='box' style='width:180px;height:120px;border-radius:16px;margin-top:16px;border:1px solid #ccc'></div>\n  <p id='val'></p>\n<script>\nfunction upd(){const r=rEl.value,g=gEl.value,b=bEl.value;const c='rgb('+r+','+g+','+b+')';box.style.background=c;val.textContent=c;}\nconst rEl=document.getElementById('r'),gEl=document.getElementById('g'),bEl=document.getElementById('b'),box=document.getElementById('box'),val=document.getElementById('val');\n[rEl,gEl,bEl].forEach(e=>e.addEventListener('input',upd));upd();\n</script>\n</body></html>"
  },
  {
    id:"klok-tekst", title:"Groet op tijd", level:"Beginner", minutes:10, tag:"Basis",
    summary:"Geef een groet op basis van het uur.",
    learn:["Date","if/else","functies"],
    steps:[{title:"Uur ophalen",text:"Gebruik new Date().getHours().",code:"const uur = new Date().getHours();\nconsole.log(uur);"},{title:"Beslissen",text:"Kies een groet met if/else.",code:"const uur = new Date().getHours();\nif(uur < 12) console.log('Goedemorgen');\nelse if(uur < 18) console.log('Goedemiddag');\nelse console.log('Goedenavond');"}],
    starter:"function groet(){\n  const uur = new Date().getHours();\n  if(uur < 12) return 'Goedemorgen!';\n  if(uur < 18) return 'Goedemiddag!';\n  return 'Goedenavond!';\n}\nconsole.log(groet());\nconsole.log('Het is nu uur: ' + new Date().getHours());\n"
  }

];

const store = {
  key: 'easyjavascripty-progress-v1',
  load(){ try { return JSON.parse(localStorage.getItem(this.key)||'{}'); } catch { return {}; } },
  save(v){ localStorage.setItem(this.key, JSON.stringify(v)); },
  isDone(id){ return !!this.load()[id]; },
  toggle(id){ const s=this.load(); s[id]=!s[id]; this.save(s); return s[id]; },
  count(){ return Object.values(this.load()).filter(Boolean).length; }
};

function esc(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }
function byId(id){ return PROJECTS.find(p=>p.id===id); }
function nextProjectLink(id){
  const i = PROJECTS.findIndex(p=>p.id===id);
  const next = PROJECTS[i+1];
  if(!next) return '<a class="btn" href="#/projects">🎉 Je bent bij het einde</a>';
  return `<a class="btn" href="#/project/${next.id}">Volgende: ${esc(next.title)} →</a>`;
}

function renderHome(){
  const done = store.count();
  return `
  <section class="hero hero-split">
    <div>
      <p class="eyebrow">EASYJAVASCRIPTY · LEREN DOOR TE BOUWEN</p>
      <h1>Leer <span style="color:#d19a00">JavaScript</span> met echte projecten.</h1>
      <p class="lead">Stap voor stap. Met uitleg, voorbeelden en een editor die echt werkt in je browser.</p>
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
        <a class="project-card" href="../scratch/" target="_blank" rel="noopener"><strong>🐱 EasyScratchy</strong><p>Bouwen met blokken. Perfect om logisch te leren denken.</p></a>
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

function projectCard(p){
  const done = store.isDone(p.id);
  return `<a class="project-card" href="#/project/${p.id}">
    <div class="tag">${esc(p.tag)} · ${esc(p.level)}</div>
    <h3>${done ? '✅ ' : ''}${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p>
    <div class="meta"><span>⏱ ${p.minutes} min</span><span>${p.mode==='web'?'🌐 web':'🟨 JS'}</span></div>
  </a>`;
}

function renderProjects(){
  return `<section class="panel" style="padding:22px">
    <p class="eyebrow">Alle projecten</p>
    <h1 style="margin:0 0 8px">JavaScript projecten</h1>
    <p class="muted">Kies een project en bouw het stap voor stap. ${store.count()} / ${PROJECTS.length} klaar.</p>
    <div class="project-grid">${PROJECTS.map(projectCard).join('')}</div>
  </section>`;
}

function renderProject(id){
  const p = byId(id);
  if(!p) return `<div class="empty"><h2>Project niet gevonden</h2><a class="btn" href="#/projects">Terug</a></div>`;
  const done = store.isDone(p.id);
  const steps = p.steps.map((s,i)=>`<div class="step"><h3>Stap ${i+1}: ${esc(s.title)}</h3><p class="muted">${esc(s.text)}</p>${s.code?`<pre><code>${esc(s.code)}</code></pre>`:''}</div>`).join('');
  const web = p.mode === 'web';
  return `<section class="panel" style="padding:22px">
    <p class="eyebrow">${esc(p.tag)} · ${esc(p.level)} · ${p.minutes} min</p>
    <h1 style="margin:0 0 8px">${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <p class="muted"><strong>Je leert:</strong> ${p.learn.map(esc).join(', ')}</p>
    <div class="toolbar">
      <button class="btn brand" id="toggle-done">${done ? '✅ Klaar (klik om ongedaan te maken)' : 'Markeer als klaar'}</button>
      <a class="btn" href="#/projects">Alle projecten</a>
      ${nextProjectLink(p.id)}
    </div>
  </section>
  <section style="margin-top:18px"><h2>Stappen</h2>${steps}</section>
  <section class="panel" style="padding:22px;margin-top:18px">
    <h2 style="margin:0 0 6px">Probeer zelf</h2>
    <p class="muted">Pas de code aan en klik op <strong>Uitvoeren</strong>.</p>
    <div class="editor-wrap">
      <div>
        <textarea class="editor" id="code" spellcheck="false">${esc(p.starter)}</textarea>
        <div class="toolbar">
          <button class="btn brand" id="run">▶ Uitvoeren</button>
          <button class="btn" id="reset">Reset</button>
        </div>
      </div>
      <div>
        ${web ? `<iframe id="out-frame" title="Resultaat" sandbox="allow-scripts" style="width:100%;min-height:320px;border:1px solid #d9d2c3;border-radius:14px;background:#fff"></iframe>` : `<div class="out" id="out">Uitvoer verschijnt hier.</div>`}
      </div>
    </div>
    <div class="note">${web ? 'Dit is een webproject: de HTML wordt rechts getoond.' : 'Tip: verander iets, voer opnieuw uit, en kijk wat er verandert.'}</div>
  </section>`;
}

function renderEditor(){
  const starter = `// Schrijf hier JavaScript en klik op Uitvoeren\nlet naam = \"wereld\";\nconsole.log(\"Hallo \" + naam + \"!\");\n\nfor (let i = 1; i <= 3; i++) {\n  console.log(\"Ronde \" + i);\n}\n`;
  return `<section class="panel" style="padding:22px">
    <p class="eyebrow">Speelplaats</p>
    <h1 style="margin:0 0 8px">Vrije JavaScript-editor</h1>
    <p class="muted">Test je eigen ideeën. Dit draait in je browser.</p>
    <div class="editor-wrap">
      <div>
        <textarea class="editor" id="code" spellcheck="false">${esc(starter)}</textarea>
        <div class="toolbar"><button class="btn brand" id="run">▶ Uitvoeren</button><button class="btn" id="reset">Reset</button></div>
      </div>
      <div><div class="out" id="out">Uitvoer verschijnt hier.</div></div>
    </div>
  </section>`;
}

function wireProject(p){
  const btn = document.getElementById('toggle-done');
  if(btn) btn.addEventListener('click', ()=>{ store.toggle(p.id); route(); });
  const run = document.getElementById('run');
  const reset = document.getElementById('reset');
  const code = document.getElementById('code');
  const out = document.getElementById('out');
  const frame = document.getElementById('out-frame');
  if(reset) reset.addEventListener('click', ()=>{ code.value = p.starter; if(out) out.textContent='Uitvoer verschijnt hier.'; if(frame) frame.srcdoc = p.starter; });
  if(run) run.addEventListener('click', ()=>{
    if(p.mode==='web'){ frame.srcdoc = code.value; return; }
    const logs=[]; const fakeConsole={log:(...a)=>logs.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')), error:(...a)=>logs.push('Fout: '+a.join(' ')), warn:(...a)=>logs.push('Let op: '+a.join(' '))};
    try { const fn = new Function('console', code.value); const r = fn(fakeConsole); if(r!==undefined) logs.push(String(r)); out.textContent = logs.length?logs.join('\n'):'(geen uitvoer)'; }
    catch(e){ out.textContent = 'Fout: ' + e.message; }
  });
  if(frame) frame.srcdoc = p.starter;
}

function wireEditor(){
  const starter = document.getElementById('code').value;
  const run = document.getElementById('run');
  const reset = document.getElementById('reset');
  const code = document.getElementById('code');
  const out = document.getElementById('out');
  reset.addEventListener('click', ()=>{ code.value = starter; out.textContent='Uitvoer verschijnt hier.'; });
  run.addEventListener('click', ()=>{
    const logs=[]; const fakeConsole={log:(...a)=>logs.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '))};
    try { const fn = new Function('console', code.value); const r = fn(fakeConsole); if(r!==undefined) logs.push(String(r)); out.textContent = logs.length?logs.join('\n'):'(geen uitvoer)'; }
    catch(e){ out.textContent = 'Fout: ' + e.message; }
  });
}

function route(){
  const hash = location.hash || '#/';
  const main = document.getElementById('main');
  const [path, id] = hash.replace(/^#\//,'').split('/');
  document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('active', a.getAttribute('href')===`#/${path==='project'? 'projects': path}` || (path==='' && a.getAttribute('href')==='#/')));
  if(path==='' || path === undefined){ main.innerHTML = renderHome(); return; }
  if(path==='projects'){ main.innerHTML = renderProjects(); return; }
  if(path==='project'){ main.innerHTML = renderProject(id); wireProject(byId(id)); return; }
  if(path==='editor'){ main.innerHTML = renderEditor(); wireEditor(); return; }
  main.innerHTML = `<div class="empty"><h2>Pagina niet gevonden</h2><a class="btn" href="#/">Naar home</a></div>`;
}

window.addEventListener('hashchange', route);
document.getElementById('menu-toggle').addEventListener('click', ()=>{
  const nav = document.getElementById('site-nav');
  const open = nav.classList.toggle('open');
  document.getElementById('menu-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
});
route();
