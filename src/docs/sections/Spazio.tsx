import { Pagina, Blocco, F } from '../Pagina';
import { SPAZIO } from '../../tokens';

export function Spazio() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>GRI-<br />GLIA</>} titolo="Spazio e griglia">
      <Blocco titolo="Spaziatura" nota={<>Passo di 4 px. Nel company profile il ritmo è 12 pt tra i paragrafi. <F f="○" /></>}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
          {SPAZIO.map((s, i) => (
            <div key={s} style={{ textAlign: 'center' }}>
              <div style={{ width: s, height: s, background: 'var(--ir-rosso)', margin: '0 auto 6px' }} />
              <code style={{ fontSize: 12 }}>--ir-s-{i + 1}<br />{s}px</code>
            </div>
          ))}
        </div>
      </Blocco>
      <Blocco titolo="Web" nota={<>Contenuti larghi 1180 px (a 1440 vanno da 130 a 1310), card distanziate di 20 px, griglia a 3 colonne su desktop. Fasce a tutta larghezza con 96 px sopra e sotto. <F f="●" /></>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, padding: 20, background: 'var(--ir-grigio-fondo)' }}>
          {[1, 2, 3, 4, 5, 6].map(n => <div key={n} style={{ height: 70, background: '#fff', borderBottom: '3px solid var(--ir-rosso)' }} />)}
        </div>
      </Blocco>
      <Blocco titolo="Stampa · A4 orizzontale" nota={<>842 × 595 pt. Margine sinistro 35–39 pt, destro ≈ 26 pt. Etichetta a y 35, titolo di paragrafo a y 90–165. Colonna testo x 39–375 pt, griglia foto 2 × 3 x 411–815 pt. Variante «numeri»: testo da x 465 a 823 pt. <F f="●" /></>}>
        <div className="dx-a4" style={{ transform: 'scale(.9)', marginBottom: -60 }}>
          <div style={{ position: 'absolute', left: 35, right: 26, top: 0, bottom: 0, borderLeft: '1px dashed var(--ir-rosso)', borderRight: '1px dashed var(--ir-rosso)' }} />
          <div style={{ position: 'absolute', left: 35, top: 35, fontWeight: 700, fontSize: 15, color: '#434343' }}>ETICHETTA</div>
          <div style={{ position: 'absolute', right: 0, top: -17, fontFamily: 'var(--ir-font-display)', fontWeight: 800, fontSize: 60, lineHeight: '64.8px', color: '#EBEBEB', textAlign: 'right' }}>FILI-<br />GRANA</div>
          <div style={{ position: 'absolute', left: 39, top: 90, width: 336, height: 420, background: 'var(--ir-rosso-50)', padding: 10, fontSize: 12 }}>Colonna testo · 336 pt</div>
          <div style={{ position: 'absolute', left: 411, top: 124, width: 404, height: 385, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[1, 2, 3, 4, 5, 6].map(n => <div key={n} style={{ background: '#DDD' }} />)}
          </div>
          <div style={{ position: 'absolute', left: 783, top: 553, color: 'var(--ir-rosso)', fontWeight: 500, fontSize: 12 }}>3</div>
          <div style={{ position: 'absolute', left: 786, top: 572, width: 1, height: 30, background: 'var(--ir-rosso)' }} />
        </div>
      </Blocco>
      <Blocco titolo="Forma">
        <ul className="ir-elenco">
          <li>Spigoli vivi: raggio 0 per card, pulsanti, box, immagini. <F f="●" /></li>
          <li>Bordi 1 px #DDDDDD; filetto d'accento 3 px rosso; filetto dei titoli 150 × 3 px nero. <F f="●" /></li>
          <li>Niente ombre, niente sfumature. <F f="○" /></li>
        </ul>
      </Blocco>
    </Pagina>
  );
}
