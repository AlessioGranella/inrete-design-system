import { useEffect, useState, type JSX } from 'react';
import { Logo } from '../components/Logo';
import { Inizio } from './sections/Inizio';
import { Marchio } from './sections/Marchio';
import { Colore } from './sections/Colore';
import { Tipografia } from './sections/Tipografia';
import { Spazio } from './sections/Spazio';
import { Elementi, Immagini } from './sections/Elementi';
import { Componenti } from './sections/Componenti';
import { Modelli } from './sections/Modelli';
import { DownloadAsset, DownloadBrandbook } from './sections/Download';
import { Icone } from './sections/Icone';

const NAV: { gruppo: string; voci: { id: string; label: string; el: JSX.Element }[] }[] = [
  { gruppo: 'Partire da qui', voci: [{ id: 'inizio', label: 'Come funziona', el: <Inizio /> }] },
  { gruppo: 'Marchio', voci: [
    { id: 'marchio', label: 'Logo e versioni', el: <Marchio /> },
  ]},
  { gruppo: 'Fondamenta', voci: [
    { id: 'colore', label: 'Colore', el: <Colore /> },
    { id: 'tipografia', label: 'Tipografia', el: <Tipografia /> },
    { id: 'spazio', label: 'Spazio e griglia', el: <Spazio /> },
    { id: 'elementi', label: 'Elementi grafici', el: <Elementi /> },
    { id: 'immagini', label: 'Fotografia', el: <Immagini /> },
    { id: 'icone', label: 'Icone', el: <Icone /> },
  ]},
  { gruppo: 'Costruire', voci: [
    { id: 'componenti', label: 'Componenti', el: <Componenti /> },
    { id: 'modelli', label: 'Modelli di pagina', el: <Modelli /> },
  ]},
  { gruppo: 'Download', voci: [
    { id: 'download', label: 'Download asset', el: <DownloadAsset /> },
    { id: 'brandbook', label: 'Download brandbook', el: <DownloadBrandbook /> },
  ]},
];
const VOCI = NAV.flatMap(g => g.voci);
const daHash = () => { const id = window.location.hash.slice(1); return VOCI.some(v => v.id === id) ? id : 'inizio'; };

export function App() {
  const [attiva, setAttiva] = useState(daHash);
  useEffect(() => {
    const on = () => { setAttiva(daHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const corrente = VOCI.find(v => v.id === attiva)!;
  return (
    <div className="dx ir">
      <nav className="dx-nav">
        <div className="dx-nav__brand"><Logo larghezza={150} /><small>Design System · v0.2</small></div>
        {NAV.map(g => (
          <div className="dx-nav__group" key={g.gruppo}>
            <h5>{g.gruppo}</h5>
            {g.voci.map(v => <a key={v.id} href={`#${v.id}`} className="dx-nav__link" aria-current={attiva === v.id}>{v.label}</a>)}
          </div>
        ))}
        <p className="dx-nav__nota">Alessio Granella · dicembre 2026<br />● rilevato · ◆ deciso · ○ derivato</p>
      </nav>
      <main className="dx-main">{corrente.el}</main>
    </div>
  );
}
