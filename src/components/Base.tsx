import type { ReactNode, CSSProperties } from 'react';

/** ● Mezzo anello rosso/grigio in testa alle sezioni. */
export function Anello({ className = 'ir-anello' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-grigio-filigrana)" strokeWidth="7.5" />
      <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-rosso)" strokeWidth="7.5" strokeDasharray="46 200" transform="rotate(75 25 25)" />
    </svg>
  );
}

/** ● Anello + etichetta di sezione (Roboto Bold 15, maiuscolo, #434343). */
export function TestaSezione({ children }: { children: ReactNode }) {
  return <div className="ir-sezione-head"><Anello /><span className="ir-label">{children}</span></div>;
}

/** ● Parola in filigrana: Montserrat 800 grigio, a destra, esce dal bordo. Va a capo con il trattino. */
export function Filigrana({ children, divisorio = false }: { children: ReactNode; divisorio?: boolean }) {
  return <div className={`ir-filigrana${divisorio ? ' ir-filigrana--divisorio' : ''}`} aria-hidden="true">{children}</div>;
}

/** ● Titolo di sezione con filetto nero 150 × 3 a sinistra. */
export function TitoloSezione({ children, chiaro = false, as: Tag = 'h2' }: { children: ReactNode; chiaro?: boolean; as?: 'h1' | 'h2' | 'h3' }) {
  return <Tag className={`ir-h2 ir-titolo-sezione${chiaro ? ' ir-titolo-sezione--chiaro' : ''}`}>{children}</Tag>;
}

/** ● «Scopri di più»: Roboto Bold rosso con sottolineatura spessa. */
export function LinkAzione({ href = '#', children = 'Scopri di più', chiaro = false, sinistra = false }:
  { href?: string; children?: ReactNode; chiaro?: boolean; sinistra?: boolean }) {
  return <a href={href} className={`ir-link-azione${chiaro ? ' ir-link-azione--chiaro' : ''}${sinistra ? ' ir-link-azione--sinistra' : ''}`}>{children}</a>;
}

/** ○ Pulsante pieno (moduli, CTA principale). Uno per vista. */
export function Pulsante({ children, contorno = false, href, onClick }:
  { children: ReactNode; contorno?: boolean; href?: string; onClick?: () => void }) {
  const cls = `ir-pulsante${contorno ? ' ir-pulsante--contorno' : ''}`;
  return href ? <a className={cls} href={href}>{children}</a> : <button type="button" className={cls} onClick={onClick}>{children}</button>;
}

const Freccia = () => (
  <svg className="ir-card__freccia" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 13h21M14 4l9 9-9 9" />
  </svg>
);

/** ● Card servizio: bordo 1 px, filetto rosso 3 px in basso, numero e freccia. */
export function CardServizio({ numero, titolo, testo, href = '#' }: { numero: number; titolo: ReactNode; testo?: ReactNode; href?: string }) {
  return (
    <a className="ir-card" href={href}>
      <span className="ir-card__num">{numero}</span>
      <span className="ir-card__titolo">{titolo}</span>
      {testo && <span className="ir-card__testo">{testo}</span>}
      <Freccia />
    </a>
  );
}

/** ● Numero chiave. Nel valore, la parte in <em> va in rosso (es. «100<em>+</em>»). */
export function Dato({ valore, etichetta, etichettaRossa = false }: { valore: ReactNode; etichetta: ReactNode; etichettaRossa?: boolean }) {
  return (
    <div className="ir-dato">
      <div className="ir-dato__valore">{valore}</div>
      <div className={`ir-dato__etichetta${etichettaRossa ? ' ir-dato__etichetta--rosso' : ''}`}>{etichetta}</div>
    </div>
  );
}

/** ● Citazione: corsivo maiuscolo con filetto rosso. */
export function Citazione({ children }: { children: ReactNode }) {
  return <blockquote className="ir-citazione">{children}</blockquote>;
}

/** ● Box rosso con elenco di servizi. */
export function BoxRosso({ voci }: { voci: string[] }) {
  return <div className="ir-box-rosso"><ul>{voci.map(v => <li key={v}>{v}</li>)}</ul></div>;
}

/** ● Elenco a quadratini pieni. */
export function Elenco({ voci, rosso = false }: { voci: ReactNode[]; rosso?: boolean }) {
  return <ul className={`ir-elenco${rosso ? ' ir-elenco--rosso' : ''}`}>{voci.map((v, i) => <li key={i}>{v}</li>)}</ul>;
}

export type FondoFascia = 'bianca' | 'grigia' | 'scura' | 'rossa';
/** ● Fascia a tutta larghezza. */
export function Fascia({ fondo = 'bianca', children, style }: { fondo?: FondoFascia; children: ReactNode; style?: CSSProperties }) {
  return <section className={`ir-fascia${fondo !== 'bianca' ? ` ir-fascia--${fondo}` : ''}`} style={style}><div className="ir-container">{children}</div></section>;
}

/** ● Apertura: foto in bianco e nero a tutta larghezza, titolo su fascia rossa. */
export function Apertura({ foto, titolo }: { foto: string; titolo: ReactNode }) {
  return (
    <section className="ir-hero">
      <img className="ir-hero__foto" src={foto} alt="" />
      <div className="ir-container" style={{ position: 'relative' }}><h1 className="ir-hero__titolo">{titolo}</h1></div>
    </section>
  );
}

/** ○ Etichetta d'area di servizio: quadratino nel colore dell'area. */
export type Area = 'lobbying' | 'eventi' | 'comunicazione' | 'digital' | 'healthcare';
export function EtichettaArea({ area, children }: { area: Area; children: ReactNode }) {
  return <span className="ir-area" style={{ ['--area' as string]: `var(--ir-area-${area})` }}>{children}</span>;
}
