/* Zábery z teleskopu Roman v pozadí. Každá medzera medzi sekciami má vlastný záber.
   Zábery sa vymenia za textom, kde je pozadie stmavené, takže v medzere je vždy vidieť jeden celý. */
(() => {
  const vrstva = document.querySelector('.pozadie');
  const medzery = [...document.querySelectorAll('.medzera')];
  const sekcie = [...document.querySelectorAll('main > section')].slice(1);
  const mobil = matchMedia('(max-width: 760px)');
  const tichy = matchMedia('(prefers-reduced-motion: reduce)');
  const zabery = medzery.map((m, i) => {
    if (!i) return vrstva.querySelector('img');
    const im = new Image();
    im.alt = '';
    im.decoding = 'async';
    im.style.opacity = 0;
    vrstva.append(im);
    return im;
  });
  let hranice = [], stredy = [], vyska = 1, caka = false;

  function zmeraj() {
    vyska = innerHeight;
    hranice = sekcie.map(s => { const r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
    stredy = medzery.map(m => { const r = m.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
    kresli();
  }

  function kresli() {
    caka = false;
    const stred = scrollY + vyska / 2;
    const prechod = vyska * .3;
    // Koľký záber je na rade, s plynulým prechodom okolo stredu sekcie.
    const poradie = hranice.reduce((n, h) => n + Math.min(1, Math.max(0, (stred - h) / prechod + .5)), 0);
    zabery.forEach((im, i) => {
      if (i && !im.src && Math.abs(stredy[i] - stred) < vyska * 2.2) {
        im.src = `assets/vesmir/${medzery[i].dataset.zaber}${mobil.matches ? '-mobil' : ''}.webp`;
      }
      // Nižší záber ostáva pod vyšším, aby medzi nimi nepresvitla tma.
      const vidno = i > poradie - 1 ? Math.min(1, Math.max(0, poradie - i + 1)) : 0;
      im.style.opacity = vidno;
      im.style.visibility = vidno ? 'visible' : 'hidden';
      if (vidno && !tichy.matches) {
        const posun = Math.max(-1, Math.min(1, (stredy[i] - stred) / (vyska * 1.5)));
        im.style.transform = `translate3d(0,${(posun * 4).toFixed(2)}%,0) scale(1.09)`;
      }
    });
  }

  function naplanuj() {
    if (!caka) { caka = true; requestAnimationFrame(kresli); }
  }
  addEventListener('scroll', naplanuj, { passive: true });
  new ResizeObserver(zmeraj).observe(document.body);
  addEventListener('resize', zmeraj);
  zmeraj();
})();
