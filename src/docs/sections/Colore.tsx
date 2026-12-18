import { Pagina, Blocco, F } from '../Pagina';
import { useCopia } from '../Copiabile';
import { COLORI_MARCHIO, NEUTRI, AREE, SCALA_ROSSO, type Colore as C } from '../../tokens';

function Campioni({ colori, min = 220 }: { colori: C[]; min?: number }) {
  const [copiato, copia] = useCopia();
  return (
    <div className="dx-griglia" style={{ ['--min' as string]: `${min}px` }}>
      {colori.map(c => (
        <button key={c.token} className="dx-sw" onClick={() => copia(c.hex)} title="Copia il valore">
          <div className={`dx-sw__chip${['#FFFFFF', '#DDDDDD'].includes(c.hex) ? ' dx-sw__chip--bordo' : ''}`} style={{ background: c.hex }} />
          <div className="dx-sw__nome">{c.nome} <F f={c.fonte} /></div>
          <div className="dx-sw__val">{copiato === c.hex ? 'copiato ✓' : c.hex} · var({c.token}){c.cmyk && <><br />{c.cmyk}</>}</div>
          <div className="dx-sw__uso">{c.uso}</div>
        </button>
      ))}
    </div>
  );
}

export function Colore() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>COLO-<br />RI</>} titolo="Colore"
      intro="Il bianco domina, il nero porta il testo, il rosso è l'unico colore acceso.">
      <Blocco titolo="Marchio" nota={<>Rosso e grafite dal logo originale (file .ai, CMYK), convertiti per lo schermo con Coated FOGRA39. Clic su un campione per copiare il valore. <F f="◆" /></>}>
        <Campioni colori={COLORI_MARCHIO} />
      </Blocco>
      <Blocco titolo="Neutri" nota={<>Solo due grigi. I grigi chiari dei materiali (#EBEBEB, #ECECEC, #EFEFEF, #DBDBDB) diventano tutti il grigio filetto. <F f="◆" /></>}>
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
            <tr><td><b style={{ color: 'var(--ir-rosso)' }}>Rosso</b> su bianco</td><td>4,83:1</td><td>Testo di ogni corpo (AA)</td></tr>
            <tr><td><span style={{ background: 'var(--ir-rosso)', color: '#fff', padding: '2px 6px' }}>Bianco su rosso</span></td><td>4,83:1</td><td>Testo di ogni corpo (AA)</td></tr>
            <tr><td><span style={{ color: 'var(--ir-grigio-etichetta)' }}>Grigio etichetta</span> su bianco</td><td>9,89:1</td><td>Etichette, didascalie, testo secondario</td></tr>
            <tr><td>#FF0000 del sito attuale</td><td>4,00:1</td><td>Da sostituire con #E40427</td></tr>
          </tbody>
        </table>
      </Blocco>
      <Blocco titolo="Aree di servizio" nota="Presenti solo nell'infografica «Cosa facciamo». Da usare solo in caso di necessità per distinguere elementi diversi, mai come fondi.">
        <Campioni colori={AREE} min={160} />
      </Blocco>
    </Pagina>
  );
}
