/**
 * Token Inrete — specchio JS di styles/colors_and_type.css. Tenere allineati a mano.
 * Fonte: ● rilevato · ◆ deciso · ○ derivato.
 */
export type Fonte = '●' | '◆' | '○';
export interface Colore { token: string; nome: string; hex: string; uso: string; fonte: Fonte; cmyk?: string; }

export const COLORI_MARCHIO: Colore[] = [
  { token: '--ir-rosso', nome: 'Rosso Inrete', hex: '#E40427', cmyk: 'C0 M100 Y85 K0', fonte: '◆', uso: '«in» del logo, numeri chiave, link, filetti attivi, numero di pagina, città. Unico rosso ammesso.' },
  { token: '--ir-grafite', nome: 'Grafite', hex: '#4A4949', cmyk: 'C0 M0 Y0 K85', fonte: '◆', uso: '«rete» e payoff del logo. Non per il testo corrente.' },
  { token: '--ir-nero', nome: 'Nero', hex: '#000000', fonte: '●', uso: 'Testo corrente, titoli, numeri grandi.' },
  { token: '--ir-bianco', nome: 'Bianco', hex: '#FFFFFF', fonte: '●', uso: 'Fondo di tutte le pagine di contenuto.' },
];

export const NEUTRI: Colore[] = [
  { token: '--ir-grigio-etichetta', nome: 'Grigio etichetta', hex: '#434343', fonte: '●', uso: 'Etichetta di sezione, didascalie, testo secondario. 9,89:1 su bianco.' },
  { token: '--ir-grigio-filetto', nome: 'Grigio filetto', hex: '#DDDDDD', fonte: '●', uso: 'Bordi e righe di tabella, filigrane, parte grigia dell’anello, fondi grigi.' },
];

export const SCALA_ROSSO: Record<number, string> = {
  50: '#FFF0EE', 100: '#FFDDD9', 200: '#FFC0B9', 300: '#FF9890', 400: '#FA6963',
  500: '#E40427', 600: '#C4051D', 700: '#A6040C', 800: '#8A0001', 900: '#6D0001',
};

export const AREE: Colore[] = [
  { token: '--ir-area-lobbying', nome: 'Lobbying e Advocacy', hex: '#1A648B', fonte: '●', uso: 'Blu' },
  { token: '--ir-area-eventi', nome: 'Eventi', hex: '#B02B56', fonte: '●', uso: 'Bordeaux' },
  { token: '--ir-area-comunicazione', nome: 'Comunicazione e Media Relations', hex: '#4E4E50', fonte: '●', uso: 'Grigio scuro' },
  { token: '--ir-area-digital', nome: 'Digital PR', hex: '#E83C3C', fonte: '●', uso: 'Rosso chiaro' },
  { token: '--ir-area-healthcare', nome: 'Healthcare', hex: '#008B6A', fonte: '●', uso: 'Verde' },
];

export const FONT = {
  display: "'Montserrat', 'Arial Black', sans-serif",
  testo: "'Roboto', 'Helvetica Neue', Arial, sans-serif",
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
