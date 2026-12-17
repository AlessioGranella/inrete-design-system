import { Pagina, Blocco, F } from '../Pagina';
import { Codice } from '../Codice';
import { Elenco } from '../../components/Base';
import { asset } from '../../asset';

export function Inizio() {
  return (
    <Pagina etichetta="Partire da qui" filigrana={<>DESI-<br />GN</>} titolo="Design system Inrete"
      intro="Colori, caratteri, spazi e componenti di Inrete, pronti per siti, landing, documenti e presentazioni.">
      <Blocco titolo="Da dove viene">
        <p className="ir-body" style={{ maxWidth: '68ch' }}>
          Inrete non ha un manuale d'identità. Questo sistema traduce in codice il <a href={asset('brand/Inrete_Brandbook_v0.2.pdf')}>brandbook v0.2</a>,
          che a sua volta raccoglie le regole già in uso nel <b>company profile 2025</b> e nel sito <b>in-rete.net</b> e nel logo originale (file Illustrator).
          Ogni regola dichiara la sua origine:
        </p>
        <Elenco voci={[
          <><F f="●" /> applicata nei materiali di Inrete: misura o colore letto dai file</>,
          <><F f="◆" /> decisa in fase di progetto: i colori dal logo originale (rosso <b>#E40427</b>, C0 M100 Y85 K0) e due soli grigi neutri</>,
          <><F f="○" /> aggiunta per completare il sistema (scale, stati, mobile, pulsante): da confermare con Inrete</>,
        ]} />
      </Blocco>
      <Blocco titolo="Cinque regole">
        <Elenco rosso voci={[
          <><b>Un solo rosso</b>, #E40427, in piccole dosi: numeri, link, filetti, etichette. Il resto è bianco, nero e due grigi.</>,
          <><b>Montserrat ExtraBold solo per il display</b> (numeri chiave, parole in filigrana, copertine). Tutti i titoli e i testi in <b>Roboto</b>.</>,
          <><b>Spigoli vivi</b> ovunque, niente ombre, niente sfumature.</>,
          <><b>Il logo non si ricompone</b> con un font: componente {'<Logo />'} o file SVG.</>,
          <><b>I colori delle aree di servizio</b> distinguono le cinque aree e basta: mai per titoli, fondi o pulsanti.</>,
        ]} />
      </Blocco>
      <Blocco titolo="Come si usa">
        <p className="ir-body">Nel codice si importano i due fogli di stile e i componenti React. I componenti usano solo token semantici (<code>--ir-fg</code>, <code>--ir-bg-brand</code>…), mai esadecimali.</p>
        <Codice>{`npm install && npm run dev     # questa pagina
⟦import '@inrete/ds/tokens.css'⟧;          // colori, tipografia, spazio
⟦import '@inrete/ds/components.css'⟧;      // componenti ir-*
import { Logo, TitoloSezione, CardServizio } from '@inrete/ds';`}</Codice>
        <p className="dx-nota" style={{ marginTop: 16 }}>Per Canva, Word e PowerPoint bastano i valori di Colore e Tipografia: i tre caratteri sono Google Fonts.</p>
      </Blocco>
    </Pagina>
  );
}
