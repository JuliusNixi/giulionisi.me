import { translationsFunction } from '../i18n/general-ui';
import { captions } from '../i18n/memes';
import { bindRandomItem } from './random-item';

const images = import.meta.glob("../images/meme/*.{jpeg,jpg,png,webp}", {
  eager: true,
  import: "default",
});

const memes = Object.entries(images).map(([path, { src, width, height }]) => {
  const name = path.split("/").pop().split(".")[0];
  return { name, src, width, ratio: width / height };
});

let latestRequest = 0;

bindRandomItem('change-meme', memes, async (meme, lang) => {
  const request = ++latestRequest;
  const current = document.getElementById('meme');
  // Prepara il nuovo meme fuori dalla pagina, con gli stessi stili di Astro.
  const image = current.cloneNode(false);
  const caption = captions[meme.name]?.[lang];
  image.style.setProperty('--original-width', `${meme.width}px`);
  image.style.setProperty('--ratio', meme.ratio);
  image.alt = caption?.alt ?? 'Meme';
  image.src = meme.src;

  try {
    await image.decode();
  } catch {
    // Se il caricamento fallisce, mantieni il meme visibile.
    return;
  }

  // Nel frattempo l'utente potrebbe aver cliccato di nuovo o cambiato pagina.
  if (request !== latestRequest || !current.isConnected) return;
  current.replaceWith(image);
  document.getElementById('meme-original').href = meme.src;
  document.getElementById('author').textContent = meme.name.startsWith('xkcd')
    ? translationsFunction('meme.by', lang) : '';
  document.getElementById('description').textContent = caption?.description ?? '';

  const translation = document.getElementById('meme-translation');
  if (translation) {
    translation.hidden = !caption?.translation;
    translation.querySelector('p').textContent = caption?.translation ?? '';
  }
});
