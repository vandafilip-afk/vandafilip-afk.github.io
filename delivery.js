(() => {
  const scene = document.querySelector('.scene');
  const control = scene.querySelector('.motion');
  const parts = Object.fromEntries([...scene.querySelectorAll('[id]')].map(part => [part.id, part]));
  const stars = [...parts.twinkle.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 8.2;

  const RAD = Math.PI / 180;
  const GROUND = 226.5;   // výška, v ktorej stojí podrážka
  const STEP = 40;        // dĺžka kroku
  const DESK_X = 238;     // kde Bobby zastane pri stole
  const START_X = DESK_X - STEP * 5;
  const PAPERS_X = 352;   // kde na stole ostanú dokumenty
  const PLACED = 4.15;    // okamih, keď sa dokumenty dotknú stola

  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (a, b, u) => a + (b - a) * u;
  const ease = (t, start, end) => {
    const u = clamp((t - start) / (end - start));
    return u * u * u * (u * (u * 6 - 15) + 10);
  };
  const set = (id, value) => parts[id].setAttribute('transform', value);
  const move = (x, y) => `translate(${x.toFixed(2)} ${y.toFixed(2)})`;
  const turn = (angle, x = 0, y = 0) => `rotate(${angle.toFixed(2)} ${x} ${y})`;
  const along = (from, angle, length) => ({ x: from.x + Math.cos(angle * RAD) * length, y: from.y + Math.sin(angle * RAD) * length });

  // Končatina z dvoch častí. Kĺb sa vypočíta tak, aby ruka či noha dosiahla na cieľ.
  function reachFor(from, to, length, bend) {
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const bone = Math.max(length, distance / 1.985);
    const base = Math.atan2(to.y - from.y, to.x - from.x) / RAD;
    const first = base + bend * Math.acos(clamp(distance / (2 * bone))) / RAD;
    const joint = along(from, first, bone);
    return { first, second: Math.atan2(to.y - joint.y, to.x - joint.x) / RAD, bone };
  }

  function drawLimb(id, from, pose) {
    const joint = along(from, pose.first, pose.bone);
    const end = along(joint, pose.second, pose.bone);
    const near = (a, b) => `${mix(a.x, b.x, .8).toFixed(2)} ${mix(a.y, b.y, .8).toFixed(2)}`;
    const path = `M${from.x.toFixed(2)} ${from.y.toFixed(2)}C${near(from, joint)} ${near(end, joint)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
    for (const line of parts[id].children) line.setAttribute('d', path);
    return end;
  }

  const blend = (a, b, u) => ({ first: mix(a.first, b.first, u), second: mix(a.second, b.second, u), bone: mix(a.bone, b.bone, u) });

  // Rovnomerná chôdza, ktorá sa pred stolom plynulo zastaví.
  function walked(t, length) {
    const u = clamp(t / length);
    const s = clamp((u - .72) / .28);
    return (Math.min(u, .72) + .28 * (s - s ** 3 + s ** 4 / 2)) / .86;
  }

  // Noha, ktorá stojí, sa po zemi nešmýka. Druhá sa medzitým zdvihne a prejde dopredu.
  function footAt(x, offset, energy) {
    const cycle = (x - DESK_X) / (2 * STEP) + offset;
    const lap = Math.floor(cycle);
    const f = cycle - lap;
    const plant = DESK_X + (lap + .3 - offset) * 2 * STEP;
    if (f < .6) {
      const strike = -20 * (1 - ease(f, 0, .11));
      return { x: plant, y: GROUND, angle: (strike + 34 * ease(f, .4, .62)) * energy };
    }
    const s = (f - .6) / .4;
    return {
      x: plant + 2 * STEP * (s * s * (3 - 2 * s)),
      y: GROUND - Math.sin(Math.PI * s) * 9 * Math.max(energy, .55),
      angle: (mix(33, -20, ease(s, .05, .8))) * energy
    };
  }

  function drawLeg(side, foot, hip) {
    const pivotX = foot.angle > 0 ? 22 : -11;
    const angle = foot.angle * RAD;
    const dx = -2 - pivotX;
    const dy = -16;
    const ankle = { x: foot.x + pivotX + dx * Math.cos(angle) - dy * Math.sin(angle), y: foot.y + 2 + dx * Math.sin(angle) + dy * Math.cos(angle) };
    drawLimb('leg-' + side, hip, reachFor(hip, ankle, 25, -1));
    set('boot-' + side, move(foot.x, foot.y) + turn(foot.angle, pivotX, 2));
    const height = GROUND - foot.y;
    parts['shadow-' + side].setAttribute('cx', (foot.x + 8).toFixed(2));
    parts['shadow-' + side].setAttribute('opacity', (1 - height / 14).toFixed(2));
  }

  function draw(t) {
    const WALK = 3.15;
    const going = walked(t, WALK);
    const back = ease(t, 4.7, 5.75);
    const x = mix(START_X, DESK_X, going) - 2 * STEP * back;
    const energy = Math.max(1 - ease(t, WALK * .74, WALK), .6 * Math.sin(Math.PI * back));

    const lift = ease(t, 2.75, 3.6);                       // zdvihne dokumenty nad stôl
    const lower = ease(t, 3.55, PLACED);                   // a pomaly ich položí
    const lean = lift - ease(t, PLACED + .1, PLACED + .8);
    const facing = ease(t, 5.0, 5.75);                      // pozrie sa na návštevníka
    const wave = ease(t, 5.45, 6.05) - ease(t, 7.4, 8.05);
    const breath = Math.sin(t * 2.1) * .7 * (1 - energy);

    // Telo pri kroku klesne a nad stojacou nohou sa zdvihne.
    const stride = (x - DESK_X) / (2 * STEP) + .05;
    const bob = Math.cos((stride - .05) * 4 * Math.PI) * 2.7 * energy;
    const lagged = Math.cos((stride - .13) * 4 * Math.PI) * 2.3 * energy;
    const sway = Math.sin((stride - .02) * 2 * Math.PI) * 1.7 * energy;
    const hello = Math.sin((t - 5.7) * 5.2) * wave;
    const tilt = 3.2 * energy * (1 - back) + sway + 7.5 * lean - 3.2 * wave + hello * .9;
    const body = { x: x + 9 * lean - 2 * wave, y: 111 + bob + 4.5 * lean * (.4 + .6 * lower) + breath };
    const cos = Math.cos(tilt * RAD);
    const sin = Math.sin(tilt * RAD);
    const onBody = (px, py) => ({ x: body.x + px * cos - py * sin, y: body.y + px * sin + py * cos });

    parts.walker.setAttribute('opacity', ease(t, 0, .4));
    parts['near-arm'].setAttribute('opacity', ease(t, 0, .4));
    parts.documents.setAttribute('opacity', ease(t, 0, .4));
    parts.shadow.setAttribute('opacity', (.75 * ease(t, 0, .4)).toFixed(2));
    parts.shadow.setAttribute('cx', body.x.toFixed(2));
    set('body', move(body.x, body.y) + turn(tilt));

    drawLeg('near', footAt(x, .55, energy), onBody(-11, 54));
    drawLeg('far', footAt(x, .05, energy), onBody(13, 54));

    // Dokumenty sa pri chôdzi jemne hojdajú a po položení krátko dosadnú.
    const after = t - PLACED;
    const settle = after > 0 ? Math.exp(-after * 9) * Math.sin(after * 26) : 0;
    const papers = {
      x: mix(x + 91, PAPERS_X, lift),
      y: mix(147 + lagged * 1.25, 131, lift) + 17.5 * lower,
      angle: (-3 + sway * .8) * (1 - lift) + 3.5 * lift * (1 - lower)
    };
    set('documents', move(papers.x, papers.y) + turn(papers.angle) + ` scale(${(1 + settle * .025).toFixed(4)} ${(1 - settle * .06).toFixed(4)})`);
    parts['docs-shadow'].setAttribute('cx', papers.x.toFixed(2));
    parts['docs-shadow'].setAttribute('opacity', (lift * (.25 + .6 * lower)).toFixed(2));

    // Vzdialenejšia ruka: drží dokumenty, potom sa oprie o bok.
    // Najprv sa stiahne k telu ponad stôl, až potom klesne.
    const away = ease(t, PLACED + .12, PLACED + .6);
    const down = ease(t, PLACED + .45, PLACED + 1.05);
    const farShoulder = onBody(48, 18);
    const farHold = reachFor(farShoulder, { x: mix(papers.x + 27, body.x + 74, away), y: papers.y - 3 - 12 * Math.sin(Math.PI * away) }, 40, 1);
    const farPose = blend(farHold, { first: 48 + tilt, second: 146 + tilt, bone: 31 }, down);
    const farHand = drawLimb('arm-far', farShoulder, farPose);
    set('hand-far', move(farHand.x, farHand.y) + turn(farPose.second + 90));

    // Bližšia ruka: drží, pustí, zamáva z lakťa a zápästím dobehne.
    const nearShoulder = onBody(mix(-38, -58, facing), mix(37, 18, facing));
    const nearHold = reachFor(nearShoulder, { x: mix(papers.x - 41, body.x + 22, away), y: papers.y - 5 - 4 * away }, 42, 1);
    const rest = { first: mix(98, 122, facing) + tilt, second: mix(62, 84, facing) + tilt + breath * 2, bone: mix(24, 31, facing) };
    const swing = Math.sin((t - 5.85) * 9.2) * clamp((t - 5.8) * 3) * wave;
    const late = Math.sin((t - 5.95) * 9.2) * clamp((t - 5.9) * 3) * wave;
    const waving = { first: 168 + swing * 3, second: 264 + swing * 23, bone: 33 };
    const nearPose = blend(blend(nearHold, rest, down), waving, wave);
    const nearHand = drawLimb('arm-near', nearShoulder, nearPose);
    const open = ease(t, 5.5, 5.8) - ease(t, 7.65, 7.95);
    const place = move(nearHand.x, nearHand.y) + turn(nearPose.second + 90 + late * 13);
    set('hand-near-grip', place);
    set('hand-near-open', place + ` scale(${(.75 + .35 * open).toFixed(3)})`);
    parts['hand-near-grip'].setAttribute('opacity', open < .5 ? 1 : 0);
    parts['hand-near-open'].setAttribute('opacity', open < .5 ? 0 : 1);

    // Tvár: najprv sleduje stôl, potom sa usmeje na návštevníka.
    const blink = Math.max(0, ...[1.3, 4.45, 5.25, 7.3].map(at => 1 - Math.abs(t - at) * 10));
    const smile = 1 + .07 * wave + .05 * ease(t, PLACED, PLACED + .4);
    set('eyes', move(-1, -19) + ` scale(1 ${(1 - .93 * blink).toFixed(3)})`);
    set('pupils', move(mix(2.6, -.6, facing), mix(.6 + 2 * lean, 0, facing)));
    set('mouth', move(-2.5, 9.5) + turn(-3) + ` scale(${(smile * 1.27).toFixed(3)} ${(smile * (1.27 + .1 * wave)).toFixed(3)})`);
    set('cap', move(0, (lagged - bob) * .35 - 6) + turn(-3 + (lagged - bob) * .25, 0, -40));

    // Hviezdičky sa po položení dokumentov postupne rozžiaria a zablikajú.
    stars.forEach((star, i) => {
      const at = PLACED + .02 + (i * 5 % 9) * .055;
      const life = clamp((t - at) / 1.35);
      const angle = (-172 + i * 20.5) * RAD;
      const spread = 52 + (i % 3) * 13;
      const reach = .72 + .28 * easeOut(life);
      const shine = Math.sin(Math.PI * Math.min(1, life * 1.02)) * (.72 + .28 * Math.cos(life * 21 + i));
      star.setAttribute('transform', move(PAPERS_X + Math.cos(angle) * spread * reach, 112 + Math.sin(angle) * spread * .92 * reach)
        + turn(life * 50) + ` scale(${Math.max(0, shine * (i % 2 ? .85 : 1.5)).toFixed(3)})`);
    });
  }
  function easeOut(u) { return 1 - (1 - u) ** 3; }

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
