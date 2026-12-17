import { Pagina, Blocco, F } from '../Pagina';
import { SCALA_TIPO } from '../../tokens';

const CAMPIONE: Record<string, string> = {
  'ir-display': '100+', 'ir-h1': 'Chi siamo', 'ir-h2': 'What we do', 'ir-h3': 'Lobbying e Advocacy',
  'ir-h4': 'Eventi per creare relazioni, visibilità e impatto', 'ir-lead': 'Siamo consulenti strategici di grandi aziende ed enti pubblici',
  'ir-body': 'Inrete progetta e realizza eventi istituzionali, aziendali e pubblici.', 'ir-small': 'Nota o didascalia', 'ir-label': 'Chi siamo',
};

export function Tipografia() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>TIPO-<br />GRAFIA</>} titolo="Tipografia"
      intro="Montserrat ExtraBold per il display, Roboto per tutto il resto.">
      <Blocco titolo="Famiglie">
        <div className="dx-griglia" style={{ ['--min' as string]: '280px' }}>
          <div><div className="ir-display" style={{ fontSize: 72, borderBottom: '1px solid var(--ir-border)', paddingBottom: 16 }}>Aa 14M</div>
            <p className="ir-body"><b>Montserrat 800</b> <F f="●" /><br />Numeri chiave, parole in filigrana, copertine, divisori. Sempre maiuscolo, interlinea stretta. Mai per titoli di testo o paragrafi.</p></div>
          <div><div style={{ fontWeight: 700, fontSize: 72, lineHeight: .95, borderBottom: '1px solid var(--ir-border)', paddingBottom: 16 }}>Aa Bb</div>
            <p className="ir-body"><b>Roboto 400 · 500 · 700 + corsivi</b> <F f="●" /><br />Titoli da H1 a H4, testo, etichette, menu, link, tabelle. Il grassetto evidenzia le parole chiave dentro il paragrafo.</p></div>
          <div><div style={{ fontFamily: 'var(--ir-font-digital)', fontWeight: 700, fontSize: 72, lineHeight: .95, color: 'var(--ir-grafite)', borderBottom: '1px solid var(--ir-border)', paddingBottom: 16 }}>Digital</div>
            <p className="ir-body"><b>Poppins 700</b> <F f="●" /><br />Solo per Inrete Digital. Non si usa nei materiali Inrete.</p></div>
        </div>
        <p className="dx-nota" style={{ marginTop: 20 }}>Scelta per i titoli: nel PDF i titoli sono già Roboto Bold e Montserrat compare solo nel display; sul sito Montserrat manca. Il sistema tiene questa divisione su entrambi i canali. <F f="◆" /></p>
      </Blocco>
      <Blocco titolo="Scala" nota="Web in px (fluida tra mobile e 1440 px), stampa in pt sul formato A4 orizzontale del company profile. Mai testo sotto 12 px.">
        <table className="ir-tabella dx-tipo">
          <thead><tr><th>Ruolo</th><th>Campione</th><th>Font</th><th>Web</th><th>Stampa</th><th>Note</th></tr></thead>
          <tbody>
            {SCALA_TIPO.map(s => (
              <tr key={s.classe}>
                <td>{s.ruolo}<br /><code style={{ fontSize: 12 }}>.{s.classe}</code></td>
                <td style={{ maxWidth: 420, overflow: 'hidden' }}><span className={s.classe} style={s.classe === 'ir-display' ? { fontSize: 64 } : s.classe === 'ir-h1' ? { fontSize: 48 } : undefined}>{CAMPIONE[s.classe]}</span></td>
                <td>{s.font}</td><td>{s.web}</td><td>{s.stampa}</td><td>{s.note} <F f={s.fonte} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Blocco>
      <Blocco titolo="Regole di composizione" >
        <ul className="ir-elenco">
          <li>Testo allineato a sinistra, a bandiera. Mai giustificato. <F f="●" /></li>
          <li>Titoli con maiuscola solo iniziale; maiuscolo solo per etichette, display, città e citazioni. <F f="●" /></li>
          <li>Le parole in filigrana vanno a capo con il trattino («CHI SIA-/MO»). <F f="●" /></li>
          <li>Righe di testo tra 55 e 75 caratteri. <F f="○" /></li>
        </ul>
      </Blocco>
    </Pagina>
  );
}
