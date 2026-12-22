# Kreativní řada cvičení (druhá řada vedle historických). Zatím jedno na zkoušku.
# Přístup inspirovaný knihou How to Art (Kate Bryan), převyprávěný vlastními slovy, nic z ní nepřebíráme:
# umění je pro každého a bez žargonu; dívat se pomalu a po svém; všímat si materiálu, techniky a stylu;
# brát vážně, co ve mně dílo vyvolá; zkusit něco vytvořit. Žádné správné odpovědi. Nejvýš 5 otázek.
from cviceni_data import IMG

TRI = ("Místo", "Dílo", "Ty")

EXK = [
 {"slug": "k-sloup", "tri": TRI,
  "title": "Dívej se po svém: barokní sloup v zahradě",
  "intro": "Kreativní cvičení. Žádné správné odpovědi a žádné letopočty k zapamatování. Jen ty, místo a socha.",
  "place": ("/mista/kostel-nalezeni-sv-krize", "Zahrada kostela Nalezení sv. Kříže"),
  "event": ("/mista/dejiny-umeni", "Mariánský sloup z dílny M. B. Brauna"),
  "work": (None, "Co uvidíš a ucítíš ty"),
  "steps": [
   {"k": "Dívej se pomalu", "h": "Jedna minuta", "fig": IMG["sloup"],
    "q": {"type": "text", "label": "Dívej se na sloup celou minutu a nic nečti. Čeho sis všiml(a) jako první a čeho až na konci minuty?", "short": "Co jsem viděl(a) první a co na konci"}},
   {"k": "Z čeho to je", "h": "Kámen pod rukama",
    "q": {"type": "choice", "label": "Sochy jsou z pískovce. Kdybys na ně mohl(a) sáhnout, jaké by podle tebe byly?", "short": "Jaký je kámen na dotek",
          "opts": ["Studené a drsné", "Teplé od slunce", "Hladké", "Křehké"],
          "fb": "Pískovec je poměrně měkký kámen a sochař ho tesal dlátem. Déšť a mráz ho za tři sta let pomalu obrušují, takže sochy dnes vypadají jinak než v roce 1720. I to patří k jejich příběhu."}},
   {"k": "Jak se tu cítíš", "h": "Co ve mně socha vyvolává",
    "q": {"type": "choice", "label": "Jak se cítíš, když stojíš pod sloupem?", "short": "Jak se cítím pod sloupem",
          "opts": ["Klidně", "Malý(á)", "Smutně", "Radostně", "Jinak"],
          "fb": "Tady není správná odpověď. Co cítíš, je tvoje a patří k dílu stejně jako kámen, ze kterého je."}},
   {"k": "Místo a socha", "h": "Proč zrovna tady",
    "src": "Sloup stál původně na rušném náměstí. V roce 1877 ho přestěhovali sem, do tiché zahrady u kostela.",
    "q": {"type": "text", "label": "Co má společného tohle místo a socha? Změnilo se na ní něco tím, že stojí tady, a ne uprostřed města?", "short": "Co má společného místo a socha"}},
   {"k": "Tvoř", "h": "Sloup bez postav",
    "q": {"type": "text", "label": "Nakresli sloup bez postav: jen tvary, čáry a barvy, které v tobě zůstaly. Pak svůj obraz pojmenuj a název napiš sem.", "short": "Název mého obrazu"},
    "misto": "Obejdi sloup dokola a podívej se na něj z každé strany. Odkud se ti líbí nejvíc?"},
  ]},
]
