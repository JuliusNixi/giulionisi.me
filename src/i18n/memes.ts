interface Caption {
  alt: string;
  description?: string;
  translation?: string;
}

// Keep the original artwork. The Italian text is also available below each image.
export const captions: Record<string, { en: Caption; it: Caption }> = {
  chirstmasdog: {
    en: { alt: "A Christmas Dog And Christmas Tree Meme" },
    it: {
      alt: "Un cane sdraiato accanto all’albero di Natale",
      translation: "Quindi io non posso portare in casa un bastoncino… e voi potete portarci un albero intero?",
    },
  },
  goldendisaster: {
    en: { alt: "Golden Retriever Disaster Meme" },
    it: {
      alt: "Un golden retriever tutto fiero davanti a una stanza piena di carta strappata",
      translation: "Bentornati a casa, mamma e papà! Vi piace come ho sistemato la stanza?",
    },
  },
  huskyconfusedpc: {
    en: {
      alt: "A Confused Husky Working On PC Meme",
      description: "Me when I'm trying to make working the code of this fantastic website.",
    },
    it: {
      alt: "Un husky perplesso con le zampe sulla tastiera",
      translation: "Non ho la minima idea di cosa stia facendo.",
      description: "Io quando cerco di far funzionare il codice di questo fantastico sito.",
    },
  },
  slothlazy: {
    en: {
      alt: "Lazy Sloth Meme",
      description: "Me when I'm trying to write a new post for this website.",
    },
    it: {
      alt: "Un bradipo che sonnecchia con una zampa a penzoloni",
      translation: "Sono troppo pigro per smettere di essere pigro.",
      description: "Io quando provo a scrivere un nuovo articolo per questo sito.",
    },
  },
  smilinggolden: {
    en: { alt: "Smiling Golden Retriever Meme" },
    it: {
      alt: "Un cucciolo di golden retriever con un sorriso compiaciuto",
      translation: "Quando il tuo umano chiede «Chi è un bravo cucciolo?» e tu sai già che sei tu.",
    },
  },
  tspoptimization: {
    en: { alt: "TSP Optimization Meme" },
    it: { alt: "Il problema del commesso viaggiatore visto da un adulto come una serie di formule e da un bambino come un gioco in cui unire i puntini" },
  },
  unixdating: {
    en: { alt: "Unix Dating Meme" },
    it: {
      alt: "Un appuntamento raccontato con una sequenza di comandi Unix tatuata su un braccio",
      translation: "Il codice è arte.",
    },
  },
  winniethink: {
    en: { alt: "Winnie thinking" },
    it: {
      alt: "Winnie the Pooh si concentra con una zampa sulla fronte",
      translation: "Pensa, pensa, pensa.",
    },
  },
  xkcdengsylogism: {
    en: { alt: "Engineering Stock Market Sylogism Meme" },
    it: {
      alt: "Un ingegnere davanti al computer ragiona su come investire in borsa",
      translation: `Il sillogismo di un ingegnere
1. Me la cavo bene con i numeri.
2. La borsa è fatta di numeri.
3. Quindi io… Ehi, dove sono finiti tutti i miei soldi?`,
    },
  },
  xkcdlotofpcwork: {
    en: { alt: "A Lot Of Work For The PC To See A Cat Meme" },
    it: {
      alt: "Una persona al computer riflette su quanta potenza di calcolo serva per guardare il video di un gatto",
      translation: `Un processore x64 sfreccia a miliardi di cicli al secondo per eseguire il kernel XNU, che si fa in quattro per gestire tutte le astrazioni previste da POSIX e creare Darwin, il sistema su cui si basa OS X. A sua volta, OS X si dà da fare per eseguire Firefox e il suo motore di rendering Gecko, che crea un oggetto Flash che disegna decine di fotogrammi al secondo…

…perché volevo vedere un gatto saltare in una scatola e ribaltarsi.

Sono un dio.`,
    },
  },
  xkcdovereng: {
    en: {
      alt: "Overengineering Meme",
      description: "Me writing a simple hello world program that automatic translate itself based on the user's location in the new programming language i want to learn.",
    },
    it: {
      alt: "A tavola, una semplice richiesta di passare il sale si trasforma in un progetto di ingegneria",
      description: "Io che, per imparare un nuovo linguaggio di programmazione, scrivo un semplice «Ciao, mondo!» che si traduce da solo in base alla posizione dell’utente.",
      translation: `«Mi passi il sale?»
«Ho detto…»
«Lo so. Sto sviluppando un sistema per passarti qualsiasi condimento.»
«Sono passati venti minuti!»
«Alla lunga ci farà risparmiare tempo!»`,
    },
  },
  xkcdtsp: {
    en: { alt: "TSP Meme" },
    it: {
      alt: "Un commesso viaggiatore risolve il problema del percorso ottimale mettendosi a vendere online",
      translation: `Ricerca esaustiva — O(n!)
Algoritmi di programmazione dinamica — O(n² 2ⁿ)
Vendere su eBay — O(1)

«Stai ancora lavorando al tuo itinerario?»
«Sta’ un po’ zitto!»`,
    },
  },
};
