import type { ReactNode } from 'react';
import { Anello } from '../components/Base';

/** Intestazione di pagina della documentazione, nello stile Inrete (anello + etichetta + filigrana). */
export function Pagina({ etichetta, titolo, filigrana, intro, daSviluppare, children }:
  { etichetta: string; titolo: ReactNode; filigrana: ReactNode; intro?: ReactNode; daSviluppare?: boolean; children: ReactNode }) {
  return (
    <article className="dx-pagina">
      <header className="dx-testa ir-filigrana-wrap">
        <div className="ir-filigrana" aria-hidden="true">{filigrana}</div>
        <div className="ir-sezione-head"><Anello /><span className="ir-label">{etichetta}</span></div>
        <h1 className="ir-h1 dx-titolo">{titolo}</h1>
        {daSviluppare && <p className="dx-da-sviluppare">Eventualmente da sviluppare</p>}
        {intro && <p className="ir-lead dx-intro">{intro}</p>}
      </header>
      {children}
    </article>
  );
}

export function Blocco({ titolo, children, nota }: { titolo: ReactNode; children: ReactNode; nota?: ReactNode }) {
  return (
    <section className="dx-blocco">
      <h2 className="ir-h3 dx-blocco__titolo">{titolo}</h2>
      {nota && <p className="dx-nota">{nota}</p>}
      {children}
    </section>
  );
}

export const F = ({ f }: { f: '●' | '◆' | '○' }) => (
  <span className={`dx-fonte dx-fonte--${f === '○' ? 'der' : 'ril'}`} title={f === '●' ? 'Rilevato' : f === '◆' ? 'Deciso' : 'Derivato'}>
    {f} {f === '●' ? 'rilevato' : f === '◆' ? 'deciso' : 'derivato'}
  </span>
);
