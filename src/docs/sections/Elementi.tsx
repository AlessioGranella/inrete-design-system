import { Pagina, Blocco, F } from '../Pagina';
import { TestaSezione, Citazione, BoxRosso, Elenco, Dato } from '../../components/Base';
import { asset } from '../../asset';

export function Elementi() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>SEG-<br />NI</>} titolo="Elementi grafici" daSviluppare>
      <Blocco titolo="Anello + etichetta" nota={<>In testa a ogni sezione, a filo del margine sinistro. Il mezzo anello è tagliato dal bordo superiore. <F f="●" /></>}>
        <div className="dx-palco" style={{ justifyContent: 'flex-start', minHeight: 120, paddingTop: 30, overflow: 'hidden' }}><TestaSezione>Chi siamo</TestaSezione></div>
      </Blocco>
      <Blocco titolo="Parola in filigrana" nota={<>Nome della sezione in Montserrat 800 grigio filetto #DDDDDD, allineato a destra, che esce dalla pagina. Sulle pagine divisorie è enorme e bianco su grigio filetto. <F f="●" /></>}>
        <div className="dx-griglia" style={{ ['--min' as string]: '340px' }}>
          <div className="dx-palco ir-filigrana-wrap" style={{ minHeight: 200, alignItems: 'flex-end', justifyContent: 'flex-start' }}>
            <div className="ir-filigrana" style={{ fontSize: 72 }}>CHI SIA-<br />MO</div><span className="ir-label">Pagina di contenuto</span></div>
          <div className="dx-palco dx-palco--grigio ir-filigrana-wrap" style={{ minHeight: 200, alignItems: 'flex-end', justifyContent: 'flex-start' }}>
            <div className="ir-filigrana ir-filigrana--divisorio" style={{ fontSize: 120 }}>CON-<br />TATTI</div><span className="ir-label">Pagina divisoria</span></div>
        </div>
      </Blocco>
      <Blocco titolo="Numeri chiave" nota={<>Montserrat 800 nero, unità o «+» in rosso; collegati al testo da filetti grigi a gomito nel company profile. <F f="●" /></>}>
        <div className="dx-palco" style={{ gap: 64 }}>
          <Dato valore={<>100<em>+</em></>} etichetta="Persone" />
          <Dato valore={<span style={{ color: 'var(--ir-rosso)' }}>4</span>} etichetta="Sedi" />
          <Dato valore="14M" etichetta="Fatturato" etichettaRossa />
        </div>
      </Blocco>
      <Blocco titolo="Citazione, box rosso, elenco">
        <div className="dx-griglia" style={{ ['--min' as string]: '260px' }}>
          <div className="dx-palco"><Citazione>Negli anni siamo diventati un punto di riferimento autorevole e professionale</Citazione></div>
          <div className="dx-palco"><BoxRosso voci={['Digital advocacy', 'CEO branding', 'Web listening', 'Social media']} /></div>
          <div className="dx-palco"><Elenco voci={['Public Affairs', 'Stakeholder engagement', 'Drafting legislativo']} /></div>
        </div>
        <p className="dx-didascalia">Tutti e tre <F f="●" /></p>
      </Blocco>
      <Blocco titolo="Copertina tipografica" nota={<>Muro di parole dei servizi e delle città in Montserrat 800: parole piene alternate a parole solo contorno, tutte in grigio filetto #DDDDDD, alcune ruotate di 90°, logo al centro. Solo copertine e retro. <F f="●" /></>}>
        <img className="dx-img" style={{ maxWidth: 640 }} src={asset('brand/elementi/pagina_01.jpg')} alt="Copertina del company profile" />
      </Blocco>
    </Pagina>
  );
}

export function Immagini() {
  return (
    <Pagina etichetta="Fondamenta" filigrana={<>FO-<br />TO</>} titolo="Fotografia e icone" daSviluppare>
      <Blocco titolo="Fotografia" nota={<>Reportage dagli eventi di Inrete: persone reali e riconoscibili, istituzioni, palchi, tavoli. Colori naturali, nessun ritocco stilistico. In pagina: griglia 2 × 3, stesse proporzioni, 10 pt di spazio. Sul sito l'apertura è in bianco e nero con titolo su fascia rossa. <F f="●" /> Niente foto stock generiche né immagini generate. <F f="○" /></>}>
        <div className="dx-griglia" style={{ ['--min' as string]: '300px' }}>
          {['foto_lobbying', 'foto_eventi', 'foto_media'].map(f => <img key={f} className="dx-img" src={asset(`brand/foto/${f}.jpg`)} alt="" />)}
        </div>
      </Blocco>
      <Blocco titolo="Icone" nota={<>Monumenti delle sedi (Duomo, Colosseo, Atomium) in rosso pieno, tratto spesso, su quadrati grigio filetto #DDDDDD; social in cerchi rossi. Disponibili solo raster dal PDF: i vettoriali vanno chiesti a Inrete. <F f="●" /> Per tutto il resto c'è il <a href="#icone">set di icone</a> nello stesso stile. <F f="◆" /></>}>
        <div className="dx-griglia" style={{ ['--min' as string]: '320px' }}>
          <img className="dx-img" src={asset('brand/elementi/icone_sedi.jpg')} alt="Icone delle sedi" />
          <img className="dx-img" src={asset('brand/elementi/social.jpg')} alt="Icone social" />
        </div>
      </Blocco>
      <Blocco titolo="Infografica servizi" nota={<>Ruota a cinque settori, un colore per area, monogramma «in» al centro, testi Montserrat, elenchi a quadratini. <F f="●" /></>}>
        <img className="dx-img" style={{ maxWidth: 560 }} src={asset('brand/elementi/ruota_servizi.jpg')} alt="Ruota dei servizi" />
      </Blocco>
    </Pagina>
  );
}
