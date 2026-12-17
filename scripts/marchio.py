"""Genera src/marchio.ts dai tracciati del logo (public/brand/loghi/inrete-logo.svg).
I primi 3 tracciati sono «in» (rosso), gli altri «rete» + payoff (grigio).
L'SVG è generato da ../Brandbook/build.py a partire dal logo originale
(Brandbook/assets/inrete nuovo logo.ai): dopo ogni build ricopiarlo e rilanciare `npm run marchio`."""
from pathlib import Path
import re, json
ROOT = Path(__file__).resolve().parents[1]
svg = (ROOT / "public/brand/loghi/inrete-logo.svg").read_text()
vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
paths = re.findall(r'<path[^>]*\sd="([^"]+)"', svg)
# separa il payoff (sotto y=52) dal nome
def miny(d): return min(float(y) for y in re.findall(r'[\d.]+\s+([\d.]+)', d)) if re.findall(r'[\d.]+\s+([\d.]+)', d) else 0
nome_in, rest = paths[:3], paths[3:]
rete = [p for p in rest if miny(p) < 52]
payoff = [p for p in rest if miny(p) >= 52]
out = f"""// Generato da scripts/marchio.py — non modificare a mano.
export const VIEWBOX = {json.dumps(vb)};
export const VIEWBOX_SENZA_PAYOFF = "9 8 148 42";
export const VIEWBOX_MONOGRAMMA = "10 9 48 40";
export const TRACCIATI = {{
  in: {json.dumps(nome_in)},
  rete: {json.dumps(rete)},
  payoff: {json.dumps(payoff)},
}} as const;
"""
(ROOT / "src/marchio.ts").write_text(out)
print("in", len(nome_in), "rete", len(rete), "payoff", len(payoff))
