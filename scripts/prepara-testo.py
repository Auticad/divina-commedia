"""Costruisce frontend/public/testo/*.json, il testo dei 100 canti.

Base: edizione digitale del Project Gutenberg, nella copia di github.com/asperti/Dante.
Controllo: testo di Wikisource, nella copia di github.com/fabiovalse/Divina-Commedia-Visualization.
Le due fonti differiscono in 41 versi su 14.233: CORREZIONI elenca quelli in cui la base aveva un refuso
o una parola troncata; negli altri si tiene la lezione della base.

Uso: python scripts/prepara-testo.py <cartella asperti/Dante> <cartella Divina-Commedia-Visualization>
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

ATTESI = {"inferno": (34, 4720), "purgatorio": (33, 4755), "paradiso": (33, 4758)}
CORREZIONI = {
    ("inferno", 4, 47): "comincia’ io per volere esser certo",
    ("inferno", 7, 63): "per che l’umana gente si rabuffa;",
    ("inferno", 16, 9): "essere alcun di nostra terra prava».",
    ("inferno", 20, 38): "perché volse veder troppo davante,",
    ("inferno", 24, 129): "ch’io ’l vidi omo di sangue e di crucci».",
    ("inferno", 25, 94): "Taccia Lucano omai là dov’ e’ tocca",
    ("inferno", 28, 76): "E fa sapere a’ due miglior da Fano,",
    ("inferno", 33, 9): "parlare e lagrimar vedrai insieme.",
    ("purgatorio", 11, 127): "E io: «Se quello spirito ch’attende,",
    ("purgatorio", 26, 99): "rime d’amor usar dolci e leggiadre;",
    ("purgatorio", 27, 79): "tacite a l’ombra, mentre che ’l sol ferve,",
    ("purgatorio", 30, 4): "e che faceva lì ciascuno accorto",
    ("purgatorio", 30, 141): "li preghi miei, piangendo, furon porti.",
    ("purgatorio", 33, 65): "per singular cagione essere eccelsa",
    ("paradiso", 23, 108): "più la spera supprema perché lì entre».",
    ("paradiso", 26, 115): "Or, figliuol mio, non il gustar del legno",
}


def romano(s):
    v = {"I": 1, "V": 5, "X": 10, "L": 50}
    return sum(-v[a] if b in v and v[b] > v[a] else v[a] for a, b in zip(s, s[1:] + " "))


def base(cartella, cantica):
    canti = []
    for riga in (cartella / f"{cantica}.txt").read_text(encoding="utf-8-sig").splitlines():
        r = riga.strip()
        m = re.match(r"^(?:Inferno|Purgatorio|Paradiso)\s*•\s*Canto\s+([IVXL]+)$", r)
        if m:
            canti.append([])
            assert romano(m[1]) == len(canti), r
        elif r:
            # una virgoletta di chiusura a inizio parola è un refuso della copia digitale
            canti[-1].append(re.sub(r"(^|\s)”(?=\w)", r"\1“", re.sub(r"\s+", " ", r)))
    return canti


def controllo(cartella):
    dati = json.loads((cartella / "divina_commedia.json").read_text(encoding="utf-8"))
    return {v["name"].lower(): [[x["text"] for t in c["children"] for x in t["children"]] for c in v["children"]]
            for v in dati["children"]}


def norma(s):
    s = unicodedata.normalize("NFD", re.sub(r"<[^>]+>|[{}]", "", s).lower())
    return re.sub(r"[^a-z]", "", s)


def main(a, b):
    altra = controllo(b)
    uscita = Path(__file__).resolve().parent.parent / "frontend/public/testo"
    uscita.mkdir(parents=True, exist_ok=True)
    diversi = 0
    for cantica, (n_canti, n_versi) in ATTESI.items():
        canti = base(a, cantica)
        for (c, canto, verso), testo in CORREZIONI.items():
            if c == cantica:
                canti[canto - 1][verso - 1] = testo
        assert len(canti) == n_canti and sum(map(len, canti)) == n_versi, cantica
        for i, (x, y) in enumerate(zip(canti, altra[cantica], strict=True), 1):
            assert len(x) == len(y), (cantica, i)
            assert len(x) % 3 == 1, (cantica, i)
            diversi += sum(norma(p) != norma(q) for p, q in zip(x, y))
        (uscita / f"{cantica}.json").write_text(json.dumps(canti, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"14233 versi scritti, {len(CORREZIONI)} corretti, {diversi} lezioni diverse conservate")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
