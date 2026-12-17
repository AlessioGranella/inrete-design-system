/**
 * Token Inrete — specchio JS di styles/colors_and_type.css. Tenere allineati a mano.
 * Fonte: ● rilevato · ◆ deciso · ○ derivato.
 */
export type Fonte = '●' | '◆' | '○';
export interface Colore { token: string; nome: string; hex: string; uso: string; fonte: Fonte; }

export const COLORI_MARCHIO: Colore[] = [
  { token: '--ir-rosso', nome: 'Rosso Inrete', hex: '#E4172A', fonte: '◆', uso: '«in» del logo, numeri chiave, link, filetti attivi, numero di pagina, città. Unico rosso ammesso.' },
  { token: '--ir-grafite', nome: 'Grafite', hex: '#4A494A', fonte: '●', uso: '«rete» e payoff del logo. Non per il testo corrente.' },
  { token: '--ir-nero', nome: 'Nero', hex: '#000000', fonte: '●', uso: 'Testo corrente, titoli, numeri grandi.' },
  { token: '--ir-bianco', nome: 'Bianco', hex: '#FFFFFF', fonte: '●', uso: 'Fondo di tutte le pagine di contenuto.' },
];

export const NEUTRI: Colore[] = [
  { token: '--ir-grigio-etichetta', nome: 'Grigio etichetta', hex: '#434343', fonte: '●', uso: 'Etichetta di sezione, didascalie forti.' },
  { token: '--ir-grigio-testo', nome: 'Grigio testo', hex: '#6B6B6B', fonte: '○', uso: 'Testo secondario, note. 5,33:1 su bianco.' },
  { token: '--ir-grigio-filetto', nome: 'Grigio filetto', hex: '#DDDDDD', fonte: '●', uso: 'Bordi delle card, righe di tabella.' },
  { token: '--ir-grigio-filigrana', nome: 'Grigio filigrana', hex: '#EBEBEB', fonte: '●', uso: 'Titoli in filigrana, parte grigia dell’anello.' },
  { token: '--ir-grigio-fondo', nome: 'Grigio fondo', hex: '#ECECEC', fonte: '●', uso: 'Pagine divisorie, box delle icone, muro loghi.' },
  { token: '--ir-grigio-forte', nome: 'Grigio forte', hex: '#DBDBDB', fonte: '●', uso: 'Filigrana sulle pagine divisorie, parole piene della copertina.' },
  { token: '--ir-scuro', nome: 'Scuro', hex: '#272727', fonte: '●', uso: 'Fasce scure del sito.' },
  { token: '--ir-salmone', nome: 'Salmone', hex: '#F9C5B7', fonte: '●', uso: 'Solo archi della copertina tipografica.' },
];

export const SCALA_ROSSO: Record<number, string> = {
  50: '#FFF0EE', 100: '#FFDDD9', 200: '#FFC0B9', 300: '#FF988F', 400: '#FA6962',
  500: '#E4172A', 600: '#C5001A', 700: '#A70008', 800: '#8A0000', 900: '#6D0000',
};

export const AREE: Colore[] = [
  { token: '--ir-area-lobbying', nome: 'Lobbying e Advocacy', hex: '#1A648B', fonte: '●', uso: 'Blu' },
  { token: '--ir-area-eventi', nome: 'Eventi', hex: '#B02B56', fonte: '●', uso: 'Bordeaux' },
  { token: '--ir-area-comunicazione', nome: 'Comunicazione e Media Relations', hex: '#4E4E50', fonte: '●', uso: 'Grigio scuro' },
  { token: '--ir-area-digital', nome: 'Digital PR', hex: '#E83C3C', fonte: '●', uso: 'Rosso chiaro' },
  { token: '--ir-area-healthcare', nome: 'Healthcare', hex: '#008B6A', fonte: '●', uso: 'Verde' },
];

export const SOTTO_BRAND: Colore[] = [
  { token: '--ir-digital-blu', nome: 'Inrete Digital', hex: '#003658', fonte: '●', uso: '«in» e punti del logo Digital.' },
  { token: '--ir-inwork-blu', nome: 'Inwork', hex: '#0C75AC', fonte: '●', uso: 'Fascia del format sul sito.' },
];

export const FONT = {
  display: "'Montserrat', 'Arial Black', sans-serif",
  testo: "'Roboto', 'Helvetica Neue', Arial, sans-serif",
  digital: "'Poppins', 'Roboto', sans-serif",
} as const;

export interface StileTesto { ruolo: string; classe: string; font: string; web: string; stampa: string; note: string; fonte: Fonte; }
export const SCALA_TIPO: StileTesto[] = [
  { ruolo: 'Display', classe: 'ir-display', font: 'Montserrat 800', web: '56–96 px / 0,95', stampa: '70 pt', note: 'Maiuscolo. Numeri chiave, filigrane, copertine.', fonte: '●' },
  { ruolo: 'Titolo 1', classe: 'ir-h1', font: 'Roboto 700', web: '40–60 px / 1,18', stampa: '—', note: 'Titolo di pagina.', fonte: '●' },
  { ruolo: 'Titolo 2', classe: 'ir-h2', font: 'Roboto 700', web: '30–40 px / 1,2', stampa: '—', note: 'Titolo di sezione, con filetto nero a sinistra.', fonte: '●' },
  { ruolo: 'Titolo 3', classe: 'ir-h3', font: 'Roboto 700', web: '24 px / 1,25', stampa: '—', note: 'Titolo di card.', fonte: '●' },
  { ruolo: 'Titolo 4', classe: 'ir-h4', font: 'Roboto 700', web: '20 px / 1,35', stampa: '15 pt / 20,7', note: 'Titolo di paragrafo. Maiuscola solo iniziale.', fonte: '●' },
  { ruolo: 'Apertura', classe: 'ir-lead', font: 'Roboto 400', web: '20–26 px / 1,35', stampa: '—', note: 'Testo d’apertura della home.', fonte: '●' },
  { ruolo: 'Testo', classe: 'ir-body', font: 'Roboto 400 + 700', web: '17 px / 1,5', stampa: '12 pt / 16,6', note: 'Grassetto sulle parole chiave.', fonte: '●' },
  { ruolo: 'Piccolo', classe: 'ir-small', font: 'Roboto 400', web: '14 px / 1,45', stampa: '8,5 pt', note: 'Note, didascalie. Mai sotto 12 px.', fonte: '○' },
  { ruolo: 'Etichetta', classe: 'ir-label', font: 'Roboto 700', web: '15 px', stampa: '15 pt', note: 'Maiuscolo, #434343, sotto l’anello.', fonte: '●' },
];

export const SPAZIO = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128] as const;
export const LAYOUT = { container: 1180, gutter: 20, radius: 0, filettoAccento: 3, filettoTitolo: 3, filettoTitoloLunghezza: 150 } as const;
