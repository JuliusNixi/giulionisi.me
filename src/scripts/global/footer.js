import { translationsFunction } from '../../i18n/general-ui';

window.typeItInstanceFooter = null;
window.kuteAnimationFooter = null;

async function typeAndHeartEffect() {

  const TypeIt = (await import('typeit')).default;
  
  const technologies = [
    {"name": "Astro", "link": "https://astro.build"},
    {"name": "Tailwind CSS", "link": "https://tailwindcss.com"},
    {"name": "daisyUI", "link": "https://daisyui.com"},
    {"name": "TypeIt", "link": "https://www.typeitjs.com"},
    {"name": "Font Awesome", "link": "https://fontawesome.com/"},
  ];

  function cleanupPreviousAnimations() {
    if (window.typeItInstanceFooter != null) {
      window.typeItInstanceFooter.destroy();
      window.typeItInstanceFooter = null;
    }
    if (window.kuteAnimationFooter != null) {
      window.kuteAnimationFooter.cancel();
      window.kuteAnimationFooter = null;
    }
  }

  // Writing techs.
  function writeTechs() {
    
    window.typeItInstanceFooter = new TypeIt("#techs", {
      afterComplete: writeTechs,
      lifeLike: true
    });

    technologies.forEach(tech => {
      const timedelay = (Math.floor(Math.random() * 3) + 1) * 1000;
      const link = `<a style="text-decoration: underline;" href="${tech.link}">${tech.name}</a>`;
      window.typeItInstanceFooter.type(link, {delay: timedelay}).delete(null, {delay: timedelay});
    });

    window.typeItInstanceFooter.go();
  }

  cleanupPreviousAnimations();
  writeTechs();

  // Animating heart in the footer.
  const heartWrapper = document.querySelector('#heart-wrapper');
  if (heartWrapper) {
    window.kuteAnimationFooter = heartWrapper.animate({ transform: ["scale(1)", "scale(1.5)"] }, { duration: 1000, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  }

}

// Cesar.
function decrypt(text, shift = 42) {
    // This will not work anymore in a millennium, but I think will no longer be my problem.
    shift = new Date().getFullYear().toString().split('')
    shift = Number(shift[0]) + Number(shift[1]) + 1
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const isUpperCase = char === char.toUpperCase();
            const base = isUpperCase ? 65 : 97;
            return String.fromCharCode(((code - base - shift + 26) % 26) + base);
        }
        return char;
    }).join('');
}

// Reinitialize after each page transition.
// Footer typing effect.
document.addEventListener('astro:page-load', typeAndHeartEffect);

function contact(event) {
  event.preventDefault();
  const lang = window.LANG ?? document.documentElement.lang;
  const i = prompt(translationsFunction('footer.envelope.captchatext', lang));
  if (i && i.toLowerCase().trim() == decrypt("jlxolr")) window.open(`mailto:${decrypt("sxeolf@jlxolrqlvl.lw")}`, '_blank');
  else alert(translationsFunction('footer.envelope.captchawrong', lang));
}

// Bind to the new footer before the language transition is painted.
function bindEnvelope() {
  document.getElementById('envelope')?.addEventListener('click', contact);
}
bindEnvelope();
document.addEventListener('astro:after-swap', bindEnvelope);
