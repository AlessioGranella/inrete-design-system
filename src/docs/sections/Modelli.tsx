import { Pagina, Blocco, F } from '../Pagina';
import { Logo } from '../../components/Logo';
import { TitoloSezione, LinkAzione, CardServizio, Dato, Fascia, Apertura, Citazione } from '../../components/Base';
import { asset } from '../../asset';

export function Modelli() {
  return (
    <Pagina etichetta="Costruire" filigrana={<>MODEL-<br />LI</>} titolo="Modelli di pagina" intro="Due composizioni fatte solo con i componenti del sistema.">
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
    </Pagina>
  );
}
