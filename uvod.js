// Úvodná animácia: logo sa objaví, zatočí a ikonky sa postupne usadia na troch
// rôznobežných prstencoch. Po 7 sekundách plátno zmizne a zostane iba obrázok
// (assets/uvod/uvod-*.webp), ktorý je presne posledným záberom animácie.
(() => {
  const DURATION = 7000;
  const TAU = Math.PI * 2;
  const CELL = 232;
  const COLUMNS = 5;
  const RAD = Math.PI / 180;

  // Poradie ikoniek v súbore ikony.webp.
  const ICONS = ['posta', 'doklad', 'kalendar', 'whatsapp', 'telegram', 'upozornenie', 'word',
    'excel', 'json', 'md', 'fotak', 'plan', 'doklady', 'poznamky'];

  // Rozdelenie na prstence, od prvého po posledný.
  const RINGS = [
    { icons: ['posta', 'kalendar', 'doklad', 'fotak', 'plan'], turns: 1.5, start: 1300 },
    { icons: ['whatsapp', 'upozornenie', 'word', 'telegram', 'json'], turns: -1.35, start: 2150 },
    { icons: ['doklady', 'excel', 'poznamky', 'md'], turns: 1.2, start: 3000 }
  ];

  // a, b = polomery prstenca, tilt = sklon, rest = kde ikonky nakoniec zastanú.
  const LAYOUTS = {
    wide: {
      width: 1500, height: 1000, logo: 430, icon: 132,
      rings: [
        { a: 640, b: 215, tilt: -17 * RAD, rest: [0.01, 2.152, 3.247, 4.052, 5.48] },
        { a: 640, b: 215, tilt: 17 * RAD, rest: [0.772, 3.092, 4.165, 5.325, 5.901] },
        { a: 410, b: 250, tilt: 90 * RAD, rest: [0.119, 2.83, 3.934, 5.571] }
      ]
    },
    square: {
      width: 1000, height: 1000, logo: 350, icon: 146,
      rings: [
        { a: 455, b: 215, tilt: -32 * RAD, rest: [0.195, 2.962, 3.832, 4.325, 5.554] },
        { a: 455, b: 215, tilt: 32 * RAD, rest: [3.021, 3.89, 4.385, 5.372, 6.116] },
        { a: 430, b: 235, tilt: 90 * RAD, rest: [0.658, 3.334, 5.338, 6.008] }
      ]
    }
  };

  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => value * value * (3 - 2 * value);
  const easeOut = value => 1 - (1 - value) ** 3;
  const settle = value => 1 + 2.1 * (value - 1) ** 3 + 1.1 * (value - 1) ** 2; // jemný dojazd

  // Zvyšná časť pohybu: 1 na začiatku, 0 na konci, bez trhnutia pri zastavení.
  const remaining = (time, from, to, power) => (1 - clamp((time - from) / (to - from))) ** power;

  function glow(ctx, x, y, radius, color, alpha) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    for (let i = 0; i <= 8; i++) {
      const fade = (1 + Math.cos(Math.PI * i / 8)) / 2;
      gradient.addColorStop(i / 8, `rgba(${color},${alpha * fade})`);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function pointOn(ring, angle, reach = 1) {
    const x = ring.a * reach * Math.cos(angle);
    const y = ring.b * reach * Math.sin(angle);
    const cos = Math.cos(ring.tilt);
    const sin = Math.sin(ring.tilt);
    return { x: x * cos - y * sin, y: x * sin + y * cos, depth: Math.sin(angle) };
  }

  // Farba čiary prechádza zľava doprava: tyrkysová, modrá, fialová.
  function lineColor(x, width) {
    const t = clamp(x / width + 0.5);
    const stops = [[70, 225, 255], [60, 125, 255], [165, 80, 255]];
    const [from, to] = t < 0.5 ? [stops[0], stops[1]] : [stops[1], stops[2]];
    const part = (t * 2) % 1 || (t === 1 ? 1 : 0);
    return from.map((value, i) => Math.round(value + (to[i] - value) * part)).join();
  }

  function drawRing(ctx, layout, ring, drawn, head) {
    if (drawn <= 0) return;
    const steps = 120;
    const count = Math.ceil(steps * drawn);
    let previous = pointOn(ring, head);
    for (let i = 1; i <= count; i++) {
      const point = pointOn(ring, head - TAU * drawn * i / count);
      const tail = drawn < 1 ? 1 - i / count : 1;
      const alpha = (0.5 + 0.35 * point.depth) * tail;
      const color = lineColor(point.x, layout.width);
      for (const [width, strength] of [[9, 0.1], [2.4, 1]]) {
        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);
        ctx.lineTo(point.x, point.y);
        ctx.lineWidth = width;
        ctx.strokeStyle = `rgba(${color},${alpha * strength})`;
        ctx.stroke();
      }
      previous = point;
    }
  }

  function drawSpark(ctx, layout, ring, angle, alpha) {
    if (alpha <= 0) return;
    const { x, y } = pointOn(ring, angle);
    glow(ctx, x, y, 20, lineColor(x, layout.width), 0.8 * alpha);
    ctx.fillStyle = `rgba(225,245,255,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, TAU);
    ctx.fill();
  }

  // Obrys loga vyplnený farbou, z ktorého sa pri otáčaní skladá bočná hrana.
  function silhouette(image, colors) {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
  }

  // Logo je z oboch strán rovnaké, preto sa pri otáčaní nikdy neukáže zrkadlovo.
  function drawLogo(ctx, image, edges, size, angle, scale, alpha) {
    const turn = ((angle + Math.PI / 2) % Math.PI + Math.PI) % Math.PI - Math.PI / 2;
    const squeeze = Math.max(0.012, Math.cos(turn));
    const width = size;
    const height = size * image.naturalHeight / image.naturalWidth;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.scale(scale, scale);
    const depth = -Math.sin(turn) * size * 0.15;
    const layers = Math.ceil(Math.abs(depth) / 1.5);
    for (let i = layers; i > 0 && layers > 1; i--) {
      const rim = i === layers || i === 1;
      ctx.save();
      ctx.translate(depth * i / layers, 0);
      ctx.scale(squeeze, 1);
      ctx.drawImage(rim ? edges.rim : edges.side, -width / 2, -height / 2, width, height);
      ctx.restore();
    }
    ctx.scale(squeeze, 1);
    ctx.drawImage(image, -width / 2, -height / 2, width, height);
    ctx.restore();
  }

  function drawFrame(ctx, layout, images, time) {
    const { width, height, logo } = layout;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.lineCap = 'butt';

    const appear = clamp(time / 800);

    const icons = [];
    RINGS.forEach((group, index) => {
      const ring = layout.rings[index];
      const orbit = group.turns * TAU * remaining(time, group.start, DURATION, 2.3);
      const drawn = smooth(clamp((time - group.start - 150) / 1500));
      drawRing(ctx, layout, ring, drawn, ring.rest[0] + orbit * 0.5);
      const sparkle = clamp((time - group.start - 1300) / 500);
      [1.75, 4.75].forEach(place => drawSpark(ctx, layout, ring, place - orbit * 0.8 + index * 0.5, sparkle));

      group.icons.forEach((name, order) => {
        const progress = clamp((time - group.start - order * 170) / 1200);
        if (progress <= 0) return;
        const point = pointOn(ring, ring.rest[order] + orbit, settle(progress));
        icons.push({
          ...point,
          front: progress > 0.45 && point.depth > 0,
          size: layout.icon * (1 + 0.12 * point.depth) * (0.25 + 0.75 * easeOut(progress)),
          alpha: clamp(progress * 5),
          sprite: ICONS.indexOf(name)
        });
      });
    });
    icons.sort((one, other) => one.depth - other.depth);

    const drawIcon = icon => {
      const size = icon.size * CELL / 212;
      ctx.globalAlpha = icon.alpha;
      ctx.drawImage(images.icons, icon.sprite % COLUMNS * CELL, Math.floor(icon.sprite / COLUMNS) * CELL,
        CELL, CELL, icon.x - size / 2, icon.y - size / 2, size, size);
      ctx.globalAlpha = 1;
    };

    icons.filter(icon => !icon.front).forEach(drawIcon);
    // Tri celé otočky: rozbeh po objavení, potom plynulé spomaľovanie.
    const u = clamp((time - 500) / 5300);
    const spin = 3 * TAU * (6 * u ** 2 - 8 * u ** 3 + 3 * u ** 4 - 1);
    drawLogo(ctx, images.logo, images.edges, logo, spin,
      0.35 + 0.65 * settle(appear), smooth(clamp(time / 450)));
    icons.filter(icon => icon.front).forEach(drawIcon);
    ctx.restore();
  }

  const loadImage = source => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
  const loadImages = async () => {
    const [logo, icons] = await Promise.all(
      ['assets/uvod/logo-3d.webp', 'assets/uvod/ikony.webp'].map(loadImage));
    const edges = {
      side: silhouette(logo, ['#0d3fae', '#0a1f7c', '#0b1a78', '#2a1a9c', '#5a23c8']),
      rim: silhouette(logo, ['#5fd0ff', '#2f7dff', '#2b55f0', '#7a4dff', '#b06bff'])
    };
    return { logo, icons, edges };
  };

  window.BobbyUvod = { DURATION, LAYOUTS, drawFrame, loadImages };

  const root = document.documentElement;
  const art = document.querySelector('.art');
  const showPicture = () => root.classList.remove('uvod-caka');
  // Trieda uvod-caka chýba, ak má návštevník v zariadení vypnuté animácie.
  if (!art || !root.classList.contains('uvod-caka')) return;

  loadImages().then(async images => {
    await art.querySelector('img').decode().catch(() => {});
    const layout = matchMedia('(max-width: 760px)').matches ? LAYOUTS.square : LAYOUTS.wide;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.min(layout.width, Math.round(art.clientWidth * ratio));
    canvas.height = Math.round(canvas.width * layout.height / layout.width);
    ctx.scale(canvas.width / layout.width, canvas.width / layout.width);
    ctx.imageSmoothingQuality = 'high';
    art.append(canvas);

    let time = 0;
    let last;
    const step = now => {
      // Na karte v pozadí animácia počká, neskočí dopredu.
      time += Math.min(now - (last ?? now), 100);
      last = now;
      if (time >= DURATION) {
        showPicture();
        canvas.remove();
        return;
      }
      drawFrame(ctx, layout, images, time);
      requestAnimationFrame(step);
    };
    const watcher = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      watcher.disconnect();
      requestAnimationFrame(step);
    }, { threshold: 0.2 });
    watcher.observe(art);
  }).catch(showPicture);
})();
