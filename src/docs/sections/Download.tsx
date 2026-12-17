import { Pagina, Blocco } from '../Pagina';
import { asset } from '../../asset';

const FILE: [string, string, string][] = [
  ['Logo positivo', 'brand/loghi/inrete-logo.svg', 'SVG · rosso #E4172A + grafite'],
  ['Logo bianco', 'brand/loghi/inrete-logo-bianco.svg', 'SVG · fondi scuri e foto'],
  ['Logo negativo', 'brand/loghi/inrete-logo-negativo.svg', 'SVG · «in» rosso, «rete» bianco'],
  ['Monogramma «in»', 'brand/loghi/inrete-monogramma-in.svg', 'SVG · favicon, infografica'],
  ['Logo Inrete Digital', 'brand/loghi/inrete-digital.png', 'PNG dal company profile'],
  ['Brandbook v0.1', 'brand/Inrete_Brandbook_v0.1.pdf', 'PDF · 25 pagine A4 orizzontali'],
];

export function Download() {
  return (
    <Pagina etichetta="Costruire" filigrana={<>FI-<br />LE</>} titolo="Download">
      <Blocco titolo="File" nota="I loghi SVG sono ricostruiti dal PNG del sito. Appena arriva il vettoriale ufficiale di Inrete si sostituiscono qui e in public/brand/loghi/ (poi npm run marchio).">
        <table className="ir-tabella" style={{ maxWidth: 820 }}>
          <thead><tr><th>File</th><th>Formato</th><th></th></tr></thead>
          <tbody>{FILE.map(([n, p, d]) => (
            <tr key={p}><td><b>{n}</b></td><td>{d}</td><td><a className="ir-link-azione ir-link-azione--sinistra" style={{ minWidth: 0, fontSize: 15 }} href={asset(p)} download>Scarica</a></td></tr>
          ))}</tbody>
        </table>
      </Blocco>
      <Blocco titolo="Caratteri">
        <p className="ir-body">Montserrat, Roboto e Poppins sono gratuiti su <a href="https://fonts.google.com">Google Fonts</a>. In Canva e Office sono già disponibili.</p>
      </Blocco>
    </Pagina>
  );
}
