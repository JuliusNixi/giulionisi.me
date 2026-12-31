import { navigate } from 'astro:transitions/client';

import { translationsFunction } from '../../i18n/general-ui';

const navbar = document.querySelector('.navbar');
const langSwitcher = document.getElementById('lang-switcher');
const langPrefix = /^\/(en|it)(?=\/|$)/;

async function switchLang() {
    const lang = navbar.lang === 'en' ? 'it' : 'en';
    const { pathname, search, hash } = window.location;
    // Older links to Meme, Quote, Music, Knowledge and Files have no prefix.
    const destination = langPrefix.test(pathname)
        ? pathname.replace(langPrefix, '/' + lang)
        : '/' + lang + pathname;

    langSwitcher.disabled = true;
    try {
        await navigate(destination + search + hash);
    } finally {
        langSwitcher.disabled = false;
    }
}

function updateNavbarTranslations(lang) {
    navbar.lang = lang;
    window.LANG = lang;
    for (const flag of langSwitcher.children) {
        flag.hidden = flag.dataset.lang === lang;
    }

    const themeSwitcher = navbar.querySelector('#theme-switcher');
    themeSwitcher.setAttribute('aria-label', translationsFunction('nav.theme', lang));
    for (const option of themeSwitcher.querySelectorAll('input')) {
        option.title = translationsFunction('nav.theme.' + option.value, lang);
        option.setAttribute('aria-label', option.title);
    }
    
    // Get all translation keys.
    const translations = {
        home: translationsFunction('nav.home', lang),
        about: translationsFunction('nav.about', lang),
        cv: translationsFunction('nav.cv', lang),
        blog: translationsFunction('nav.blog', lang),
        projects: translationsFunction('nav.projects', lang),
        thingsILove: translationsFunction('nav.thingsILove', lang),
        utils: translationsFunction('nav.utils', lang),
        meme: translationsFunction('nav.meme', lang),
        quote: translationsFunction('nav.quote', lang),
        music: translationsFunction('nav.music', lang),
        knowledge: translationsFunction('nav.knowledge', lang),
        files: translationsFunction('nav.files', lang),
        plainTextPasswords: translationsFunction('nav.plainTextPasswords', lang)
    };

    // The persistent menu needs both the translated labels and their destinations.
    const navbarLinks = document.querySelectorAll('.navbar-element a');
    navbarLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            if (langPrefix.test(href)) {
                link.setAttribute('href', href.replace(langPrefix, '/' + lang));
            }
            // Update text based on the link's destination
            if (href.includes('/About')) {
                link.textContent = translations.about;
            } else if (href.includes('/CV')) {
                link.textContent = translations.cv;
            } else if (href.includes('/Blog')) {
                link.textContent = translations.blog;
            } else if (href.includes('/Projects')) {
                link.textContent = translations.projects;
            } else if (href.includes('/Meme')) {
                link.textContent = translations.meme;
            } else if (href.includes('/Quote')) {
                link.textContent = translations.quote;
            } else if (href.includes('/Music')) {
                link.textContent = translations.music;
            } else if (href.includes('/Knowledge')) {
                link.textContent = translations.knowledge;
            } else if (href.includes('/Files')) {
                link.textContent = translations.files;
            } else if (href.includes('shm.to')) {
                link.textContent = translations.plainTextPasswords;
            } else {
                link.textContent = translations.home;
            }
        }
    });

    // Update dropdown titles TEXT.
    const dropdownSummaries = document.querySelectorAll(".navbar summary.close-dropdown");
    dropdownSummaries.forEach(summary => {
        const currentText = summary.textContent.trim();
        if (currentText === translationsFunction('nav.thingsILove', 'en') || currentText === translationsFunction('nav.thingsILove', 'it')) {
            summary.textContent = translations.thingsILove;
        } else if (currentText === translationsFunction('nav.utils', 'en') || currentText === translationsFunction('nav.utils', 'it')) {
            summary.textContent = translations.utils;
        }
    });

}

if (navbar && langSwitcher) {
    langSwitcher.addEventListener('click', switchLang);
    updateNavbarTranslations(navbar.lang);

    // Astro keeps this navbar across pages. Sync before the new view is painted.
    document.addEventListener('astro:after-swap', () => {
        navbar.querySelectorAll('details[open]').forEach(menu => menu.open = false);
        // A focused link keeps the persistent mobile dropdown open via :focus-within.
        navbar.querySelector('.navbar-start .dropdown a:focus')?.blur();
        const lang = window.location.pathname.match(langPrefix)?.[1] ?? document.documentElement.lang;
        if (lang !== navbar.lang) updateNavbarTranslations(lang);
    });
}
