// Compact, localised descriptions and initial metadata for the static page.
// WebCards refreshes the list and the metadata, including newly published repositories.
export interface Project {
  name: string;
  en: string;
  it: string;
  year: number;
  language?: string;
  fork?: boolean;
  stars?: number;
}

export const projects: Project[] = [
  {
    name: 'YAAM', year: 2026, language: 'JavaScript',
    it: 'Un’app multipiattaforma per usare insieme più modelli di IA attraverso le rispettive interfacce da terminale.',
    en: 'A cross-platform workspace for running multiple AI models side by side through their native command-line tools.',
  },
  {
    name: 'dhcp-starvation-detector', year: 2026,
    it: 'Rileva gli attacchi che esauriscono gli indirizzi IP disponibili su un server DHCP.',
    en: 'Detects attacks that exhaust a DHCP server’s pool of available IP addresses.',
  },
  {
    name: 'sgr', year: 2026, language: 'C', fork: true,
    it: 'Raccolta dei progetti del corso di Gestione di reti dell’Università di Pisa.',
    en: 'A collection of student projects from the Network Management course at the University of Pisa.',
  },
  {
    name: 'dove-unipi', year: 2025, language: 'HTML', fork: true,
    it: 'Mappe interattive per trovare aule, piani ed edifici del Polo Fibonacci a Pisa.',
    en: 'Interactive floor plans to help students find classrooms and buildings at the University of Pisa’s Polo Fibonacci.',
  },
  {
    name: 'CROSS', year: 2025, language: 'Java',
    it: 'Un sistema di scambio per gestire ordini di acquisto e vendita da terminale, con un server multithread in Java.',
    en: 'A command-line trading system with a shared order book and a multithreaded Java server.',
  },
  {
    name: 'unipi-free-classrooms-now', year: 2025, language: 'Python', stars: 1,
    it: 'Mostra quali aule dell’Università di Pisa sono libere in questo momento.',
    en: 'Find out which classrooms are free right now at the University of Pisa.',
  },
  {
    name: 'SAT-Tools', year: 2024, language: 'Python',
    it: 'Strumenti per generare formule booleane e verificare se esiste un’assegnazione che le rende vere.',
    en: 'Tools for generating Boolean formulas and finding assignments that make them true.',
  },
  {
    name: 'GitHub-Repos-WebCards', year: 2024, language: 'JavaScript',
    it: 'La libreria che aggiorna queste schede con i dati pubblici dei repository GitHub.',
    en: 'The library that keeps these cards up to date using public data from GitHub repositories.',
  },
  {
    name: 'Boggle', year: 2024, language: 'C', stars: 1,
    it: 'Un gioco di parole multigiocatore da terminale, con client e server scritti in C.',
    en: 'A multiplayer word game played in the terminal, with a client and server written in C.',
  },
  {
    name: 'jCOT', year: 2022, language: 'Python',
    it: 'Uno script Python per scaricare, aggiornare e consultare i dati dei report Commitments of Traders.',
    en: 'A Python script for downloading, updating and searching Commitments of Traders reports.',
  },
  {
    name: 'merry-christmas-cpp', year: 2021, language: 'C++',
    it: 'Un piccolo programma in C++ che disegna un albero di Natale colorato nel terminale di Windows.',
    en: 'A small C++ program that draws a Christmas tree with colourful lights in the Windows terminal.',
  },
  {
    name: 'tinder-inbrowserjs-autolike', year: 2021, language: 'JavaScript',
    it: 'Automatizza i like su Tinder con uno script eseguito direttamente nel browser.',
    en: 'A JavaScript snippet that automates likes on Tinder directly in the browser.',
  },
];
