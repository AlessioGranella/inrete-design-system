import { Pagina, Blocco, F } from '../Pagina';
import { asset } from '../../asset';
import { ICONE, TRATTO_ICONE } from '../../icone';

/** Icona del set Inrete in linea, colorata con currentColor (di default il rosso). */
export function Icona({ nome, dimensione = 64 }: { nome: string; dimensione?: number }) {
  const i = ICONE.find(x => x.nome === nome);
  if (!i) return null;
  return (
    <svg viewBox="0 0 64 64" width={dimensione} height={dimensione} fill="none" stroke="currentColor"
      strokeWidth={TRATTO_ICONE} strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: i.corpo }} />
  );
}

export function Icone() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>ICO-<br />NE</>} titolo="Icone"
      intro={<>Set base di {ICONE.length} icone disegnate nello stile delle icone delle sedi (Duomo, Colosseo). Ogni icona si scarica in SVG e in PNG.</>}>
      <Blocco titolo="Regole" nota={<>Griglia 64 × 64 con area utile 6–58. Solo contorno, tratto costante 2,5 su 64, estremità tronche, angoli vivi, archi a tutto sesto come le finestre del Duomo. Un solo colore: rosso #E40427, oppure bianco su foto e fondi scuri. Nei materiali stanno su quadrati grigio filetto #DDDDDD, come le icone delle sedi. <F f="◆" /> Non riempire, non aggiungere ombre, non mescolare con icone di altri set. <F f="○" /></>}>
        <a className="ir-link-azione ir-link-azione--sinistra" style={{ minWidth: 0 }} href={asset('brand/icone/inrete-icone.zip')} download>Scarica tutto il set (ZIP · SVG + PNG)</a>
      </Blocco>
      <Blocco titolo="Il set">
        <div className="dx-griglia" style={{ ['--min' as string]: '160px' }}>
          {ICONE.map(i => {
            const base = `brand/icone/%s/inrete-icona-${i.nome}.%s`;
            return (
              <figure className="dx-icona" key={i.nome}>
                <div className="dx-icona__tile"><Icona nome={i.nome} dimensione={88} /></div>
                <figcaption>
                  <b>{i.etichetta}</b>
                  <span className="dx-icona__file">inrete-icona-{i.nome}</span>
                  <span className="dx-icona__dl">
                    <a href={asset(base.replace(/%s/g, 'svg'))} download>SVG</a>
                    <a href={asset(base.replace(/%s/g, 'png'))} download>PNG</a>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="dx-didascalia">PNG 512 × 512 px su fondo trasparente. Gli SVG hanno il tratto vettoriale: in Illustrator si espande con Oggetto › Espandi. Sorgente: scripts/icone.py.</p>
      </Blocco>
      <Blocco titolo="Su fondo scuro">
        <div className="dx-palco dx-palco--scuro" style={{ color: 'var(--ir-bianco)', gap: 40 }}>
          {['istituzione', 'rete', 'microfono', 'documento', 'globo'].map(n => <Icona key={n} nome={n} dimensione={64} />)}
        </div>
      </Blocco>
    </Pagina>
  );
}
