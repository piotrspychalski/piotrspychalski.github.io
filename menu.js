// Strona główna (PL i EN): w menu podświetla się sekcja, którą właśnie widać. Po wczytaniu włącza płynne przewijanie.
// Bez skryptu linki działają, tylko bez podświetlenia i płynnego ruchu.
(function () {
  var linki = [].slice.call(document.querySelectorAll('.top nav a[href*="#"]')), sekcje = [].slice.call(document.querySelectorAll('main .blok')), czeka = false;
  function odswiez() {
    czeka = false;
    var linia = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 24, tu = null;
    sekcje.forEach(function (s) { if (s.getBoundingClientRect().top <= linia) tu = s; });
    // Koniec strony: krótka sekcja z końca może nie dojechać do góry okna, więc decyduje kliknięty link
    var cel = location.hash && document.getElementById(location.hash.slice(1));
    if (cel && innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && cel.getBoundingClientRect().top >= 0) tu = cel;
    linki.forEach(function (a) { if (tu && a.hash === '#' + (tu.getAttribute('data-menu') || tu.id)) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  function zaplanuj() { if (!czeka) { czeka = true; requestAnimationFrame(odswiez); } }
  ['scroll', 'resize', 'hashchange', 'load'].forEach(function (z) { addEventListener(z, zaplanuj, { passive: true }); });
  odswiez();
  addEventListener('load', function () { setTimeout(function () { document.documentElement.classList.add('plynnie'); }, 300); });
})();
