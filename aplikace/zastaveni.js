// Obsah a chod aplikace. Texty zastavení se upravují jen v poli Z.
// pribeh: vlastní text autorky k zastavení. Dokud je prázdný, v aplikaci se nic neukáže.
// POZOR: repozitář je veřejný, patří sem jen texty schválené ke zveřejnění.
{
const AR = location.hostname.endsWith('github.io') ? '../' : 'https://karolinakaucka-rgb.github.io/zastaveni-ar/';
const Z = [
 {n:'Nemusíš nic vědět', m:'Kalvárie U Obrázku', pribeh:'',
  d:['Umění není zkouška. Než začneš přemýšlet, co něco znamená, řekni si, co opravdu vidíš: tvar, světlo, prasklinu, barvu.','Význam přijde potom. A může být tvůj.'],
  q:'Vyjmenuj tři věci, které tu vidíš. Zatím bez vysvětlování.', k:'Nakresli jednu z nich. Jen obrys, jedním tahem.'},
 {n:'Z čeho to je', m:'Textilana', pribeh:'',
  d:['Materiál mluví dřív než tvar. Kámen, látka, sklo nebo rez v nás vyvolají něco jiného, i kdyby měly stejnou podobu.','Najdi povrch, který láká k pohlazení. A jeden, na který by se ti sahat nechtělo.'],
  f:'Liberec zbohatl na látkách. Peníze z textilu zaplatily radnici, divadlo i muzeum.',
  q:'Který materiál tady působí nejtěžší? Proč?', k:'Vyplň kruh povrchem, ne věcí. Vlákna, rýhy, zrna.'},
 {n:'Odkud jde světlo', m:'Nemocnice', pribeh:'',
  d:['Světlo rozhoduje, co uvidíme první a co zůstane ve stínu. Malíři i fotografové jím vedou náš pohled.','Zůstaň venku a dívej se na okna. Které svítí? Které je tmavé?'],
  q:'Jakou náladu tu dělá světlo právě teď?', k:'Nakresli jen stín. Světlo ať zůstane prázdné.'},
 {n:'Co tu chybí', m:'Rumjancevova', pribeh:'',
  d:['Někdy je nejdůležitější to, co na místě není. I prázdno se dá číst: mezera v řadě domů, chybějící jméno, ticho.','Ptej se: co tu bylo, kdo to pamatuje a kdo o tom mlčí?'],
  f:'Od roku 1889 tu stála synagoga. Nacisté ji vypálili v listopadu 1938. Dnes je na jejím místě krajská knihovna a nová synagoga.', ar:['synagoga.html','Podívat se na synagogu v AR'],
  q:'Co ti na tomto místě chybí?', k:'Nakresli okolí toho, co chybí. Prázdné místo nech uprostřed.'},
 {n:'Kdo to zaplatil', m:'Liebiegův palác', pribeh:'',
  d:['Za velkou částí umění stojí někdo, kdo si ho objednal. Chtěl potěšit, pomoct, pochlubit se, nebo všechno najednou.','Když znáš objednavatele, dílo tím neztratí krásu. Jen mu víc rozumíš.'],
  f:'Liebiegové patřili k textilním podnikatelům, díky kterým Liberec v 19. století zbohatl.',
  q:'Co by o sobě člověk, který tu bydlel, chtěl domem říct?', k:'Nakresli znak pro někoho, kdo pomohl tobě.'},
 {n:'Čára', m:'Lužická Nisa', pribeh:'',
  d:['Čára je stopa pohybu. Pozná se z ní, jestli ruka spěchala, váhala, nebo tlačila.','Řeka je taky čára. Kreslí ji voda a pořád ji opravuje.'],
  q:'Kdyby dnešní den byla čára, jaká by byla?', k:'Dívej se na vodu, ne na displej, a nech prst jet s proudem.'},
 {n:'Barva', m:'Botanická zahrada', pribeh:'',
  d:['Barva působí rychleji než příběh. Nemá ale pevný význam: záleží na sousedech, na světle a na tom, co jsme s ní zažili.','Najdi jednu zelenou. Potom další, která je úplně jiná.'],
  q:'Která barva tě tu zastavila? Co ti připomíná?', k:'Zaplň kruh jen barvami. Žádné tvary, žádné květiny.'},
 {n:'Kdo na obraze není', m:'Náměstí Dr. E. Beneše', pribeh:'',
  d:['Každé dílo někoho ukazuje a někoho vynechá. Náměstí taky. Mluví jmény, sochami a výzdobou.','Hledej, čí příběh je tu vidět. A potom, čí tu není.'],
  f:'Uprostřed náměstí stála od roku 1603 stará radnice. Zbořili ji v roce 1894 a její půdorys je vyznačený v dlažbě.', ar:['namesti.html','Proměny jmen náměstí v AR'],
  q:'Kdo by tu měl mít své místo a nemá ho?', k:'Postav tomu člověku pomník. Může být malý.'},
 {n:'Proč sochy mizí', m:'Lidové sady a plot zoo', pribeh:'',
  d:['Pomník říká, na co chtěla určitá doba vzpomínat. Když se doba změní, socha najednou překáží.','I prázdný podstavec je zpráva.'],
  f:'Bustu Josefa II. z roku 1882 roztavili za války. Kameny z Jahnova pomníku leží v zoo u výběhu žiraf.', ar:['josef-ii.html','Postavit zmizelou bustu v AR'],
  q:'Kdy je správné sochu odstranit? A co má zůstat po ní?', k:'Nakresli prázdný podstavec. Nech na něm to, co potřebuje klid.'},
 {n:'Dívej se jako někdo jiný', m:'Liebiegova lesní vila', pribeh:'',
  d:['Stejné dílo uvidí jinak dítě, architektka, uklízeč nebo pták. Žádný z těch pohledů není ten jediný správný.','Vyber si, čí oči si na chvíli půjčíš. A pak zkus pohled, který nepatří žádné roli.'],
  q:'Co vidí ten druhý a tobě to předtím uniklo?', k:'Nakresli vilu tak, jak by ji nakreslil on nebo ona.'},
 {n:'Dívej se pomalu', m:'Harcovská přehrada', pribeh:'', ticho:1,
  d:['U obrazu většinou vydržíme jen chvilku. Přitom některé věci se ukážou, až když se přestaneme hýbat.','Vyber si jedno místo na hladině. Minutu se dívej jen tam.'],
  q:'Co se objevilo až ke konci?', k:'Kresli zpaměti. Na vodu už se nedívej.'},
 {n:'Ticho', m:'Kostel Nalezení sv. Kříže', pribeh:'', ticho:1, jen:1,
  d:['Některým věcem rozumíme, až když o nich nemluvíme.']},
 {n:'Odstup', m:'Ještěd', pribeh:'',
  d:['Zblízka vidíš detail, z dálky celek. U obrazu udělej krok dozadu, tady se rozhlédni po městě.','Všimni si, jak věž pokračuje v tvaru hory. Stavba může krajinu dokončit, nejen obsadit.'],
  f:'Ještěd navrhl Karel Hubáček. Skleněnou stěnu uvnitř vytvořili Jaroslava Brychtová a Stanislav Libenský. Na její jméno se často zapomíná.',
  q:'Co je vidět odsud, co dole není?', k:'Nakresli celý Liberec nejvýš pěti čarami.'},
 {n:'Teď ty', m:'Lesní koupaliště a sauna', pribeh:'',
  d:['Umění nejlíp porozumíš, když ho zkusíš udělat. Nemusí být krásné a nemusí vydržet.','Polož na zem něco z toho, co tu leží: větev, šišku, kámen. Někdo další může přidat svoje. Pak to tu nech.'],
  q:'Co tu necháváš?', k:'Nakresli to, co odkládáš, nebo to, co si neseš dál.'}
];
const COL=[['Fialová','#4c1d55'],['Zelená','#2f7a4b'],['Žlutá','#f0c419'],['Cihlová','#c4553a'],['Modrá','#4f8fd1'],['Levandulová','#cdb4e8']];
const KEY='zastaveni-aplikace-1', app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// nezlomitelná mezera po jednopísmenných slovech
const nb=s=>esc(s).replace(/(^|[\s(])([vskzouaiVSKZOUAI]) (?=\S)/g,'$1$2\u00a0');
let st={}, trvale=true;
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const get=i=>st[i]||(st[i]={t:'',s:[]});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));trvale=true}catch(e){trvale=false}
  const w=document.getElementById('warn');if(w)w.hidden=trvale};
const done=i=>{const o=st[i];return !!o&&!!(o.t.trim()||o.s.length||(Z[i].jen&&o.klid))};
let tick=0;

// tahy jsou uložené v souřadnicích 0–1000, kreslí se do libovolné velikosti
function strokes(g,list,x,y,d){
  g.save();g.beginPath();g.arc(x+d/2,y+d/2,d/2,0,7);g.clip();g.translate(x,y);g.scale(d/1000,d/1000);
  g.lineCap=g.lineJoin='round';
  for(const s of list){g.strokeStyle=s.c;g.lineWidth=s.w;g.beginPath();g.moveTo(s.p[0],s.p[1]);
    if(s.p.length<4)g.lineTo(s.p[0]+.1,s.p[1]);
    for(let i=2;i<s.p.length;i+=2)g.lineTo(s.p[i],s.p[i+1]);g.stroke()}
  g.restore()}

// Čára: po 3, 7 a 9 se přetrhne, u 11 a 12 zmizí, u 13 začne znovu, ke 14 se přidají další
const X=[24,70,30,74,26,62,22,72,28,70,64,66,30,68];
function segs(px,py){
  const out=[],cut=[2,6,8],mix=(a,b,t)=>a+(b-a)*t;
  const curve=(i,a,b)=>{const p=[];for(let k=0;k<=24;k++){const t=mix(a,b,k/24),e=t*t*(3-2*t);p.push([mix(px(i),px(i+1),e),mix(py(i),py(i+1),t)])}return p};
  for(let i=0;i<13;i++){if(i===10||i===11)continue;
    if(i===9){out.push(curve(i,0,.62));continue}
    if(cut.includes(i)){out.push(curve(i,0,.44),curve(i,.58,1))}else out.push(curve(i,0,1))}
  return out}

function cesta(){
  const hot=Z.filter((_,i)=>done(i)).length, dal=Z.findIndex((_,i)=>!done(i));
  const H=1848,R=132,py=i=>i*R+66;
  let d=segs(i=>X[i],py).map(p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')).join('');
  d+=[[100,-60],[100,-10],[100,45],[0,62]].map(([x,o])=>`M${x} ${py(13)+o}Q${(x+X[13])/2} ${py(13)+o*1.3} ${X[13]} ${py(13)}`).join('');
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><span>Zastavení</span><a href="#dilo">Moje dílo</a></div>
  <h1 tabindex="-1">Jak rozumět umění? Zastav se.</h1>
  <p class="lead">${nb('Čtrnáct míst v Liberci, čtrnáct způsobů, jak se dívat. Do každého kruhu něco nakreslíš a z kruhů vznikne tvoje dílo.')}</p>
  <div class="act" style="margin-bottom:0"><a class="btn" href="${dal<0?'#dilo':'#z'+(dal+1)}">${dal<0?'Podívat se na své dílo':hot?'Pokračovat: '+nb(Z[dal].n):'Začít cestu'}</a></div>
  ${hot?`<p>Hotovo ${hot} ze 14</p>`:''}</div></header>
  <ol class="path" style="margin-block:14px 20px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>
  ${Z.map((z,i)=>`<li style="top:${i*R}px"><a class="c ${X[i]>=50?'r':''} ${done(i)?'done':''}" style="left:${X[i]}%" href="#z${i+1}"><span class="k">${done(i)&&st[i].s.length?`<canvas width="176" height="176" data-i="${i}"></canvas>`:i+1}</span><span class="t"><b>${nb(z.n)}</b>${nb(z.m)}${done(i)?' (hotovo)':''}</span></a></li>`).join('')}</ol>`;
  app.querySelectorAll('canvas[data-i]').forEach(c=>{const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,176,176);strokes(g,st[c.dataset.i].s,0,0,176)});
}

function zastaveni(i){
  const z=Z[i], o=get(i), dal=i<13?'#z'+(i+2):'#dilo';
  const mapa='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(z.m.replace(' a plot zoo','').replace(' a sauna','')+', Liberec');
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a><a href="${mapa}" target="_blank" rel="noopener">Ukázat na mapě</a></div>
  <div class="head"><div class="coin" aria-hidden="true">${i+1}</div><div><h1 tabindex="-1">${nb(z.n)}</h1><p>${nb(z.m)}</p></div></div></div></header>
  ${z.pribeh?`<section class="story"><div class="w"><p>${nb(z.pribeh)}</p></div></section>`:''}
  <section><div class="w">${z.d.map(p=>`<p>${nb(p)}</p>`).join('')}</div></section>
  ${z.ticho?`<section><div class="w"><svg class="timer" viewBox="0 0 100 100" role="img" aria-label="Minuta ticha"><circle cx="50" cy="50" r="46"/><circle class="run" id="run" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
    <div class="act" style="justify-content:center"><button class="btn" id="go" type="button">Začít minutu</button></div><p class="hint" id="say" role="status" style="text-align:center;margin-inline:auto">${o.klid?'Minuta tu už jednou proběhla.':''}</p></div></section>`:''}
  ${z.f||z.ar?`<div class="fact"><div class="w"><h2>O tomto místě</h2>${z.f?`<p>${nb(z.f)}</p>`:''}${z.ar?`<p><a href="${AR+z.ar[0]}" target="_blank" rel="noopener">${nb(z.ar[1])}</a></p>`:''}</div></div>`:''}
  ${z.jen?'':`<section><div class="w"><label for="slova">${nb(z.q)}</label><textarea id="slova" maxlength="1500"></textarea></div></section>
  <section><div class="w"><h2>${nb(z.k)}</h2><div class="draw"><canvas id="pl" width="920" height="920" role="img" aria-label="Kruh na kreslení prstem nebo myší"></canvas></div>
  <div class="tools">${COL.map(([n,c],k)=>`<button class="sw" type="button" aria-label="${n}" aria-pressed="${!k}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="tools" style="margin-top:12px"><button class="btn s" type="button" data-w="10" aria-pressed="true">Tenká</button><button class="btn s" type="button" data-w="46" aria-pressed="false">Silná</button><button class="btn s" type="button" id="undo">Zpět o tah</button></div></div></section>`}
  <div class="w"><p class="hint" id="warn" ${trvale?'hidden':''}>Telefon teď neumí ukládat. Nezavírej aplikaci, kresby by se ztratily.</p>
  <div class="next"><div class="act"><a class="btn s" href="${i?'#z'+i:'#cesta'}">Předchozí</a><a class="btn" href="${dal}">${i<13?'Další zastavení':'Podívat se na své dílo'}</a></div></div></div>`;
  if(z.ticho){const b=document.getElementById('go'),r=document.getElementById('run'),say=document.getElementById('say');
    b.onclick=()=>{const t0=Date.now();b.disabled=true;say.textContent='Teď jen buď.';clearInterval(tick);
      tick=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/60000);r.setAttribute('stroke-dashoffset',100-100*p);
        if(p===1){clearInterval(tick);b.disabled=false;b.textContent='Ještě minutu';say.textContent='Minuta uplynula.';o.klid=1;save()}},250)}}
  if(z.jen)return;
  const ta=document.getElementById('slova');ta.value=o.t;ta.oninput=()=>{o.t=ta.value;save()};
  const c=document.getElementById('pl'),g=c.getContext('2d'),undo=document.getElementById('undo');
  let col=COL[0][1],w=10,cur=null,pid;
  const draw=()=>{g.clearRect(0,0,920,920);strokes(g,o.s,0,0,920);undo.disabled=!o.s.length};
  const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*1000)]};
  c.onpointerdown=e=>{if(cur||e.button)return;pid=e.pointerId;c.setPointerCapture(pid);cur={c:col,w,p:pt(e)};o.s.push(cur);draw()};
  c.onpointermove=e=>{if(!cur||e.pointerId!==pid)return;const [x,y]=pt(e),p=cur.p,n=p.length;
    if(Math.hypot(x-p[n-2],y-p[n-1])<4)return;p.push(x,y);draw()};
  c.onpointerup=c.onpointercancel=e=>{if(cur&&e.pointerId===pid){cur=null;save()}};
  undo.onclick=()=>{o.s.pop();save();draw()};
  const pick=(sel,f)=>app.querySelectorAll(sel).forEach((b,_,all)=>b.onclick=()=>{all.forEach(x=>x.setAttribute('aria-pressed',x===b));f(b)});
  pick('[data-c]',b=>col=b.dataset.c);pick('[data-w]',b=>w=+b.dataset.w);
  draw();
}

function obraz(c){
  // 14 kruhů na jedné čáře, formát na výšku
  c.width=1200;c.height=1700;const g=c.getContext('2d'),D=250;
  const P=[[210,190],[600,150],[980,230],[930,530],[560,460],[200,540],[240,860],[610,780],[990,860],[950,1190],[590,1110],[210,1200],[330,1510],[800,1500]];
  g.fillStyle='#fff';g.fillRect(0,0,1200,1700);g.strokeStyle='#4c1d55';g.lineWidth=7;g.lineCap='round';
  const line=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
  segs(i=>P[i][0],i=>P[i][1]).forEach(line);
  [[1200,1300],[1200,1480],[1200,1640],[900,1700]].forEach(q=>line([q,P[13]]));
  P.forEach(([x,y],i)=>{g.beginPath();g.arc(x,y,D/2,0,7);g.fillStyle='#fff';g.fill();
    if(st[i])strokes(g,st[i].s,x-D/2,y-D/2,D);
    g.beginPath();g.arc(x,y,D/2,0,7);g.stroke()});
}
function dilo(){
  const hot=Z.filter((_,i)=>done(i)).length, slova=Z.map((z,i)=>[z,st[i]]).filter(([,o])=>o&&o.t.trim());
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a></div><h1 tabindex="-1">Moje dílo</h1>
  <p class="lead">${nb(hot===14?'Čtrnáct zastavení je za tebou. Tohle je tvůj pohled na Liberec. Nikdo jiný ho nemá.':hot?'Vzniká postupně. I prázdné kruhy k němu patří.':'Zatím jsou kruhy prázdné. První na tebe čeká u kalvárie.')}</p></div></header>
  <section><div class="w"><canvas id="out" role="img" aria-label="Čára se čtrnácti kruhy a tvými kresbami"></canvas>
  <div class="act"><button class="btn" id="png" type="button">Uložit obrázek</button><a class="btn s" href="#cesta">Zpět na cestu</a></div><div id="img"></div></div></section>
  ${slova.length?`<section><div class="w"><h2>Tvoje slova</h2><ul class="words">${slova.map(([z,o])=>`<li><b>${nb(z.n)}</b><p>${esc(o.t.trim())}</p></li>`).join('')}</ul></div></section>`:''}
  ${hot?'<section><div class="w"><h2>Začít znovu</h2><p>Smaže všechny kresby i slova v tomto telefonu.</p><div class="act" style="margin-bottom:34px"><button class="btn s" id="del" type="button">Smazat všechno</button></div></div></section>':''}`;
  const c=document.getElementById('out');obraz(c);
  document.getElementById('png').onclick=()=>{const u=c.toDataURL('image/png'),a=document.createElement('a');a.href=u;a.download='moje-zastaveni.png';a.click();
    document.getElementById('img').innerHTML=`<p>Pokud se obrázek nestáhl sám, podrž na něm prst a zvol uložení.</p><img src="${u}" alt="Moje dílo" style="max-width:100%;width:260px;border:1px solid">`};
  const del=document.getElementById('del');if(del){let sure=0;del.onclick=()=>{if(!sure){sure=1;del.textContent='Opravdu smazat? Klepni ještě jednou';return}st={};save();dilo();scrollTo(0,0)}}
}
function route(first){
  clearInterval(tick);
  const h=location.hash.slice(1),m=/^z(\d+)$/.exec(h);
  if(m&&Z[m[1]-1])zastaveni(m[1]-1);else if(h==='dilo')dilo();else cesta();
  if(first!==true){scrollTo(0,0);app.querySelector('h1').focus({preventScroll:true})}
}
addEventListener('hashchange',()=>route());
route(true);
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
