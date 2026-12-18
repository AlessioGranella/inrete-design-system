import type { ReactNode } from 'react';
import { Pagina, Blocco, F } from '../Pagina';
import { Logo } from '../../components/Logo';
import { TitoloSezione, LinkAzione, CardServizio, Dato, Fascia, Apertura, Citazione } from '../../components/Base';
import { asset } from '../../asset';


/** Pagina A4 orizzontale (842 × 595, 1 px = 1 pt) con anello, etichetta, filigrana e numero: la cornice di ogni pagina. */
function A4({ etichetta, filigrana, numero, children }: { etichetta: string; filigrana: ReactNode; numero: number; children: ReactNode }) {
  return (
    <div className="dx-a4">
      <svg viewBox="0 0 50 50" style={{ position: 'absolute', left: 33, top: -27, width: 50, height: 50 }}>
        <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-wm)" strokeWidth="7.5" />
        <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-rosso)" strokeWidth="7.5" strokeDasharray="46 200" transform="rotate(75 25 25)" />
      </svg>
      <div className="ir-label" style={{ position: 'absolute', left: 35, top: 35 }}>{etichetta}</div>
      <div style={{ position: 'absolute', right: -2, top: -17, textAlign: 'right', fontFamily: 'var(--ir-font-display)', fontWeight: 800, fontSize: 60, lineHeight: '64.8px', color: 'var(--ir-wm)', textTransform: 'uppercase' }}>{filigrana}</div>
      {children}
      <div style={{ position: 'absolute', left: 783, top: 553, color: 'var(--ir-rosso)', fontWeight: 500, fontSize: 12 }}>{numero}</div>
      <div style={{ position: 'absolute', left: 786, top: 572, width: 1, height: 30, background: 'var(--ir-rosso)' }} />
    </div>
  );
}

const titolo = { position: 'absolute', left: 39, top: 100, width: 560, fontWeight: 700, fontSize: 30, lineHeight: '36px' } as const;
const testo = 'Inrete affianca aziende ed enti pubblici nel dialogo con le istituzioni: analisi, strategia, relazioni e comunicazione.';

function PagineA4() {
  const pagine: [string, ReactNode][] = [
    ['Indice', <A4 etichetta="Indice" filigrana={<>INDI-<br />CE</>} numero={2}>
      <div style={{ position: 'absolute', left: 39, top: 92, width: 420 }}>
        {[['Chi siamo', 'Storia, sedi e numeri chiave'], ['Cosa facciamo', 'Le cinque aree di servizio'], ['Eventi', 'Format e iniziative'], ['Chi ci ha scelto', 'Clienti e partner'], ['Contatti', 'Milano, Roma, Bruxelles']].map(([t, d], i) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', padding: '9px 0', borderTop: '1px solid var(--ir-border)' }}>
            <b style={{ font: '800 26px/1 var(--ir-font-display)', color: 'var(--ir-rosso)', gridRow: 'span 2' }}>0{i + 1}</b>
            <span style={{ fontWeight: 700, fontSize: 15, textTransform: 'uppercase' }}>{t}</span>
            <span style={{ fontSize: 10, color: 'var(--ir-fg-label)' }}>{d}</span>
          </div>))}
      </div></A4>],
    ['Titolo e testo (presentazioni)', <A4 etichetta="Chi siamo" filigrana={<>CHI SIA-<br />MO</>} numero={3}>
      <div style={titolo}>Titolo della slide su una o due righe</div>
      <p style={{ position: 'absolute', left: 39, top: 190, width: 700, fontSize: 16, lineHeight: '23px', margin: 0 }}>{testo} {testo}</p></A4>],
    ['Titolo e testo con 4 box (presentazioni)', <A4 etichetta="Cosa facciamo" filigrana={<>COSA FAC-<br />CIAMO</>} numero={4}>
      <div style={titolo}>Titolo della slide</div>
      <div style={{ position: 'absolute', left: 39, top: 190, width: 764, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {['Lobbying', 'Eventi', 'Media', 'Digital'].map((t, i) => (
          <div key={t} style={{ border: '1px solid var(--ir-border)', borderBottom: '3px solid var(--ir-rosso)', padding: '18px 16px', height: 230, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <b style={{ font: '800 34px/1 var(--ir-font-display)', color: 'var(--ir-rosso)' }}>0{i + 1}</b>
            <span style={{ fontWeight: 700, fontSize: 18 }}>{t}</span>
            <span style={{ fontSize: 13, lineHeight: '18px' }}>Testo breve del box, al massimo tre righe.</span>
          </div>))}
      </div></A4>],
    ['Titolo e tabella', <A4 etichetta="Numeri" filigrana={<>NUME-<br />RI</>} numero={5}>
      <div style={titolo}>Titolo della tabella</div>
      <table className="ir-tabella" style={{ position: 'absolute', left: 39, top: 180, width: 764, fontSize: 15 }}>
        <thead><tr><th>Voce</th><th style={{ textAlign: 'right' }}>2023</th><th style={{ textAlign: 'right' }}>2024</th><th style={{ textAlign: 'right' }}>2025</th></tr></thead>
        <tbody>{[['Persone', '80', '92', '100+'], ['Sedi', '3', '4', '4'], ['Eventi', '120', '135', '150'], ['Fatturato (M€)', '11', '12,5', '14']].map(r => (
          <tr key={r[0]}>{r.map((c, i) => <td key={i} style={i ? { textAlign: 'right' } : undefined}>{c}</td>)}</tr>))}</tbody>
      </table></A4>],
  ];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {pagine.map(([t, el]) => (
        <figure key={t} style={{ margin: 0 }}>
          <div className="dx-a4-mini">{el}</div>
          <figcaption className="dx-didascalia"><b>{t}</b></figcaption>
        </figure>))}
    </div>
  );
}

export function Modelli() {
  return (
    <Pagina etichetta="Costruire" filigrana={<>MODEL-<br />LI</>} titolo="Modelli di pagina" intro="Composizioni fatte solo con i componenti del sistema: la home del sito e le pagine A4 per documenti e presentazioni.">
      <Blocco titolo={<>Home del sito <F f="●" /></>} nota="Struttura dell'attuale in-rete.net ricomposta con i token: apertura in bianco e nero, frase d'apertura, servizi, numeri, fascia scura.">
        <div style={{ border: '1px solid var(--ir-border)' }}>
          <header className="ir-header"><div className="ir-header__in" style={{ padding: '0 32px', height: 88 }}>
            <Logo larghezza={150} />
            <nav className="ir-nav" style={{ gap: 28 }}><a href="#modelli" aria-current="page">Servizi</a><a href="#modelli">Chi siamo</a><a href="#modelli">Chi ci ha scelto</a><a href="#modelli">Contatti</a></nav>
          </div></header>
          <Apertura foto={asset('brand/foto/apertura.jpg')} titolo="Relazioni istituzionali" />
          <Fascia><p className="ir-lead" style={{ textAlign: 'center', maxWidth: '46ch', margin: '0 auto 32px' }}>Siamo consulenti strategici di grandi aziende ed enti pubblici che supportiamo con competenza e dedizione.</p>
            <div style={{ textAlign: 'center' }}><LinkAzione /></div></Fascia>
          <Fascia><TitoloSezione>What we do</TitoloSezione>
            <div className="ir-card-griglia">
              <CardServizio numero={1} titolo={<>Lobbying e<br />Advocacy</>} /><CardServizio numero={2} titolo={<>Media Relations<br />e Crisis</>} /><CardServizio numero={3} titolo={<>Eventi e<br />Mostre</>} />
            </div></Fascia>
          <Fascia fondo="grigia"><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            <Dato valore={<>100<em>+</em></>} etichetta="Persone" /><Dato valore="4" etichetta="Sedi" etichettaRossa /><Dato valore="14M" etichetta="Fatturato 2025" etichettaRossa /></div></Fascia>
          <Fascia fondo="scura"><TitoloSezione chiaro>Chi ci ha scelto</TitoloSezione><p style={{ maxWidth: '60ch' }}>Enti pubblici, aziende di trasporti, energia, farmaceutica, telecomunicazioni.</p><LinkAzione chiaro sinistra /></Fascia>
        </div>
      </Blocco>
      <Blocco titolo={<>Pagina del company profile · A4 orizzontale <F f="●" /></>} nota="Pagina «testo + griglia foto» con le misure del PDF (1 px = 1 pt). Base per documenti, offerte e presentazioni.">
        <div className="dx-a4" style={{ transform: 'scale(.95)', marginBottom: -30 }}>
          <svg viewBox="0 0 50 50" style={{ position: 'absolute', left: 33, top: -27, width: 50, height: 50 }}>
            <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-wm)" strokeWidth="7.5" />
            <circle cx="25" cy="25" r="20" fill="none" stroke="var(--ir-rosso)" strokeWidth="7.5" strokeDasharray="46 200" transform="rotate(75 25 25)" />
          </svg>
          <div className="ir-label" style={{ position: 'absolute', left: 35, top: 35 }}>Eventi</div>
          <div style={{ position: 'absolute', right: -2, top: -17, textAlign: 'right', fontFamily: 'var(--ir-font-display)', fontWeight: 800, fontSize: 60, lineHeight: '64.8px', color: 'var(--ir-wm)' }}>EVEN-<br />TI</div>
          <div style={{ position: 'absolute', left: 39, top: 91, width: 336, fontSize: 12, lineHeight: '16.6px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, lineHeight: '20.7px', marginBottom: 10 }}>Eventi per creare relazioni, visibilità e impatto</div>
            <p style={{ margin: '0 0 12px' }}>Inrete <b>progetta e realizza eventi istituzionali, aziendali e pubblici</b>, curando ogni fase del processo: dall'<b>ideazione creativa</b> allo <b>sviluppo della brand identity</b>, dalla <b>selezione dei relatori alla logistica</b>, fino alla <b>comunicazione integrata</b>.</p>
            <div style={{ fontWeight: 700, fontSize: 15, lineHeight: '20.7px', margin: '18px 0 10px' }}>Esclusiva per gestione eventi e comunicazione di Regione Lombardia</div>
            <p style={{ margin: '0 0 16px' }}>Inrete è <b>partner della Regione Lombardia</b> per la gestione di eventi e comunicazione istituzionale, un incarico affidato dal 2015 e <b>confermato per il quadriennio 2023–2026</b>.</p>
            <div style={{ fontSize: 12 }}><Citazione>Eventi digitali e ibridi, webinar e web meeting</Citazione></div>
          </div>
          <img src={asset('brand/foto/foto_eventi.jpg')} alt="" style={{ position: 'absolute', left: 411, top: 124, width: 404, height: 385, objectFit: 'cover' }} />
          <div style={{ position: 'absolute', left: 783, top: 553, color: 'var(--ir-rosso)', fontWeight: 500, fontSize: 12 }}>7</div>
          <div style={{ position: 'absolute', left: 786, top: 572, width: 1, height: 30, background: 'var(--ir-rosso)' }} />
        </div>
      </Blocco>
      <Blocco titolo={<>Tipi di pagina A4 per documenti e presentazioni <F f="○" /></>} nota="Indice, titolo e testo, titolo e testo con quattro box, titolo e tabella: stessa cornice delle pagine del company profile (anello, etichetta, filigrana, numero). Come a pagina 22 del brandbook.">
        <PagineA4 />
      </Blocco>
    </Pagina>
  );
}
