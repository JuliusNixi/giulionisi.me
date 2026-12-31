// Type effect.
window.typeItInstanceHomePage = null;
window.kuteAnimationHomePage = null;

// Homepage writing effect.
async function writeAndEndWriteEffect() {

  // Not on homepage.
  if (window.location.pathname == '/en/' ||
    window.location.pathname == '/en' ||
    window.location.pathname == '/it/' ||
    window.location.pathname == '/it') {
    ;
  }else{
    return;
  }

  const TypeIt = (await import('typeit')).default;

  function cleanupPreviousAnimations(onlytypeone = 0) {
    if (window.typeItInstanceHomePage != null) {
      window.typeItInstanceHomePage.destroy();
      window.typeItInstanceHomePage = null;
    }
    if (window.kuteAnimationHomePage != null) {
      if (onlytypeone) return;
      window.kuteAnimationHomePage.cancel();
      window.kuteAnimationHomePage = null;
    }
  }

  function endWritingEffect(){

    // Hand emoji rotate animation.
    const emoji = document.querySelector('#emoji');
    if (emoji) {
      window.kuteAnimationHomePage = emoji.animate({ transform: ["rotate(-20deg)", "rotate(20deg)"] }, { duration: 1000, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });

      // Remove cursor.
      cleanupPreviousAnimations(1);

    }

  }

  // Writing effect homepage.
  cleanupPreviousAnimations(0);
  typeItInstanceHomePage = new TypeIt("#title", {afterComplete: () => endWritingEffect(),}).go();


}

// Reinitialize after each page transition.
document.addEventListener('astro:page-load', writeAndEndWriteEffect);

