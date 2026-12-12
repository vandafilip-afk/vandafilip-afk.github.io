(() => {
  const scene = document.querySelector('.scene');
  const control = scene.querySelector('.motion');
  const parts = Object.fromEntries([...scene.querySelectorAll('[id]')].map(part => [part.id, part]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 6.8;
  const transform = (id, value) => parts[id].setAttribute('transform', value);
  const move = (x, y) => 'translate(' + x + ' ' + y + ')';

  function ease(t, start, end) {
    const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
    return u * u * (3 - 2 * u);
  }

  function stride(side, phase, weight, step) {
    const foot = side < 0 ? 'a' : 'b';
    const swing = phase + (side < 0 ? Math.PI : 0);
    const lift = Math.max(0, Math.sin(swing)) * 14 * weight;
    const x = side * 23 - Math.cos(swing) * step * weight;
    const y = 226 - lift;
    parts['leg-' + foot].setAttribute('d', 'M' + (side * 20) + ' 161 Q' +
      (side * 20 + lift * .75) + ' ' + (193 - lift) + ' ' + x + ' ' + (y - 12));
    transform('boot-' + foot, move(x, y) + ' rotate(' + (lift * -.65) + ')');
  }

  function arm(side, x, y, elbowX, elbowY, angle) {
    const start = side === 'front' ? -48 : 46;
    parts[side + '-arm'].setAttribute('d', 'M' + start + ' 14 Q' + elbowX + ' ' + elbowY + ' ' + x + ' ' + y);
    transform(side + '-hand', move(x, y) + ' rotate(' + angle + ')');
  }

  function draw(t) {
    const walk = ease(t, 0, 3.05);
    const back = ease(t, 3.95, 4.85);
    const reach = ease(t, 2.75, 3.5);
    const release = ease(t, 3.55, 4.28);
    const wave = ease(t, 4.45, 4.95) - ease(t, 6.1, 6.72);
    const phase = walk * Math.PI * 6 + back * Math.PI * 2;
    const weight = Math.sin(Math.PI * walk) + Math.sin(Math.PI * back);
    const bob = Math.sin(phase * 2) * 3.2 * weight;
    const x = 70 + 164 * walk - 55 * back;
    const y = 120 + bob + 5 * (reach - release) - 2 * wave;
    transform('walker', move(x, 0));
    parts.shadow.setAttribute('cx', x);
    stride(-1, phase, weight, 16 - back * 28);
    stride(1, phase, weight, 16 - back * 28);
    transform('body', move(0, y) + ' rotate(' + (Math.sin(phase) * 2.5 * weight + 3 * (reach - release) - 4 * wave) + ')');

    // Keep the papers on the desk as Bobby releases them and steps back.
    const deskX = 352;
    const grip = 102 + 16 * reach;
    const papersY = 138 + bob - 14 * ease(t, 2.5, 3.15) + 24 * ease(t, 3.15, 3.55);
    transform('documents', move(t < 3.55 ? x + grip : deskX, papersY));
    const handY = papersY - y - 5;
    const reachX = grip + 33;
    arm('back', reachX + (67 - reachX) * release, handY + (42 - handY) * release,
      68 + 12 * release, 57, 8 - 30 * release);
    const wag = Math.sin((t - 4.85) * 11) * wave;
    const frontX = grip - 40;
    arm('front', frontX + (-63 - frontX) * release - 18 * wave + 10 * wag,
      handY + (40 - handY) * release - 78 * wave,
      -32 - 56 * release, 74 - 36 * release - 15 * wave, 76 - 94 * release + 27 * wag);

    const blink = Math.max(0, 1 - Math.abs(t - 1.65) * 11, 1 - Math.abs(t - 4.15) * 11, 1 - Math.abs(t - 5.86) * 11);
    transform('eyes', move(1, -20) + ' scale(1 ' + (1 - .95 * blink) + ')');
    transform('pupils', move(1.2 - 2 * release, 0));
    const sparkle = ease(t, 3.48, 3.8) - ease(t, 3.96, 4.65);
    transform('twinkle', move(354, 84) + ' scale(' + sparkle + ')');
  }

  let elapsed = 0;
  let frame = 0;
  let startTime = 0;
  let visible = false;
  let paused = false;
  function label() {
    const finished = elapsed >= duration;
    const text = finished ? 'Prehrať animáciu znova' : paused ? 'Prehrať animáciu' : 'Pozastaviť animáciu';
    control.title = text;
    control.setAttribute('aria-label', text);
    control.querySelector('path').setAttribute('d', finished ?
      'M4 3v7h7L8.3 7.3A6.5 6.5 0 1 1 6 14H3a9.5 9.5 0 1 0 3.1-9L4 3Z' :
      paused ? 'M6 3l14 9L6 21Z' : 'M6 4h4v16H6zm8 0h4v16h-4z');
  }
  function tick(now) {
    elapsed = Math.min(duration, (now - startTime) / 1000);
    draw(elapsed);
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else label();
  }
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !paused && elapsed < duration && !document.hidden) {
      startTime = performance.now() - elapsed * 1000;
      frame = requestAnimationFrame(tick);
    }
    label();
  }
  function applyPreference() {
    elapsed = reduced.matches ? duration : 0;
    paused = false;
    draw(elapsed);
    update();
  }
  control.addEventListener('click', () => {
    if (elapsed >= duration) {
      elapsed = 0;
      paused = false;
    } else paused = !paused;
    update();
  });
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', applyPreference);
  applyPreference();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }, { threshold: .35 }).observe(scene);
})();
