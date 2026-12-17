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
1. Un solo rosso: **#E4172A** (rosso del logo, ◆ 17/12/2026). Mai #E40927, #E40428, #FF0000.
2. Montserrat 800 solo display (numeri, filigrane, copertine). Titoli e testi in Roboto. Poppins solo Inrete Digital.
3. Spigoli vivi, niente ombre né sfumature.
4. Il logo non si ricompone con un font: `<Logo />` o SVG.
5. Colori delle aree di servizio solo per distinguere le aree.
6. Nei componenti solo token semantici, mai esadecimali.
7. Le regole ○ vanno presentate come proposte, non come regole di Inrete.

## Gotcha
- Se cambia un colore: aggiornare insieme `colors_and_type.css`, `tokens.ts`, `../DESIGN.md` e `RED` in `../Brandbook/build.py`
  (rigenera brandbook e SVG), poi ricopiare gli SVG in `public/brand/loghi/` e `npm run marchio`.
- Il logo SVG è una ricostruzione dal PNG del sito: quando arriva l'originale, sostituirlo e rilanciare `npm run marchio`.
- Path degli asset sempre via `asset()` (`src/asset.ts`).
- Icone delle sedi solo raster (dal PDF).
