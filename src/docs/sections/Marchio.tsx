import { Pagina, Blocco, F } from '../Pagina';
import { Codice } from '../Codice';
import { Logo, Monogramma } from '../../components/Logo';
import { asset } from '../../asset';

export function Marchio() {
  return (
    <Pagina etichetta="Marchio" filigrana={<>LO-<br />GO</>} titolo="Logo e versioni"
      intro="«in» rosso, «rete» grafite, payoff serif centrato sotto. Si usa sempre dal file.">
      <Blocco titolo="Versioni" nota="Il vettoriale è ricostruito dal PNG del sito: il file originale va chiesto a Inrete prima della stampa.">
        <div className="dx-griglia" style={{ ['--min' as string]: '320px' }}>
          <div><div className="dx-palco"><Logo larghezza={240} /></div><p className="dx-didascalia"><b>Positivo</b> · fondo bianco o grigio chiaro <F f="●" /></p></div>
          <div><div className="dx-palco dx-palco--scuro"><Logo versione="bianco" larghezza={240} /></div><p className="dx-didascalia"><b>Bianco</b> · fondi scuri e foto (sito) <F f="●" /></p></div>
          <div><div className="dx-palco dx-palco--scuro"><Logo versione="negativo" larghezza={240} /></div><p className="dx-didascalia"><b>Negativo</b> · «in» rosso su scuro <F f="○" /></p></div>
          <div><div className="dx-palco"><Logo versione="nero" larghezza={240} /></div><p className="dx-didascalia"><b>Nero</b> · solo stampa monocromatica <F f="○" /></p></div>
          <div><div className="dx-palco dx-palco--grigio"><Logo larghezza={240} /></div><p className="dx-didascalia"><b>Su #ECECEC</b> · copertine e divisori <F f="●" /></p></div>
          <div><div className="dx-palco"><Monogramma dimensione={80} /></div><p className="dx-didascalia"><b>Monogramma «in»</b> · centro dell'infografica, favicon. Non sostituisce il logo <F f="●" /></p></div>
        </div>
        <Codice>{`<Logo />                          // positivo, 200 px
<Logo ⟦versione="bianco"⟧ larghezza={160} />
<Logo ⟦payoff={false}⟧ />               // solo sotto la dimensione minima
<Monogramma dimensione={48} />`}</Codice>
      </Blocco>
      <Blocco titolo="Area di rispetto e dimensione minima" nota={<>x = altezza della «n» di «in». Spazio libero di almeno x su ogni lato. Dimensione minima con payoff: 120 px a schermo, 28 mm in stampa; sotto, logo senza payoff. <F f="○" /></>}>
        <div style={{ display: 'flex', gap: 40, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ padding: 30, outline: '1px dashed var(--ir-rosso)' }}><Logo larghezza={260} /></div>
          <div><Logo larghezza={120} /><p className="dx-didascalia">120 px</p></div>
          <div><Logo larghezza={90} payoff={false} /><p className="dx-didascalia">sotto 120 px: senza payoff</p></div>
        </div>
      </Blocco>
      <Blocco titolo="Usi scorretti" nota={<>Valgono per tutte le versioni. <F f="○" /></>}>
        <div className="dx-griglia">
          {[
            ['Non deformare', <div style={{ transform: 'scaleX(1.4)' }}><Logo larghezza={150} /></div>],
            ['Non ruotare', <div style={{ transform: 'rotate(-12deg)' }}><Logo larghezza={150} /></div>],
            ['Non invertire rosso e grigio', <svg width="0" height="0" />],
            ['Niente ombre o effetti', <div style={{ filter: 'drop-shadow(3px 3px 3px rgba(0,0,0,.5))' }}><Logo larghezza={150} /></div>],
            ['Non a colori su foto movimentate', null],
            ['Non ricomporre con un font', <span style={{ fontFamily: 'Rockwell, Georgia, serif', fontWeight: 700, fontSize: 40 }}><span style={{ color: 'var(--ir-rosso)' }}>in</span>rete</span>],
          ].map(([t, el], i) => (
            <div key={i}>
              <div className={`dx-palco dx-sbagliato`} style={i === 4 ? { backgroundImage: `url(${asset('brand/foto/foto_eventi.jpg')})`, backgroundSize: 'cover' } : undefined}>
                {i === 2 ? <InvertitoLogo /> : i === 4 ? <Logo larghezza={150} /> : el}
              </div>
              <p className="dx-didascalia">{t}</p>
            </div>
          ))}
        </div>
      </Blocco>
    </Pagina>
  );
}

function InvertitoLogo() {
  return <div style={{ ['--ir-rosso' as string]: '#4A494A', ['--ir-grafite' as string]: '#E4172A' }}><Logo larghezza={150} /></div>;
}

export function SottoBrand() {
  return (
    <Pagina etichetta="Marchio" filigrana={<>SOTTO<br />BRAND</>} titolo="Sotto-brand e co-branding">
      <Blocco titolo="Inrete Digital" nota={<>Digital agency del gruppo (2020). Stessa struttura del logo con «in» blu notte #003658, due punti e «Digital» in Poppins Bold. Poppins si usa solo qui. <F f="●" /></>}>
        <div className="dx-palco" style={{ maxWidth: 420 }}><img src={asset('brand/loghi/inrete-digital.png')} alt="Inrete Digital" style={{ width: 240 }} /></div>
      </Blocco>
      <Blocco titolo="Inwork · Relazioni & Istituzioni" nota={<>Format di tavoli di lavoro (dal 2013). Identità separata: logotipo sottile bianco su blu #0C75AC. Non usare il blu Inwork per Inrete. <F f="●" /></>}>
        <div className="dx-palco" style={{ maxWidth: 420, background: 'var(--ir-inwork-blu)', color: '#fff', fontWeight: 300, fontSize: 48, letterSpacing: '-.02em' }}>inwork</div>
      </Blocco>
      <Blocco titolo="Co-branding" nota={<>Loghi affiancati alla stessa altezza ottica, separati da un filetto verticale grigio; ognuno nei suoi colori (annuncio Inrete × OpenEconomics, 2026). <F f="●" /></>}>
        <div className="dx-palco" style={{ maxWidth: 560, gap: 24 }}>
          <Logo larghezza={170} /><span style={{ width: 1, height: 64, background: '#999' }} /><b style={{ fontSize: 30, letterSpacing: '-.02em' }}>OpenEconomics</b>
        </div>
      </Blocco>
    </Pagina>
  );
}
