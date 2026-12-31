import { translationsFunction } from '../i18n/general-ui';
import { captions } from '../i18n/memes';
import { bindRandomItem } from './random-item';

const images = import.meta.glob("../images/meme/*.{jpeg,jpg,png,webp}", {
  eager: true,
  import: "default",
});

const memes = Object.entries(images).map(([path, { src, width, height }]) => {
  const name = path.split("/").pop().split(".")[0];
  // A parità di superficie, le strisce orizzontali hanno più spazio per il testo.
  const widthFactor = Math.sqrt(width / height);
  return { name, src, widthFactor };
});

bindRandomItem('change-meme', memes, (meme, lang) => {
  const image = document.getElementById('meme');
  const caption = captions[meme.name]?.[lang];
  image.style.setProperty('--width-factor', meme.widthFactor);
  image.alt = caption?.alt ?? 'Meme';
  image.src = meme.src;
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
