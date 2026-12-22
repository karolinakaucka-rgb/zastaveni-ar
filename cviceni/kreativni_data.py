# Kreativní řada cvičení (druhá řada vedle historických). Zatím jedno na zkoušku.
# Přístup inspirovaný knihou How to Art (Kate Bryan), převyprávěný vlastními slovy, nic z ní nepřebíráme:
# umění je pro každého a bez žargonu; dívat se po svém; brát vážně, co ve mně místo a dílo vyvolá; tvořit.
# Pořadí (Karolina 22. 12.): dobová fotka + tři slova, barva, malování prstem do fotky, kousek historie, vzkaz. Nejvýš 5 otázek.
# Fotky jen s volnou licencí. Každé cvičení začíná jinak, historie přijde až potom.
# Stavební kameny prvních kroků (dají se libovolně skládat), návrh pořadí v NAVRH níže:
ZAVER = {"k": "Vzkaz", "h": "Vzkaz na závěr", "q": {"type": "text", "label": "Napiš vzkaz. Tomuto místu, nebo někomu, kdo sem přijde po tobě.", "short": "Můj vzkaz"}}
ZACATKY = {
 "slova": {"k": "Tři slova", "h": "Co tě napadne jako první?", "q": {"type": "text", "label": "Napiš tři slova, která tě napadnou jako první. Nepřemýšlej dlouho.", "short": "Tři první slova"}},
 "barva": {"k": "Barva", "h": "Jaká barva ti sedí?", "q": {"type": "color", "label": "Jaká barva k tomuto místu podle tebe nejvíc sedí?", "short": "Moje barva"}},
 "pisen": {"k": "Písnička", "h": "Co by tu hrálo?", "q": {"type": "text", "label": "Jaká písnička, kterou máš rád(a), by k tomuto místu hrála? Napiš název a proč.", "short": "Písnička pro toto místo"}},
 "hrdina": {"k": "Superhrdina", "h": "Kdo by to tu hlídal?", "q": {"type": "text", "label": "Vymysli superhrdinu nebo superhrdinku tohoto místa. Jak se jmenuje, jakou má schopnost a co tu chrání?", "short": "Superhrdina místa"}},
 "ticho": {"k": "Ticho", "h": "Minuta ticha", "q": {"type": "text", "label": "Postav se na chvíli potichu. Co slyšíš? Napiš jednu větu.", "short": "Co slyším"}},
}
# Návrh (ke schválení): místo → čím začíná. U míst šoa a odsunu tišší začátek, žádný superhrdina.
NAVRH = {"radnice-namesti-benese": "slova", "kostel-nalezeni-sv-krize": "barva", "vystaviste": "pisen",
         "jested": "hrdina", "soukenne-namesti": "hrdina", "textilana": "pisen", "masarykova-trida": "slova",
         "stavba-smireni": "ticho", "pamatnik-obetem-soa": "ticho", "sberny-tabor-husova": "ticho"}

U0 = "https://upload.wikimedia.org/wikipedia/commons/"  # originál má jen 690 px
RADNICE_1893 = (U0 + "9/94/Reichenberg-altes-neues-Rathaus_Liberec-nova-stara-radnice_1893.jpg",
                "Stará a nová radnice v Liberci, 1893",
                "Stará a nová radnice, 1893. Autor podle Wikimedia Commons Franz Neumann, volné dílo.")

BARVY = [("Švestková", "#6b2d74"), ("Nebeská modrá", "#4f8fd1"), ("Lesní zelená", "#2f7a4b"), ("Slunečná žlutá", "#f0c419"),
         ("Cihlová", "#c4553a"), ("Růžová", "#e58bb0"), ("Šedá jako kámen", "#8d8f93"), ("Půlnoční", "#1f2a5a")]

EXK = [
 {"slug": "k-radnice", "tri": ("Místo", "Dílo", "Ty"), "kind": "Kreativní cvičení",
  "title": "Namaluj si náměstí: radnice v roce 1893",
  "intro": "Kreativní cvičení. Žádné správné odpovědi, jen ty, místo a stará fotografie. Na konci se dozvíš, co na ní vidíš.",
  "place": ("/mista/radnice-namesti-benese", "Náměstí Dr. E. Beneše"),
  "event": (None, "Dobová fotografie radnice, 1893"),
  "work": (None, "Tvoje slova, barva, malba a vzkaz"),
  "foot": "Kreativní cvičení projektu <a href=\"https://www.karolinaskalova.art/zastaveni\">Zastavení</a> (Liberec). Inspirováno přístupem knihy How to Art (Kate Bryan): umění je pro každého a dívat se můžeš po svém.",
  "steps": [
   {"k": "Tři slova", "h": "Co tě napadne jako první?", "fig": RADNICE_1893,
    "q": {"type": "text", "label": "Podívej se na fotografii a napiš tři slova, která tě napadnou jako první. Nepřemýšlej dlouho.", "short": "Tři první slova"}},
   {"k": "Barva", "h": "Jaká barva ti sedí?",
    "q": {"type": "color", "label": "Fotka je černobílá. Jaká barva k tomuto místu podle tebe nejvíc sedí?", "short": "Moje barva", "colors": BARVY,
          "fb": "Tvoje barva bude v dalším kroku připravená na štětci."}},
   {"k": "Maluj", "h": "Vybarvi si fotku",
    "q": {"type": "paint", "label": "Maluj prstem přímo do fotografie, jako akvarelem. Vybarvi, co chceš: nebe, střechy, lidi, nebo jen náladu.", "short": "Malba",
          "img": RADNICE_1893, "colors": BARVY, "from": "q2"}},
   {"k": "Z historie", "h": "Co na fotce vidíš",
    "src": "Menší budova s věží je stará renesanční radnice. Stála uprostřed náměstí od roku 1603 a sloužila městu skoro tři sta let. Za ní se tyčí nová radnice, kterou navrhl vídeňský architekt Franz Neumann. Bohaté textilní město chtělo velkou a slavnostní budovu.",
    "q": {"type": "choice", "label": "Co se se starou radnicí stalo?", "short": "Co se stalo se starou radnicí",
          "opts": ["Zbořili ji", "Stojí dodnes", "Přestěhovali ji jinam", "Shořela"], "ok": "Zbořili ji",
          "fb": "Starou radnici zbořili v roce 1894, když se úřady přestěhovaly do nové. Na fotografii je tedy krátká chvíle, kdy stály obě vedle sebe. Její půdorys je dodnes vyznačený v dlažbě náměstí."}},
   {"k": "Vzkaz", "h": "Vzkaz na závěr",
    "q": {"type": "text", "label": "Napiš vzkaz. Tomuto místu, nebo někomu, kdo sem přijde po tobě.", "short": "Můj vzkaz"},
    "misto": "Najdi v dlažbě náměstí obrys staré radnice a postav se doprostřed. Co se změnilo a co zůstalo stejné?"},
  ]},
]
