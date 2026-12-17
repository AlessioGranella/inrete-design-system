import type { CSSProperties } from 'react';
import { TRACCIATI, VIEWBOX, VIEWBOX_SENZA_PAYOFF, VIEWBOX_MONOGRAMMA } from '../marchio';

/**
 * Logo Inrete. Il logotipo non si ricompone mai con un font: si usa questo
 * componente o i file in public/brand/loghi/.
 *
 * versione: positivo (● rosso + grafite) · bianco (● sito, fondi scuri e foto)
 *           negativo (○ «in» rosso, «rete» bianco) · nero (○ monocromia)
 * payoff:   false solo sotto la dimensione minima (○, in attesa del file ufficiale).
 */
export type VersioneLogo = 'positivo' | 'bianco' | 'negativo' | 'nero';
const COLORI: Record<VersioneLogo, [string, string]> = {
  positivo: ['var(--ir-rosso)', 'var(--ir-grafite)'],
  bianco: ['#FFFFFF', '#FFFFFF'],
  negativo: ['var(--ir-rosso)', '#FFFFFF'],
  nero: ['#000000', '#000000'],
};

export function Logo({ versione = 'positivo', altezza, larghezza = 200, payoff = true, style }:
  { versione?: VersioneLogo; altezza?: number; larghezza?: number; payoff?: boolean; style?: CSSProperties }) {
  const [rosso, grigio] = COLORI[versione];
  const vb = payoff ? VIEWBOX : VIEWBOX_SENZA_PAYOFF;
  const [, , w, h] = vb.split(' ').map(Number);
  const dim = altezza ? { height: altezza, width: (altezza * w) / h } : { width: larghezza, height: (larghezza * h) / w };
  return (
    <svg viewBox={vb} {...dim} style={{ display: 'block', ...style }} role="img" aria-label="Inrete — Relazioni Istituzionali e Comunicazione">
      {TRACCIATI.in.map((d, i) => <path key={'i' + i} d={d} fill={rosso} />)}
      {TRACCIATI.rete.map((d, i) => <path key={'r' + i} d={d} fill={grigio} />)}
      {payoff && TRACCIATI.payoff.map((d, i) => <path key={'p' + i} d={d} fill={grigio} />)}
    </svg>
  );
}

/** ● Monogramma «in»: centro dell'infografica servizi, favicon. Non sostituisce il logo. */
export function Monogramma({ dimensione = 48, colore = 'var(--ir-rosso)' }: { dimensione?: number; colore?: string }) {
  return (
    <svg viewBox={VIEWBOX_MONOGRAMMA} width={dimensione * 1.2} height={dimensione} role="img" aria-label="in">
      {TRACCIATI.in.map((d, i) => <path key={i} d={d} fill={colore} />)}
    </svg>
  );
}
