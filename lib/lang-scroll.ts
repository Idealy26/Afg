/**
 * Garde la position de lecture quand on change de langue.
 *
 * Le bouton FR / EN enregistre la section affichée (et le décalage dans cette
 * section, car les textes n'ont pas la même longueur dans les deux langues).
 * Ce script, placé en fin de <body>, rouvre la nouvelle page au même endroit
 * avant le premier affichage, sans défilement animé.
 */
export const LANG_SCROLL_KEY = 'afg-lang-scroll'

export const langScrollRestoreScript = `(function () {
  try {
    var raw = sessionStorage.getItem('${LANG_SCROLL_KEY}');
    if (!raw) return;
    sessionStorage.removeItem('${LANG_SCROLL_KEY}');
    var d = JSON.parse(raw);
    if (!d || d.path !== location.pathname) return;
    var root = document.documentElement;
    function target() {
      var el = d.id && document.getElementById(d.id);
      return el ? el.getBoundingClientRect().top + window.scrollY + (d.offset || 0) : d.y || 0;
    }
    function go(y) {
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      root.style.scrollBehavior = '';
    }
    var y = target();
    go(y);
    // Les polices peuvent décaler légèrement la mise en page : on recale une fois,
    // seulement si le visiteur n'a pas encore fait défiler la page.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (Math.abs(window.scrollY - y) < 2) go(target());
      });
    }
  } catch (e) {}
})();`
