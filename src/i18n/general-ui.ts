
  export const defaultLang = 'en';
  
  type TranslationKey = 'meta.description'|

                        'nav.home' | 
                        'nav.about' |
                        'nav.cv' |
                        'nav.blog' |
                        'nav.projects' |
                        'nav.thingsILove' |
                        'nav.utils' |
                        'nav.meme' |
                        'nav.quote' |
                        'nav.music' |
                        'nav.knowledge' |
                        'nav.files' |
                        'nav.plainTextPasswords' |
                        'nav.theme' |
                        'nav.theme.light' |
                        'nav.theme.dark' |
                        'nav.theme.system' |
                        
                        'footer.crafted' |  
                        'footer.used' |
                        'footer.by' |
                        'footer.email' |
                        'footer.envelope.captchatext' |
                        'footer.envelope.captchawrong' |

                        'homepage.hello' |
                        'homepage.photoalt' |

                        'about.timeline.born' |
                        'about.timeline.firstpc' |
                        'about.timeline.startprogramming' |
                        'about.timeline.highschool' |

                        'blog.tags.all' |
                        'blog.publishedon' |

                        'meme.intro' |
                        'meme.open' |
                        'meme.change' |
                        'meme.by' |
                        'quote.intro' |
                        'quote.change' |
                        'music.intro' |
                        'music.open' |
                        'knowledge.intro' |
                        'files.intro' |
                        'files.open' |

                        'projects.stars' |
                        'projects.created' |
                        'projects.open' |
                        'projects.all' |
                        'projects.filter' |
                        'projects.filter.all' |
                        'projects.filter.professional' |
                        'projects.filter.academic' |
                        'projects.filter.hobby' |
                        'projects.filter.loading' |
                        'projects.filter.empty' |
                        'projects.filter.error' |
                        'projects.filter.count' |

                        'titles.homepage' |
                        'titles.about' |
                        'titles.cv' |
                        'titles.blog' |
                        'titles.projects' |
                        'titles.thingsILove' |
                        'titles.utils' |
                        'titles.meme' |
                        'titles.quote' |
                        'titles.music' |
                        'titles.knowledge' |
                        'titles.files' |
                        'titles.plainTextPasswords';

  export const translations = {
    en: {
      'meta.description': 'Giulio Nisi\'s Personal Site',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.cv': 'CV',
      'nav.blog': 'Blog',
      'nav.projects': 'Projects',
      'nav.thingsILove': 'Things I love',
      'nav.utils': 'Utils',
      'nav.meme': 'Meme',
      'nav.quote': 'Quote',
      'nav.music': 'Music',
      'nav.knowledge': 'Knowledge',
      'nav.files': 'Files',
      'nav.plainTextPasswords': 'Plain Text Passwords',
      'nav.theme': 'Choose theme',
      'nav.theme.light': 'Light',
      'nav.theme.dark': 'Dark',
      'nav.theme.system': 'System',

      'footer.crafted': 'Crafted from scratch with',
      'footer.used': 'Used awesome technologies like:',
      'footer.by': 'by',
      'footer.email': 'Send me an email',
      'footer.envelope.captchatext': 'Captcha anti stupid simple bot/crawler. What is the name of the author of this website?',
      'footer.envelope.captchawrong': 'Go away stupid bot, and don\'t fill my webmail with trash! 👿',

      'homepage.hello': 'Hello, I\'m',
      'homepage.photoalt': 'My photo.',

      'about.timeline.born': 'Born',
      'about.timeline.firstpc': 'First PC',
      'about.timeline.startprogramming': 'Started programming',
      'about.timeline.highschool': 'Highschool Diploma',

      'blog.tags.all': 'All',
      'blog.publishedon': 'Published on',

      'meme.intro': 'This page shows some meme that i love. Some could be too much nerdy to be understood by everyone... 🤓',
      'meme.open': 'Open the original image in a new tab',
      'meme.change': 'Change Meme',
      'meme.by': 'By: XKCD',
      'quote.intro': 'This page has some inspirational quotes that I love...',
      'quote.change': 'Change Quote',
      'music.intro': 'This page has some of my favourite music (and some film scenes)...',
      'music.open': 'Open on YouTube in a new tab',
      'knowledge.intro': 'This page has some blog posts/video that i found interesting and i hope could be the same for someone else... Some are avaible only in italian.',
      'files.intro': 'This page has some stuff that i used to share...',
      'files.open': 'Open',

      'projects.stars': 'GitHub stars',
      'projects.created': 'Year created',
      'projects.open': 'Opens GitHub in a new tab.',
      'projects.all': 'All repositories on GitHub',
      'projects.filter': 'Filter projects by category',
      'projects.filter.all': 'All',
      'projects.filter.professional': 'Professional',
      'projects.filter.academic': 'Academic',
      'projects.filter.hobby': 'Hobby',
      'projects.filter.loading': 'Loading project categories…',
      'projects.filter.empty': 'No projects in this category yet.',
      'projects.filter.error': 'GitHub topics are unavailable. Select All to see the projects.',
      'projects.filter.count': 'Projects shown',
      
      'titles.homepage': 'Home Page',
      'titles.about': 'About',
      'titles.cv': 'CV',
      'titles.blog': 'Blog',
      'titles.projects': 'Projects',
      'titles.thingsILove': 'Things I love',
      'titles.utils': 'Utils',
      'titles.meme': 'Meme',
      'titles.quote': 'Quote',
      'titles.music': 'Music',
      'titles.knowledge': 'Knowledge',
      'titles.files': 'Files',
      'titles.plainTextPasswords': 'Plain Text Passwords',
       },
    it: {
      'meta.description': 'Sito personale di Giulio Nisi',

      'nav.home': 'Pagina Principale',
      'nav.about': 'Su di me',
      'nav.cv': 'CV',
      'nav.blog': 'Blog',
      'nav.projects': 'Progetti',
      'nav.thingsILove': 'Cose che amo',
      'nav.utils': 'Utilità',
      'nav.meme': 'Meme',
      'nav.quote': 'Citazione',
      'nav.music': 'Musica',
      'nav.knowledge': 'Conoscenza',
      'nav.files': 'File',
      'nav.plainTextPasswords': 'Password in Testo Chiaro',
      'nav.theme': 'Scegli tema',
      'nav.theme.light': 'Chiaro',
      'nav.theme.dark': 'Scuro',
      'nav.theme.system': 'Sistema',

      'footer.crafted': 'Creato da zero con',
      'footer.used': 'Utilizzato tecnologie fantastiche come:',
      'footer.by': 'da',
      'footer.email': 'Scrivimi un’email',
      'footer.envelope.captchatext': 'Captcha anti stupido semplice bot/crawler. Qual è il nome dell\'autore di questo sito web?',
      'footer.envelope.captchawrong': 'Vai via stupido bot, e non riempire la mia email con spam! 👿',

      'homepage.hello': 'Ciao, sono',
      'homepage.photoalt': 'La mia foto.',

      'about.timeline.born': 'Nato',
      'about.timeline.firstpc': 'Primo PC',
      'about.timeline.startprogramming': 'Iniziato a programmare',
      'about.timeline.highschool': 'Diploma di Scuola Superiore',

      'blog.tags.all': 'Tutti',
      'blog.publishedon': 'Pubblicato il',

      'meme.intro': 'Ecco alcuni dei miei meme preferiti. Per capirli tutti bisogna essere un po’ nerd… 🤓',
      'meme.open': 'Apri l’immagine originale in una nuova scheda',
      'meme.change': 'Cambia meme',
      'meme.by': 'Di XKCD',
      'quote.intro': 'Ecco alcune citazioni che mi ispirano…',
      'quote.change': 'Cambia citazione',
      'music.intro': 'Qui trovi alcuni dei miei brani preferiti e qualche scena di film…',
      'music.open': 'Apri su YouTube in una nuova scheda',
      'knowledge.intro': 'Ho raccolto qui alcuni articoli e video che ho trovato interessanti. Spero che piacciano anche a te! Alcuni sono disponibili solo in italiano.',
      'files.intro': 'Qui trovi alcuni file che ho condiviso nel tempo.',
      'files.open': 'Apri',

      'projects.stars': 'Stelle su GitHub',
      'projects.created': 'Anno di creazione',
      'projects.open': 'Apre GitHub in una nuova scheda.',
      'projects.all': 'Tutti i repository su GitHub',
      'projects.filter': 'Filtra i progetti per categoria',
      'projects.filter.all': 'Tutti',
      'projects.filter.professional': 'Professionali',
      'projects.filter.academic': 'Accademici',
      'projects.filter.hobby': 'Hobby',
      'projects.filter.loading': 'Caricamento delle categorie…',
      'projects.filter.empty': 'Ancora nessun progetto in questa categoria.',
      'projects.filter.error': 'I topic di GitHub non sono disponibili. Seleziona Tutti per vedere i progetti.',
      'projects.filter.count': 'Progetti mostrati',

      'titles.homepage': 'Pagina Principale',
      'titles.about': 'Su di me',
      'titles.cv': 'CV',
      'titles.blog': 'Blog',
      'titles.projects': 'Progetti',
      'titles.thingsILove': 'Cose che amo',
      'titles.utils': 'Utilità',
      'titles.meme': 'Meme',
      'titles.quote': 'Citazione',
      'titles.music': 'Musica',
      'titles.knowledge': 'Conoscenza',
      'titles.files': 'File',
      'titles.plainTextPasswords': 'Password in Testo Chiaro',

 }
  } as const;

export function translationsFunction(key: TranslationKey, locale: string): string {
  // key is the required word to translate.
  // locale is the desired language to translate to.
  return translations[locale as keyof typeof translations][key];
}
