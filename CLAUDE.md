# Istruzioni per Claude Code — Inrete Design System

Design system di **Inrete** (società del gruppo OpenEconomics). È il brand di Inrete: **non applicare le regole OE**
(niente Bluette/Lime, Hedvig, Atkinson). Manuale: `../DESIGN.md`. Brandbook: `../Brandbook/` (build.py).
● rilevato (company profile 2025 + in-rete.net) · ◆ deciso con Alessio · ○ derivato.

## Fonte di verità
- Token: `src/styles/colors_and_type.css` (prefisso `--ir-*`). Specchio in `src/tokens.ts`: allinearli a mano.
- Marchio: `src/marchio.ts`, generato da `scripts/marchio.py` a partire da `public/brand/loghi/inrete-logo.svg`.
- Componenti: `src/styles/components.css` (prefisso `ir-`) + `src/components/`.
- Docs: `src/docs/` (solo italiano). Font da `@fontsource`.

## Regole non negoziabili
1. Un solo rosso: **#E40427** = C0 M100 Y85 K0 (dal logo originale .ai, ◆ 17/12/2026). Grafite #4A4949 = K85. Mai #E4172A, #E40927, #FF0000.
   Neutri: solo grigio etichetta #434343 e grigio filetto #DDDDDD. Niente sotto-brand (Inrete Digital, Inwork) nel sistema.
2. Montserrat 800 solo display (numeri, filigrane, copertine). Titoli e testi in Roboto.
3. Spigoli vivi, niente ombre né sfumature.
4. Il logo non si ricompone con un font: `<Logo />` o SVG.
5. Colori delle aree di servizio solo per distinguere le aree.
6. Nei componenti solo token semantici, mai esadecimali.
7. Le regole ○ vanno presentate come proposte, non come regole di Inrete.

## Gotcha
- Se cambia un colore: aggiornare insieme `colors_and_type.css`, `tokens.ts`, `../DESIGN.md` e `RED` in `../Brandbook/build.py`
  (rigenera brandbook e SVG), poi ricopiare gli SVG in `public/brand/loghi/` e `npm run marchio`.
- Logo: fonte = `../Brandbook/assets/inrete nuovo logo.ai` (CMYK). build.py ne estrae i tracciati con pdftocairo.
  CMYK → sRGB: Coated FOGRA39, colorimetrico relativo + compensazione del punto nero (come Illustrator).
- Path degli asset sempre via `asset()` (`src/asset.ts`).
- Le vecchie icone raster del PDF (sedi, social) sono fuori dal DS. Set di icone: `python3 scripts/icone.py` rigenera SVG/PNG/ZIP e `src/icone.ts` (mai a mano).
