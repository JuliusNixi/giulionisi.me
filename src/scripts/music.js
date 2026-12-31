function loadPlayer(frame) {
  frame.src = frame.dataset.src;
  frame.removeAttribute('data-src');
  frame.hidden = false;
}

document.addEventListener('astro:page-load', () => {
  const videos = document.querySelectorAll('.music-video');
  if (!videos.length) return;

  // Native lazy loading can still start almost every player on a phone.
  const players = document.querySelectorAll('.music-video iframe[data-src]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        loadPlayer(target.querySelector('iframe'));
      }
    }, { rootMargin: '256px 0px' });
    players.forEach(player => observer.observe(player.parentElement));
    document.addEventListener('astro:before-swap', () => observer.disconnect(), { once: true });
  } else {
    players.forEach(loadPlayer);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Start the players first. A slow or blocked CDN must not delay them.
  if (window.ScrollReveal) {
    revealVideos(videos);
  } else {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/scrollreveal@4.0.9/dist/scrollreveal.min.js';
    script.integrity = 'sha384-/Mm/FNRz5xZHO/GuuAUw93l4PLUyI1RfkXnlY65kdR+jBmgt/ih19KrCNqVI9gKS';
    script.crossOrigin = 'anonymous';
    script.addEventListener('load', () => revealVideos(videos), { once: true });
    document.head.append(script);
  }
});

function revealVideos(videos) {
  if (!videos[0].isConnected || !window.ScrollReveal) return;

  // Keep the first view stable if the library arrives after the page is painted.
  const upcoming = Array.from(videos).filter(video => video.getBoundingClientRect().top >= innerHeight);
  if (!upcoming.length) return;

  const reveal = window.ScrollReveal();
  reveal.reveal(upcoming, {
    origin: 'bottom',
    distance: '18px',
    duration: 450,
    easing: 'ease-out',
    cleanup: true,
  });

  document.addEventListener('astro:before-swap', () => reveal.destroy(), { once: true });
}
