"""Set di icone base Inrete (◆ 18/12/2026), nello stile delle icone delle sedi (Duomo, Colosseo).

Regole: griglia 64 × 64, area utile 6–58, solo contorno, tratto 2,5 costante, estremità tronche,
angoli vivi (miter), archi a tutto sesto come finestre e cupole. Un solo colore: rosso #E40427.

Uscite in public/brand/icone/:
  svg/inrete-icona-<nome>.svg   (tratto vettoriale, modificabile)
  png/inrete-icona-<nome>.png   (512 × 512, fondo trasparente)
  inrete-icone.zip              (tutto il set)
e src/icone.ts (elenco per la documentazione).

Uso: python3 scripts/icone.py
"""
import math
import zipfile
from pathlib import Path

import fitz  # PyMuPDF, per il PNG

ROSSO = "#E40427"
TRATTO = 2.5
PNG = 512
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/brand/icone"


def rete():
    """Sette nodi esagonali (eco dell'Atomium e del nome): linee che si fermano sul bordo dei cerchi."""
    c, R, r = (32, 32), 20, 5.5
    nodi = [c] + [(32 + R * math.cos(math.radians(a)), 32 + R * math.sin(math.radians(a))) for a in range(-90, 270, 60)]
    archi = [(0, i) for i in range(1, 7)] + [(i, i % 6 + 1) for i in range(1, 7)]
    d = []
    for a, b in archi:
        (x1, y1), (x2, y2) = nodi[a], nodi[b]
        L = math.hypot(x2 - x1, y2 - y1)
        ux, uy = (x2 - x1) / L, (y2 - y1) / L
        d.append(f"M{x1 + ux * r:.2f} {y1 + uy * r:.2f} L{x2 - ux * r:.2f} {y2 - uy * r:.2f}")
    cerchi = "".join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}"/>' for x, y in nodi)
    return f'<path d="{" ".join(d)}"/>{cerchi}'


def globo():
    y1, y2 = 20, 44
    dx = math.sqrt(24 ** 2 - 12 ** 2)
    return (f'<circle cx="32" cy="32" r="24"/><ellipse cx="32" cy="32" rx="10" ry="24"/>'
            f'<path d="M8 32 H56 M{32 - dx:.2f} {y1} H{32 + dx:.2f} M{32 - dx:.2f} {y2} H{32 + dx:.2f}"/>')


def atomium():
    """Cubo visto sullo spigolo (nove sfere ridotte a sette, come nel company profile) su tre gambe."""
    c, R, r = (32, 27), 17, 5.5
    pt = {"c": c}
    for k, a in zip(["t", "ur", "lr", "b", "ll", "ul"], range(-90, 270, 60)):
        pt[k] = (c[0] + R * math.cos(math.radians(a)), c[1] + R * math.sin(math.radians(a)))
    archi = [("t", "ur"), ("ur", "lr"), ("lr", "b"), ("b", "ll"), ("ll", "ul"), ("ul", "t"), ("c", "t"), ("c", "ll"), ("c", "lr")]
    d = []
    for a, b in archi:
        (x1, y1), (x2, y2) = pt[a], pt[b]
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L
        d.append(f"M{x1 + ux * r:.2f} {y1 + uy * r:.2f} L{x2 - ux * r:.2f} {y2 - uy * r:.2f}")
    (xl, yl), (xr, yr), (xb, yb) = pt["ll"], pt["lr"], pt["b"]
    d += [f"M{xl - 2:.2f} {yl + r - .3:.2f} L{xl - 6:.2f} 56", f"M{xr + 2:.2f} {yr + r - .3:.2f} L{xr + 6:.2f} 56",
          f"M{xb:.2f} {yb + r:.2f} V56", "M6 56.5 H58"]
    cerchi = "".join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}"/>' for x, y in pt.values())
    return f'<path d="{" ".join(d)}"/>{cerchi}'


# Sedi: rifacimento a tratto delle vecchie icone raster del company profile
SEDI = [
    ("duomo-milano", "Milano · Duomo", '<path d="M6 57 H58 M8 53 H56 M10 53 V16 M14 53 V22 M54 53 V16 M50 53 V22 M14 30 L22 22 M50 30 L42 22 M22 53 V6 M26 53 V10 M42 53 V6 M38 53 V10 M26 22 L32 15 L38 22 M14 41 H22 M26 41 H38 M42 41 H50 M29 35 V30 A3 3 0 0 1 35 30 V35 Z M15 35 V30 A3 3 0 0 1 21 30 V35 Z M43 35 V30 A3 3 0 0 1 49 30 V35 Z M29 53 V47 A3 3 0 0 1 35 47 V53 M15 53 V48 A3 3 0 0 1 21 48 V53 M43 53 V48 A3 3 0 0 1 49 48 V53"/>'),
    ("colosseo-roma", "Roma · Colosseo", '<path d="M6 56 H58 M10 56 V20 Q20 12 36 10 L41 32 Q50 32 56 34 V56 M10 30 Q22 25 38.6 22 M10 42 Q32 36 56 42 M14 38 V35 A2.5 2.5 0 0 1 19 35 V38 M22 37 V34 A2.5 2.5 0 0 1 27 34 V37 M30 36 V33 A2.5 2.5 0 0 1 35 33 V36 M45 40 V38 A2.5 2.5 0 0 1 50 38 V40 M14 56 V50 A2.5 2.5 0 0 1 19 50 V56 M22 56 V49 A2.5 2.5 0 0 1 27 49 V56 M30 56 V49 A2.5 2.5 0 0 1 35 49 V56 M38 56 V49 A2.5 2.5 0 0 1 43 49 V56 M46 56 V50 A2.5 2.5 0 0 1 51 50 V56"/>'),
    ("atomium-bruxelles", "Bruxelles · Atomium", atomium()),
]

# Social: cerchio a tratto, segno a tratto (Twitter oggi è X)
SOCIAL = [
    ("facebook", "Facebook", '<circle cx="32" cy="32" r="25"/><path d="M39 19 H34 A5 5 0 0 0 29 24 V56.8 M22 32 H38"/>'),
    ("x", "X (ex Twitter)", '<circle cx="32" cy="32" r="25"/><path d="M20 19 H27 L44 45 H37 Z M43 19 L21 45"/>'),
    ("linkedin", "LinkedIn", '<circle cx="32" cy="32" r="25"/><path d="M22 29 V44 M22 21 V25 M30 44 V29 M30 35 A6 6 0 0 1 42 35 V44"/>'),
]

# nome file, etichetta, corpo SVG (coordinate su 64)
BASE = [
    ("istituzione", "Istituzione", '<path d="M8 22 L32 10 L56 22 Z M12 27 H52 M16 31 V47 M26 31 V47 M38 31 V47 M48 31 V47 M10 51 H54 M6 56 H58"/>'),
    ("parlamento", "Parlamento", '<path d="M32 6 V12 M14 30 A18 18 0 0 1 50 30 M10 31 H54 M15 35 V48 M24 35 V48 M32 35 V48 M40 35 V48 M49 35 V48 M10 52 H54 M6 57 H58"/>'),
    ("sede", "Sede", '<path d="M12 56 V8 H40 V56 M40 22 H54 V56 M6 56 H58 M18 20 V16 A3 3 0 0 1 24 16 V20 M28 20 V16 A3 3 0 0 1 34 16 V20 M18 32 V28 A3 3 0 0 1 24 28 V32 M28 32 V28 A3 3 0 0 1 34 28 V32 M46 32 V28 M46 42 V38 M22 56 V46 A4 4 0 0 1 30 46 V56"/>'),
    ("legge", "Legge", '<g transform="rotate(45 24 32)"><path d="M12 26 H36 V38 H12 Z M18 26 V38 M30 26 V38 M24 26 V3"/></g><path d="M6 56 H46 M10 56 V50 H40 V56"/>'),
    ("documento", "Documento", '<path d="M16 6 H40 L50 16 V58 H16 Z M40 6 V16 H50 M22 26 H44 M22 34 H44 M22 42 H44 M22 50 H34"/>'),
    ("calendario", "Calendario", '<path d="M8 12 H56 V56 H8 Z M8 24 H56 M20 6 V16 M44 6 V16"/><path d="M16 31 h6 v6 h-6 Z M29 31 h6 v6 h-6 Z M42 31 h6 v6 h-6 Z M16 43 h6 v6 h-6 Z M29 43 h6 v6 h-6 Z"/>'),
    ("persona", "Persona", '<circle cx="32" cy="20" r="10"/><path d="M14 56 V50 A18 16 0 0 1 50 50 V56 Z"/>'),
    ("persone", "Persone", '<circle cx="32" cy="22" r="8"/><path d="M19 56 V50 A13 13 0 0 1 45 50 V56 Z"/><circle cx="13" cy="27" r="5.5"/><circle cx="51" cy="27" r="5.5"/><path d="M5 50 V47 A8 8 0 0 1 18 41 M59 50 V47 A8 8 0 0 0 46 41"/>'),
    ("microfono", "Microfono", '<path d="M24 14 A8 8 0 0 1 40 14 V30 A8 8 0 0 1 24 30 Z M24 18 H40 M24 24 H40 M16 28 A16 16 0 0 0 48 28 M32 44 V54 M22 56 H42"/>'),
    ("megafono", "Megafono", '<path d="M8 26 H18 L46 12 V52 L18 38 H8 Z M18 26 V38 M13 38 L17 54 H25 L21 38 M52 26 V38 M55 18 L60 14 M55 46 L60 50"/>'),
    ("dialogo", "Dialogo", '<path d="M6 10 H46 V36 H22 L12 45 V36 H6 Z M14 19 H38 M14 27 H30 M50 22 H58 V46 H52 V54 L43 46 H28 V40"/>'),
    ("evento", "Evento", '<path d="M6 10 H58 M10 10 V40 H54 V10 M32 40 V47 M22 58 L32 47 L42 58 M18 32 L27 24 L35 30 L46 18"/>'),
    ("giornale", "Media", '<path d="M10 10 H48 V54 H16 A6 6 0 0 1 10 48 Z M48 22 H56 V48 A6 6 0 0 1 50 54 M16 18 H42 V30 H16 Z M16 38 H42 M16 46 H42"/>'),
    ("schermo", "Digitale", '<path d="M6 10 H58 V44 H6 Z M24 55 H40 M32 44 V55 M6 38 H58"/>'),
    ("video", "Video", '<path d="M6 12 H58 V52 H6 Z M27 23 L41 32 L27 41 Z"/>'),
    ("mail", "Mail", '<path d="M6 14 H58 V50 H6 Z M6 14 L32 36 L58 14 M6 50 L26 31 M58 50 L38 31"/>'),
    ("telefono", "Telefono", '<path d="M18 6 H46 V58 H18 Z M18 14 H46 M18 48 H46 M29 53 H35"/>'),
    ("posizione", "Posizione", '<path d="M32 58 L18 38 A16 16 0 1 1 46 38 Z"/><circle cx="32" cy="26" r="6"/>'),
    ("globo", "Europa e mondo", globo()),
    ("rete", "Rete", rete()),
    ("grafico", "Dati", '<path d="M8 6 V56 H58 M15 56 V36 H23 V56 M29 56 V24 H37 V56 M43 56 V12 H51 V56"/>'),
    ("ricerca", "Monitoraggio", '<circle cx="27" cy="27" r="17"/><path d="M39 39 L57 57 M19 27 A8 8 0 0 1 27 19"/>'),
    ("obiettivo", "Obiettivo", '<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="6"/>'),
    ("idea", "Idea", '<path d="M24 44 V39 C18 35 14 30 14 22 A18 18 0 0 1 50 22 C50 30 46 35 40 39 V44 Z M24 50 H40 M27 56 H37 M32 44 V30 M27 30 H37"/>'),
    ("orologio", "Tempo", '<circle cx="32" cy="32" r="24"/><path d="M32 16 V32 L43 39"/>'),
    ("salute", "Salute", '<path d="M24 8 H40 V24 H56 V40 H40 V56 H24 V40 H8 V24 H24 Z"/>'),
    ("bandiera", "Traguardo", '<path d="M14 58 V6 M14 10 H50 L42 20 L50 30 H14"/>'),
    ("conferma", "Conferma", '<path d="M12 32 L26 46 L52 18"/>'),
    ("freccia", "Freccia", '<path d="M8 32 H54 M40 18 L54 32 L40 46"/>'),
    ("scarica", "Scarica", '<path d="M32 8 V40 M20 28 L32 40 L44 28 M10 46 V56 H54 V46"/>'),
]

ICONE = [(n, e, c, "Sedi") for n, e, c in SEDI] + [(n, e, c, "Social") for n, e, c in SOCIAL] + [(n, e, c, "Base") for n, e, c in BASE]


def svg(corpo: str, colore: str = ROSSO) -> str:
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" '
            f'stroke="{colore}" stroke-width="{TRATTO}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10">'
            f'{corpo}</svg>\n')


def main():
    (OUT / "svg").mkdir(parents=True, exist_ok=True)
    (OUT / "png").mkdir(parents=True, exist_ok=True)
    zip_path = OUT / "inrete-icone.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for nome, _, corpo, _g in ICONE:
            base = f"inrete-icona-{nome}"
            s = svg(corpo)
            p_svg = OUT / "svg" / f"{base}.svg"
            p_svg.write_text(s)
            doc = fitz.open(stream=s.encode(), filetype="svg")
            pix = doc[0].get_pixmap(matrix=fitz.Matrix(PNG / 64, PNG / 64), alpha=True)
            p_png = OUT / "png" / f"{base}.png"
            pix.save(p_png)
            z.write(p_svg, f"svg/{base}.svg")
            z.write(p_png, f"png/{base}.png")
    righe = ",\n".join(f"  {{ nome: '{n}', etichetta: '{e}', gruppo: '{g}', corpo: '{c}' }}" for n, e, c, g in ICONE)
    (ROOT / "src/icone.ts").write_text(
        "// Generato da scripts/icone.py: non modificare a mano.\n"
        f"export const TRATTO_ICONE = {TRATTO};\n"
        "export const ICONE: { nome: string; etichetta: string; gruppo: 'Sedi' | 'Social' | 'Base'; corpo: string }[] = [\n" + righe + ",\n];\n")
    print(f"{len(ICONE)} icone → {OUT}")


if __name__ == "__main__":
    main()
