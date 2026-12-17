import type { ReactNode } from 'react';
import { Pagina, Blocco, F } from '../Pagina';
import { Codice } from '../Codice';
import { TitoloSezione, LinkAzione, Pulsante, CardServizio, EtichettaArea, Fascia } from '../../components/Base';
import { Logo } from '../../components/Logo';

function Demo({ titolo, nota, children, codice, fonte }: { titolo: string; nota: ReactNode; children: ReactNode; codice: string; fonte: '●' | '○' }) {
  return (
    <Blocco titolo={<>{titolo} <F f={fonte} /></>} nota={nota}>
      <div className="dx-palco" style={{ justifyContent: 'flex-start', display: 'block' }}>{children}</div>
      <Codice>{codice}</Codice>
    </Blocco>
  );
}

export function Componenti() {
  return (
    <Pagina etichetta="Costruire" filigrana={<>COMPO-<br />NENTI</>} titolo="Componenti" intro="Ricavati dal sito in-rete.net e dal company profile. Spigoli vivi, filetti, niente ombre.">
      <Demo fonte="●" titolo="Header" nota="Logo a sinistra, menu Roboto Bold 16 px #474747 a destra, voce attiva rossa." codice={`<header className="ir-header"><div className="ir-container ir-header__in">
  <Logo larghezza={160} />
  <nav className="ir-nav"><a ⟦aria-current="page"⟧>Servizi</a>…</nav>
</div></header>`}>
        <header className="ir-header"><div className="ir-header__in" style={{ padding: '0 24px' }}>
          <Logo larghezza={160} />
          <nav className="ir-nav"><a href="#componenti" aria-current="page">Servizi</a><a href="#componenti">Chi siamo</a><a href="#componenti">Chi ci ha scelto</a><a href="#componenti">News</a><a href="#componenti">Contatti</a></nav>
        </div></header>
      </Demo>
      <Demo fonte="●" titolo="Titolo di sezione" nota="Roboto Bold con filetto nero 150 × 3 px a sinistra. Su fondo scuro il filetto diventa bianco." codice={`<TitoloSezione>What we do</TitoloSezione>
<TitoloSezione ⟦chiaro⟧>Chi ci ha scelto</TitoloSezione>`}>
        <TitoloSezione>What we do</TitoloSezione>
      </Demo>
      <Demo fonte="●" titolo="Link d'azione" nota="L'azione standard del sito: Roboto Bold 18 px rosso, sottolineatura 3 px lunga almeno 150 px." codice={`<LinkAzione href="/servizi" />          // «Scopri di più»
<LinkAzione ⟦chiaro⟧>Leggi lo studio</LinkAzione>`}>
        <div style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
          <LinkAzione />
          <div style={{ background: 'var(--ir-rosso)', padding: '20px 30px' }}><LinkAzione chiaro /></div>
        </div>
      </Demo>
      <Demo fonte="○" titolo="Pulsante" nota="Il sito non ha pulsanti pieni. Per moduli e CTA principali: rosso pieno, uno per vista; contorno nero per l'azione secondaria." codice={`<Pulsante>Invia la richiesta</Pulsante>
<Pulsante ⟦contorno⟧>Scarica il profilo</Pulsante>`}>
        <div style={{ display: 'flex', gap: 16 }}><Pulsante>Invia la richiesta</Pulsante><Pulsante contorno>Scarica il profilo</Pulsante></div>
      </Demo>
      <Demo fonte="●" titolo="Card servizio" nota="Bordo 1 px #DDDDDD, filetto rosso 3 px in basso, numero in alto a destra, titolo Roboto Bold 24/30 in basso, freccia lineare. Al passaggio il bordo diventa nero." codice={`<div className="ir-card-griglia">
  <CardServizio numero={1} titolo={<>Lobbying e<br />Advocacy</>} />
</div>`}>
        <div className="ir-card-griglia">
          <CardServizio numero={1} titolo={<>Lobbying e<br />Advocacy</>} />
          <CardServizio numero={2} titolo={<>Media Relations<br />e Crisis</>} />
          <CardServizio numero={3} titolo={<>Eventi e<br />Mostre</>} testo="Eventi istituzionali, aziendali e pubblici." />
        </div>
      </Demo>
      <Demo fonte="○" titolo="Etichetta d'area" nota="Quadratino nel colore dell'area di servizio: per news, casi studio, filtri." codice={`<EtichettaArea area="healthcare">Healthcare</EtichettaArea>`}>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <EtichettaArea area="lobbying">Lobbying e Advocacy</EtichettaArea><EtichettaArea area="eventi">Eventi</EtichettaArea>
          <EtichettaArea area="comunicazione">Comunicazione</EtichettaArea><EtichettaArea area="digital">Digital PR</EtichettaArea>
          <EtichettaArea area="healthcare">Healthcare</EtichettaArea>
        </div>
      </Demo>
      <Demo fonte="●" titolo="Fasce" nota="A tutta larghezza: bianca, grigia (grigio filetto), scura (nero) o rossa. La fascia rossa si usa al massimo una volta per pagina." codice={`<Fascia fondo="⟦scura⟧">…</Fascia>   // bianca · grigia · scura · rossa`}>
        <div style={{ margin: -40 }}>
          <Fascia fondo="scura" style={{ padding: '48px 0' }}><TitoloSezione chiaro>Chi ci ha scelto</TitoloSezione><p style={{ margin: 0 }}>Testo bianco su fondo scuro.</p></Fascia>
          <Fascia fondo="rossa" style={{ padding: '32px 0' }}><b>Esclusiva per gestione eventi e comunicazione di Regione Lombardia</b></Fascia>
        </div>
      </Demo>
    </Pagina>
  );
}
