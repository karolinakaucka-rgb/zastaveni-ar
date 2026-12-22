# Generátor interaktivních cvičení projektu Zastavení (max 5 otázek na cvičení).
# Spuštění: python3 gen.py  → <slug>.html + index.html v této složce.
import os, re, html as H, json, random
from cviceni_data import EX
from kreativni_data import EXK

HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, "_sablona.css")).read()
WEB = "https://www.karolinaskalova.art"
FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeV5-ErR9dBDc4ONfjOpHiDA3GKH_bN08Zq6SQFCT9wzZoOug/formResponse"

def nb(s):
    """Nezlomitelná mezera po jednopísmenných slovech (v, s, k, z, o, u, a, i)."""
    parts = re.split(r"(<[^>]+>)", s)
    return "".join(p if p.startswith("<") else re.sub(r"(?<![\w&;])([vskzouaiVSKZOUAI]) (?=\S)", r"\1&nbsp;", p) for p in parts)

def box(x, lab):
    url, txt = x
    if url:
        href = url if url.startswith("http") else WEB + url
        return f'<a href="{href}"><b>{lab}</b>{nb(txt)}</a>'
    return f'<span><b>{lab}</b>{nb(txt)}</span>'

def fig(f):
    url, alt, cap = f
    return f'<figure><img src="{url}" alt="{H.escape(alt)}" loading="lazy"><figcaption>{nb(cap)}</figcaption></figure>'

def question(q, qi):
    t = q["type"]; lab = nb(q["label"]); key = f"q{qi}"
    if t == "choice":
        free = "" if q.get("ok") else " data-free"
        opts = list(q["opts"])
        if q.get("ok") and not q.get("keep"):
            while opts[0] == q["ok"]:
                random.Random(q["label"]).shuffle(opts)
        bs = "".join(f'<button type="button" data-v="{H.escape(o)}"{" data-ok" if o == q.get("ok") else ""}>{nb(o)}</button>' for o in opts)
        fb = f'<p class="fb" hidden data-fb="{key}">{nb(q["fb"])}</p>' if q.get("fb") else ""
        return f'<p><b>{lab}</b></p><div class="ch" data-q="{key}"{free}>{bs}</div>{fb}', key
    if t == "order":
        items = q["items"]  # chronologicky: (text, datum)
        order = q.get("shuffle", list(range(len(items)))[::-1])
        bs = "".join(f'<button type="button" data-i="{i}">{nb(items[i][0])}<span class="d" hidden>{nb(items[i][1])}</span></button>' for i in order)
        fb = f'<p class="fb" hidden id="ordfb">{nb(q["fb"])}</p>' if q.get("fb") else '<p class="fb" hidden id="ordfb">Takhle šly události za sebou.</p>'
        return (f'<p><b>{lab}</b></p><div class="ord" id="ord">{bs}</div>{fb}'
                '<div class="act"><button class="btn sec" type="button" id="ordreset">Začít znovu</button></div>'), "ord"
    if t == "color":  # volná volba barvy, vzorník
        bs = "".join(f'<button type="button" class="sw" data-v="{H.escape(n)}" data-hex="{c}"><i style="background:{c}"></i>{nb(n)}</button>' for n, c in q["colors"])
        fb = f'<p class="fb" hidden data-fb="{key}">{nb(q["fb"])}</p>' if q.get("fb") else ""
        return f'<p><b>{lab}</b></p><div class="ch sws" data-q="{key}" data-free>{bs}</div>{fb}', key
    if t == "paint":  # malování prstem do fotky jako akvarelem
        url, alt, cap = q["img"]
        cols = "".join(f'<button type="button" data-hex="{c}" style="background:{c}" aria-label="{H.escape(n)}"></button>' for n, c in q["colors"])
        return (f'<p><b>{lab}</b></p><div class="paint" data-key="{key}" data-src="{url}" data-from="{q.get("from", "")}">'
                f'<canvas class="pb" role="img" aria-label="{H.escape(alt)}"></canvas><canvas class="pl"></canvas></div>'
                f'<p class="cap">{nb(cap)}</p>'
                f'<div class="ptools"><div class="pcols">{cols}</div>'
                '<div class="psz"><button type="button" data-r="10">Tenký</button><button type="button" data-r="22" class="sel">Střední</button><button type="button" data-r="44">Široký</button></div>'
                '<div class="act"><button class="btn sec" type="button" data-pclear>Smazat malbu</button><button class="btn sec" type="button" data-psave>Uložit obrázek</button></div></div>'
                '<p class="hint">Maluj prstem nebo myší. Barvy se vrství jako akvarel, čím víckrát přejedeš, tím sytější. Obrázek se uloží jen k&nbsp;tobě do zařízení.</p>'), key
    # text
    return f'<label for="{key}">{lab}</label><textarea id="{key}" data-a="{key}"></textarea>', key

def page(ex):
    steps = ex["steps"]; n = len(steps) + 1
    assert len(steps) <= 5, ex["slug"]
    out = []; labels = []
    for i, s in enumerate(steps, 1):
        qhtml, key = question(s["q"], i)
        labels.append((key, f'{i}. ' + re.sub("<[^>]+>", "", s["q"].get("short", s["q"]["label"])), s["q"]["type"], s["q"].get("ok")))
        req = f' data-req="{key}"' if s["q"]["type"] in ("choice", "order") else ""
        back = '<button class="btn sec back" type="button">Zpět</button>' if i > 1 else ""
        echo = ""
        if s.get("echo"):
            echo = f'<p>{nb(s.get("echo_label", "Předtím sis myslel(a):"))} <span class="quote" data-echo="{s["echo"]}">–</span></p>'
        out.append(
            f'<section class="step" id="s{i}"{" hidden" if i > 1 else ""}>'
            f'<p class="k">Krok {i} z {n} · {s["k"]}</p><h2>{nb(s["h"])}</h2>'
            + (fig(s["fig"]) if s.get("fig") else "")
            + (f'<div class="src"><p style="margin:0">{nb(s["src"])}</p></div>' if s.get("src") else "")
            + echo + qhtml
            + (f'<div class="misto"><b>Na místě.</b> {nb(s["misto"])}</div>' if s.get("misto") else "")
            + f'<div class="act">{back}<button class="btn next" type="button"{req}>Pokračovat</button></div></section>')
    out.append(f'''<section class="step" id="s{n}" hidden>
<p class="k">Krok {n} z {n} · Odešli</p>
<h2>Hotovo. Pošli své odpovědi</h2>
<p>Odpovědi dostane autorka projektu Zastavení. Pomůžou jí připravovat další cvičení a&nbsp;workshopy.</p>
<label for="who">Jméno nebo třída (nepovinné)</label>
<input type="text" id="who" maxlength="80" placeholder="např. Jana, 8.B, ZŠ Husova">
<p class="hint">Nepiš sem e-mail, adresu ani jiné osobní údaje. Stačí křestní jméno, přezdívka nebo třída.</p>
<div class="act"><button class="btn" type="button" id="send">Odeslat odpovědi</button></div>
<p class="fb" hidden id="sent">Děkujeme, odpovědi jsou odeslané.</p>
<h2 style="margin-top:22px">Kopie pro tebe nebo pro učitele</h2>
<p>Odpovědi si můžeš poslat e-mailem (otevře se tvůj e-mailový program a&nbsp;adresu napíšeš sám/sama) nebo si je uložit jako PDF.</p>
<div class="act"><a class="btn sec" id="mail" href="#">Poslat si odpovědi e-mailem</a><button class="btn sec" type="button" id="print">Uložit jako PDF / vytisknout</button></div>
<div class="act"><button class="btn sec back" type="button">Zpět</button></div>
</section>''')
    bar = "<i></i>" * n
    title = ex["title"]
    js = JS.replace("__NAME__", json.dumps(title, ensure_ascii=False)).replace("__KEY__", json.dumps("zcv-" + ex["slug"] + "-v2")).replace("__LABELS__", json.dumps(labels, ensure_ascii=False)).replace("__FORM__", FORM)
    return f'''<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H.escape(title)} – Cvičení Zastavení</title>
<meta name="description" content="Interaktivní cvičení k&nbsp;místům projektu Zastavení v&nbsp;Liberci. Pro školy, rodiny i&nbsp;jednotlivce.">
<link rel="preconnect" href="https://fonts.gstatic.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Archivo:ital,wght@0,400;0,700;1,400&display=swap">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Crect width=%2232%22 height=%2232%22 fill=%22white%22/%3E%3Ctext x=%2216%22 y=%2224%22 font-size=%2218%22 font-weight=%22700%22 text-anchor=%22middle%22 fill=%22%234c1d55%22 font-family=%22Arial%22%3EKA%3C/text%3E%3C/svg%3E">
<style>
{CSS}
</style>
</head>
<body>
<header><a href="{WEB}/mista/cviceni">← Všechna cvičení</a><a href="{WEB}/zastaveni">Zastavení</a></header>
<main>
<div id="intro">
<p style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;margin:0">{ex.get("kind", "Interaktivní cvičení")} · {len(steps)} otázek · asi 15 minut</p>
<h1>{nb(H.escape(title))}</h1>
<p class="lead">{nb(ex["intro"])}</p>
<div class="tri">{"".join(box(ex[f], l) for f, l in zip(("place", "event", "work"), ex.get("tri", ("Místo", "Událost", "Dílo"))))}</div>
<div class="bar" aria-hidden="true">{bar}</div>
</div>
{chr(10).join(out)}
<div id="sheet"></div>
</main>
<footer>
<p>{nb(ex["foot"]) if ex.get("foot") else f'Cvičení projektu <a href="{WEB}/zastaveni">Zastavení</a> (Liberec). Inspirováno metodou práce s&nbsp;prameny, jakou používá <a href="https://www.historylab.cz/" target="_blank" rel="noopener">HistoryLab</a>. Fakta a&nbsp;zdroje: <a href="{WEB}/mista/historie">Historie ve zkratce</a>, <a href="{WEB}/mista/dejiny-umeni">Z&nbsp;dějin umění</a>.'}</p>
<p>Odpovědi se ukládají jen v&nbsp;tomto prohlížeči, dokud je neodešleš. Odeslané odpovědi se ukládají do Google Formuláře autorky projektu.</p>
</footer>
<script>
{js}
</script>
</body>
</html>
'''

JS = r"""(function(){
var FORM='__FORM__',E_CV='entry.1806621402',E_ODP='entry.1485796104';
var NAME=__NAME__,KEY=__KEY__,LABELS=__LABELS__;
var st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
var steps=[].slice.call(document.querySelectorAll('.step'));
var bars=[].slice.call(document.querySelectorAll('.bar i'));
var cur=st.cur||0;
function show(i){steps.forEach(function(s,j){s.hidden=j!==i});bars.forEach(function(b,j){b.classList.toggle('on',j<=i)});cur=i;st.cur=i;save();
  [].forEach.call(steps[i].querySelectorAll('.paint'),function(w){w.dispatchEvent(new Event('zcv-show'))});
  [].forEach.call(steps[i].querySelectorAll('[data-echo]'),function(e){e.textContent=st[e.dataset.echo]||'–'});updNext();}
function top(){window.scrollTo({top:document.querySelector('.bar').offsetTop-10,behavior:'smooth'})}
[].forEach.call(document.querySelectorAll('.ch'),function(box){
  var q=box.dataset.q,free=box.hasAttribute('data-free'),bs=[].slice.call(box.querySelectorAll('button'));
  function mark(v){bs.forEach(function(b){b.classList.remove('sel','ok','bad');
    if(free){if(b.dataset.v===v)b.classList.add('sel')}
    else{b.disabled=true;if(b.hasAttribute('data-ok'))b.classList.add('ok');else if(b.dataset.v===v)b.classList.add('bad')}});
    var fb=document.querySelector('[data-fb="'+q+'"]');if(fb)fb.hidden=false;}
  bs.forEach(function(b){b.addEventListener('click',function(){st[q]=b.dataset.v;save();mark(b.dataset.v);updNext()})});
  if(st[q])mark(st[q]);});
[].forEach.call(document.querySelectorAll('textarea[data-a]'),function(t){var k=t.dataset.a;if(st[k])t.value=st[k];t.addEventListener('input',function(){st[k]=t.value;save()})});
var who=document.getElementById('who');if(st.who)who.value=st.who;who.addEventListener('input',function(){st.who=who.value;save()});
var ob=[].slice.call(document.querySelectorAll('#ord button'));
function ordRender(){if(!ob.length)return;var p=st.ord||[];ob.forEach(function(b){var k=p.indexOf(b.dataset.i);var no=b.querySelector('.no');if(!no){no=document.createElement('span');no.className='no';b.insertBefore(no,b.firstChild)}
  no.textContent=k>=0?(k+1)+'.':'';b.classList.toggle('picked',k>=0);b.classList.remove('ok','bad');b.querySelector('.d').hidden=true;b.disabled=false});
  var fb=document.getElementById('ordfb');
  if(p.length===ob.length){var good=0;ob.forEach(function(b){var ok=String(p.indexOf(b.dataset.i))===b.dataset.i;if(ok)good++;b.classList.add(ok?'ok':'bad');b.querySelector('.d').hidden=false;b.disabled=true});
    if(fb)fb.hidden=false;st.ord_score=good+' ze '+ob.length+' správně';save();}else if(fb)fb.hidden=true;}
ob.forEach(function(b){b.addEventListener('click',function(){st.ord=st.ord||[];if(st.ord.indexOf(b.dataset.i)<0)st.ord.push(b.dataset.i);save();ordRender();updNext()})});
var rs=document.getElementById('ordreset');if(rs)rs.addEventListener('click',function(){st.ord=[];save();ordRender();updNext()});
ordRender();
[].forEach.call(document.querySelectorAll('.paint'),function(w){
  var key=w.dataset.key,pb=w.querySelector('.pb'),pl=w.querySelector('.pl'),bx=pb.getContext('2d'),lx=pl.getContext('2d');
  var PK=KEY+'-paint',col='#3a6ea5',rad=22,img=new Image(),ready=false;
  var tools=w.nextElementSibling.nextElementSibling;
  var cbs=[].slice.call(tools.querySelectorAll('.pcols button')),sbs=[].slice.call(tools.querySelectorAll('.psz button'));
  function setCol(h){col=h;cbs.forEach(function(b){b.classList.toggle('sel',b.dataset.hex===h)})}
  cbs.forEach(function(b){b.addEventListener('click',function(){setCol(b.dataset.hex)})});
  sbs.forEach(function(b){b.addEventListener('click',function(){rad=+b.dataset.r;sbs.forEach(function(x){x.classList.toggle('sel',x===b)})})});
  setCol(cbs[0].dataset.hex);
  w.addEventListener('zcv-show',function(){var f=w.dataset.from;if(f&&st[f]){var b=document.querySelector('[data-q="'+f+'"] [data-v="'+st[f]+'"]');if(b){var h=b.dataset.hex;var m=cbs.filter(function(c){return c.dataset.hex===h})[0];if(m)setCol(h)}}});
  img.crossOrigin='anonymous';
  img.onload=function(){pb.width=pl.width=img.naturalWidth;pb.height=pl.height=img.naturalHeight;bx.drawImage(img,0,0);ready=true;
    try{var d=localStorage.getItem(PK);if(d){var o=new Image();o.onload=function(){lx.drawImage(o,0,0)};o.src=d}}catch(e){}};
  img.onerror=function(){w.classList.add('noimg');pb.width=pl.width=960;pb.height=pl.height=640;bx.fillStyle='#fff';bx.fillRect(0,0,960,640);ready=true};
  img.src=w.dataset.src;
  function pos(e){var r=pl.getBoundingClientRect();return [(e.clientX-r.left)*pl.width/r.width,(e.clientY-r.top)*pl.height/r.height,pl.width/r.width]}
  function hexa(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
  function dab(x,y,s){var R=rad*s*(0.8+Math.random()*0.4);var g=lx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,hexa(col,0.07));g.addColorStop(0.7,hexa(col,0.05));g.addColorStop(1,hexa(col,0));lx.fillStyle=g;lx.beginPath();lx.arc(x,y,R,0,7);lx.fill()}
  var down=false,last=null;
  pl.addEventListener('pointerdown',function(e){if(!ready)return;down=true;pl.setPointerCapture(e.pointerId);last=pos(e);dab(last[0],last[1],last[2]);e.preventDefault()});
  pl.addEventListener('pointermove',function(e){if(!down)return;var p=pos(e);var dx=p[0]-last[0],dy=p[1]-last[1],d=Math.sqrt(dx*dx+dy*dy),step=Math.max(2,rad*p[2]/4),n=Math.ceil(d/step);
    for(var i=1;i<=n;i++)dab(last[0]+dx*i/n+(Math.random()-.5)*rad*p[2]*.3,last[1]+dy*i/n+(Math.random()-.5)*rad*p[2]*.3,p[2]);last=p;e.preventDefault()});
  function end(){if(!down)return;down=false;st[key]='namalováno (obrázek si autor/ka uložil/a do svého zařízení)';save();try{localStorage.setItem(PK,pl.toDataURL('image/png'))}catch(e){}}
  pl.addEventListener('pointerup',end);pl.addEventListener('pointercancel',end);
  tools.querySelector('[data-pclear]').addEventListener('click',function(){lx.clearRect(0,0,pl.width,pl.height);delete st[key];save();try{localStorage.removeItem(PK)}catch(e){}});
  tools.querySelector('[data-psave]').addEventListener('click',function(){var c=document.createElement('canvas');c.width=pb.width;c.height=pb.height;var x=c.getContext('2d');x.drawImage(pb,0,0);x.globalCompositeOperation='multiply';x.drawImage(pl,0,0);
    c.toBlob(function(bl){var fn='zastaveni-'+KEY.replace(/^zcv-|-v2$/g,'')+'.png';var f;try{f=new File([bl],fn,{type:'image/png'})}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:NAME}).catch(function(){})}
      else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000)}},'image/png')});
});
function updNext(){var n=steps[cur].querySelector('.next');if(!n)return;var r=n.dataset.req;var ok=!r||(r==='ord'?(st.ord||[]).length===ob.length:!!st[r]);n.disabled=!ok}
[].forEach.call(document.querySelectorAll('.next'),function(b){b.addEventListener('click',function(){if(cur<steps.length-1){show(cur+1);top()}})});
[].forEach.call(document.querySelectorAll('.back'),function(b){b.addEventListener('click',function(){if(cur>0){show(cur-1);top()}})});
function summary(){var L=['Cvičení: '+NAME];if(st.who)L.push('Jméno / třída: '+st.who);L.push('');
  LABELS.forEach(function(l){var k=l[0],v;if(l[2]==='order')v=st.ord_score||'–';else{v=st[k]||'–';if(l[2]==='choice'&&l[3])v+=(v===l[3]?' (správně)':' (správně: '+l[3]+')');}
    L.push(l[1]+': '+v)});return L.join('\n');}
document.getElementById('send').addEventListener('click',function(){var b=this;b.disabled=true;b.textContent='Odesílám…';
  var body=new URLSearchParams();body.append(E_CV,NAME);body.append(E_ODP,summary());
  fetch(FORM,{method:'POST',mode:'no-cors',body:body}).then(function(){document.getElementById('sent').hidden=false;b.textContent='Odesláno';st.sent=1;save()})
  .catch(function(){b.disabled=false;b.textContent='Zkusit odeslat znovu'});});
document.getElementById('mail').addEventListener('click',function(e){e.preventDefault();location.href='mailto:?subject='+encodeURIComponent('Moje odpovědi: '+NAME)+'&body='+encodeURIComponent(summary()+'\n\n'+location.href)});
document.getElementById('print').addEventListener('click',function(){var s=document.getElementById('sheet');s.innerHTML='';var h=document.createElement('h2');h.textContent=NAME;s.appendChild(h);
  summary().split('\n').forEach(function(l){var p=document.createElement('p');p.textContent=l;p.style.margin='4px 0';s.appendChild(p)});window.print()});
show(Math.min(cur,steps.length-1));
})();"""

def index():
    cards = "".join(f'<a class="card" href="{e["slug"]}.html"><b>{nb(e["title"])}</b><span>{nb(e["place"][1])}</span></a>' for e in EX)
    return f'''<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cvičení – Zastavení</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Archivo:wght@400;700&display=swap">
<style>{CSS}
.cards{{display:grid;gap:12px;margin:24px 0}}.card{{display:block;background:#fff;border:1px solid rgba(76,29,85,.2);padding:16px 18px;text-decoration:none}}.card b{{display:block;font-family:'Bricolage Grotesque',Arial,sans-serif;font-size:20px}}.card span{{font-size:14px;opacity:.8}}.card:hover{{border-color:var(--pl)}}</style></head>
<body><header><a href="{WEB}/mista/cviceni">Cvičení na webu</a><a href="{WEB}/zastaveni">Zastavení</a></header><main><h1>Cvičení k&nbsp;místům</h1>
<p class="lead">Interaktivní cvičení projektu Zastavení. Každé spojuje místo v&nbsp;Liberci, událost z&nbsp;dějin města a&nbsp;umělecké dílo. Nejvýš 5 otázek, asi 15 minut.</p>
<div class="cards">{cards}</div></main></body></html>
'''

if __name__ == "__main__":
    for ex in EX:
        open(os.path.join(HERE, ex["slug"] + ".html"), "w").write(page(ex))
    for ex in EXK:  # kreativní řada, zatím na zkoušku a mimo přehled
        open(os.path.join(HERE, ex["slug"] + ".html"), "w").write(page(ex))
    open(os.path.join(HERE, "index.html"), "w").write(index())
    print(len(EX), "cvičení +", len(EXK), "kreativní")
