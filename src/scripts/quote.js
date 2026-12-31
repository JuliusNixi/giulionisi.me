import { quotes } from '../i18n/quotes';
import { bindRandomItem } from './random-item';

bindRandomItem('change-quote', quotes, (quote, lang) => {
  const { text, author } = quote[lang];
  document.getElementById('quote').textContent = text;
  document.getElementById('author').textContent = '~ ' + author;
});
