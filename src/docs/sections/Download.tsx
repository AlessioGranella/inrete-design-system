import { Pagina, Blocco } from '../Pagina';
import { asset } from '../../asset';

const ASSET: [string, string, string][] = [
  ['Logo positivo', 'brand/loghi/inrete-logo.svg', 'SVG · rosso #E40427 + grafite, dal logo originale .ai'],
  ['Logo bianco', 'brand/loghi/inrete-logo-bianco.svg', 'SVG · fondi scuri e foto'],
  ['Logo negativo', 'brand/loghi/inrete-logo-negativo.svg', 'SVG · «in» rosso, «rete» bianco'],
  ['Monogramma «in»', 'brand/loghi/inrete-monogramma-in.svg', 'SVG · favicon, infografica'],
  ['Set di icone', 'brand/icone/inrete-icone.zip', 'ZIP · 36 icone (sedi, social, base) in SVG + PNG 512 px'],
];

function Tabella({ file }: { file: [string, string, string][] }) {
  return (
    <table className="ir-tabella">
      <thead><tr><th>File</th><th>Formato</th><th></th></tr></thead>
      <tbody>{file.map(([n, p, d]) => (
        <tr key={p}><td><b>{n}</b></td><td>{d}</td><td><a className="ir-link-azione ir-link-azione--sinistra" style={{ minWidth: 0, fontSize: 15 }} href={asset(p)} download>Scarica</a></td></tr>
      ))}</tbody>
    </table>
  );
}

export function DownloadAsset() {
  return (
    <Pagina etichetta="Download" filigrana={<>AS-<br />SET</>} titolo="Download asset">
      <Blocco titolo="Loghi e icone" nota="Loghi estratti dal logo originale (file .ai). Le singole icone si scaricano anche dalla pagina Icone.">
        <Tabella file={ASSET} />
      </Blocco>
      <Blocco titolo="Caratteri">
        <p className="ir-body">Montserrat e Roboto sono gratuiti su <a href="https://fonts.google.com">Google Fonts</a>. In Canva e Office sono già disponibili.</p>
      </Blocco>
    </Pagina>
  );
}

export function DownloadBrandbook() {
  return (
    <Pagina etichetta="Download" filigrana={<>BRAND-<br />BOOK</>} titolo="Download brandbook">
      <Blocco titolo="Brandbook di transizione v0.4" nota="PDF, 25 pagine A4 orizzontali: marchio, colore, tipografia, elementi grafici, modelli.">
        <Tabella file={[['Brandbook di transizione v0.4', 'brand/Inrete_Brandbook_v0.4.pdf', 'PDF · 25 pagine A4 orizzontali']]} />
      </Blocco>
    </Pagina>
  );
}
