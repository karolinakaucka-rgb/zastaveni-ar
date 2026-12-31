// Obsah a chod aplikace. Texty zastavení se upravují jen v poli Z.
// Pořadí = skutečná procházka z Ještědu k U Obrázku. id se nesmí měnit (drží se na něm uložené kresby), g = hledání v mapě, c = cestou k dalšímu místu.
// Každé zastavení: d venku, q uvnitř, z + k proměna (jak umění mění místo a co nakreslit).
// pribeh: vlastní text autorky k zastavení. Dokud je prázdný, v aplikaci se nic neukáže.
// POZOR: repozitář je veřejný, patří sem jen texty schválené ke zveřejnění.
{
const AR = location.hostname.endsWith('github.io') ? '../' : 'https://karolinakaucka-rgb.github.io/zastaveni-ar/';
const Z = [
 {id:'jested', g:'Ještěd, Liberec', n:'Nejdřív se rozhlédni', m:'Ještěd', pribeh:'',
  d:['Umění není zkouška a nic nemusíš vědět předem. Vyjmenuj si tři věci, které odsud opravdu vidíš. Zatím bez vysvětlování.','Zblízka uvidíš detail, z dálky celek. Dole leží celá dnešní cesta: řeka, střed města a na druhé straně lesy, kam dojdeš.'],
  f:'Věž pokračuje v tvaru hory. Navrhl ji Karel Hubáček. Skleněnou stěnu uvnitř vytvořili Jaroslava Brychtová a Stanislav Libenský. Na její jméno se často zapomíná.',
  q:'Kdyby tohle byla krajina v tobě, co by v ní byla hora a co údolí?',
  z:'Stavba může krajinu dokončit, nejen obsadit. Věž dala hoře tvar, podle kterého Liberec pozná každý.', k:'Nakresli obrys krajiny, kterou dnes máš v sobě. Stačí jedna čára.',
  c:'Cestou dolů se město přibližuje. Všímej si, kdy se z obrazu pod tebou stane místo, ve kterém stojíš. Z Horního Hanychova můžeš kus sjet tramvají.'},
 {id:'textilana', g:'Nádražní 120, Liberec', n:'Z čeho to je', m:'Textilana', pribeh:'',
  d:['Materiál mluví dřív než tvar. Kámen, látka, sklo nebo rez v nás vyvolají něco jiného, i kdyby měly stejnou podobu.','Najdi povrch, který láká k pohlazení. A jeden, na který by se ti sahat nechtělo.'],
  f:'Liberec zbohatl na látkách. Peníze z textilu zaplatily radnici, divadlo i muzeum.',
  q:'Co tě dnes tíží? Z jakého materiálu by to bylo?',
  z:'Tvrdé místo se dá změnit měkkým materiálem. Látka na zábradlí nebo vlákno mezi sloupy, a člověk se zastaví.', k:'Utkej přes tohle místo látku. Vyplň kruh vlákny.',
  c:'Jdi k vodě. Cestou sahej na zdi, zábradlí a kůru stromů. Řeka, ke které jdeš, zažila textilní továrny zblízka. Zničily ji a dnes se znovu čistí.'},
 {id:'nisa', g:'Lužická Nisa, Liberec', n:'Čára', m:'Lužická Nisa', pribeh:'',
  d:['Čára je stopa pohybu. Pozná se z ní, jestli ruka spěchala, váhala, nebo tlačila.','Řeka je taky čára. Kreslí ji voda a pořád ji opravuje.'],
  q:'Kdyby dnešní den byl řeka, jak by tekl?',
  z:'Umění může lidi přivést zpátky k vodě: cestou, zvukem nebo čárou nakreslenou na zem.', k:'Nakresli cestu, která by lidi přivedla blíž k řece.',
  c:'Od řeky stoupáš do starého města. Zkus jít chvíli bez mluvení. Na dalším místě ho nebude potřeba.'},
 {id:'kostel', g:'Kostel Nalezení svatého Kříže, Liberec', n:'Ticho', m:'Kostel Nalezení sv. Kříže', pribeh:'', ticho:1, jen:1,
  d:['Některým věcem rozumíme, až když o nich nemluvíme.'],
  c:'Po tichu přijde hluk náměstí. Poslouchej, kde přesně se to změní.'},
 {id:'namesti', g:'náměstí Dr. E. Beneše, Liberec', n:'Kdo na obraze není', m:'Náměstí Dr. E. Beneše', pribeh:'',
  d:['Každé dílo někoho ukazuje a někoho vynechá. Náměstí taky. Mluví jmény, sochami a výzdobou.','Hledej, čí příběh je tu vidět. A potom, čí tu není.'],
  f:'Uprostřed náměstí stála od roku 1603 stará radnice. Zbořili ji v roce 1894 a její půdorys je vyznačený v dlažbě.', ar:['namesti.html','Proměny jmen náměstí v AR'],
  q:'Kdo má místo v tobě, i když tu není?',
  z:'Náměstí mění jména, sochy i to, kdo na něm smí mluvit. Umění umí dát místo někomu, na koho se zapomnělo.', k:'Postav pomník někomu, kdo tu své místo nemá. Může být malý.',
  c:'Je to jen kousek. Na náměstí šlo o to, kdo chybí. Teď půjdeš tam, kde chybí celý dům.'},
 {id:'rumjancevova', g:'Rumjancevova, Liberec', n:'Co tu chybí', m:'Rumjancevova', pribeh:'',
  d:['Někdy je nejdůležitější to, co na místě není. I prázdno se dá číst: mezera v řadě domů, chybějící jméno, ticho.','Ptej se: co tu bylo, kdo to pamatuje a kdo o tom mlčí?'],
  f:'Od roku 1889 tu stála synagoga. Nacisté ji vypálili v listopadu 1938. Dnes je na jejím místě krajská knihovna a nová synagoga.', ar:['synagoga.html','Podívat se na synagogu v AR'],
  q:'Co v tobě zůstalo prázdné?',
  z:'Prázdno se nemusí zaplnit. Dílo ho může pojmenovat, aby se kolem něj nechodilo bez povšimnutí.', k:'Nakresli okolí toho, co chybí. Prázdné místo nech uprostřed.',
  c:'Cestou si všímej domů, které zůstaly. Kdo je postavil a co tím chtěl říct?'},
 {id:'palac', g:'Palác Liebieg, U Tiskárny 81, Liberec', n:'Kdo to zaplatil', m:'Liebiegův palác', pribeh:'',
  d:['Za velkou částí umění stojí někdo, kdo si ho objednal. Chtěl potěšit, pomoct, pochlubit se, nebo všechno najednou.','Když znáš objednavatele, dílo tím neztratí krásu. Jen mu víc rozumíš.'],
  f:'Liebiegové patřili k textilním podnikatelům, díky kterým Liberec v 19. století zbohatl.',
  q:'Kdo otevřel dveře tobě, když to bylo potřeba?',
  z:'Dům jedné bohaté rodiny je dnes po opravě otevřený lidem. Umění umí totéž: otevřít dveře, které byly zavřené.', k:'Nakresli dveře, kterými by sem mohl vejít kdokoli.',
  c:'Od domu, kde se ukazovalo bohatství, jdeš k domu, kde na něm nezáleží. Sleduj, jak se cestou mění okna.'},
 {id:'nemocnice', g:'Krajská nemocnice Liberec', n:'Odkud jde světlo', m:'Nemocnice', pribeh:'',
  d:['Světlo rozhoduje, co uvidíme první a co zůstane ve stínu. Malíři i fotografové jím vedou náš pohled.','Zůstaň venku a dívej se na okna. Které svítí? Které je tmavé?'],
  q:'Co ti svítí, když je těžko?',
  z:'Světlo, barva a výhled mění, jak se někde cítíme. I malý obraz na chodbě může být pro někoho oknem ven.', k:'Nakresli, co by měl člověk vidět z okna.',
  c:'Teď zpomal. Město končí u vody a tam se nikam nespěchá.'},
 {id:'prehrada', g:'Harcovská přehrada, Liberec', n:'Dívej se pomalu', m:'Harcovská přehrada', pribeh:'', ticho:1,
  d:['U obrazu většinou vydržíme jen chvilku. Přitom některé věci se ukážou, až když se přestaneme hýbat.','Vyber si jedno místo na hladině. Minutu se dívej jen tam.'],
  q:'Co se v tobě ukáže, když se hladina uklidní?',
  z:'Někdy stačí místo nechat být a jen na něj upozornit. I to je zásah do krajiny.', k:'Nakresli značku, která druhým řekne: tady se zastav.',
  c:'Od vody stoupáš k lesu. Vyber si, čí oči si cestou půjčíš: dítěte, psa, architektky.'},
 {id:'vila', g:'Wolkerova 258, Liberec', n:'Dívej se jako někdo jiný', m:'Liebiegova lesní vila', pribeh:'',
  d:['Stejné dílo uvidí jinak dítě, architektka, uklízeč nebo pták. Žádný z těch pohledů není ten jediný správný.','Vyber si, čí oči si na chvíli půjčíš. A pak zkus pohled, který nepatří žádné roli.'],
  f:'Letní sídlo si tu nechal v letech 1901 až 1906 postavit Heinrich Liebieg. Později tu bylo sanatorium. Vila je zavřená, dívej se jen zvenčí.',
  q:'Kterou roli můžeš na chvíli odložit?',
  z:'Prázdný dům je i pozvánka. Umění do něj může vstoupit jako první a ukázat, čím by ještě mohl být.', k:'Nakresli, co by ve vile mělo být, až se znovu otevře.',
  c:'Jdeš zpátky mezi stromy k zahradě. Počítej, kolik různých zelených potkáš.'},
 {id:'zahrada', g:'Botanická zahrada Liberec', n:'Barva', m:'Botanická zahrada', pribeh:'',
  d:['Barva působí rychleji než příběh. Nemá ale pevný význam: záleží na sousedech, na světle a na tom, co jsme s ní zažili.','Najdi jednu zelenou. Potom další, která je úplně jiná.'],
  q:'Jakou barvu má dnes tvoje nálada? Kde ji tu vidíš?',
  z:'Zahrada je obraz, který se sám přemalovává. Kdo sází, mění místo i pro lidi, které nikdy nepotká.', k:'Zasaď barvu tam, kde ti ve městě chybí. Žádné tvary, jen barvy.',
  c:'Lidové sady jsou hned vedle. U plotu zoo hledej stromy, které plotem prorostly a srostly s ním.'},
 {id:'sady', g:'Zoo Liberec', n:'Proč sochy mizí', m:'Lidové sady a plot zoo', pribeh:'',
  d:['Pomník říká, na co chtěla určitá doba vzpomínat. Když se doba změní, socha najednou překáží.','I prázdný podstavec je zpráva.'],
  f:'Bustu Josefa II. z roku 1882 roztavili za války. Kameny z Jahnova pomníku leží v zoo u výběhu žiraf.', ar:['josef-ii.html','Postavit zmizelou bustu v AR'],
  q:'Co už můžeš sundat ze svého podstavce?',
  z:'Po soše nemusí přijít další socha. Může to být strom, lavička, jméno nebo volné místo.', k:'Dej na prázdný podstavec něco nového.',
  c:'Sochy zůstávají za tebou a začíná les. Cestou zvedni ze země jednu věc, která tě zaujme. Budeš ji potřebovat.'},
 {id:'koupaliste', g:'Lesní koupaliště Liberec', n:'Zkus to rukama', m:'Lesní koupaliště', pribeh:'',
  d:['Umění nejlíp porozumíš, když ho zkusíš udělat. Nemusí být krásné a nemusí vydržet.','Polož na zem něco z toho, co tu leží: větev, šišku, kámen. Někdo další může přidat svoje. Pak to tu nech.'],
  f:'Koupaliště z let 1937 až 1940 v roce 2010 vyhořelo. Lidé ho svépomocí obnovili.',
  q:'Co tu necháváš?',
  z:'Místu, které shořelo, vrátili život lidé společně. Změna může začít i jedním kamenem položeným na zem.', k:'Nakresli, co ze země vyrostlo pod tvýma rukama.',
  c:'Poslední kus vede k místu, kam lidé chodili děkovat. Přemýšlej cestou, co si z dneška odneseš.'},
 {id:'obrazek', g:'Kaple U Obrázku, Ruprechtice, Liberec', n:'Jeden malý obrázek', m:'Kalvárie U Obrázku', pribeh:'',
  d:['Tohle místo dostalo jméno po obrázku na kousku plechu, který sem někdo neznámý dal. Nemusel být slavný ani dokonalý. Stačilo, že ho někdo potřeboval udělat.','Možná je umění hlavně tohle: něco se nám stane a my po tom necháme stopu pro druhé.'],
  f:'Kalvárii u studánky postavil v roce 1807 ruprechtický rychtář Georg Weber jako dík za uzdravení. Kapli z roku 1907 zaplatila jeho pravnučka Antonie Wildnerová. Po odsunu místo chátralo, znovu vysvěcené bylo v roce 1998.',
  q:'Za co tu dnes chceš poděkovat?',
  z:'Jeden malý obrázek změnil kus lesa v místo, kam lidé začali chodit pro naději.', k:'Nakresli svůj malý obrázek pro tohle místo.'}
];
const ETAPY=[
 {od:0,do:2,n:'Z hory k řece',t:'Začínáš výhledem a scházíš do údolí. Nejdelší kus cesty, z Horního Hanychova jezdí do města tramvaj.'},
 {od:3,do:7,n:'Středem města',t:'Ticho, náměstí a to, co ve městě zůstalo i co z něj zmizelo. Zastavení jsou blízko u sebe.'},
 {od:8,do:13,n:'Do lesa k Obrázku',t:'Od vody přes zahradu a Lidové sady do Ruprechtic. Tady už hlavně tvoříš.'}];
const COL=[['Fialová','#4c1d55'],['Zelená','#2f7a4b'],['Žlutá','#f0c419'],['Cihlová','#c4553a'],['Modrá','#4f8fd1'],['Levandulová','#cdb4e8']];
const KEY='zastaveni-aplikace-1', app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// nezlomitelná mezera po jednopísmenných slovech
const nb=s=>esc(s).replace(/(^|[\s(])([vskzouaiVSKZOUAI]) (?=\S)/g,'$1$2\u00a0');
let st={}, trvale=true;
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
// první verze ukládala podle pořadí
const STARE=['obrazek','textilana','nemocnice','rumjancevova','palac','nisa','zahrada','namesti','sady','vila','prehrada','kostel','jested','koupaliste'];
STARE.forEach((id,i)=>{if(st[i]){if(!st[id])st[id]=st[i];delete st[i]}});
const ma=i=>st[Z[i].id], get=i=>ma(i)||(st[Z[i].id]={t:'',s:[]});
const q=x=>encodeURIComponent(x), trasa=(a,b)=>{const m=Z.slice(a+1,b).map(z=>z.g).join('|');
  return 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+q(Z[a].g)+'&destination='+q(Z[b].g)+(m?'&waypoints='+q(m):'')};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));trvale=true}catch(e){trvale=false}
  const w=document.getElementById('warn');if(w)w.hidden=trvale};
const done=i=>{const o=ma(i);return !!o&&!!(o.t.trim()||o.s.length||(Z[i].jen&&o.klid))};
let tick=0;

// tahy jsou uložené v souřadnicích 0–1000, kreslí se do libovolné velikosti
function strokes(g,list,x,y,d){
  g.save();g.beginPath();g.arc(x+d/2,y+d/2,d/2,0,7);g.clip();g.translate(x,y);g.scale(d/1000,d/1000);
  g.lineCap=g.lineJoin='round';
  for(const s of list){g.strokeStyle=s.c;g.lineWidth=s.w;g.beginPath();g.moveTo(s.p[0],s.p[1]);
    if(s.p.length<4)g.lineTo(s.p[0]+.1,s.p[1]);
    for(let i=2;i<s.p.length;i+=2)g.lineTo(s.p[i],s.p[i+1]);g.stroke()}
  g.restore()}

// Čára: před kostelem ztichne, za nemocnicí a za sochami se přetrhne, u Obrázku se přidají další
const X=[30,70,28, 66,30,70,28,68, 30,70,28,72,30,68];
const mix=(a,b,t)=>a+(b-a)*t;
const curve=(A,B,a,b)=>{const p=[];for(let k=0;k<=24;k++){const t=mix(a,b,k/24),e=t*t*(3-2*t);p.push([mix(A[0],B[0],e),mix(A[1],B[1],t)])}return p};
const usek=(i,A,B)=>i===2?[curve(A,B,0,.55)]:i===7||i===11?[curve(A,B,0,.44),curve(A,B,.58,1)]:[curve(A,B,0,1)];
const segs=(px,py)=>Z.slice(1).flatMap((_,i)=>usek(i,[px(i),py(i)],[px(i+1),py(i+1)]));

const HORA=`<svg class="hora" viewBox="0 0 720 210" aria-hidden="true"><path fill="#6b3a75" d="M-900 210V170H0Q120 120 215 128T400 60Q450 56 500 96T720 150H1620V210Z"/><path fill="#cdb4e8" d="M0 210Q150 168 290 164Q372 142 400 60Q434 144 520 168T720 210Z"/><path fill="#f6f5f1" d="M368 116Q393 86 397 40H405Q409 86 434 116Z"/><path stroke="#f6f5f1" stroke-width="3" d="M401 42V6"/><path stroke="#4c1d55" stroke-width="3" d="M383 100H419"/><path d="M401 118C396 160 300 168 216 210" fill="none" stroke="#4c1d55" stroke-width="3"/></svg>`;
const LES=`<svg class="les" viewBox="0 0 720 150" aria-hidden="true">${[[30,95],[88,70],[150,100],[214,62],[270,92],[560,66],[618,98],[676,74]].map(([x,y])=>`<path fill="#2f7a4b" d="M${x} ${y-58}Q${x+12} ${y} ${x+34} ${y+55}H${x-34}Q${x-12} ${y} ${x} ${y-58}Z"/>`).join('')}<path fill="#fff" d="M372 150V82H468V150Z"/><path fill="#4c1d55" d="M362 84Q372 44 420 34Q468 44 478 84ZM408 150V116Q420 102 432 116V150Z"/><path stroke="#4c1d55" stroke-width="4" d="M420 36V8M411 17H429"/><path fill="#184027" d="M-900 150V138H0Q360 122 720 138H1620V150Z"/></svg>`;
function cesta(){
  const hot=Z.filter((_,i)=>done(i)).length, dal=Z.findIndex((_,i)=>!done(i)), R=132;
  const M=p=>'M'+p.map(a=>a[0].toFixed(1)+' '+a[1].toFixed(1)).join('L');
  app.innerHTML=`<header class="top uvod"><div class="w"><div class="nav"><span>Zastavení</span><a href="#dilo">Moje mapa</a></div>
  <h1 tabindex="-1">Mapa vnitřní krajiny</h1>
  <p class="lead">${nb('Procházka z Ještědu přes Liberec až k Obrázku. Na čtrnácti místech zjistíš, co s tebou dělá krajina a jak ji umění dokáže proměnit.')}</p>
  <div class="act"><a class="btn" href="${dal<0?'#dilo':'#z'+(dal+1)}">${dal<0?'Podívat se na svou mapu':hot?'Pokračovat: '+nb(Z[dal].m):'Vyrazit z Ještědu'}</a></div>
  <p class="hint">${hot?`Hotovo ${hot} ze 14.`:nb('Nahoru v sezoně jezdí autobus 79 od tramvaje v Horním Hanychově. Jízdní řád si předem ověř.')}</p></div>${HORA}</header>
  ${ETAPY.map((e,k)=>{const L=Z.slice(e.od,e.do+1),n=L.length,H=n*R,P=j=>[X[e.od+j],j*R+66];
    let d=L.slice(1).flatMap((_,j)=>usek(e.od+j,P(j),P(j+1))).map(M).join('');
    if(k===2)d+=M(curve([50,-20],P(0),.45,1));
    if(k<2)d+=M(curve(P(n-1),[50,H],0,1));
    if(k===2)d+=[-60,-8,48].map(o=>`M100 ${P(n-1)[1]+o}Q84 ${P(n-1)[1]+o*1.4} ${P(n-1).join(' ')}`).join('');
    return `<section class="etapa e${k}"><div class="w"><h2>${nb(e.n)}</h2><p>${nb(e.t)}</p><p><a href="${trasa(e.od,e.do)}" target="_blank" rel="noopener">Trasa etapy v mapě</a></p></div>
    <ol class="path" start="${e.od+1}" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>
    ${L.map((z,j)=>{const i=e.od+j;return `<li style="top:${j*R}px"><a class="c ${X[i]>=50?'r':''} ${done(i)?'done':''}" style="left:${X[i]}%" href="#z${i+1}"><span class="k">${done(i)&&ma(i).s.length?`<canvas width="176" height="176" data-i="${i}"></canvas>`:i+1}</span><span class="t"><b>${nb(z.m)}</b>${nb(z.n)}${done(i)?' (hotovo)':''}</span></a></li>`}).join('')}</ol>${k===2?LES:''}</section>`}).join('')}`;
  app.querySelectorAll('canvas[data-i]').forEach(c=>{const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,176,176);strokes(g,ma(+c.dataset.i).s,0,0,176)});
}

function zastaveni(i){
  const z=Z[i], o=get(i), dal=i<13?'#z'+(i+2):'#dilo';
  const mapa='https://www.google.com/maps/search/?api=1&query='+q(z.g);
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a><a href="${mapa}" target="_blank" rel="noopener">Ukázat na mapě</a></div>
  <div class="head"><div class="coin" aria-hidden="true">${i+1}</div><div><h1 tabindex="-1">${nb(z.n)}</h1><p>${nb(z.m)}</p></div></div></div></header>
  ${z.pribeh?`<section class="story"><div class="w"><p>${nb(z.pribeh)}</p></div></section>`:''}
  <section><div class="w">${z.jen?'':'<h2>Venku</h2>'}${z.d.map(p=>`<p>${nb(p)}</p>`).join('')}</div></section>
  ${z.ticho?`<section><div class="w"><svg class="timer" viewBox="0 0 100 100" role="img" aria-label="Minuta ticha"><circle cx="50" cy="50" r="46"/><circle class="run" id="run" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
    <div class="act" style="justify-content:center"><button class="btn" id="go" type="button">Začít minutu</button></div><p class="hint" id="say" role="status" style="text-align:center;margin-inline:auto">${o.klid?'Minuta tu už jednou proběhla.':''}</p></div></section>`:''}
  ${z.f||z.ar?`<div class="fact"><div class="w"><h2>O tomto místě</h2>${z.f?`<p>${nb(z.f)}</p>`:''}${z.ar?`<p><a href="${AR+z.ar[0]}" target="_blank" rel="noopener">${nb(z.ar[1])}</a></p>`:''}</div></div>`:''}
  ${z.jen?'':`<section><div class="w"><h2>Uvnitř</h2><label for="slova">${nb(z.q)}</label><textarea id="slova" maxlength="1500"></textarea></div></section>
  <section><div class="w"><h2>Proměna</h2><p>${nb(z.z)}</p><p class="ukol">${nb(z.k)}</p><div class="draw"><canvas id="pl" width="920" height="920" role="img" aria-label="Kruh na kreslení prstem nebo myší"></canvas></div>
  <div class="tools">${COL.map(([n,c],k)=>`<button class="sw" type="button" aria-label="${n}" aria-pressed="${!k}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="tools" style="margin-top:12px"><button class="btn s" type="button" data-w="10" aria-pressed="true">Tenká</button><button class="btn s" type="button" data-w="46" aria-pressed="false">Silná</button><button class="btn s" type="button" id="undo">Zpět o tah</button></div>
  <div class="act" style="justify-content:center"><button class="btn" type="button" id="hraj">Zahrát kresbu</button></div><p class="hint" style="text-align:center;margin-inline:auto">Zapni si zvuk. Čím výš čára vede, tím vyšší tón. Každá barva je jiný nástroj.</p></div></section>`}
  <div class="w"><p class="hint" id="warn" ${trvale?'hidden':''}>Telefon teď neumí ukládat. Nezavírej aplikaci, kresby by se ztratily.</p>
  </div>${z.c?`<section class="dalsi"><div class="w"><h2>Cestou dál: ${nb(Z[i+1].m)}</h2><p>${nb(z.c)}</p><p><a href="${trasa(i,i+1)}" target="_blank" rel="noopener">Ukázat cestu v mapě</a></p></div></section>`:''}
  <div class="w"><div class="next"><div class="act"><a class="btn s" href="${i?'#z'+i:'#cesta'}">Předchozí</a><a class="btn" href="${dal}">${i<13?'Jsem na místě':'Podívat se na svou mapu'}</a></div></div></div>`;
  if(z.ticho){const b=document.getElementById('go'),r=document.getElementById('run'),say=document.getElementById('say');
    b.onclick=()=>{const t0=Date.now();b.disabled=true;say.textContent='Teď jen buď.';clearInterval(tick);
      tick=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/60000);r.setAttribute('stroke-dashoffset',100-100*p);
        if(p===1){clearInterval(tick);b.disabled=false;b.textContent='Ještě minutu';say.textContent='Minuta uplynula.';o.klid=1;save()}},250)}}
  if(z.jen)return;
  const ta=document.getElementById('slova');ta.value=o.t;ta.oninput=()=>{o.t=ta.value;save()};
  const c=document.getElementById('pl'),g=c.getContext('2d'),undo=document.getElementById('undo'),hr=document.getElementById('hraj');
  let col=COL[0][1],w=10,cur=null,pid;
  const draw=()=>{g.clearRect(0,0,920,920);strokes(g,o.s,0,0,920);undo.disabled=hr.disabled=!o.s.length};
  const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*1000)]};
  c.onpointerdown=e=>{if(cur||e.button)return;pid=e.pointerId;stop();c.setPointerCapture(pid);cur={c:col,w,p:pt(e)};o.s.push(cur);draw()};
  c.onpointermove=e=>{if(!cur||e.pointerId!==pid)return;const [x,y]=pt(e),p=cur.p,n=p.length;
    if(Math.hypot(x-p[n-2],y-p[n-1])<4)return;p.push(x,y);draw()};
  c.onpointerup=c.onpointercancel=e=>{if(cur&&e.pointerId===pid){cur=null;save()}};
  hr.onclick=()=>hrat(hr,[{f:fraze(o.s),i}],2,t=>{draw();if(t===null)return;const x=Math.min(1,(t%SMYCKA)/SMYCKA)*920;g.strokeStyle='#4c1d55';g.lineWidth=4;g.beginPath();g.moveTo(x,0);g.lineTo(x,920);g.stroke()});
  undo.onclick=()=>{stop();o.s.pop();save();draw()};
  const pick=(sel,f)=>app.querySelectorAll(sel).forEach((b,_,all)=>b.onclick=()=>{all.forEach(x=>x.setAttribute('aria-pressed',x===b));f(b)});
  pick('[data-c]',b=>col=b.dataset.c);pick('[data-w]',b=>w=+b.dataset.w);
  draw();
}

// ZVUK: kresba se čte zleva doprava v 10 krocích (takt 5/4), výška čáry = výška tónu, barva = nástroj.
// Všechny kresby sdílejí stejnou stupnici a takt, proto jdou libovolně vrstvit do kánonu, i od různých lidí.
const KROKU=10, KROK=.27, SMYCKA=KROKU*KROK, STUPNICE=[0,3,5,7,10];
const NASTROJ={'#4c1d55':['triangle',.5,1,2],'#2f7a4b':['sine',.9,.5,2],'#f0c419':['sine',1.1,2,2.76],'#c4553a':['square',.22,1,0],'#4f8fd1':['sine',1.5,1,3],'#cdb4e8':['triangle',1.2,2,0]};
function fraze(list){
  const kroky=Array.from({length:KROKU},()=>[]);
  for(const t of list){const sum=Array(KROKU).fill(0),n=Array(KROKU).fill(0),p=t.p;
    const add=(x,y)=>{const k=Math.max(0,Math.min(KROKU-1,Math.floor(x/1000*KROKU)));sum[k]+=y;n[k]++};
    add(p[0],p[1]);
    for(let i=2;i<p.length;i+=2){const c=Math.ceil(Math.abs(p[i]-p[i-2])/25)||1;for(let j=1;j<=c;j++)add(mix(p[i-2],p[i],j/c),mix(p[i-1],p[i+1],j/c))}
    n.forEach((m,k)=>{if(!m)return;const st=Math.max(0,Math.min(12,Math.round((1-sum[k]/m/1000)*12)));
      const jiz=kroky[k].findIndex(o=>o.st===st);if(jiz>=0)kroky[k].splice(jiz,1);
      kroky[k].push({st,c:t.c,g:t.w>20?1.25:.9});if(kroky[k].length>3)kroky[k].shift()})}
  return kroky}
function ton(a,out,t,o,hl){
  const [typ,dl,okt,cast]=NASTROJ[o.c]||NASTROJ['#4c1d55'], f=146.83*okt*2**(Math.floor(o.st/5)+STUPNICE[o.st%5]/12);
  const hraj=(w,fr,v,d)=>{const s=a.createOscillator(),g=a.createGain();s.type=w;s.frequency.value=fr;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(g).connect(out);s.start(t);s.stop(t+d+.02)};
  const v=.13*hl*o.g*(typ==='square'?.4:1);hraj(typ,f,v,dl);if(cast)hraj('sine',f*cast,v*.25,dl*.5)}
function buben(a,out,t,v){const s=a.createOscillator(),g=a.createGain();s.frequency.setValueAtTime(150,t);s.frequency.exponentialRampToValueAtTime(58,t+.09);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+.22);s.connect(g).connect(out);s.start(t);s.stop(t+.25)}
const RYTMUS={0:.34,3:.18,6:.26,8:.16};
// hlasy: [{f:fráze, i:číslo zastavení}]; každý vstoupí o smyčku později a zazní 4×, jako v kánonu
function slozit(a,hlasy,opak,t0){
  const m=a.createDynamicsCompressor(),v=a.createGain();v.gain.value=.9;m.connect(v).connect(a.destination);
  const smycek=hlasy.length-1+opak;
  for(let l=0;l<smycek;l++){const ticho=hlasy[l]&&!hlasy[l].f;
    if(!ticho)for(const k in RYTMUS)buben(a,m,t0+l*SMYCKA+k*KROK,RYTMUS[k]);
    hlasy.forEach((h,n)=>{const kolo=l-n;if(!h.f||kolo<0||kolo>=opak)return;
      const hl=ticho?.45:[1,.8,.6,.4][kolo]??.4;h.f.forEach((x,k)=>x.forEach(o=>ton(a,m,t0+l*SMYCKA+k*KROK,o,hl)))})}
  return smycek*SMYCKA}
let zvuk=null;
function stop(){if(!zvuk)return;const z=zvuk;zvuk=null;cancelAnimationFrame(z.raf);z.a.close().catch(()=>{});z.konec()}
// b: tlačítko, krok(čas od začátku nebo null) kreslí průběh
function hrat(b,hlasy,opak,krok){
  if(zvuk&&zvuk.b===b){stop();return}
  stop();const AC=window.AudioContext||window.webkitAudioContext,popis=b.textContent;
  let a;try{a=new AC()}catch(e){b.textContent='Tenhle prohlížeč zvuk neumí';return}
  a.resume();const t0=a.currentTime+.15,d=slozit(a,hlasy,opak,t0);
  b.textContent='Zastavit';const z=zvuk={a,b,raf:0,konec(){b.textContent=popis;krok(null)}};
  const f=()=>{if(zvuk!==z)return;const t=a.currentTime-t0;if(t>d+.8){stop();return}krok(Math.max(0,t));z.raf=requestAnimationFrame(f)};f()}
const nakresleno=i=>!!(ma(i)&&ma(i).s.length);
const hlasyMapy=()=>Z.map((z,i)=>({i,f:z.jen?null:nakresleno(i)?fraze(ma(i).s):0})).filter(h=>h.f||(h.f===null&&done(h.i)));

// Spirála: začíná venku na Ještědu, uprostřed je Obrázek
const SP=(()=>{const N=2400,B=[];let L=0;for(let k=0;k<=N;k++){const u=k/N,R=520*(1-u),t=-2.5+u*520/215*2*Math.PI,p=[R*Math.cos(t),R*Math.sin(t)];
  if(k)L+=Math.hypot(p[0]-B[k-1][0],p[1]-B[k-1][1]);B.push([...p,L])}
  // 13 kruhů stejně daleko od sebe, čtrnáctý přesně uprostřed
  const I=Array.from({length:14},(_,i)=>i===13?N:B.findIndex(b=>b[2]>=(L-470)*i/12-1e-6)),kr=j=>I.map(k=>B[k][j]);
  const dx=600-(Math.min(...kr(0))+Math.max(...kr(0)))/2,dy=600-(Math.min(...kr(1))+Math.max(...kr(1)))/2;B.forEach(b=>{b[0]+=dx;b[1]+=dy});
  return I.map((k,i)=>({x:B[k][0],y:B[k][1],cesta:i<13?B.slice(k,I[i+1]+1):[]}))})();
function obraz(c,hraje=[]){
  c.width=c.height=1200;const g=c.getContext('2d'),D=170;
  g.fillStyle='#fff';g.fillRect(0,0,1200,1200);g.strokeStyle='#4c1d55';g.lineWidth=6;g.lineCap='round';
  SP.forEach(({cesta:p},i)=>{g.beginPath();p.forEach((q,k)=>{const u=k/p.length;
    if((i===2&&u>.6)||((i===7||i===11)&&u>.45&&u<.55)){g.moveTo(q[0],q[1]);return}k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke()});
  SP.forEach(({x,y},i)=>{const hl=hraje.includes(i);g.beginPath();g.arc(x,y,D/2,0,7);g.fillStyle=hl?'#eff483':'#fff';g.fill();
    if(ma(i))strokes(g,ma(i).s,x-D/2,y-D/2,D);
    g.beginPath();g.arc(x,y,D/2,0,7);g.lineWidth=hl?14:6;g.stroke();g.lineWidth=6});
}
function dilo(){
  const hot=Z.filter((_,i)=>done(i)).length, slova=Z.map((z,i)=>[z,ma(i)]).filter(([,o])=>o&&o.t.trim());
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a></div><h1 tabindex="-1">Moje vnitřní krajina</h1>
  <p class="lead">${nb(hot===14?'Cesta vedla z hory až k Obrázku. Tohle je mapa tvojí krajiny. Nikdo jiný takovou nemá.':hot?'Mapa vzniká postupně. I prázdná místa na ni patří.':'Mapa je zatím prázdná. První místo na tebe čeká na Ještědu.')}</p></div></header>
  <section><div class="w"><canvas id="out" role="img" aria-label="Spirála se čtrnácti kruhy a tvými kresbami"></canvas>
  ${Z.some((_,i)=>nakresleno(i))?`<div class="act"><button class="btn" id="hraj" type="button">Přehrát moji krajinu</button></div><p class="hint">${nb('Zapni si v telefonu zvuk. Kresby se přidávají jedna po druhé, od Ještědu na kraji spirály až k Obrázku uprostřed.')}</p>`:''}
  <div class="act"><button class="btn s" id="png" type="button">Uložit obrázek</button><a class="btn s" href="#cesta">Zpět na cestu</a></div><div id="img"></div></div></section>
  ${slova.length?`<section><div class="w"><h2>Tvoje slova</h2><ul class="words">${slova.map(([z,o])=>`<li><b>${nb(z.n)}</b><p>${esc(o.t.trim())}</p></li>`).join('')}</ul></div></section>`:''}
  ${hot?'<section><div class="w"><h2>Začít znovu</h2><p>Smaže všechny kresby i slova v tomto telefonu.</p><div class="act" style="margin-bottom:34px"><button class="btn s" id="del" type="button">Smazat všechno</button></div></div></section>':''}`;
  const c=document.getElementById('out');obraz(c);
  const hr=document.getElementById('hraj');if(hr)hr.onclick=()=>{const h=hlasyMapy();let posl='';
    hrat(hr,h,4,t=>{const l=t===null?-1:Math.floor(t/SMYCKA),ted=l<0?[]:h.filter((_,n)=>l>=n&&l<n+4).map(x=>x.i),k=ted.join();if(k!==posl){posl=k;obraz(c,ted)}})};
  document.getElementById('png').onclick=()=>{const u=c.toDataURL('image/png'),a=document.createElement('a');a.href=u;a.download='moje-vnitrni-krajina.png';a.click();
    document.getElementById('img').innerHTML=`<p>Pokud se obrázek nestáhl sám, podrž na něm prst a zvol uložení.</p><img src="${u}" alt="Moje vnitřní krajina" style="max-width:100%;width:260px;border:1px solid">`};
  const del=document.getElementById('del');if(del){let sure=0;del.onclick=()=>{stop();if(!sure){sure=1;del.textContent='Opravdu smazat? Klepni ještě jednou';return}st={};save();dilo();scrollTo(0,0)}}
}
function route(first){
  clearInterval(tick);stop();
  const h=location.hash.slice(1),m=/^z(\d+)$/.exec(h);
  if(m&&Z[m[1]-1])zastaveni(m[1]-1);else if(h==='dilo')dilo();else cesta();
  if(first!==true){scrollTo(0,0);app.querySelector('h1').focus({preventScroll:true})}
}
addEventListener('hashchange',()=>route());
route(true);
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.zastaveniTest={fraze,slozit,hlasyMapy};
}
