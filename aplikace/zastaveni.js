// Obsah a chod aplikace. Texty zastavení se upravují jen v poli Z.
// Pořadí = skutečná procházka z Ještědu k U Obrázku. id se nesmí měnit (drží se na něm uložené kresby), g = hledání v mapě, c = cestou k dalšímu místu.
// Každé zastavení: h kdysi, d dnes, u čeho si všímat, z + k co by tu šlo změnit (a co nakreslit), q otázka pro tebe.
// v = co umí kruh na tomto místě (viz TAHY), ff = nabídka filtrů, první je výchozí (kde ff není, tam se nefotí).
// pribeh: vlastní text autorky k zastavení. Dokud je prázdný, v aplikaci se nic neukáže.
// POZOR: repozitář je veřejný, patří sem jen texty schválené ke zveřejnění.
{
const AR = location.hostname.endsWith('github.io') ? '../' : 'https://karolinakaucka-rgb.github.io/zastaveni-ar/';
const Z = [
 {id:'jested', m:'Ještěd', n:'Nejdřív se rozhlédni', g:'Ještěd, Liberec', pribeh:'',
  h:'Hotel s vysílačem navrhl Karel Hubáček. Stavěl se v letech 1966 až 1973. Skleněnou stěnu uvnitř vytvořili Jaroslava Brychtová a Stanislav Libenský, na její jméno se ale často zapomíná.',
  d:'Lesy pod vrcholem poškodily v 70. a 80. letech emise a znovu rostou.',
  u:'Najdi shora celou dnešní cestu: řeku, město i protější lesy.',
  z:'Stavba může krajinu dokončit, nejen obsadit. Věž dala hoře tvar, podle kterého Liberec pozná každý.', v:'pet', k:'Máš jen pět čar. Nakresli jimi celou krajinu, kterou vidíš.',
  q:'Kdyby tohle byla krajina v tobě, co by v ní byla hora a co údolí?',
  c:'Cestou dolů se město přibližuje. Všímej si, kdy se z obrazu pod tebou stane místo, ve kterém stojíš. Z Horního Hanychova můžeš kus sjet tramvají.'},
 {id:'textilana', m:'Textilana', n:'Z čeho to je', g:'Nádražní 120, Liberec', pribeh:'',
  h:'Liberec zbohatl na látkách a říkalo se mu rakouský Manchester. V budově Textilany v Nádražní ulici bylo od roku 1939 internováno asi 80 Romů.',
  d:'Slavná textilka zkrachovala a její hlavní továrna je zbouraná.',
  u:'Hledej, co po ní ve městě zůstalo.',
  z:'Tvrdé místo se dá změnit měkkým materiálem. Látka na zábradlí nebo vlákno mezi sloupy, a člověk se zastaví.', v:'tkani', k:'Táhni prstem a každá čára se utká do látky. Přikryj jí tohle tvrdé místo.',
  q:'Co tě dnes tíží? Z jakého materiálu by to bylo?',
  c:'Jdi k vodě. Cestou sahej na zdi, zábradlí a kůru stromů. Řeka, ke které jdeš, zažila textilní továrny zblízka. Zničily ji a dnes se znovu čistí.'},
 {id:'nisa', m:'Lužická Nisa', n:'Čára', g:'Lužická Nisa, Liberec', pribeh:'',
  h:'Liberec rostl kolem řeky a jejích textilek. Právě textilky ji zničily.',
  d:'Voda se znovu čistí.',
  u:'Zastav se u ní a poslouchej, jestli ji přes město vůbec slyšíš.',
  z:'Umění může lidi přivést zpátky k vodě: cestou, zvukem nebo čárou nakreslenou na zem.', v:'voda', k:'Kresli nad hladinou. Všechno se ti zrcadlí ve vodě.',
  q:'Kdyby dnešní den byl řeka, jak by tekl?',
  c:'Od řeky stoupáš do starého města. Zkus jít chvíli bez mluvení. Na dalším místě ho nebude potřeba.'},
 {id:'kostel', m:'Kostel Nalezení sv. Kříže', n:'Ticho', g:'Kostel Nalezení svatého Kříže, Liberec', pribeh:'', ticho:1, jen:1,
  h:'Poutní místo vzniklo po moru v roce 1680. V zahradě je čtrnáct kapliček křížové cesty z roku 1760. Mariánský sloup sem v roce 1877 přestěhovali z dnešního Sokolovského náměstí.',
  d:'Zahrada je od roku 2021 znovu otevřená.',
  u:'Tady nic neměň. Jen buď minutu potichu.',
  c:'Po tichu přijde hluk náměstí. Poslouchej, kde přesně se to změní.'},
 {id:'namesti', m:'Náměstí Dr. E. Beneše', n:'Kdo na obraze není', g:'náměstí Dr. E. Beneše, Liberec', pribeh:'',
  h:'Uprostřed stála od roku 1603 stará radnice. Zbořili ji v roce 1894, když už vedle stála nová. Jméno náměstí se měnilo s režimy. V prosinci 1938 tu dav vítal Hitlera.',
  d:'Je to místo trhů, Vánoc a setkávání. Půdorys staré radnice je vyznačený v dlažbě.',
  u:'Najdi půdorys v dlažbě a postav se doprostřed staré radnice.',
  ar:['namesti.html','Proměny jmen náměstí v AR'],
  z:'Náměstí mění jména, sochy i to, kdo na něm smí mluvit. Umění umí dát místo někomu, na koho se zapomnělo.', v:'volne', k:'Vyfoť náměstí dnes a přikresli někoho, kdo tu své místo nemá.', ff:['', 'stara', 'cb'],
  q:'Kdo má místo v tobě, i když tu není?',
  c:'Je to jen kousek. Na náměstí šlo o to, kdo chybí. Teď půjdeš tam, kde chybí celý dům.'},
 {id:'rumjancevova', m:'Rumjancevova', n:'Co tu chybí', g:'Rumjancevova, Liberec', pribeh:'',
  h:'Od roku 1889 tu stála synagoga. Nacisté ji vypálili v listopadu 1938. V ulici sídlilo i gestapo a v roce 1945 tu popravovali lidi ve sklepě.',
  d:'Od roku 2000 stojí na místě synagogy krajská knihovna a nová modlitebna. Říká se jim Stavba smíření.',
  u:'Projdi se podél budovy a všímej si, kde se nová stavba dotýká starého místa.',
  z:'Prázdno se nemusí zaplnit. Dílo ho může pojmenovat, aby se kolem něj nechodilo bez povšimnutí.', v:'prazdno', k:'Kresli kolem. Střed zůstane prázdný, ať děláš cokoli.',
  q:'Co v tobě zůstalo prázdné?',
  c:'Cestou si všímej domů, které zůstaly. Kdo je postavil a co tím chtěl říct?'},
 {id:'palac', m:'Liebiegův palác', n:'Kdo to zaplatil', g:'Palác Liebieg, U Tiskárny 81, Liberec', pribeh:'',
  h:'Rodinný palác si dal na začátku 70. let 19. století postavit továrník Johann Liebieg mladší. Po válce ho stát rodině zabavil. Od roku 1953 do roku 2014 tu byla galerie.',
  d:'Po velké opravě je z domu jedné rodiny komunitní centrum pro všechny.',
  u:'Podívej se na dům jako na portrét. Co o sobě chtěl majitel říct?',
  z:'Dům jedné bohaté rodiny je dnes po opravě otevřený lidem. Umění umí totéž: otevřít dveře, které byly zavřené.', v:'volne', k:'Vyfoť dům a namaluj na něj dveře, kterými může vejít kdokoli.', ff:['', 'zast'],
  q:'Kdo otevřel dveře tobě, když to bylo potřeba?',
  c:'Od domu, kde se ukazovalo bohatství, jdeš k domu, kde na něm nezáleží. Sleduj, jak se cestou mění okna.'},
 {id:'nemocnice', m:'Nemocnice', n:'Odkud jde světlo', g:'Krajská nemocnice Liberec', pribeh:'',
  h:'Nemocnice tu slouží lidem od roku 1859. Mezi nejstarší části patří takzvaný štěpánský trakt.',
  d:'',
  u:'Zůstaň venku a dívej se na okna. Které svítí? Za každým je někdo, kdo se zastavil, i když nechtěl.',
  z:'Světlo, barva a výhled mění, jak se někde cítíme. I malý obraz na chodbě může být pro někoho oknem ven.', v:'svetlo', k:'Je tma a tvůj prst svítí. Rozsviť okno někomu uvnitř.',
  q:'Co ti svítí, když je těžko?',
  c:'Teď zpomal. Město končí u vody a tam se nikam nespěchá.'},
 {id:'prehrada', m:'Harcovská přehrada', n:'Dívej se pomalu', g:'Harcovská přehrada, Liberec', pribeh:'', ticho:1,
  h:'V roce 1897 město zasáhla ničivá povodeň. Proto tu v letech 1902 až 1904 postavili hráz podle návrhu Otto Intzeho.',
  d:'Z ochrany před vodou je oblíbené místo na procházky.',
  u:'Vyber si jeden bod na hladině a minutu se dívej jen tam.',
  z:'Někdy stačí místo nechat být a jen na něj upozornit. I to je zásah do krajiny.', v:'kapky', k:'Klepni na hladinu a poslouchej, jak se kruhy rozběhnou.',
  q:'Co se v tobě ukáže, když se hladina uklidní?',
  c:'Od vody stoupáš k lesu. Vyber si, čí oči si cestou půjčíš: dítěte, psa, architektky.'},
 {id:'vila', m:'Liebiegova lesní vila', n:'Dívej se jako někdo jiný', g:'Wolkerova 258, Liberec', pribeh:'',
  h:'Letní sídlo si tu nechal v letech 1901 až 1906 postavit Heinrich Liebieg. Potom tu byla škola nacistické strany, sanatorium a dětská psychiatrie.',
  d:'Vila je zavřená a čeká na opravu.',
  u:'Dívej se jen zvenčí.',
  z:'Prázdný dům je i pozvánka. Umění do něj může vstoupit jako první a ukázat, čím by ještě mohl být.', v:'volne', k:'Vyfoť vilu, zhasni ji do noci a rozsviť v ní, co by tam mělo být.', ff:['noc', ''],
  q:'Kterou roli můžeš na chvíli odložit?',
  c:'Jdeš zpátky mezi stromy k zahradě. Počítej, kolik různých zelených potkáš.'},
 {id:'zahrada', m:'Botanická zahrada', n:'Barva', g:'Botanická zahrada Liberec', pribeh:'',
  h:'Botanickou zahradu založil v roce 1876 Spolek přátel přírody. Kvůli stavbě muzea se musela přestěhovat a na tomhle místě se otevřela v roce 1895. Je nejstarší v Česku.',
  d:'',
  u:'Najdi jednu zelenou. Potom druhou, která je úplně jiná.',
  z:'Zahrada je obraz, který se sám přemalovává. Kdo sází, mění místo i pro lidi, které nikdy nepotká.', v:'akvarel', k:'Zasaď barvu tam, kde ti ve městě chybí. Barvy se rozpíjejí a míchají.',
  q:'Jakou barvu má dnes tvoje nálada? Kde ji tu vidíš?',
  c:'Lidové sady jsou hned vedle. U plotu zoo hledej stromy, které plotem prorostly a srostly s ním.'},
 {id:'sady', m:'Lidové sady a plot zoo', n:'Proč sochy mizí', g:'Zoo Liberec', pribeh:'',
  h:'Stávaly tu sochy: Josef II., Schiller i šestimetrový Jahn. Bustu císaře za války roztavili, ostatní zmizely s válkou a po ní.',
  d:'Kameny z Jahnova pomníku leží v zoo u výběhu žiraf.',
  u:'U plotu hledej stromy, které jím prorostly a srostly s ním.',
  ar:['josef-ii.html','Postavit zmizelou bustu v AR'],
  z:'Po soše nemusí přijít další socha. Může to být strom, lavička, jméno nebo volné místo.', v:'razitka', k:'Postav na prázdný podstavec něco nového. Klepnutím to umístíš.', ff:['', 'stara'],
  q:'Co už můžeš sundat ze svého podstavce?',
  c:'Sochy zůstávají za tebou a začíná les. Cestou zvedni ze země jednu věc, která tě zaujme. Budeš ji potřebovat.'},
 {id:'koupaliste', m:'Lesní koupaliště', n:'Zkus to rukama', g:'Lesní koupaliště Liberec', pribeh:'',
  h:'Koupaliště vzniklo v letech 1937 až 1940. V roce 2010 vyhořelo.',
  d:'Lidé ho svépomocí obnovili.',
  u:'Vezmi ze země větev, šišku nebo kámen a polož je tak, aby někdo mohl navázat.',
  z:'Místu, které shořelo, vrátili život lidé společně. Změna může začít i jedním kamenem položeným na zem.', v:'mandala', k:'Nakresli jeden tvar a okolo tebe ho zopakuje dalších sedm lidí.',
  q:'Co tu necháváš?',
  c:'Poslední kus vede k místu, kam lidé chodili děkovat. Přemýšlej cestou, co si z dneška odneseš.'},
 {id:'obrazek', m:'Kalvárie U Obrázku', n:'Jeden malý obrázek', g:'Kaple U Obrázku, Ruprechtice, Liberec', pribeh:'',
  h:'Někdo neznámý sem dal obrázek na kousku plechu. V roce 1807 tu rychtář Georg Weber postavil kalvárii jako dík za uzdravení. Kapli z roku 1907 zaplatila jeho pravnučka Antonie Wildnerová.',
  d:'Po odsunu Němců místo zpustlo a kameny křížové cesty někdo rozházel. Lidé ho obnovili a v roce 1998 bylo znovu vysvěcené.',
  u:'Zpomal. Všímej si, co tu lidé nechali a kdo se o místo stará.',
  z:'Jeden malý obrázek změnil kus lesa v místo, kam lidé začali chodit pro naději.', v:'volne', k:'Vyfoť místo a udělej z něj svůj malý obrázek. Můžeš použít všechno.', ff:['', 'stara', 'cb', 'zast', 'noc'],
  q:'Za co tu dnes chceš poděkovat?'}
];
const ETAPY=[
 {od:0,do:2,n:'Z hory k řece'},
 {od:3,do:7,n:'Středem města'},
 {od:8,do:13,n:'Do lesa k Obrázku'}];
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
const done=i=>{const o=ma(i);return !!o&&!!(o.t.trim()||o.s.length||FOTO[Z[i].id]||(STARA[Z[i].id]&&o.m!=null)||(Z[i].jen&&o.klid))};
let tick=0;

// DÍLA DO AR: soubory dila/<id>.glb (Android) a dila/<id>.usdz (iPhone), vyrábí je modely/ar_build.py.
// V Rumjancevově (synagoga) se jiná díla nenabízejí, u Textilany a U Obrázku jen klidná, viz TICHE.
// misto = nabízí se jen tam; bez něj se dá postavit kamkoli. Malby přidávat jen se souhlasem autorky.
const DILA=[
 {id:'radnice-1893',druh:'Stará fotka',misto:'namesti',n:'Stará a nová radnice, 1893',t:'Tahle fotka vznikla rok před tím, než starou radnici zbořili. Postav ji tam, kde stála.',a:'Franz Neumann, volné dílo, Wikimedia Commons',odkaz:'https://commons.wikimedia.org/wiki/File:Reichenberg-altes-neues-Rathaus_Liberec-nova-stara-radnice_1893.jpg'},
 {id:'synagoga-1911',druh:'Rok 1911',misto:'rumjancevova',n:'Café Post a synagoga, 1911',t:'Vpravo za kavárnou je vidět věž synagogy. Zkus najít místo, odkud byl obraz pořízený.',a:'Pohlednice, neznámý autor, volné dílo, Wikimedia Commons',odkaz:'https://commons.wikimedia.org/wiki/File:Reichenberg_-_Liberec._Café_Post_und_Synagoge_(01).jpg'},
 {id:'synagoga-1910',druh:'Synagoga',misto:'rumjancevova',n:'Synagoga, kolem roku 1910',t:'Postav ji před dnešní knihovnu a chvíli se dívej na obě stavby najednou.',a:'Pohlednice, neznámý autor, volné dílo, Wikimedia Commons',odkaz:'https://commons.wikimedia.org/wiki/File:Reichenberger_synagoge.jpeg'},
 {id:'josef-ii',druh:'Zmizelá busta',misto:'sady',n:'Busta Josefa II.',t:'Stála tu od roku 1882. Za války ji roztavili, na podstavci proto zůstal jen obrys.',a:'Zastavení: orientační model podle busty Antona Brenka',odkaz:AR+'josef-ii.html'},
 {id:'tanecnice',druh:'Tanečnice',n:'Agathon Léonard: Tanečnice, kolem 1900',t:'Malá porcelánová figurka z manufaktury v Sèvres. Patřila k ozdobě slavnostního stolu. Tady je vyšší než ty.',a:'3D sken Smithsonian, Cooper Hewitt, CC0, velikost a povrch upravené',odkaz:'https://3d.si.edu/object/3d/figure-dancer:88de08dd-b8ab-470a-b987-ed6fe35def04'},
 {id:'prisera',druh:'Okřídlená příšera',n:'Klečící okřídlená příšera, Čína, 6. století',t:'Kamenný strážce s křídly. Koho nebo co by na tomhle místě hlídal?',a:'3D sken Smithsonian, National Museum of Asian Art, CC0, barva a velikost upravené',odkaz:'https://3d.si.edu/object/3d/kneeling-winged-monster%3A0dc68216-3651-44c7-99cf-18e5d4d1eb9f'},
 {id:'lewis',druh:'Otec a dcera',n:'Edmonia Lewis: Starý výrobce šípů, model 1866',t:'Edmonia Lewis měla mezi předky Afroameričany i původní obyvatele Ameriky z národa Mississauga. Prosadila se v době, kdy sochařek bylo jen pár. Otec a dcera se zvedli od práce, protože někdo přichází. Jsi to ty?',a:'3D sken Smithsonian American Art Museum, CC0, velikost upravená',odkaz:'https://3d.si.edu/object/3d/old-arrow-maker:99ca3d6f-6d54-45a5-9b95-f8c245a662c2'},
 {id:'duras',druh:'Buď socha',n:'Podstavec pro Mary Duras',t:'Sochařka Mary Duras měla k Liberci blízko, v roce 2014 tu měla velkou výstavu. Její sochy jsou ještě chráněné autorským právem, podstavec je proto prázdný. Stoupni si za něj, zkamenej a nech se vyfotit. Teď jsi socha ty.',a:'O výstavě Mary Duras v Liberci',odkaz:'https://www.archiweb.cz/en/n/exhibition/vystava-mary-duras-v-oblastni-galerii-liberec'},
 {id:'ram',druh:'Prázdný rám',n:'Prázdný rám',t:'Umění může být i jen to, že na něco ukážeš. Postav rám kolem toho, co má být vidět. Nebo do něj někoho pozvi.',a:'Zastavení'},
 {id:'kreslo',druh:'Obří židle',n:'Židle z Anglie, kolem 1750, třikrát větší',t:'Je tak vysoká, že si na ni nesedneš. Komu by na tomhle místě patřila?',a:'3D sken Smithsonian, Cooper Hewitt, CC0, barva a velikost upravené',odkaz:'https://www.si.edu/object/chndm_2006-5-1'}];
// co se na místě nabídne jako první, když tam není stará fotka ani zmizelá socha
const PRVNI={jested:'ram',textilana:'tanecnice',nisa:'ram',palac:'kreslo',nemocnice:'lewis',sady:'duras',prehrada:'ram',vila:'kreslo',zahrada:'prisera',koupaliste:'duras',obrazek:'ram'};
const TICHE={textilana:['tanecnice','ram'],obrazek:['ram','tanecnice']};
let prohlizec=0;

// POSLECH: nahrávky patří do složky zvuky/ (mp3). Co je prázdné, to se v aplikaci neukáže.
const POSLECH={prolog:'',playlist:''}; // prolog:'zvuky/prolog.mp3', playlist: odkaz na Spotify nebo YouTube
const MISTA={};                        // MISTA.jested='zvuky/jested.mp3'
const prehravac=(src,n)=>`<h2>${n}</h2><p>Nasaď si sluchátka. Nech si jedno ucho volné, když jdeš u silnice.</p><audio controls preload="none" src="${src}"></audio>`;
const dilaPro=z=>DILA.filter(d=>d.misto?d.misto===z.id:z.id!=='rumjancevova'&&(!TICHE[z.id]||TICHE[z.id].includes(d.id))).sort((a,b)=>(!!b.misto-!!a.misto)||((b.id===PRVNI[z.id])-(a.id===PRVNI[z.id])));

// FOTKY: jen v telefonu, zmenšené na čtverec, každá pod vlastním klíčem. Filtry se počítají po bodech (funguje i ve starším Safari).
const FK=id=>KEY+'-foto-'+id, FOTO={}, STARA={}, FS=720;
const FILTRY=[['','Bez filtru'],['stara','Stará fotka'],['cb','Černobílá'],['zast','Fialová a žlutá'],['noc','Noc']];
Z.forEach(z=>z.ff??=['','stara','cb','zast']);
// STARÉ FOTKY v části Kdysi. Místní soubory jsou v dila/, ostatní si telefon načte z Wikimedia Commons (jen volná díla).
const CM='https://commons.wikimedia.org/wiki/File:',TH='https://upload.wikimedia.org/wikipedia/commons/thumb/';
const FOTKY={
 namesti:['dila/radnice-1893.jpg','Stará a nová radnice, 1893. Franz Neumann, volné dílo.',CM+'Reichenberg-altes-neues-Rathaus_Liberec-nova-stara-radnice_1893.jpg'],
 rumjancevova:['dila/synagoga-1910.jpg','Synagoga na pohlednici, kolem roku 1910. Volné dílo.',CM+'Reichenberger_synagoge.jpeg'],
 jested:[TH+'8/8b/Star%C3%BD_Je%C5%A1t%C4%9Bd.jpg/960px-Star%C3%BD_Je%C5%A1t%C4%9Bd.jpg','Starý hotel na Ještědu, kolem roku 1961. V lednu 1963 vyhořel. Josef Jeništa, volné dílo.',CM+'Star%C3%BD_Je%C5%A1t%C4%9Bd.jpg'],
 textilana:[TH+'3/39/Textilana_1923.jpg/960px-Textilana_1923.jpg','Závody Textilany v roce 1923. Volné dílo.',CM+'Textilana_1923.jpg'],
 nisa:[TH+'7/7c/Reichenberg_1900.jpg/960px-Reichenberg_1900.jpg','Liberec kolem roku 1900. Volné dílo, Library of Congress.',CM+'Reichenberg_1900.jpg'],
 prehrada:[TH+'6/6b/Diagram_of_the_Bohemian-German_Exhibition_in_Liberec%2C_1906.jpg/960px-Diagram_of_the_Bohemian-German_Exhibition_in_Liberec%2C_1906.jpg','Plán velké výstavy z roku 1906. Volné dílo.',CM+'Diagram_of_the_Bohemian-German_Exhibition_in_Liberec%2C_1906.jpg'],
};
Z.forEach(z=>{const f=FOTKY[z.id];if(f)z.foto={src:f[0],alt:f[1],popis:f[1],zdroj:f[2]}});
const nacti=src=>new Promise(ok=>{const m=new Image();if(src.startsWith('http'))m.crossOrigin='anonymous';m.onload=()=>ok(m);m.onerror=()=>ok(null);m.src=src});
const ctverec=m=>{const c=document.createElement('canvas'),d=Math.min(m.naturalWidth,m.naturalHeight);c.width=c.height=FS;
  c.getContext('2d').drawImage(m,(m.naturalWidth-d)/2,(m.naturalHeight-d)/2,d,d,0,0,FS,FS);return c};
function sfiltrem(id,f){
  const F=FOTO[id];if(!f)return F.c;if(F[f])return F[f];
  const c=document.createElement('canvas');c.width=c.height=FS;const g=c.getContext('2d');g.drawImage(F.c,0,0);
  const D=g.getImageData(0,0,FS,FS),p=D.data;let n=7;
  for(let i=0;i<p.length;i+=4){let L=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255;
    if(f==='noc'){p[i]=p[i]*.28+8;p[i+1]=p[i+1]*.34+12;p[i+2]=Math.min(255,p[i+2]*.6+42);continue}
    L=Math.max(0,Math.min(1,(L-.5)*1.15+.5));
    if(f==='cb'){p[i]=p[i+1]=p[i+2]=L*255;continue}
    if(f==='zast'){p[i]=76+L*163;p[i+1]=29+L*215;p[i+2]=85+L*46;continue}
    const x=(i/4)%FS/FS-.5,y=Math.floor(i/4/FS)/FS-.5;n=(n*16807)%2147483647;
    L=(.12+L*.8)*(1-Math.max(0,x*x+y*y-.09)*1.5)+(n/2147483647-.5)*.09;
    p[i]=L*250;p[i+1]=L*226;p[i+2]=L*184}
  g.putImageData(D,0,0);return F[f]=c}
// jeden kruh: fotka, přes ni stará fotka, nahoře kresba
function kruh(g,i,x,y,d){
  const id=Z[i].id,o=ma(i);if(!o||Z[i].jen)return;g.save();g.beginPath();g.arc(x+d/2,y+d/2,d/2,0,7);g.clip();
  if(FOTO[id])g.drawImage(sfiltrem(id,o.f??Z[i].ff?.[0]??''),x,y,d,d);
  if(STARA[id]&&o.m!=null){g.globalAlpha=FOTO[id]?o.m:1;g.drawImage(STARA[id],x,y,d,d)}
  g.restore();strokes(g,o.s,x,y,d,Z[i].v,i)}

// Tahy jsou uložené stejně všude (souřadnice 0–1000), liší se jen to, jak je které místo vykreslí. Zvuk čte původní tah.
const cara=(g,p)=>{g.beginPath();g.moveTo(p[0],p[1]);if(p.length<4)g.lineTo(p[0]+.1,p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const RAZITKA={
 socha:['Socha',g=>{g.beginPath();g.arc(0,-190,38,0,7);g.fill();g.beginPath();g.moveTo(-22,-158);g.lineTo(22,-158);g.quadraticCurveTo(80,-140,84,-70);g.quadraticCurveTo(50,-60,52,0);g.lineTo(-52,0);g.quadraticCurveTo(-50,-60,-84,-70);g.quadraticCurveTo(-80,-140,-22,-158);g.fill()}],
 strom:['Strom',g=>{g.fillRect(-13,-90,26,90);for(const[x,y,R]of[[0,-190,72],[-52,-130,56],[52,-130,56]]){g.beginPath();g.arc(x,y,R,0,7);g.fill()}}],
 lavicka:['Lavička',g=>{g.fillRect(-110,-60,220,16);g.fillRect(-110,-118,220,14);g.fillRect(-110,-92,220,14);g.fillRect(-92,-120,14,120);g.fillRect(78,-120,14,120)}],
 ptak:['Pták',g=>{g.beginPath();g.moveTo(-120,-90);g.quadraticCurveTo(-60,-160,0,-80);g.quadraticCurveTo(60,-160,120,-90);g.quadraticCurveTo(50,-110,0,-36);g.quadraticCurveTo(-50,-110,-120,-90);g.fill()}],
 srdce:['Srdce',g=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-150,-90,-90,-210,0,-140);g.bezierCurveTo(90,-210,150,-90,0,0);g.fill()}]};
const TAHY={
 volne:(g,s)=>cara(g,s.p), pet:(g,s)=>cara(g,s.p),
 tkani(g,s){g.lineWidth=s.w>20?13:6;for(let k=-3;k<=3;k++){g.save();g.translate(0,k*42);cara(g,s.p);g.restore();
   g.save();g.globalAlpha=.45;g.transform(0,1,1,0,k*42,0);g.setLineDash([22,20]);g.lineCap='butt';cara(g,s.p);g.restore()}},
 voda(g,s){cara(g,s.p);g.save();g.globalAlpha=.32;g.translate(0,1000);g.scale(1,-1);cara(g,s.p);g.restore()},
 prazdno:(g,s)=>cara(g,s.p),
 svetlo(g,s){g.save();g.globalAlpha=.16;for(const k of[7,4.5,2.6]){g.lineWidth=Math.max(s.w,14)*k;cara(g,s.p)}g.globalAlpha=1;g.strokeStyle='#fffbe6';g.lineWidth=Math.max(s.w*.6,8);cara(g,s.p);g.restore()},
 kapky(g,s){const p=s.p;let x=-1e4,y=0;for(let i=0;i<p.length;i+=2){if(Math.hypot(p[i]-x,p[i+1]-y)<150)continue;x=p[i];y=p[i+1];
   [26,70,122,182].forEach((R,k)=>{g.globalAlpha=1-k*.24;g.lineWidth=12-k*2.4;g.beginPath();g.ellipse(x,y,R,R*.62,0,0,7);g.stroke()})}g.globalAlpha=1},
 akvarel(g,s){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.3;for(const k of[1,.72,.45]){g.lineWidth=(s.w>20?190:95)*k;cara(g,s.p)}g.restore()},
 razitka(g,s){g.save();g.translate(s.p[0],s.p[1]);g.scale(1.25,1.25);g.fillStyle=s.c;(RAZITKA[s.r]||RAZITKA.socha)[1](g);g.restore()},
 mandala(g,s){for(let k=0;k<8;k++){g.save();g.translate(500,500);g.rotate(k*Math.PI/4);g.translate(-500,-500);cara(g,s.p);g.restore()}}};
// podklad pod kresbou, když na místě není fotka
const PODKLAD={
 svetlo(g){g.fillStyle='#1c1028';g.fillRect(0,0,1000,1000);g.fillStyle='#33204a';for(let y=0;y<4;y++)for(let x=0;x<4;x++)g.fillRect(170+x*180,170+y*180,110,125)},
 voda(g){g.fillStyle='#e3eefa';g.fillRect(0,500,1000,500);g.fillStyle='#4f8fd1';g.fillRect(0,497,1000,6)},
 kapky(g){g.fillStyle='#e3eefa';g.fillRect(0,0,1000,1000)},
 razitka(g){g.fillStyle='#dbe8d3';g.fillRect(0,820,1000,180);g.fillStyle='#8d8f93';g.fillRect(385,640,230,190);g.fillRect(355,612,290,34);g.fillRect(345,826,310,34)}};
function strokes(g,list,x,y,d,v='volne',i=-1){
  g.save();g.beginPath();g.arc(x+d/2,y+d/2,d/2,0,7);g.clip();g.translate(x,y);g.scale(d/1000,d/1000);g.lineCap=g.lineJoin='round';
  if(PODKLAD[v]&&!(i>=0&&FOTO[Z[i].id]))PODKLAD[v](g);
  if(v==='prazdno'){g.save();g.beginPath();g.rect(0,0,1000,1000);g.moveTo(715,500);g.arc(500,500,215,0,2*Math.PI,true);g.clip()}
  for(const s of list){g.strokeStyle=s.c;g.lineWidth=s.w;TAHY[v](g,s)}
  if(v==='prazdno')g.restore();if(v==='prazdno'&&(list.length||!(i>=0&&FOTO[Z[i].id]))){g.setLineDash([4,20]);g.lineWidth=6;g.strokeStyle='#4c1d55';g.beginPath();g.arc(500,500,215,0,7);g.stroke()}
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
  const hot=Z.filter((_,i)=>done(i)).length, dal=Z.findIndex((_,i)=>!done(i)), R=132, G=112, Y=i=>i*R+G*ETAPY.filter(e=>e.od<=i).length, VY=14*R+G*3;
  const M=p=>'M'+p.map(a=>a[0].toFixed(1)+' '+a[1].toFixed(1)).join('L');
  app.innerHTML=`<header class="top uvod"><div class="w"><div class="nav"><span>Zastavení (testovací verze)</span><a href="#dilo">Moje mapa</a></div>
  <h1 tabindex="-1">Mapa vnitřní krajiny</h1>
  <p class="lead">${nb('Průvodce z Ještědu přes Liberec až k Obrázku. Co na čtrnácti místech bylo, co je tam dnes a jak by je šlo změnit.')}</p>
  <div class="act"><a class="btn" href="${dal<0?'#dilo':'#z'+(dal+1)}">${dal<0?'Podívat se na svou mapu':hot?'Pokračovat: '+nb(Z[dal].m):'Vyrazit z Ještědu'}</a></div>
  <p class="hint">${hot?`Hotovo ${hot} ze 14.`:nb('Nahoru v sezoně jezdí autobus 79 od tramvaje v Horním Hanychově. Jízdní řád si předem ověř.')}</p></div>${HORA}</header>
  ${POSLECH.prolog||POSLECH.playlist?`<section class="poslech"><div class="w">${POSLECH.prolog?prehravac(POSLECH.prolog,'Prolog do sluchátek'):''}${POSLECH.playlist?`<p><a class="btn s" href="${POSLECH.playlist}" target="_blank" rel="noopener">Hudba na cestu</a></p>`:''}</div></section>`:''}
  <section class="cesta"><ol class="path" style="height:${VY}px"><svg viewBox="0 0 100 ${VY}" preserveAspectRatio="none" aria-hidden="true"><path d="${segs(i=>X[i],i=>Y(i)+66).map(M).join('')+[-60,-8,48].map(o=>`M100 ${Y(13)+66+o}Q84 ${Y(13)+66+o*1.4} ${X[13]} ${Y(13)+66}`).join('')}"/></svg>
  ${Z.map((z,i)=>{const k=ETAPY.findIndex(e=>e.od===i);return (k<0?'':`<li class="cast" style="top:${Y(i)-G}px"><h2>${k+1}. část: ${nb(ETAPY[k].n)}</h2><a href="${trasa(ETAPY[k].od,ETAPY[k].do)}" target="_blank" rel="noopener">Trasa v mapě</a></li>`)+`<li style="top:${Y(i)}px"><a class="c ${X[i]>=50?'r':''} ${done(i)?'done':''}" style="left:${X[i]}%" href="#z${i+1}"><span class="k">${done(i)&&(ma(i).s.length||ma(i).m!=null||FOTO[z.id])&&!z.jen?`<canvas width="176" height="176" data-i="${i}"></canvas>`:i+1}</span><span class="t"><b>${nb(z.m)}</b>${nb(z.n)}${done(i)?' (hotovo)':''}</span></a></li>`}).join('')}</ol>${LES}</section>`;
  app.querySelectorAll('canvas[data-i]').forEach(c=>{const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,176,176);kruh(g,+c.dataset.i,0,0,176)});
}

function zastaveni(i){
  const z=Z[i], o=get(i), dal=i<13?'#z'+(i+2):'#dilo';
  const mapa='https://www.google.com/maps/search/?api=1&query='+q(z.g);
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a><a href="${mapa}" target="_blank" rel="noopener">Ukázat na mapě</a></div>
  <div class="head"><div class="coin" aria-hidden="true">${i+1}</div><div><h1 tabindex="-1">${nb(z.m)}</h1><p>${nb(z.n)}</p></div></div></div></header>
  ${z.pribeh?`<section class="story"><div class="w"><p>${nb(z.pribeh)}</p></div></section>`:''}
  <section class="kdysi"><div class="w"><h2>Kdysi</h2><p>${nb(z.h)}</p>${z.foto?`<figure><img onerror="this.parentNode.hidden=true" src="${z.foto.src}" alt="${esc(z.foto.alt)}"><figcaption>${nb(z.foto.popis)} <a href="${z.foto.zdroj}" target="_blank" rel="noopener">Zdroj</a></figcaption></figure>`:''}${z.ar?`<p><a href="${AR+z.ar[0]}" target="_blank" rel="noopener">${nb(z.ar[1])}</a></p>`:''}</div></section>
  ${MISTA[z.id]?`<section class="poslech"><div class="w">${prehravac(MISTA[z.id],'Poslechni si')}</div></section>`:''}
  <section><div class="w">${z.d?`<h2>Dnes</h2><p>${nb(z.d)}</p>`:''}<h2${z.d?' style="margin-top:26px"':''}>Čeho si všímat</h2><p class="ukol">${nb(z.u)}</p></div></section>
  ${z.ticho?`<section><div class="w"><svg class="timer" viewBox="0 0 100 100" role="img" aria-label="Minuta ticha"><circle cx="50" cy="50" r="46"/><circle class="run" id="run" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
    <div class="act" style="justify-content:center"><button class="btn" id="go" type="button">Začít minutu</button></div><p class="hint" id="say" role="status" style="text-align:center;margin-inline:auto">${o.klid?'Minuta tu už jednou proběhla.':''}</p></div></section>`:''}
  ${z.jen?'':`<section><div class="w"><h2>Co by tu šlo změnit</h2><p>${nb(z.z)}</p>
  <div id="ar"></div>${dilaPro(z).length>1?`<div class="tools">${dilaPro(z).map((d,j)=>`<button class="btn s" type="button" data-d="${d.id}" aria-pressed="${!j}">${d.druh}</button>`).join('')}</div>`:''}<div id="oDile"></div>
  <h3>Vyfoť, jak to tu vypadá teď</h3><p>V AR udělej snímek. Potom ho vlož sem a bude v tvé mapě.</p><div class="tools"><label class="btn soubor" for="foto">Vložit fotku</label><input id="foto" type="file" accept="image/*">${STARA[z.id]?'<button class="btn s" type="button" id="stara">Přidat starou fotku</button>':''}</div>
  <div class="draw" id="platno"><canvas id="pl" width="920" height="920" role="img" aria-label="Kruh na kreslení prstem nebo myší"></canvas></div>
  <div id="fnastroje" hidden><div class="tools">${FILTRY.filter(([f])=>z.ff?.includes(f)).map(([f,n])=>`<button class="btn s" type="button" data-f="${f}" aria-pressed="false">${n}</button>`).join('')}</div></div>
  ${STARA[z.id]?`<div id="prol" class="prol" hidden><label for="mix">Prolnout dnešek a minulost</label><div><span>Dnes</span><input id="mix" type="range" min="0" max="1" step="0.02"><span>Kdysi</span></div></div>`:''}
  <details id="kresli"><summary>Radši kreslit prstem</summary><p class="ukol">${nb(z.k)}</p><div class="tools">${COL.map(([n,c],k)=>`<button class="sw" type="button" aria-label="${n}" aria-pressed="${!k}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="tools" style="margin-top:12px">${z.v==='razitka'?Object.entries(RAZITKA).map(([k,[n]],j)=>`<button class="btn s" type="button" data-r="${k}" aria-pressed="${!j}">${n}</button>`).join(''):z.v==='kapky'?'':'<button class="btn s" type="button" data-w="10" aria-pressed="true">Tenká</button><button class="btn s" type="button" data-w="46" aria-pressed="false">Silná</button>'}<button class="btn s" type="button" id="undo">Zpět o tah</button></div>
  <div class="act" style="justify-content:center"><button class="btn" type="button" id="hraj">Zahrát kresbu</button></div><p class="hint" style="text-align:center;margin-inline:auto">Zapni si zvuk. Čím výš čára vede, tím vyšší tón. Každá barva je jiný nástroj.</p></details>
  <div class="tools" id="fakce" style="margin-top:12px" hidden><button class="btn s" type="button" id="uloz">Uložit obrázek</button><button class="btn s" type="button" id="pryc">Odebrat fotku</button></div><p class="hint" id="fsay" role="status" style="text-align:center;margin-inline:auto"></p><div id="fimg"></div></div></section>
  <section><div class="w"><h2>A co ty?</h2><label for="slova">${nb(z.q)}</label><textarea id="slova" maxlength="1500"></textarea></div></section>`}
  <div class="w"><p class="hint" id="warn" ${trvale?'hidden':''}>Telefon teď neumí ukládat. Nezavírej aplikaci, kresby by se ztratily.</p>
  </div>${z.c?`<section class="dalsi"><div class="w"><h2>Cestou dál: ${nb(Z[i+1].m)}</h2><p>${nb(z.c)}</p><p><a href="${trasa(i,i+1)}" target="_blank" rel="noopener">Ukázat cestu v mapě</a></p></div></section>`:''}
  <div class="w"><div class="next"><div class="act"><a class="btn s" href="${i?'#z'+i:'#cesta'}">Předchozí</a><a class="btn" href="${dal}">${i<13?'Jsem na místě':'Podívat se na svou mapu'}</a></div></div></div>`;
  if(z.ticho){const b=document.getElementById('go'),r=document.getElementById('run'),say=document.getElementById('say');
    b.onclick=()=>{const t0=Date.now();b.disabled=true;say.textContent='Teď jen buď.';clearInterval(tick);
      tick=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/60000);r.setAttribute('stroke-dashoffset',100-100*p);
        if(p===1){clearInterval(tick);b.disabled=false;b.textContent='Ještě minutu';say.textContent='Minuta uplynula.';o.klid=1;save()}},250)}}
  if(z.jen)return;
  const E=id=>document.getElementById(id);
  const ta=document.getElementById('slova');ta.value=o.t;ta.oninput=()=>{o.t=ta.value;save()};
  const c=document.getElementById('pl'),g=c.getContext('2d'),undo=document.getElementById('undo'),hr=document.getElementById('hraj');
  let col=COL[0][1],w=10,cur=null,pid,raz='socha';
  const draw=()=>{g.clearRect(0,0,920,920);kruh(g,i,0,0,920);undo.disabled=hr.disabled=!o.s.length};
  const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*1000)]};
  c.onpointerdown=e=>{if(cur||e.button)return;pid=e.pointerId;stop();c.setPointerCapture(pid);if(z.v==='pet'&&o.s.length>=5){E('fsay').textContent='Pět čar už máš. Jednu můžeš vzít zpět.';return}
    cur={c:col,w,p:pt(e)};if(z.v==='razitka')cur.r=raz;o.s.push(cur);draw()};
  c.onpointermove=e=>{if(!cur||e.pointerId!==pid)return;if(cur.r){cur.p=pt(e);draw();return}const [x,y]=pt(e),p=cur.p,n=p.length;
    if(Math.hypot(x-p[n-2],y-p[n-1])<4)return;p.push(x,y);draw()};
  c.onpointerup=c.onpointercancel=e=>{if(cur&&e.pointerId===pid){cur=null;save()}};
  hr.onclick=()=>hrat(hr,[{f:fraze(o.s),i}],2,t=>{draw();if(t===null)return;const x=Math.min(1,(t%SMYCKA)/SMYCKA)*920;g.strokeStyle='#4c1d55';g.lineWidth=4;g.beginPath();g.moveTo(x,0);g.lineTo(x,920);g.stroke()});
  undo.onclick=()=>{stop();E('fsay').textContent='';o.s.pop();save();draw()};
  const pick=(sel,f)=>app.querySelectorAll(sel).forEach((b,_,all)=>b.onclick=()=>{all.forEach(x=>x.setAttribute('aria-pressed',x===b));f(b)});
  pick('[data-c]',b=>col=b.dataset.c);pick('[data-w]',b=>w=+b.dataset.w);pick('[data-r]',b=>raz=b.dataset.r);
  const say=t=>E('fsay').textContent=t,st0=E('stara');
  const kr=E('kresli');kr.open=!!o.s.length;kr.ontoggle=()=>stav();
  const ukaz=d=>{if(!prohlizec){prohlizec=1;const m=document.createElement('script');m.type='module';m.src='model-viewer.min.js';document.head.append(m)}
    E('ar').innerHTML=`<model-viewer src="dila/${d.id}.glb" ios-src="dila/${d.id}.usdz" alt="${esc(d.n)}" ar ar-modes="webxr scene-viewer quick-look" ar-placement="floor" ar-scale="auto" camera-controls touch-action="pan-y" camera-orbit="25deg 82deg auto" shadow-intensity="1"><button slot="ar-button" class="btn">Postavit sem</button></model-viewer>`;
    E('oDile').innerHTML=`<p class="ukol">${nb(d.n)}</p><p>${nb(d.t)}</p><p class="hint">${d.odkaz?`<a href="${d.odkaz}" target="_blank" rel="noopener">${nb(d.a)}</a>`:nb(d.a)}</p>`};
  ukaz(dilaPro(z)[0]);app.querySelectorAll('[data-d]').forEach((b,_,all)=>b.onclick=()=>{all.forEach(x=>x.setAttribute('aria-pressed',x===b));ukaz(DILA.find(d=>d.id===b.dataset.d))});
  const stav=()=>{const F=!!FOTO[z.id],M=!!STARA[z.id]&&o.m!=null;E('fnastroje').hidden=!F;E('platno').hidden=E('fakce').hidden=!F&&!M&&!kr.open;E('pryc').hidden=!F;
    if(st0){st0.textContent=M?'Skrýt starou fotku':'Přidat starou fotku';E('prol').hidden=!(F&&M);if(M)E('mix').value=o.m}
    app.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===(o.f??z.ff?.[0]??'')));E('fimg').innerHTML='';draw()};
  if(z.ff)E('foto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;stop();say('Načítám fotku…');
    const u=URL.createObjectURL(f),m=await nacti(u);URL.revokeObjectURL(u);if(!m){say('Tuhle fotku se nepodařilo otevřít. Zkus jinou.');return}
    FOTO[z.id]={c:ctverec(m)};if(o.m!=null)o.m=.5;save();
    let ok=true;try{localStorage.setItem(FK(z.id),FOTO[z.id].c.toDataURL('image/jpeg',.72))}catch(x){ok=false;try{localStorage.removeItem(FK(z.id))}catch(y){}}
    if(!c.isConnected)return;say(ok?'Fotka je v tvé mapě.':'Do telefonu se už další fotka nevejde. Ulož si obrázek, než aplikaci zavřeš.');stav()};
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{o.f=b.dataset.f;save();stav()});
  if(st0){st0.onclick=()=>{o.m=o.m==null?(FOTO[z.id]?.5:1):null;save();stav();say(o.m==null?'':FOTO[z.id]?'Posouváním přejdeš z dneška do minulosti.':'Vyfoť místo dnes a obě fotky se prolnou.')};
    E('mix').oninput=()=>{o.m=+E('mix').value;save();draw()}}
  E('pryc').onclick=()=>{delete FOTO[z.id];try{localStorage.removeItem(FK(z.id))}catch(x){}say('');save();stav()};
  E('uloz').onclick=()=>{stop();const k=document.createElement('canvas');k.width=k.height=920;const h=k.getContext('2d');h.fillStyle='#fff';h.fillRect(0,0,920,920);kruh(h,i,0,0,920);stahni(k,'zastaveni-'+z.id+'.png',E('fimg'))};
  stav();
}
function stahni(c,jmeno,kam){const u=c.toDataURL('image/png'),a=document.createElement('a');a.href=u;a.download=jmeno;a.click();
  kam.innerHTML=`<p>Pokud se obrázek nestáhl sám, podrž na něm prst a zvol uložení.</p><img src="${u}" alt="Uložený obrázek" style="max-width:100%;width:260px;border:1px solid">`}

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

// Mapa na uložení: stejná cesta jako v aplikaci, čtrnáct kruhů pod sebou
function obraz(c,hraje=[]){
  c.width=900;c.height=2520;const g=c.getContext('2d'),D=230,px=i=>X[i]*9,py=i=>i*176+116;
  g.fillStyle='#fff';g.fillRect(0,0,900,2520);g.strokeStyle='#4c1d55';g.lineWidth=6;g.lineCap='round';
  const line=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
  segs(px,py).forEach(line);[-110,0,100].forEach(o=>line([[900,py(13)+o],[px(13),py(13)]]));
  Z.forEach((_,i)=>{const x=px(i),y=py(i),hl=hraje.includes(i);g.beginPath();g.arc(x,y,D/2,0,7);g.fillStyle=hl?'#eff483':'#fff';g.fill();
    kruh(g,i,x-D/2,y-D/2,D);
    g.beginPath();g.arc(x,y,D/2,0,7);g.lineWidth=hl?14:6;g.stroke();g.lineWidth=6});
}
function dilo(){
  const hot=Z.filter((_,i)=>done(i)).length, slova=Z.map((z,i)=>[z,ma(i)]).filter(([,o])=>o&&o.t.trim());
  app.innerHTML=`<header class="top"><div class="w"><div class="nav"><a href="#cesta">Celá cesta</a></div><h1 tabindex="-1">Moje vnitřní krajina</h1>
  <p class="lead">${nb(hot===14?'Cesta vedla z hory až k Obrázku. Tohle je mapa tvojí krajiny. Nikdo jiný takovou nemá.':hot?'Mapa vzniká postupně. I prázdná místa na ni patří.':'Mapa je zatím prázdná. První místo na tebe čeká na Ještědu.')}</p></div></header>
  <section><div class="w">${Z.some((_,i)=>nakresleno(i))?`<div class="act"><button class="btn" id="hraj" type="button">Přehrát moji krajinu</button></div><p class="hint">${nb('Zapni si v telefonu zvuk. Kresby se přidávají jedna po druhé, od Ještědu dolů až k Obrázku.')}</p>`:''}<canvas id="out" role="img" aria-label="Cesta se čtrnácti kruhy a tvými kresbami"></canvas>
  <div class="act"><button class="btn s" id="png" type="button">Uložit obrázek</button><a class="btn s" href="#cesta">Zpět na cestu</a></div><div id="img"></div></div></section>
  ${slova.length?`<section><div class="w"><h2>Tvoje slova</h2><ul class="words">${slova.map(([z,o])=>`<li><b>${nb(z.m)}</b><p>${esc(o.t.trim())}</p></li>`).join('')}</ul></div></section>`:''}
  ${hot?'<section><div class="w"><h2>Začít znovu</h2><p>Smaže všechny kresby, fotky i slova v tomto telefonu.</p><div class="act" style="margin-bottom:34px"><button class="btn s" id="del" type="button">Smazat všechno</button></div></div></section>':''}`;
  const c=document.getElementById('out');obraz(c);
  const hr=document.getElementById('hraj');if(hr)hr.onclick=()=>{const h=hlasyMapy();let posl='';
    hrat(hr,h,4,t=>{const l=t===null?-1:Math.floor(t/SMYCKA),ted=l<0?[]:h.filter((_,n)=>l>=n&&l<n+4).map(x=>x.i),k=ted.join();if(k!==posl){posl=k;obraz(c,ted)}})};
  document.getElementById('png').onclick=()=>stahni(c,'moje-vnitrni-krajina.png',document.getElementById('img'));
  const del=document.getElementById('del');if(del){let sure=0;del.onclick=()=>{stop();if(!sure){sure=1;del.textContent='Opravdu smazat? Klepni ještě jednou';return}Z.forEach(z=>{delete FOTO[z.id];try{localStorage.removeItem(FK(z.id))}catch(e){}});st={};save();dilo();scrollTo(0,0)}}
}
function route(first){
  clearInterval(tick);stop();
  const h=location.hash.slice(1),m=/^z(\d+)$/.exec(h);
  if(m&&Z[m[1]-1])zastaveni(m[1]-1);else if(h==='dilo')dilo();else cesta();
  if(first!==true){scrollTo(0,0);app.querySelector('h1').focus({preventScroll:true})}
}
addEventListener('hashchange',()=>route());
// fotky se načtou dřív, než se poprvé něco nakreslí
Promise.all(Z.flatMap(z=>{let d=null;try{d=localStorage.getItem(FK(z.id))}catch(e){}
  return[d&&nacti(d).then(m=>{if(m)FOTO[z.id]={c:ctverec(m)}}),z.foto&&Promise.race([nacti(z.foto.src),new Promise(ok=>setTimeout(ok,1200))]).then(m=>{if(m)STARA[z.id]=ctverec(m)})]})).then(()=>route(true));
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.zastaveniTest={fraze,slozit,hlasyMapy};
}
