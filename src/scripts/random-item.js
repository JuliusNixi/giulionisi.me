// Astro swaps the page when changing language. Keep the same item for that
// transition, and start a fresh selection after visiting another section.
export function bindRandomItem(buttonId, items, render) {
  let current;

  document.addEventListener('astro:page-load', () => {
    const button = document.getElementById(buttonId);
    if (!button || !items.length) {
      current = undefined;
      return;
    }

    const lang = document.documentElement.lang;
    function change() {
      const choices = items.filter(item => item !== current);
      current = choices[Math.floor(Math.random() * choices.length)] ?? items[0];
      render(current, lang);
    }

    button.onclick = change;
    if (current) render(current, lang);
    else change();
  });
}
