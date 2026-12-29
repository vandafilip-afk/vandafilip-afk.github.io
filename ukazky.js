/* Ukážky používania: jedna pre počítač, jedna pre mobil.
   Obrázky sú obrazovky Bobbyho s vymyslenými údajmi. Pohyb kurzora, priblíženie
   a postupné dopĺňanie textu kreslí plátno, takže sa nesťahuje žiadne video.
   Súradnice: počítač 996 × 607, mobil 328 × 711.

   Krok: i obrázok, d trvanie, k popis, z priblíženie, m priblíženie na úzkej obrazovke,
   p kurzor [čas, x, y, klik], r zvýraznenie [od, do, x, y, š, v],
   h písanie do hľadania [text, x, y, od], u stlmenie toho, čo hľadaniu nezodpovedá [od, x, y, š, v],
   o zakrytie, ktoré v čase zmizne: {s: odkiaľ, na: kam, do: čas, riadky}, konec: správa po odoslaní. */
(() => {
  const PC = {
    sirka: 996, vyska: 607, kurzor: 'sipka',
    kapitoly: [
      [
        { i: 'pc-dorucene', d: 4.6, k: 'Príde nový dopyt. Bobby ho zaradí medzi správy, na ktoré treba odpovedať.', z: [180, 0, 806, 500], m: [190, 118, 330, 330],
          p: [[0, 640, 430], [4.4, 700, 330]], r: [[1.7, 4.4, 201, 184, 763, 62]],
          o: [{ s: [204, 190, 1, 50], na: [204, 184, 762, 66], do: 1.4 }, { s: [655, 261, 160, 60], na: [655, 187.5, 160, 60], do: 99, od: 1.4 }] },
        { i: 'pc-dorucene', d: 2.8, k: 'Kliknete na Pripraviť odpoveď.', z: [440, 120, 550, 335], m: [560, 130, 300, 300],
          p: [[0, 700, 330], [1.3, 748, 208], [1.8, 748, 208, 1]], r: [[1, 2.6, 680, 187, 133, 40]],
          o: [{ s: [655, 261, 160, 60], na: [655, 187.5, 160, 60], do: 99 }] },
        { i: 'pc-odpoved', d: 4.2, k: 'Zákazníčka chce 12 políc, 24 držiakov a dopravu. Pýta sa na cenu aj termín.', z: [180, 10, 800, 487], m: [185, 60, 400, 180],
          p: [[0, 748, 208], [1.2, 560, 176], [3.6, 860, 176]],
          o: [{ s: [214, 300, 1, 200], na: [214, 262, 382, 288], do: 99 }, { s: [637, 270, 1, 280], na: [637, 260, 312, 304], do: 99 }] },
        { i: 'pc-odpoved', d: 8.4, k: 'Bobby napíše návrh odpovede a doplní doň ceny z vášho cenníka.', z: [186, 215, 780, 390], m: [196, 218, 425, 340],
          p: [[0, 860, 176], [1, 600, 590]],
          r: [[2.3, 3.7, 641, 262, 306, 94], [3.7, 5.1, 641, 364, 306, 94], [5.1, 6.5, 641, 466, 306, 94]],
          o: [{ s: [214, 300, 1, 200], na: [214, 262, 382, 288], od: 0, do: 7.6, riadky: [[.5, 272, 288], [1.1, 306, 322], [2.2, 341, 357], [2.9, 357, 372], [3.6, 374, 390], [4.3, 390, 405], [5, 406, 422], [5.7, 422, 438], [6.2, 439, 456], [6.7, 474, 491], [7.1, 509, 526], [7.3, 526, 544]] },
            { s: [637, 270, 1, 280], na: [637, 260, 312, 99], do: 2.2 }, { s: [637, 270, 1, 280], na: [637, 359, 312, 103], do: 3.6 }, { s: [637, 270, 1, 280], na: [637, 462, 312, 102], do: 5 }] },
        { i: 'pc-odpoved', d: 4.4, k: 'Položku z cenníka môžete nahradiť alebo odobrať. Aj text odpovede môžete prepísať.', z: [430, 215, 540, 329], m: [628, 225, 335, 340],
          p: [[0, 600, 590], [1.4, 710, 330], [3.8, 792, 330]], r: [[1, 4.2, 655, 316, 170, 26]] },
        { i: 'pc-odpoved-ceny', d: 3.6, k: 'Keď s návrhom súhlasíte, kliknete na Schváliť a odoslať.', z: [180, 230, 620, 377], m: [196, 270, 420, 330],
          p: [[0, 792, 330], [1.7, 272, 539], [2.6, 272, 539, 1]], r: [[1.3, 3.4, 206, 517, 130, 42]] },
        { i: 'pc-potvrdenie', d: 6, k: 'Bobby ešte raz ukáže adresáta, predmet a celý text. Bez vášho potvrdenia nič neodíde.', z: [230, 70, 710, 470], m: [286, 80, 420, 460],
          p: [[0, 272, 539], [1.4, 640, 150], [3.6, 640, 280], [4.8, 356, 499], [5.4, 356, 499, 1]], r: [[1, 3.2, 300, 130, 566, 46], [4.4, 5.9, 304, 478, 104, 42]] },
        { i: 'pc-potvrdenie', d: 3.8, k: 'Hotovo. Odpoveď odošle Bobby až po vašom súhlase.', z: [230, 70, 710, 470], m: [286, 80, 420, 460], p: [[0, 356, 499], [1.2, 330, 560]], koniec: 'Odpoveď je odoslaná' }
      ],
      [
        { i: 'pc-cennik', d: 5.2, k: 'Cenník nahráte z Excelu alebo zo súboru CSV. Bobby z neho prečíta položky a ceny.', z: [180, 0, 806, 491], m: [560, 10, 430, 330],
          p: [[0, 700, 300], [1.2, 894, 43], [1.7, 894, 43, 1], [3.4, 960, 330]], r: [[.8, 2.1, 827, 24, 134, 37]],
          o: [{ s: [203, 180, 1, 340], na: [203, 173, 754, 360], do: 4.4, riadky: [[1.9, 173, 208], [2.1, 208, 244], [2.3, 244, 280], [2.5, 280, 316], [2.7, 316, 352], [2.9, 352, 388], [3.1, 388, 424], [3.3, 424, 460], [3.5, 460, 497], [3.7, 497, 533]] }] },
        { i: 'pc-cennik', d: 5, k: 'Pri každej položke vidíte kód, jednotku a cenu bez DPH aj s DPH. Ľahko ju nájdete aj cez hľadanie.', z: [185, 0, 800, 487], m: [190, 8, 420, 428],
          p: [[0, 960, 330], [1.2, 420, 95], [2.8, 420, 190], [4.4, 860, 190]], r: [[.9, 2.4, 195, 78, 764, 33], [2.6, 4.8, 200, 173, 756, 36]] }
      ],
      [
        { i: 'pc-doklady', d: 4.6, k: 'Vidíte, čo treba zaplatiť, komu a dokedy.', z: [180, 0, 806, 500], m: [188, 12, 450, 459],
          p: [[0, 700, 480], [1.6, 540, 298], [3.6, 480, 334], [4.1, 480, 334, 1]], r: [[.7, 2.4, 194, 80, 780, 61], [2.5, 4.4, 200, 278, 430, 172]] },
        { i: 'pc-doklady', d: 4.8, k: 'Pri doklade nájdete splatnosť, variabilný symbol aj sumu s DPH.', z: [480, 235, 506, 372], m: [655, 245, 320, 330],
          p: [[0, 480, 334], [1.4, 930, 390], [4, 930, 490]], r: [[1, 4.4, 664, 371, 290, 148]] },
        { i: 'pc-doklady', d: 3.8, k: 'Úhradu v Bobbym iba zaznačíte. Platíte vždy vy vo svojej banke.', z: [480, 235, 506, 372], m: [655, 250, 320, 330],
          p: [[0, 930, 490], [1.4, 812, 553], [2.2, 812, 553, 1]], r: [[1, 3.6, 665, 534, 292, 37]] }
      ],
      [
        { i: 'pc-podklady', d: 4.4, k: 'Vyberiete obdobie a Bobby zhromaždí doklady na jednom mieste.', z: [180, 0, 806, 491], m: [188, 6, 420, 428],
          p: [[0, 500, 380], [1.3, 248, 119], [1.8, 248, 119, 1]], r: [[.8, 2.3, 192, 103, 112, 31]],
          o: [{ s: [203, 200, 1, 200], na: [203, 196, 762, 210], do: 4, riadky: [[2, 196, 231], [2.2, 231, 266], [2.4, 266, 301], [2.6, 301, 336], [2.8, 336, 371], [3, 371, 406]] }] },
        { i: 'pc-podklady', d: 4.8, k: 'Prehľad v Exceli aj pôvodné doklady uložíte do jedného súboru. Účtovníkovi ho odovzdáte vy.', z: [180, 145, 806, 400], m: [560, 260, 420, 270],
          p: [[0, 248, 119], [1.8, 894, 455], [2.7, 894, 455, 1]], r: [[1.4, 4.5, 831, 436, 128, 38]] }
      ],
      [
        { i: 'pc-domov', d: 3.4, k: 'Domov ukáže, čo vás dnes čaká: úlohy, správy aj platby.', z: [192, 0, 540, 329], m: [195, 70, 520, 520],
          p: [[0, 600, 300], [3, 340, 250]] },
        { i: 'pc-domov-svetlo', d: 2.6, k: 'Domov ukáže, čo vás dnes čaká: úlohy, správy aj platby.', z: [192, 0, 540, 329], m: [195, 70, 520, 520],
          p: [[0, 340, 250], [1, 330, 210], [1.8, 330, 210, 1]], r: [[.6, 2.4, 201, 76, 247, 248]] },
        { i: 'pc-plan', d: 5.6, k: 'Plán zoradí odpovede, platby a úlohy podľa dní. Vybavené veci označíte ako hotové.', z: [180, 0, 806, 500], m: [188, 8, 535, 545],
          p: [[0, 330, 210], [1.6, 648, 160], [3.4, 602, 254], [4.6, 860, 172]], r: [[1, 2.6, 194, 128, 518, 152], [2.8, 4.2, 575, 193, 56, 74], [4.3, 5.4, 749, 128, 219, 88]],
          o: [{ s: [738, 232, 1, 68], na: [745, 230, 228, 72], do: 99 }] }
      ],
      [
        { i: 'pc-ulohy', d: 4.4, k: 'Úlohy a termíny máte v prehľadnom kalendári.', z: [180, 0, 806, 491], m: [192, 112, 500, 380],
          p: [[0, 620, 520], [2, 445, 324], [3.2, 445, 324, 1]], r: [[1.4, 4.2, 411, 295, 68, 54]] },
        { i: 'pc-ulohy', d: 4.4, k: 'Po kliknutí vidíte podrobnosti a termín môžete upraviť.', z: [380, 80, 600, 366], m: [700, 95, 285, 290],
          p: [[0, 445, 324], [1.6, 880, 340], [2.6, 880, 340, 1]], r: [[1.2, 4.2, 827, 324, 107, 31]] }
      ],
      [
        { i: 'pc-doklady', d: 5.4, k: 'Do poľa napíšete meno firmy, sumu alebo iba časť slova. Pri dokladoch Bobby ukáže aj súčet a koľko zostáva zaplatiť.', z: [180, 60, 806, 491], m: [188, 130, 450, 330],
          p: [[0, 700, 480], [1, 440, 170], [1.4, 440, 170, 1], [3, 660, 245]], r: [[.6, 2.6, 194, 152, 780, 34], [3, 5.2, 201, 279, 429, 39]],
          h: ['energo', 228, 169, 1.6], u: [[2.8, 193, 79, 783, 63], [2.8, 201, 320, 431, 128], [2.8, 194, 462, 443, 145], [2.8, 655, 248, 320, 359]] },
        { i: 'pc-dorucene', d: 5, k: 'V pošte hľadáte podľa odosielateľa aj podľa slova z textu správy.', z: [180, 0, 806, 491], m: [190, 60, 400, 390],
          p: [[0, 660, 245], [.9, 440, 91], [1.3, 440, 91, 1], [2.8, 640, 225]], r: [[.6, 2.5, 194, 74, 780, 33], [2.8, 4.8, 201, 184, 763, 62]],
          h: ['polic', 228, 91, 1.5], u: [[2.6, 204, 258, 762, 286]] },
        { i: 'pc-plan', d: 5, k: 'Hľadať môžete aj v Pláne a v Kalendári. Úlohu či platbu tak nájdete hneď.', z: [180, 0, 806, 491], m: [188, 60, 535, 390],
          p: [[0, 640, 225], [.9, 440, 94], [1.3, 440, 94, 1], [2.8, 500, 240]], r: [[.6, 2.5, 194, 77, 780, 33], [2.8, 4.8, 200, 190, 505, 38]],
          h: ['energo', 228, 94, 1.5], u: [[2.6, 200, 136, 505, 53], [2.6, 200, 230, 505, 47], [2.6, 193, 290, 520, 317]],
          o: [{ s: [738, 232, 1, 68], na: [745, 230, 228, 72], do: 99 }] }
      ]
    ]
  };

  const cely = [0, 0, 328, 711];
  const M = (i, d, k, p, r, o, dalej) => ({ i: 'mob-' + i, d, k, z: cely, m: cely, p, r, o, ...dalej });
  const MOBIL = {
    sirka: 328, vyska: 711, kurzor: 'prst',
    kapitoly: [
      [
        M('domov', 2.8, 'Na domovskej obrazovke vidíte, čo na vás čaká. Ťuknete na Poštu.', [[0, 164, 420], [1.3, 243, 160], [2, 243, 160, 1]]),
        M('posta', 3.6, 'Pošta ukáže správy, na ktoré treba odpovedať.', [[0, 243, 160], [1.6, 170, 242], [2.8, 170, 242, 1]], [[1, 3.4, 18, 209, 292, 64]]),
        M('navrh', 3, 'Otvoríte správu od zákazníka. Pýta sa na termín obhliadky.', [[0, 170, 242], [2.6, 290, 280]], [[.6, 2.8, 10, 82, 306, 206]], [{ s: [23, 345, 1, 120], na: [23, 336, 280, 125], do: 99 }]),
        M('navrh', 4.8, 'Bobby pripraví návrh odpovede. Text si môžete upraviť a priložiť súbor.', [[0, 290, 280], [3, 290, 470], [3.9, 164, 663], [4.4, 164, 663, 1]], [[3.4, 4.7, 14, 638, 300, 50]],
          [{ s: [23, 345, 1, 120], na: [23, 336, 280, 125], do: 3.2, riadky: [[.4, 338, 360], [1, 376, 398], [1.9, 398, 418], [2.6, 436, 460]] }]),
        M('potvrdenie', 4.4, 'Pred odoslaním vidíte adresáta, prílohy aj text. Rozhodujete vy.', [[0, 164, 663], [1.4, 270, 440], [3, 164, 608], [3.8, 164, 608, 1]], [[.8, 2.6, 10, 406, 308, 52], [2.9, 4.2, 14, 583, 300, 50]]),
        M('odoslane', 3.4, 'Hotovo. Odpoveď odošle Bobby až po vašom potvrdení.', [[0, 164, 608], [1, 250, 500]], [[.6, 3.2, 14, 167, 300, 42]])
      ],
      [
        M('domov', 2.6, 'Cenník nájdete vo Firemnej databáze.', [[0, 164, 420], [1.2, 170, 585], [1.8, 170, 585, 1]], [[.8, 2.4, 14, 555, 300, 60]]),
        M('databaza', 2, 'Cenník nájdete vo Firemnej databáze.', [[0, 170, 585], [1, 170, 130], [1.4, 170, 130, 1]]),
        M('cennik', 4, 'Ceny máte v telefóne vždy poruke. Nový cenník načítate zo súboru Excel alebo CSV.', [[0, 170, 130], [1.4, 280, 270], [2.8, 240, 597], [3.4, 240, 597, 1]], [[2.4, 3.9, 167, 569, 147, 54]]),
        M('nahranie', 5, 'Pred uložením vidíte, čo je nové, čo sa zmenilo a čomu chýba cena.', [[0, 240, 597], [1.4, 290, 380], [3.6, 164, 664], [4.4, 164, 664, 1]], [[.8, 2.3, 16, 311, 298, 188], [2.4, 3.6, 16, 517, 298, 67]]),
        M('polozka', 4.4, 'Jednu cenu zmeníte aj ručne. Bobby upozorní, ktorých pripravených odpovedí sa týka.', [[0, 164, 664], [1.2, 80, 340], [3.2, 164, 664], [3.9, 164, 664, 1]], [[.8, 2.2, 26, 319, 136, 42], [2.3, 3.6, 14, 413, 300, 73]]),
        M('dve-zariadenia', 3.8, 'Keď cenu medzitým zmeníte v počítači, vyberiete si, ktorá má platiť.', [[0, 164, 664], [1.8, 164, 565], [2.8, 164, 565, 1]], [[.7, 2.2, 14, 450, 300, 82]]),
        M('vyradenie', 3.6, 'Starý cenník môžete vyradiť. Kedykoľvek ho vrátite späť.', [[0, 164, 565], [1.4, 280, 480]], [[.8, 3.4, 10, 432, 308, 74]])
      ],
      [
        M('pridat', 2.8, 'Bloček odfotíte alebo vyberiete z galérie. Rovnako pridáte úlohu či poznámku.', [[0, 164, 640], [1.2, 164, 500], [2, 164, 500, 1]]),
        M('fotenie', 2.4, 'Doklad stačí odfotiť.', [[0, 164, 500], [1.1, 164, 645], [1.5, 164, 645, 1]], null, null, { blesk: 1.7 }),
        M('kontrola', 5, 'Bobby prečíta sumu, dodávateľa, dátum aj DPH. Pred uložením údaje porovnáte s fotkou.', [[0, 164, 645], [1.4, 250, 311], [3.4, 164, 663], [4.2, 164, 663, 1]], [[.8, 3, 14, 284, 300, 54]],
          [{ s: [200, 291, 1, 40], na: [28, 293, 120, 36], do: .8 }, { s: [200, 372, 1, 34], na: [28, 374, 120, 28], do: 1.2 }, { s: [140, 446, 1, 34], na: [28, 449, 112, 28], do: 1.6 }, { s: [300, 446, 1, 34], na: [180, 449, 110, 28], do: 2 }]),
        M('doklady', 3.6, 'Doklad je uložený. V zozname vidíte aj to, čo treba zaplatiť alebo skontrolovať.', [[0, 164, 663], [1.6, 250, 590]], [[.8, 3.4, 18, 562, 292, 48]]),
        M('faktura', 3.8, 'Pri faktúre nájdete splatnosť aj variabilný symbol. Platíte vy, Bobby úhradu iba zaznačí.', [[0, 250, 590], [1.8, 164, 663], [2.8, 164, 663, 1]], [[.6, 2, 14, 194, 300, 185]])
      ],
      [
        M('plan', 4.4, 'Plán zoradí odpovede, platby a úlohy podľa dní.', [[0, 260, 420], [2.2, 98, 322], [3.4, 98, 322, 1]], [[.8, 3.8, 71, 181, 246, 172]]),
        M('kalendar', 4.4, 'V kalendári vidíte dni, na ktoré niečo pripadá. Pod ním je program vybraného dňa.', [[0, 98, 322], [1.8, 250, 256], [2.6, 250, 256, 1]], [[2.6, 4.2, 14, 363, 302, 116]])
      ]
    ]
  };

  const tichy = matchMedia('(prefers-reduced-motion: reduce)');
  const uzky = matchMedia('(max-width: 760px)');
  const plynulo = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
  const medzi = (a, b, t) => a + (b - a) * t;
  const zasobnik = {};

  function obrazok(meno, hotovo) {
    let o = zasobnik[meno];
    if (!o) {
      o = zasobnik[meno] = new Image();
      o.decoding = 'async';
      o.src = 'assets/ukazky/' + meno + '.webp';
    }
    if (!o.complete && hotovo) o.addEventListener('load', hotovo, { once: true });
    return o;
  }
  const nacitany = o => o.complete && o.naturalWidth > 0;

  function obdlznik(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function prehravac(data, { okno, tlacidla, oznac, popis, prepinac, ciara }) {
    const platno = document.createElement('canvas');
    platno.setAttribute('aria-hidden', 'true');
    okno.append(platno);
    const c = platno.getContext('2d');
    let kapitola = 0, krok = 0, cas = 0, hra = false, vidno = false, skoncil = false, chcem = !tichy.matches, posledny = 0, ramec = 0;
    let W = 0, H = 0, hustota = 1;

    const kroky = () => data.kapitoly[kapitola];

    function kamera(k) {
      const [x, y, w, h] = uzky.matches ? k.m : k.z;
      const plna = Math.max(W / data.sirka, H / data.vyska);
      const s = Math.max(plna, Math.min(W / w, H / h));
      const vx = W / s, vy = H / s;
      return [s, Math.min(Math.max(x + w / 2 - vx / 2, 0), data.sirka - vx), Math.min(Math.max(y + h / 2 - vy / 2, 0), data.vyska - vy)];
    }

    function obsah(k, t) {
      const im = obrazok(k.i);
      if (!nacitany(im)) return false;
      const f = im.naturalWidth / data.sirka;
      c.drawImage(im, 0, 0, data.sirka, data.vyska);
      const kus = (s, x, y, w, h) => w > 0 && h > 0 && c.drawImage(im, s[0] * f, s[1] * f, Math.max(1, s[2] * f), s[3] * f, x, y, w, h);
      for (const o of k.o || []) {
        if (t < (o.od || 0) || t > o.do + .35) continue;
        const [x, y, w, h] = o.na;
        const povodna = c.globalAlpha;
        if (o.riadky) {
          // Zakryté ostáva všetko, čo ešte nie je napísané.
          o.riadky.forEach(([start, hore, dole], n) => {
            const dalsi = o.riadky[n + 1];
            const p = Math.min(1, Math.max(0, (t - start) / (dalsi ? Math.min(.7, dalsi[0] - start) : .3)));
            if (p < 1) kus(o.s, x + w * p, hore, w * (1 - p), (dalsi ? dalsi[1] : y + h) - hore);
          });
        } else {
          c.globalAlpha = povodna * (1 - plynulo((t - o.do) / .35));
          kus(o.s, x, y, w, h);
        }
        c.globalAlpha = povodna;
      }
      for (const [od, x, y, w, h] of k.u || []) {
        c.fillStyle = `rgba(11,22,43,${.86 * plynulo((t - od) / .5) * c.globalAlpha})`;
        c.fillRect(x, y, w, h);
      }
      if (k.h) {
        const [text, x, y, od] = k.h;
        const napisane = text.slice(0, Math.max(0, Math.floor((t - od) / .16)));
        if (t > od) kus([440, y - 11, 1, 22], x - 3, y - 11, 200, 22);
        c.fillStyle = '#eaf1fb'; c.textAlign = 'left'; c.font = '11px "Segoe UI", Inter, sans-serif';
        c.fillText(napisane, x, y + 4);
        if (t > od - .3 && t % 1 < .6) c.fillRect(x + c.measureText(napisane).width + 1.5, y - 7, 1, 14);
      }
      return true;
    }

    function polohaKurzora(k, t) {
      const b = k.p;
      let n = 0;
      while (n < b.length - 1 && b[n + 1][0] <= t) n++;
      const a = b[n], d = b[n + 1];
      if (!d) return [a[1], a[2]];
      // Kurzor vyrazí až tak, aby na miesto prišiel najviac za sekundu.
      const start = Math.max(a[0], d[0] - 1.1);
      const e = plynulo((t - start) / (d[0] - start));
      return [medzi(a[1], d[1], e), medzi(a[2], d[2], e)];
    }

    function kresli() {
      const k = kroky()[krok], pred = kroky()[krok - 1];
      let kam = kamera(k);
      if (pred) {
        const od = kamera(pred), e = plynulo(cas / 1);
        kam = kam.map((v, n) => medzi(od[n], v, e));
      }
      const [s, kx, ky] = kam;
      c.setTransform(hustota, 0, 0, hustota, 0, 0);
      c.fillStyle = '#0a1426';
      c.fillRect(0, 0, W, H);
      c.setTransform(s * hustota, 0, 0, s * hustota, -kx * s * hustota, -ky * s * hustota);
      c.imageSmoothingQuality = 'high';
      c.globalAlpha = 1;
      const novy = pred && pred.i !== k.i;
      if (novy && cas < .4) {
        obsah(pred, pred.d);
        c.globalAlpha = plynulo(cas / .4);
      }
      const ok = obsah(k, cas);
      c.globalAlpha = 1;
      if (!ok) return false;

      if (k.koniec) {
        const e = plynulo((cas - .1) / .5);
        c.fillStyle = `rgba(6,13,30,${.78 * e})`;
        c.fillRect(0, 0, data.sirka, data.vyska);
        const sx = 584, sy = 296, f = plynulo((cas - .3) / 1.1);
        c.globalAlpha = f * (1 - plynulo((cas - 1.3) / .4));
        c.save();
        c.translate(sx - 170 + 330 * f, sy + 70 - 150 * f);
        c.rotate(-.15);
        c.fillStyle = '#5fd4f5';
        c.beginPath(); c.moveTo(30, -4); c.lineTo(-26, -24); c.lineTo(-14, 0); c.lineTo(-26, 24); c.closePath(); c.fill();
        c.fillStyle = '#0a1426';
        c.beginPath(); c.moveTo(30, -4); c.lineTo(-14, 0); c.lineTo(-19, 9); c.closePath(); c.fill();
        c.restore();
        const g = plynulo((cas - 1.3) / .5);
        c.globalAlpha = g;
        c.strokeStyle = '#8fe6c1'; c.lineWidth = 4; c.lineCap = c.lineJoin = 'round';
        c.beginPath(); c.arc(sx, sy - 24, 30, 0, 7); c.stroke();
        c.beginPath(); c.moveTo(sx - 13, sy - 23); c.lineTo(sx - 3, sy - 13); c.lineTo(sx + 14, sy - 34); c.stroke();
        c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '600 24px Inter, "Segoe UI", sans-serif';
        c.fillText(k.koniec, sx, sy + 44);
        c.globalAlpha = 1;
      }

      for (const [od, dok, x, y, w, h] of k.r || []) {
        const a = Math.min(plynulo((cas - od) / .3), 1 - plynulo((cas - dok) / .3));
        if (a <= 0) continue;
        c.globalAlpha = a;
        c.strokeStyle = '#5fd4f5'; c.lineWidth = 2; c.shadowColor = '#5fd4f5'; c.shadowBlur = 14 * hustota;
        obdlznik(c, x - 3, y - 3, w + 6, h + 6, 11);
        c.stroke();
        c.shadowBlur = 0;
        c.globalAlpha = 1;
      }

      const [px, py] = polohaKurzora(k, cas);
      const klik = k.p.find(b => b[3]);
      const kt = klik ? (cas - klik[0]) / .55 : -1;
      if (kt > 0 && kt < 1) {
        c.globalAlpha = 1 - kt; c.strokeStyle = '#fff'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(px, py, 6 + 24 * kt, 0, 7); c.stroke();
        c.globalAlpha = 1;
      }
      const stlac = kt > -.25 && kt < .3 ? .85 : 1;
      c.save();
      c.translate(px, py);
      if (data.kurzor === 'prst') {
        c.fillStyle = 'rgba(255,255,255,.34)'; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(0, 0, 13 * stlac, 0, 7); c.fill(); c.stroke();
      } else {
        const v = stlac * 1.25 * Math.max(1.05 / s, .8);
        c.scale(v, v);
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 6 * hustota; c.shadowOffsetY = 2;
        c.fillStyle = '#fff'; c.strokeStyle = '#0a1426'; c.lineWidth = 1.2; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 17); c.lineTo(4.2, 13.2); c.lineTo(7, 19.6); c.lineTo(10, 18.3); c.lineTo(7.2, 12); c.lineTo(12.6, 11.6); c.closePath();
        c.fill(); c.shadowColor = 'transparent'; c.stroke();
      }
      c.restore();
      if (k.blesk) {
        const b = cas - k.blesk;
        if (b > 0 && b < .4) { c.fillStyle = `rgba(255,255,255,${.85 * (1 - b / .4)})`; c.fillRect(0, 0, data.sirka, data.vyska); }
      }
      okno.classList.add('hotova');
      const spolu = kroky().reduce((a, b) => a + b.d, 0);
      const doteraz = kroky().slice(0, krok).reduce((a, b) => a + b.d, 0) + cas;
      ciara.style.transform = `scaleX(${Math.min(1, doteraz / spolu)})`;
      return true;
    }

    function pripravDalsie() {
      const dalsi = kroky()[krok + 1] || (data.kapitoly[kapitola + 1] || [])[0];
      if (dalsi) obrazok(dalsi.i);
    }

    function nastavKrok(n) {
      krok = n; cas = 0;
      const text = kroky()[n].k;
      if (popis.textContent !== text) popis.textContent = text;
      if (vidno) pripravDalsie();
    }

    function vyber(n) {
      kapitola = n; skoncil = false;
      oznac(n);
      nastavKrok(0);
    }

    function snimka(teraz) {
      ramec = 0;
      const dt = Math.min(.1, (teraz - posledny) / 1000);
      posledny = teraz;
      // Kým sa obrázok nestiahne, čas stojí.
      if (nacitany(obrazok(kroky()[krok].i))) cas += dt;
      if (cas >= kroky()[krok].d) {
        if (krok + 1 < kroky().length) nastavKrok(krok + 1);
        else if (kapitola + 1 < data.kapitoly.length) vyber(kapitola + 1);
        else { cas = kroky()[krok].d; skoncil = true; chcem = false; }
      }
      kresli();
      stav();
    }

    function stav() {
      hra = chcem && vidno && !document.hidden;
      const popisTlacidla = chcem ? 'Zastaviť ukážku' : skoncil ? 'Prehrať ukážku znova' : 'Pokračovať v ukážke';
      if (prepinac.title !== popisTlacidla) {
        prepinac.title = popisTlacidla;
        prepinac.setAttribute('aria-label', popisTlacidla);
        prepinac.dataset.stav = chcem ? 'pauza' : skoncil ? 'znova' : 'hrat';
      }
      if (hra && !ramec) ramec = requestAnimationFrame(snimka);
      if (!hra && ramec) { cancelAnimationFrame(ramec); ramec = 0; }
    }
    function spusti() { posledny = performance.now(); stav(); }

    // Zastavená ukážka: ukáže stred kroku, kde už je všetko podstatné vidieť.
    function stoj() {
      const k = kroky()[krok];
      if (!chcem && !skoncil && cas === 0 && vidno) cas = k.d - .3;
      const o = obrazok(k.i, () => kresli());
      if (nacitany(o)) kresli();
    }

    function rozmer() {
      const r = okno.getBoundingClientRect();
      if (!r.width) return;
      W = okno.clientWidth; H = okno.clientHeight;
      hustota = Math.min(devicePixelRatio || 1, 2.5);
      platno.width = Math.round(W * hustota);
      platno.height = Math.round(H * hustota);
      if (vidno) kresli();
    }

    tlacidla.forEach((t, n) => t.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      vyber(n);
      if (!tichy.matches) chcem = true;
      if (!vidno) okno.scrollIntoView({ block: 'nearest' });
      spusti();
      if (!chcem) stoj();
    }));
    prepinac.addEventListener('click', () => {
      if (skoncil) { vyber(0); chcem = true; }
      else {
        if (!chcem && cas >= kroky()[krok].d - .31) cas = 0;
        chcem = !chcem;
      }
      spusti();
    });
    new ResizeObserver(rozmer).observe(okno);
    new IntersectionObserver(([z]) => {
      vidno = z.isIntersecting;
      if (vidno) { pripravDalsie(); if (!chcem) stoj(); }
      spusti();
    }, { threshold: .3 }).observe(okno);
    document.addEventListener('visibilitychange', spusti);

    vyber(0);
    rozmer();
    stav();
    return {
      zastav() { chcem = false; stav(); },
      obrazovka: () => kroky()[krok].i
    };
  }

  const pocitac = document.querySelector('.showcase');
  const zalozky = [...pocitac.querySelectorAll('.view-link')];
  const ukazkaPC = prehravac(PC, {
    okno: pocitac.querySelector('.shot'), tlacidla: zalozky, popis: pocitac.querySelector('.caption p'),
    prepinac: pocitac.querySelector('.prehrat'), ciara: pocitac.querySelector('.priebeh i'),
    oznac: n => zalozky.forEach((z, i) => i === n ? z.setAttribute('aria-current', 'true') : z.removeAttribute('aria-current'))
  });
  const mobil = document.querySelector('.mobile-band');
  const volby = [...mobil.querySelectorAll('.examples button')];
  prehravac(MOBIL, {
    okno: mobil.querySelector('.phone-body'), tlacidla: volby, popis: mobil.querySelector('.example-info'),
    prepinac: mobil.querySelector('.prehrat'), ciara: mobil.querySelector('.priebeh i'),
    oznac: n => volby.forEach((z, i) => z.setAttribute('aria-pressed', String(i === n)))
  });

  // Zväčšené obrazovky počítača.
  const galeria = [['pc-dorucene', 'Doručené'], ['pc-odpoved', 'Odpoveď s cenami'], ['pc-potvrdenie', 'Potvrdenie pred odoslaním'], ['pc-cennik', 'Cenník'], ['pc-doklady', 'Doklady'], ['pc-podklady', 'Podklady pre účtovníka'], ['pc-plan', 'Plán'], ['pc-ulohy', 'Úlohy']];
  const rovnake = { 'pc-odpoved-ceny': 'pc-odpoved', 'pc-domov': 'pc-plan', 'pc-domov-svetlo': 'pc-plan' };
  const dialog = document.querySelector('dialog');
  const lupa = dialog.querySelector('.zoom-area');
  let miesto = 0;
  function ukaz(n) {
    miesto = (n + galeria.length) % galeria.length;
    dialog.querySelector('strong').textContent = galeria[miesto][1];
    dialog.querySelector('.pager span').textContent = (miesto + 1) + ' / ' + galeria.length;
    lupa.classList.remove('full');
    const im = lupa.querySelector('img');
    im.src = 'assets/ukazky/' + galeria[miesto][0] + '.webp';
    im.alt = 'Bobby v počítači – ' + galeria[miesto][1];
    lupa.scrollTo(0, 0);
  }
  function otvor() {
    if (typeof dialog.showModal !== 'function') return;
    ukazkaPC.zastav();
    const teraz = ukazkaPC.obrazovka();
    dialog.showModal();
    ukaz(galeria.findIndex(g => g[0] === (rovnake[teraz] || teraz)));
  }
  pocitac.querySelector('.expand').addEventListener('click', otvor);
  pocitac.querySelector('.shot').addEventListener('click', otvor);
  dialog.querySelector('.prev').addEventListener('click', () => ukaz(miesto - 1));
  dialog.querySelector('.next').addEventListener('click', () => ukaz(miesto + 1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') ukaz(miesto - 1);
    if (e.key === 'ArrowRight') ukaz(miesto + 1);
  });
  lupa.addEventListener('click', e => {
    const x = e.offsetX / e.target.clientWidth, y = e.offsetY / e.target.clientHeight;
    lupa.classList.toggle('full');
    lupa.scrollTo(x * lupa.scrollWidth - lupa.clientWidth / 2, y * lupa.scrollHeight - lupa.clientHeight / 2);
  });
})();
