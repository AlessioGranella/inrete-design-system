import { Pagina, Blocco, F } from '../Pagina';
import { useCopia } from '../Copiabile';
import { COLORI_MARCHIO, NEUTRI, AREE, SOTTO_BRAND, SCALA_ROSSO, type Colore as C } from '../../tokens';

function Campioni({ colori, min = 220 }: { colori: C[]; min?: number }) {
  const [copiato, copia] = useCopia();
  return (
    <div className="dx-griglia" style={{ ['--min' as string]: `${min}px` }}>
      {colori.map(c => (
        <button key={c.token} className="dx-sw" onClick={() => copia(c.hex)} title="Copia il valore">
          <div className={`dx-sw__chip${['#FFFFFF', '#ECECEC', '#EBEBEB'].includes(c.hex) ? ' dx-sw__chip--bordo' : ''}`} style={{ background: c.hex }} />
          <div className="dx-sw__nome">{c.nome} <F f={c.fonte} /></div>
          <div className="dx-sw__val">{copiato === c.hex ? 'copiato ✓' : c.hex} · var({c.token})</div>
          <div className="dx-sw__uso">{c.uso}</div>
        </button>
      ))}
    </div>
  );
}

export function Colore() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>COLO-<br />RI</>} titolo="Colore"
      intro="Bianco e grigi chiari dominano, il nero porta il testo, il rosso è l'unico colore acceso.">
      <Blocco titolo="Marchio" nota="Clic su un campione per copiare il valore.">
        <Campioni colori={COLORI_MARCHIO} />
      </Blocco>
      <Blocco titolo="Neutri" nota="Nei materiali ci sono cinque grigi chiari quasi uguali: qui ne restano quattro con un compito preciso.">
        <Campioni colori={NEUTRI} min={180} />
      </Blocco>
      <Blocco titolo="Scala del rosso" nota={<>Per stati (hover = 600), fondi tenui (50–100) e grafici. Nel marchio e nel testo solo il 500. <F f="○" /></>}>
        <div className="dx-scala">
          {Object.entries(SCALA_ROSSO).map(([k, v]) => (
            <div key={k} style={{ background: v, color: Number(k) >= 500 ? '#fff' : '#000' }}><b>{k}</b>{v}</div>
          ))}
        </div>
      </Blocco>
      <Blocco titolo="Contrasti">
        <table className="ir-tabella" style={{ maxWidth: 760 }}>
          <thead><tr><th>Combinazione</th><th>Rapporto</th><th>Uso</th></tr></thead>
          <tbody>
            <tr><td><b style={{ color: 'var(--ir-rosso)' }}>Rosso</b> su bianco</td><td>4,71:1</td><td>Testo di ogni corpo (AA)</td></tr>
            <tr><td><span style={{ background: 'var(--ir-rosso)', color: '#fff', padding: '2px 6px' }}>Bianco su rosso</span></td><td>4,71:1</td><td>Testo di ogni corpo (AA)</td></tr>
            <tr><td><b style={{ color: 'var(--ir-rosso)', background: '#ECECEC', padding: '2px 6px' }}>Rosso su #ECECEC</b></td><td>3,99:1</td><td>Solo testo da 24 px o 19 px bold in su</td></tr>
            <tr><td><b style={{ color: 'var(--ir-rosso)', background: '#272727', padding: '2px 6px' }}>Rosso su scuro</b></td><td>3,17:1</td><td>Solo grafica e numeri grandi</td></tr>
            <tr><td>Grigio testo #6B6B6B su bianco</td><td>5,33:1</td><td>Testo secondario</td></tr>
            <tr><td>#FF0000 del sito attuale</td><td>4,00:1</td><td>Da sostituire con #E4172A</td></tr>
          </tbody>
        </table>
      </Blocco>
      <Blocco titolo="Aree di servizio" nota="Un colore per area. Per l'infografica «Cosa facciamo», grafici e segnaposti di area; mai per titoli, fondi di pagina o pulsanti.">
        <Campioni colori={AREE} min={160} />
      </Blocco>
      <Blocco titolo="Sotto-brand">
        <Campioni colori={SOTTO_BRAND} />
      </Blocco>
    </Pagina>
  );
}
