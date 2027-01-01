/* Qwixx (Standaard, Big Points, Bonus A, Bonus B) en Clever Junior.
   Zelfde afspraak als regels.js: de iPad is de scheidsrechter. */
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' ? require('./regels.js') : root.Regels;
  let toeval = n => { const a = new Uint32Array(1); root.crypto.getRandomValues(a); return a[0] % n; };
  const log = R.log, actief = S => S.players[S.turn];
  const rij = l => l.map(p => p.name).join(' en ');

  /* ================================ QWIXX ================================ */
  const KL = ['rood', 'geel', 'groen', 'blauw'], HEX = ['#c4213c', '#f4c20d', '#17934a', '#2a4f8f'];
  const waarde = (r, i) => (r < 2 ? i + 2 : 12 - i);
  const SPOOR = [0, 1, 2, 3, 2, 0, 3, 1, 0, 1, 3, 2];                       // Bonus A: kleuren van het bonusspoor
  const VAK_A = [[3, 6, 9], [5, 8, 11], [11, 7, 4], [10, 8, 5]];              // Bonus A: omkaderde getallen per rij
  const VAK_B = [{ 6: 3, 8: 2 }, { 3: 4, 7: 1, 11: 0 }, { 9: 0, 5: 4 }, { 10: 2, 7: 1, 4: 3 }]; // getal -> soort bonus
  const BNAAM = ['2 kruisjes in je kortste rij', '1 kruisje in elke rij', 'dubbele punten voor je kortste rij', '13 punten extra', 'geen minpunten voor mislukte worpen'];

  const heeft = (p, s) => p.x.includes(s);
  const laatste = (p, r) => { for (let i = 10; i >= 0; i--) if (heeft(p, r * 12 + i)) return i; return -1; };
  const inRij = (p, r) => { let n = 0; for (let i = 0; i < 11; i++) if (heeft(p, r * 12 + i)) n++; return n; };
  const straffen = p => [48, 49, 50, 51].filter(s => heeft(p, s)).length;
  const laatsteB = (p, b) => { for (let i = 10; i >= 0; i--) if (heeft(p, 52 + b * 11 + i)) return i; return -1; };
  const magRij = (S, p, r, i) => !S.dicht[r] && i >= 0 && i < 11 && i > laatste(p, r) && (i < 10 || inRij(p, r) >= 5);
  // alle kruisjes die in de score van kleur r tellen
  function telling(pack, p, r) {
    let n = inRij(p, r) + (heeft(p, r * 12 + 11) ? 1 : 0);
    if (pack.variant === 'big') for (let i = 0; i < 11; i++) if (heeft(p, 52 + (r >> 1) * 11 + i)) n++;
    return Math.min(n, 15);
  }

  function zetKruis(S, pack, p, spot) { p.x.push(spot); p.wanneer[spot] = S.beurt; p.gekruist = true; }
  function kruisRij(S, pack, p, r, i) {
    zetKruis(S, pack, p, r * 12 + i);
    if (i === 10) { p.x.push(r * 12 + 11); S.sluit[r] = true; log(S, p.name + ' sluit ' + KL[r] + '!'); }
    if (pack.variant === 'bonusA' && VAK_A[r].includes(waarde(r, i))) {
      const t = SPOOR.findIndex((_, k) => !heeft(p, 52 + k));
      if (t < 0) return;
      p.x.push(52 + t);
      const c = SPOOR[t];
      log(S, p.name + ': bonus, extra kruisje in ' + KL[c]);
      if (magRij(S, p, c, laatste(p, c) + 1)) kruisRij(S, pack, p, c, laatste(p, c) + 1);
    }
    if (pack.variant === 'bonusB') {
      const soort = VAK_B[r][waarde(r, i)];
      if (soort === undefined || heeft(p, 52 + soort)) return;
      const beide = VAK_B.every((v, q) => Object.entries(v).every(([g, s]) => s !== soort || heeft(p, q * 12 + (q < 2 ? g - 2 : 12 - g))));
      if (!beide) return;
      p.x.push(52 + soort);
      log(S, p.name + ' verdient: ' + BNAAM[soort]);
      if (soort === 1) for (let c = 0; c < 4; c++) { if (magRij(S, p, c, laatste(p, c) + 1)) kruisRij(S, pack, p, c, laatste(p, c) + 1); }
      if (soort === 0) p.keuze.push({ soort: 'xx' });
    }
  }
  function kortsteRijen(S, p) {
    const n = [0, 1, 2, 3].map(r => inRij(p, r) + (heeft(p, r * 12 + 11) ? 1 : 0)), min = Math.min(...n);
    return [0, 1, 2, 3].filter(r => n[r] === min);
  }
  function xxRij(S, pack, p, r) { for (let k = 0; k < 2; k++) if (magRij(S, p, r, laatste(p, r) + 1)) kruisRij(S, pack, p, r, laatste(p, r) + 1); }
  // keuzes waar niets te kiezen valt direct uitvoeren
  function verwerkKeuze(S, pack, p) {
    while (p.keuze.length) {
      const kan = kortsteRijen(S, p).filter(r => magRij(S, p, r, laatste(p, r) + 1));
      if (kan.length > 1) return;
      p.keuze.shift();
      if (kan.length) xxRij(S, pack, p, kan[0]);
    }
  }

  // welke vakjes mag deze speler met deze worp aankruisen
  function opties(S, pack, p) {
    const uit = new Set();
    if (p.klaar || (S.fase !== 'wit' && S.fase !== 'kleur') || (S.fase === 'kleur' && p !== actief(S))) return [];
    const [w1, w2] = S.roll;
    const sommen = r => (S.fase === 'wit' ? [w1 + w2] : S.dicht[r] ? [] : [w1 + S.roll[2 + r], w2 + S.roll[2 + r]]);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) if (magRij(S, p, r, i) && sommen(r).includes(waarde(r, i))) uit.add(r * 12 + i);
    if (pack.variant === 'big') for (let b = 0; b < 2; b++) for (let i = laatsteB(p, b) + 1; i < 11; i++) {
      const n = waarde(b * 2, i);
      const goed = [b * 2, b * 2 + 1].some(r => heeft(p, r * 12 + i) && p.wanneer[r * 12 + i] < S.beurt &&
        (S.fase === 'wit' ? w1 + w2 === n : [w1, w2].some(w => w + S.roll[2 + r] === n) && !S.dicht[r]));
      // in actie 2 telt ook de witte som niet nog eens: alleen wit + kleur
      if (goed) uit.add(52 + b * 11 + i);
    }
    return [...uit];
  }

  function volgendeFase(S, pack) {
    for (let guard = 0; guard < 4; guard++) {
      if (S.fase !== 'wit' && S.fase !== 'kleur') return;
      const doen = S.fase === 'wit' ? S.players : [actief(S)];
      doen.forEach(p => {
        verwerkKeuze(S, pack, p);
        if (!p.klaar && !opties(S, pack, p).length && !(S.fase === 'kleur' && !p.gekruist)) p.klaar = true;
      });
      if (doen.some(p => !p.klaar) || S.players.some(p => p.keuze.length)) return;
      // actie is klaar: kleuren gaan dicht
      for (let r = 0; r < 4; r++) if (S.sluit[r] && !S.dicht[r]) {
        S.dicht[r] = true;
        if (pack.variant === 'bonusA') S.players.forEach(p => SPOOR.forEach((c, t) => { if (c === r && !heeft(p, 52 + t)) p.x.push(52 + t); }));
      }
      const klaar = () => S.dicht.filter(Boolean).length >= 2 || S.players.some(p => straffen(p) >= 4);
      if (S.fase === 'kleur') {
        const a = actief(S);
        if (!a.gekruist) { a.x.push(48 + straffen(a)); log(S, a.name + ': mislukte worp (−5)'); }
      }
      if (klaar()) { S.fase = 'einde'; return; }
      S.players.forEach(p => (p.klaar = false));
      if (S.fase === 'wit') { S.fase = 'kleur'; continue; }
      S.turn = (S.turn + 1) % S.players.length;
      S.fase = 'gooi';
    }
  }

  const qwixx = {
    naam: 'Qwixx', max: 5,
    speler: () => ({ keuze: [], wanneer: {}, gekruist: false }),
    start(S) { S.fase = 'gooi'; S.dicht = [false, false, false, false]; S.sluit = [false, false, false, false]; S.beurt = 0; },
    doe(S, pack, p, a) {
      if (a.t === 'gooi') {
        if (S.fase !== 'gooi' || p !== actief(S)) return 'Jij mag nu niet gooien.';
        S.roll = Array.from({ length: 6 }, () => 1 + toeval(6));
        S.n++; S.beurt++; S.fase = 'wit';
        S.players.forEach(q => { q.klaar = false; q.gekruist = false; });
        log(S, p.name + ' gooit: wit samen ' + (S.roll[0] + S.roll[1]));
        volgendeFase(S, pack);
        return null;
      }
      if (a.t === 'rij') {
        if (!p.keuze.length) return 'Er valt niets te kiezen.';
        if (!kortsteRijen(S, p).includes(a.r) || !magRij(S, p, a.r, laatste(p, a.r) + 1)) return 'Kies een van je kortste rijen.';
        p.keuze.shift(); xxRij(S, pack, p, a.r); volgendeFase(S, pack); return null;
      }
      if (p.keuze.length) return 'Kies eerst de rij voor je bonus.';
      if ((S.fase !== 'wit' && S.fase !== 'kleur') || (S.fase === 'kleur' && p !== actief(S))) return 'Je bent nu niet aan zet.';
      if (p.klaar) return 'Je hebt deze actie al gedaan.';
      if (a.t === 'pas') { p.klaar = true; volgendeFase(S, pack); return null; }
      if (a.t === 'kruis') {
        if (!opties(S, pack, p).includes(a.spot)) return 'Dat vakje mag je nu niet aankruisen.';
        if (a.spot < 48) kruisRij(S, pack, p, Math.floor(a.spot / 12), a.spot % 12); else zetKruis(S, pack, p, a.spot);
        p.klaar = true; volgendeFase(S, pack); return null;
      }
      return 'Onbekende zet.';
    },
    slaOver(S, pack, p) {
      if (S.fase === 'gooi') S.turn = (S.turn + 1) % S.players.length;
      else { p.keuze = []; p.klaar = true; volgendeFase(S, pack); }
    },
    moet: (S, p) => !!p.keuze.length || (S.fase === 'gooi' ? p === actief(S) : S.fase === 'wit' ? !p.klaar : S.fase === 'kleur' && p === actief(S) && !p.klaar),
    uitleg(S, pack, p) {
      const a = actief(S), wacht = rij(S.players.filter(q => qwixx.moet(S, q)));
      if (p && p.keuze.length) return { kop: 'Bonus: 2 kruisjes', doe: 'Tik in het blad op een van je kortste rijen.', wacht };
      if (S.fase === 'gooi') return { kop: p === a ? 'Jij gooit' : a.name + ' gooit', doe: p === a ? 'Schud je telefoon of tik op Gooi.' : 'Even wachten.', wacht };
      const som = S.roll[0] + S.roll[1];
      if (S.fase === 'wit') return { kop: 'Actie 1: wit samen is ' + som, wacht, doe: !p ? 'Nog bezig: ' + wacht : p.klaar ? '✓ Klaar. Wachten op ' + wacht + '.' : 'Iedereen mag de ' + som + ' in één kleur aankruisen.' };
      return { kop: 'Actie 2: ' + a.name, wacht, doe: p !== a ? a.name + ' combineert wit met een kleur.' : 'Kruis één witte + één gekleurde steen aan in die kleur' + (a.gekruist ? ', of sla over.' : '. Doe je niets, dan is het een mislukte worp.') };
    },
    score(pack, p) {
      const punten = [0, 1, 2, 3].map(r => { const n = telling(pack, p, r); return n * (n + 1) / 2; });
      if (pack.variant === 'bonusB' && heeft(p, 54)) { const r = kortsteRijen(null, p)[0]; punten[r] *= 2; }
      const extra = pack.variant === 'bonusB' && heeft(p, 55) ? 13 : 0;
      const min = pack.variant === 'bonusB' && heeft(p, 56) ? 0 : straffen(p) * 5;
      const total = punten.reduce((a, b) => a + b, 0) + extra - min;
      const waarden = [...punten, ...(pack.variant === 'bonusB' ? [extra] : []), min, total];
      return { total, circles: [], out: [], lines: waarden.map((t, i) => ({ ...pack.tot[i], t })) };
    },
    dobbel(S, p) {
      if (!S.roll) return '';
      const kruisjes = v => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => ({ 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] })[v].includes(k) ? '<i></i>' : '<b></b>').join('');
      return S.roll.map((v, i) => {
        const r = i - 2, weg = r >= 0 && S.dicht[r];
        const stil = weg || (S.fase === 'wit' && i > 1);
        const stijl = i < 2 ? 'background:#fff;--oog:#111' : 'background:' + HEX[r] + ';--oog:#fff';
        return `<button class="die qd${stil ? ' used' : ''}" data-d="${i}" style="${stijl}" aria-label="${i < 2 ? 'wit' : KL[r]} ${v}">${kruisjes(v)}</button>`;
      }).join('');
    },
    zicht(S, pack, p, sel) {
      const kies = !p.keuze.length && opties(S, pack, p);
      const kan = p.keuze.length ? kortsteRijen(S, p).filter(r => magRij(S, p, r, laatste(p, r) + 1)).map(r => r * 12 + laatste(p, r) + 1) : kies;
      const k = [];
      if (S.fase === 'gooi' && p === actief(S)) k.push(['gooi', '🎲 Schud of tik om te gooien']);
      if (sel.spot !== undefined) k.push(['ok', '✓ Kruis aan'], ['wis', 'Wissen', 'alt']);
      if (!p.keuze.length && !p.klaar && (S.fase === 'wit' || (S.fase === 'kleur' && p === actief(S))))
        k.push(['pas', S.fase === 'kleur' && !p.gekruist ? 'Niets doen (−5)' : 'Overslaan', 'alt']);
      return { kan, sel: sel.spot === undefined ? [] : [sel.spot], knoppen: k };
    },
    tikVak(S, pack, p, sel, spot) {
      if (p.keuze.length) {
        const r = Math.floor(spot / 12);
        return spot < 48 && kortsteRijen(S, p).includes(r) ? { a: { t: 'rij', r } } : { nee: 'Kies een van je kortste rijen.' };
      }
      if (opties(S, pack, p).includes(spot)) return { sel: { spot } };
      return { nee: qwixx.waarom(S, pack, p, spot) };
    },
    waarom(S, pack, p, spot) {
      if (S.fase === 'gooi') return 'Er is nog niet gegooid.';
      if (heeft(p, spot)) return 'Dat vakje is al aangekruist.';
      if (p.klaar || (S.fase === 'kleur' && p !== actief(S))) return 'Je bent nu niet aan zet.';
      if (spot >= 52 && pack.variant === 'big') {
        const i = (spot - 52) % 11, b = Math.floor((spot - 52) / 11);
        if (i < laatsteB(p, b)) return 'Links van je laatste bonuskruisje mag niet meer.';
        if (![b * 2, b * 2 + 1].some(r => heeft(p, r * 12 + i) && p.wanneer[r * 12 + i] < S.beurt)) return 'Kruis eerst in een eerdere beurt het getal ernaast aan.';
        return 'Dat getal is nu niet gegooid.';
      }
      if (spot >= 48) return 'Dit vakje vult het spel zelf in.';
      const r = Math.floor(spot / 12), i = spot % 12;
      if (i === 11) return 'Het slot krijg je vanzelf als je het laatste getal aankruist.';
      if (S.dicht[r]) return 'De ' + KL[r] + 'e rij is gesloten.';
      if (i < laatste(p, r)) return 'Links van je laatste kruisje mag niet meer: van links naar rechts.';
      if (i === 10 && inRij(p, r) < 5) return 'Het laatste getal mag pas met minstens 5 kruisjes in die rij.';
      return S.fase === 'wit' ? 'Nu geldt alleen de som van de witte stenen: ' + (S.roll[0] + S.roll[1]) + '.' : 'Die som maak je niet met wit + ' + KL[r] + '.';
    },
    tikSteen: () => ({ nee: 'Tik in het blad op een oplichtend vakje.' }),
  };

  /* ============================= CLEVER JUNIOR ============================= */
  const CAT = ['ballonnen', 'kaarsen', 'cadeautjes', 'zoetigheid'], ICOON = ['🎈', '🕯️', '🎁', '🍩'], CHEX = ['#f4d22b', '#e4503c', '#8cc540', '#4fc3cc'];
  // symbolen: 0-3 ballonnen (hart, paars, groen, roze), 4 kaars, 5-8 cadeaus (doos, zak, snoep, oranje), 9-11 donut, taart, cupcake
  const CATVAN = s => (s < 4 ? 0 : s === 4 ? 1 : s < 9 ? 2 : 3);
  const J = -1;
  // overgenomen van de echte stenen
  const STENEN = [
    [4, 4, 0, 0, 9, 11], // 2x kaars, 2x hartballon, donut, muffin
    [4, 5, 11, 10, 3, 3], // kaars, paars cadeau, muffin, taart, 2x roze ballon
    [1, 1, 9, 7, J, 4], // 2x paarse ballon, donut, snoep, joker, kaars
    [4, 4, 10, 6, J, 9], // 2x kaars, taart, blauw zakje, joker, donut
    [2, 2, 4, J, 10, 8], // 2x groene ballon, kaars, joker, taart, geel cadeau
  ];
  const BALLON = [0, 1, 2, 3, 1, 3, 0, 2, 3, 1, 0, 2];
  const WAGON = [1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 2, 1, 3];
  const CADEAU = [5, 6, 7, 8, 8, 7, 5, 6, 6, 5, 8, 7];
  // spots: 0-11 ballonnen, 12-25 wagons, 26-37 cadeaus (3 rijen van 4), 38-49 zoetigheid (3 rijen van 4)
  const CIRKEL = { 1: 2, 5: 3, 8: 1, 14: 3, 18: 0, 22: 2, 38: 1, 40: 0, 42: 2, 44: 1, 46: 0, 49: 2 };
  const KOLOMBONUS = { 1: 3, 2: 0, 3: 1 };
  const STERSPOT = [3, 6, 9, 11, 16, 20, 23, 25, 39, 41, 43, 45, 47, 48, 49];
  const catSpot = i => (i < 12 ? 0 : i < 26 ? 1 : i < 38 ? 2 : 3);
  const BEREIK = [[0, 12], [12, 26], [26, 38], [38, 50]];
  const nodig = i => (i < 12 ? [BALLON[i], 1] : i < 26 ? [4, WAGON[i - 12]] : i < 38 ? [CADEAU[i - 26], 1] : [9 + Math.floor((i - 38) / 4), 2]);
  // vakjes die (gelet op de volgorde) nu aan de beurt zijn
  function voorste(marks, c) {
    const m = new Set(marks), vrij = [];
    const [a, b] = BEREIK[c];
    if (c === 2) { for (let i = a; i < b; i++) if (!m.has(i)) vrij.push(i); return vrij; }
    const rijen = c === 3 ? [[38, 42], [42, 46], [46, 50]] : [[a, b]];
    for (const [u, v] of rijen) for (let i = u; i < v; i++) if (!m.has(i)) { vrij.push(i); break; }
    return vrij;
  }
  const vol = (marks, c) => { for (let i = BEREIK[c][0]; i < BEREIK[c][1]; i++) if (!marks.includes(i)) return false; return true; };

  const vlak = (S, d) => STENEN[d][S.dice[d]];
  const hoort = (S, d, c) => vlak(S, d) === J || CATVAN(vlak(S, d)) === c;
  // welke stenen gebruikt dit vakje (eerst het echte symbool, dan jokers); null = niet genoeg
  function pak(S, over, i) {
    const [sym, n] = nodig(i);
    const gekozen = [...over.filter(d => vlak(S, d) === sym), ...over.filter(d => vlak(S, d) === J)].slice(0, n);
    return gekozen.length === n ? gekozen : null;
  }
  const NAAM = ['een hartjesballon', 'een paarse ballon', 'een groene ballon', 'een roze ballon', 'een kaars', 'een paars cadeautje', 'een blauw zakje', 'een snoepje', 'een geel cadeautje', 'een donut', 'een taartje', 'een muffin'];
  // waarom past dit vakje niet: noem het plaatje dat erop staat
  const vraagt = i => { const [sym, n] = nodig(i); return n === 1 ? 'Op dit vakje staat ' + NAAM[sym] : 'Dit vakje vraagt ' + n + ' keer ' + NAAM[sym]; };
  // loop de gekozen vakjes na: {fout} of {over, gebruikt}
  function speel(S, p, beschikbaar, c, cellen) {
    let over = beschikbaar.filter(d => hoort(S, d, c));
    const marks = [...p.x];
    for (const i of cellen) {
      if (catSpot(i) !== c) return { fout: 'Per beurt kruis je maar in één kleur aan.' };
      if (!voorste(marks, c).includes(i)) return { fout: 'Van links naar rechts: je mag niets overslaan.' };
      const g = pak(S, over, i);
      if (!g) return { fout: vraagt(i) + '. Daarvoor heb je niet genoeg passende stenen of jokers.' };
      over = over.filter(d => !g.includes(d));
      marks.push(i);
    }
    return { over, marks, gebruikt: beschikbaar.filter(d => hoort(S, d, c) && !over.includes(d)) };
  }
  const kanIets = (S, p, beschikbaar, c) => { const o = beschikbaar.filter(d => hoort(S, d, c)); return voorste(p.x, c).some(i => pak(S, o, i)); };
  const ergens = (S, p, beschikbaar) => [0, 1, 2, 3].some(c => kanIets(S, p, beschikbaar, c));
  const ALLE = [0, 1, 2, 3, 4];

  // bonuscirkels en volle kolommen die door deze kruisjes zijn verdiend
  function bonussen(S, p, nieuw) {
    nieuw.forEach(i => { if (CIRKEL[i] !== undefined) p.keuze.push(CIRKEL[i]); });
    for (const k of [1, 2, 3]) {
      const kolom = [26 + k, 30 + k, 34 + k];
      if (kolom.every(i => p.x.includes(i)) && kolom.some(i => nieuw.includes(i))) p.keuze.push(KOLOMBONUS[k]);
    }
  }
  function verwerkBonus(S, p) {
    while (p.keuze.length) {
      const kan = voorste(p.x, p.keuze[0]);
      if (kan.length > 1) return;
      p.keuze.shift();
      if (kan.length) { p.x.push(kan[0]); log(S, p.name + ': bonuskruis bij de ' + CAT[catSpot(kan[0])]); bonussen(S, p, [kan[0]]); }
    }
  }
  function rondAf(S) {
    if (S.fase !== 'rest' && S.fase !== 'kies') return;
    S.players.forEach(p => verwerkBonus(S, p));
    if (S.fase !== 'rest') return;
    S.players.forEach(p => { if (p !== actief(S) && !p.klaar && !ergens(S, p, S.vrij)) p.klaar = true; });
    if (S.players.some(p => !p.klaar || p.keuze.length)) return;
    const wie = S.players.filter(p => [0, 1, 2, 3].some(c => vol(p.x, c)));
    if (wie.length) { S.fase = 'einde'; log(S, rij(wie) + (wie.length > 1 ? ' hebben' : ' heeft') + ' een kleur vol'); return; }
    S.turn = (S.turn + 1) % S.players.length;
    S.fase = 'gooi';
  }

  const junior = {
    naam: 'Clever Junior', max: 4,
    speler: () => ({ keuze: [] }),
    start(S) { S.fase = 'gooi'; S.dice = null; S.vrij = []; },
    doe(S, pack, p, a) {
      const act = p === actief(S);
      if (a.t === 'gooi') {
        const opnieuw = S.fase === 'kies' && act && !ergens(S, p, ALLE);
        if (!act || (S.fase !== 'gooi' && !opnieuw)) return 'Jij mag nu niet gooien.';
        S.dice = STENEN.map(() => toeval(6)); S.n++; S.vrij = [];
        S.players.forEach(q => (q.klaar = false));
        S.fase = 'kies';
        log(S, p.name + (opnieuw ? ' gooit opnieuw' : ' gooit'));
        return null;
      }
      if (a.t === 'bonus') {
        if (!p.keuze.length) return 'Je hebt geen bonuskruis.';
        if (!voorste(p.x, p.keuze[0]).includes(a.spot)) return 'Kies een oplichtend vakje bij de ' + CAT[p.keuze[0]] + '.';
        p.keuze.shift(); p.x.push(a.spot); bonussen(S, p, [a.spot]); rondAf(S); return null;
      }
      const aanZet = (S.fase === 'kies' && act) || (S.fase === 'rest' && !act && !p.klaar);
      if (!aanZet) return 'Je bent nu niet aan zet.';
      if (p.keuze.length) return 'Zet eerst je bonuskruis.';
      if (a.t === 'pas') {
        if (act) return 'Als startspeler kruis je minstens één symbool aan.';
        p.klaar = true; rondAf(S); return null;
      }
      if (a.t === 'kies') {
        const cellen = Array.isArray(a.cellen) ? a.cellen : [];
        if (!cellen.length || ![0, 1, 2, 3].includes(a.c)) return 'Kruis minstens één symbool aan.';
        const bron = act ? ALLE : S.vrij, uit = speel(S, p, bron, a.c, cellen);
        if (uit.fout) return uit.fout;
        p.x.push(...cellen); p.klaar = true;
        log(S, p.name + ' kruist ' + cellen.length + '× bij de ' + CAT[a.c]);
        bonussen(S, p, cellen);
        if (act) { S.vrij = ALLE.filter(d => !uit.gebruikt.includes(d)); S.fase = 'rest'; }
        rondAf(S);
        return null;
      }
      return 'Onbekende zet.';
    },
    slaOver(S, pack, p) {
      p.keuze = [];
      if (S.fase === 'gooi') S.turn = (S.turn + 1) % S.players.length;
      else if (S.fase === 'kies' && p === actief(S)) { p.klaar = true; S.vrij = ALLE; S.fase = 'rest'; rondAf(S); }
      else { p.klaar = true; rondAf(S); }
    },
    moet: (S, p) => !!p.keuze.length || (S.fase === 'gooi' || S.fase === 'kies' ? p === actief(S) : S.fase === 'rest' && !p.klaar),
    uitleg(S, pack, p) {
      const a = actief(S), wacht = rij(S.players.filter(q => junior.moet(S, q)));
      if (p && p.keuze.length) return { kop: 'Bonuskruis bij de ' + CAT[p.keuze[0]] + '!', doe: 'Tik een oplichtend vakje aan.', wacht };
      if (S.fase === 'gooi') return { kop: p === a ? 'Jij gooit' : a.name + ' gooit', doe: p === a ? 'Schud je telefoon of tik op Gooi.' : 'Even wachten.', wacht };
      if (S.fase === 'kies') {
        if (p === a && !ergens(S, p, ALLE)) return { kop: 'Niets past', doe: 'Gooi nog een keer met alle stenen.', wacht };
        return { kop: a.name + ' kiest eerst', wacht, doe: p === a ? 'Kies een kleur, tik de plaatjes aan en bevestig.' : 'Even wachten.' };
      }
      return { kop: 'De anderen kiezen', wacht, doe: !p ? 'Nog bezig: ' + wacht : p.klaar ? '✓ Klaar. Wachten op ' + wacht + '.' : 'Kies één kleur uit de stenen die ' + a.name + ' niet gebruikte.' };
    },
    score(pack, p) {
      const circles = STERSPOT.filter(i => p.x.includes(i)).map(i => pack.sterren[i]);
      for (let r = 0; r < 3; r++) if ([0, 1, 2, 3].every(k => p.x.includes(26 + r * 4 + k))) circles.push(pack.rijster[r]);
      if ([26, 30, 34].every(i => p.x.includes(i))) circles.push(pack.kolomster);
      return { total: circles.length, circles, out: [], lines: [{ ...pack.tot[0], t: circles.length }] };
    },
    dobbel(S, p) {
      if (!S.dice) return '';
      return S.dice.map((_, d) => {
        const v = vlak(S, d), weg = S.fase === 'rest' && !S.vrij.includes(d);
        const kop = v === J ? 'joker' : CAT[CATVAN(v)];
        return `<button class="die jd${weg ? ' used' : ''}" data-d="${d}" aria-label="${kop}"><span style="background:${v === J ? 'conic-gradient(' + CHEX[0] + ' 25%,' + CHEX[1] + ' 0 50%,' + CHEX[2] + ' 0 75%,' + CHEX[3] + ' 0)' : CHEX[CATVAN(v)]}">${v === J ? '' : junior.icoon(v)}</span></button>`;
      }).join('');
    },
    zicht(S, pack, p, sel) {
      const a = actief(S), k = [], cellen = sel.cellen || [];
      if (p.keuze.length) return { kan: voorste(p.x, p.keuze[0]), sel: [], knoppen: [] };
      if (S.fase === 'gooi') return { kan: [], sel: [], knoppen: p === a ? [['gooi', '🎲 Schud of tik om te gooien']] : [] };
      const aanZet = (S.fase === 'kies' && p === a) || (S.fase === 'rest' && p !== a && !p.klaar);
      if (!aanZet) return { kan: [], sel: [], knoppen: [] };
      const bron = p === a ? ALLE : S.vrij;
      if (p === a && !ergens(S, p, ALLE)) return { kan: [], sel: [], knoppen: [['gooi', '🎲 Niets past: gooi opnieuw']] };
      [0, 1, 2, 3].forEach(c => { if (kanIets(S, p, bron, c)) k.push(['c' + c, ICOON[c] + ' ' + CAT[c], sel.c === c ? 'on' : 'alt']); });
      let kan = [];
      if (sel.c !== undefined) {
        const u = speel(S, p, bron, sel.c, cellen);
        kan = voorste(u.marks, sel.c).filter(i => pak(S, u.over, i));
      }
      // stenen over, maar het volgende plaatje past niet: zeg welk plaatje dat is
      let stop = '';
      if (sel.c !== undefined && sel.c < 2 && cellen.length && !kan.length) {
        const u = speel(S, p, bron, sel.c, cellen), volgende = voorste(u.marks, sel.c)[0];
        if (volgende !== undefined && u.over.length) stop = 'Verder kan niet: ' + vraagt(volgende).toLowerCase() + '.';
      }
      if (cellen.length) k.push(['ok', '✓ Klaar (' + cellen.length + ')'], ['wis', 'Wissen', 'alt']);
      else if (p !== a) k.push(['pas', 'Overslaan', 'alt']);
      return { kan, sel: cellen, knoppen: k, hint: sel.c === undefined ? 'Kies eerst een kleur.' : cellen.length && kan.length ? 'Je kunt er nog meer aankruisen.' : stop };
    },
    knopC: c => ({ sel: { c, cellen: [] } }),
    tikVak(S, pack, p, sel, spot) {
      if (spot >= 50) return { nee: 'Daar valt niets te kruisen.' };
      if (p.keuze.length) return voorste(p.x, p.keuze[0]).includes(spot) ? { a: { t: 'bonus', spot } } : { nee: 'Je bonuskruis hoort bij de ' + CAT[p.keuze[0]] + '.' };
      const a = actief(S);
      if (!((S.fase === 'kies' && p === a) || (S.fase === 'rest' && p !== a && !p.klaar))) return { nee: 'Je bent nu niet aan zet.' };
      const c = catSpot(spot), bron = p === a ? ALLE : S.vrij;
      let cellen = sel.c === c ? [...(sel.cellen || [])] : [];
      if (cellen.includes(spot)) return { sel: { c, cellen: cellen.slice(0, cellen.indexOf(spot)) } };
      if (p.x.includes(spot)) return { nee: 'Dat is al aangekruist.' };
      const uit = speel(S, p, bron, c, [...cellen, spot]);
      return uit.fout ? { nee: uit.fout } : { sel: { c, cellen: [...cellen, spot] } };
    },
    tikSteen(S, pack, p, sel, d) {
      const v = vlak(S, d);
      if (v === J) return { nee: 'Een joker telt voor elke kleur: kies de kleur met de knoppen.' };
      if (S.fase === 'rest' && !S.vrij.includes(d)) return { nee: 'Die steen heeft ' + actief(S).name + ' gebruikt.' };
      return { sel: { c: CATVAN(v), cellen: [] } };
    },
    icoon(s) {
      const b = (vorm) => `<svg viewBox="0 0 40 40">${vorm}</svg>`;
      const doos = (k, l) => `<rect x="9" y="15" width="22" height="19" rx="2" fill="${k}" stroke="#222" stroke-width="1.5"/><path d="M20 15v19M9 22h22" stroke="${l}" stroke-width="3"/><path d="M20 15c-9-11-13 1 0 0c9-11 13 1 0 0z" fill="${l}" stroke="#222"/>`;
      return b([
        '<path d="M20 34C2 22 6 7 14 7c4 0 6 3 6 5c0-2 2-5 6-5c8 0 12 15-6 27z" fill="#d81b55" stroke="#222" stroke-width="1.5"/><path d="M20 33l-4 6h8z" fill="#d81b55" stroke="#222"/>',
        '<g fill="#4b2e83" stroke="#222" stroke-width="1.5"><circle cx="20" cy="11" r="7"/><circle cx="20" cy="21" r="8"/><circle cx="20" cy="31" r="6"/><path d="M17 1h6l-1 4h-4z"/></g>',
        '<ellipse cx="20" cy="19" rx="12" ry="15" fill="#1f8a4c" stroke="#222" stroke-width="1.5"/><path d="M17 1h6l-1 4h-4z" fill="#1f8a4c" stroke="#222"/>',
        '<path d="M20 4c6 0 6 8 6 10c8 3 8 20-6 20s-14-17-6-20c0-2 0-10 6-10z" fill="#e6a8d4" stroke="#222" stroke-width="1.5"/><path d="M17 1h6l-1 4h-4z" fill="#e6a8d4" stroke="#222"/>',
        '<rect x="15" y="14" width="10" height="22" rx="2" fill="#eaf6ff" stroke="#222" stroke-width="1.5"/><path d="M15 22l10-5M15 30l10-5" stroke="#3b9fd8" stroke-width="3"/><path d="M20 2c6 7 4 11 0 11s-6-4 0-11z" fill="#ffb300" stroke="#222"/>',
        doos('#7d3c98', '#4a235a'),
        '<path d="M15 14h10l-3-7h-4z" fill="#3aa0d8" stroke="#222"/><path d="M15 14c-12 8-11 22 5 22s17-14 5-22z" fill="#3aa0d8" stroke="#222" stroke-width="1.5"/><path d="M14 24h3M22 29h3M23 20h3" stroke="#12508a" stroke-width="3"/>',
        '<g stroke="#222" stroke-width="1.5" fill="#d6336c"><path d="M10 20L3 12v16zM30 20l7-8v16z"/><circle cx="20" cy="20" r="11"/></g><path d="M14 14c8 2 10 6 12 12" stroke="#fff" stroke-width="2.5" fill="none"/>',
        doos('#f39c12', '#c0392b'),
        '<circle cx="20" cy="20" r="15" fill="#d99a4e" stroke="#222" stroke-width="1.5"/><circle cx="20" cy="19" r="12" fill="#f7c948"/><circle cx="20" cy="20" r="5" fill="#fff" stroke="#222"/>',
        '<path d="M5 30V18l27-9l3 9v12z" fill="#7b4a2a" stroke="#222" stroke-width="1.5"/><path d="M5 24h30" stroke="#ffe0a3" stroke-width="3"/><circle cx="26" cy="9" r="4" fill="#c0392b"/>',
        '<path d="M10 22h20l-3 14H13z" fill="#5b6fd0" stroke="#222" stroke-width="1.5"/><path d="M8 23c-2-8 6-8 6-10c0-8 12-8 12 0c0 2 8 2 6 10z" fill="#f07ab0" stroke="#222" stroke-width="1.5"/>',
      ][s]);
    },
  };

  /* ============================ aansluiten ============================ */
  const EXTRA = { qwixx, junior };
  const basis = { meedoen: R.meedoen, start: R.start, doe: R.doe, slaOver: R.slaOver, uitleg: R.uitleg, uitslag: R.uitslag };
  R.EXTRA = EXTRA;
  R.max = game => (EXTRA[game] ? EXTRA[game].max : game === 'kok' ? 6 : 4);
  R.meedoen = (S, id, naam) => {
    const e = EXTRA[S.game];
    if (!e) return basis.meedoen(S, id, naam);
    let p = R.speler(S, id);
    naam = String(naam || '').trim().slice(0, 20) || 'Speler';
    if (p) { p.name = naam; return null; }
    if (S.fase !== 'lobby') return 'Het spel is al begonnen. Doe de volgende keer mee.';
    if (S.players.length >= e.max) return 'De tafel is vol (maximaal ' + e.max + ' spelers).';
    let uniek = naam, k = 2;
    while (S.players.some(q => q.name === uniek)) uniek = naam + ' ' + k++;
    S.players.push({ id, name: uniek, x: [], w: {}, klaar: false, ...e.speler() });
    log(S, uniek + ' schuift aan');
    return null;
  };
  R.start = (S, pack) => {
    const e = EXTRA[S.game];
    if (!e) return basis.start(S, pack);
    if (S.fase !== 'lobby') return 'Het spel loopt al.';
    if (!S.players.length) return 'Er zit nog niemand aan tafel.';
    S.turn = toeval(S.players.length);
    log(S, actief(S).name + ' mag beginnen (geloot)');
    e.start(S, pack);
    return null;
  };
  R.doe = (S, pack, id, a) => {
    const e = EXTRA[S.game];
    if (!e) return basis.doe(S, pack, id, a);
    const p = R.speler(S, id);
    if (!p) return 'Je zit niet aan tafel.';
    if (S.fase === 'lobby' || S.fase === 'einde') return 'Het spel loopt nu niet.';
    return e.doe(S, pack, p, a || {});
  };
  R.slaOver = (S, pack, id) => {
    const e = EXTRA[S.game];
    if (!e) return basis.slaOver(S, pack, id);
    const p = R.speler(S, id);
    if (p && S.fase !== 'lobby' && S.fase !== 'einde') { log(S, p.name + ' wordt overgeslagen'); e.slaOver(S, pack, p); }
  };
  R.uitleg = (S, pack, id) => {
    const e = EXTRA[S.game];
    if (!e || S.fase === 'lobby' || S.fase === 'einde') return basis.uitleg(S, pack, id);
    return e.uitleg(S, pack, R.speler(S, id));
  };
  R.uitslag = (S, pack, punten) => {
    if (!EXTRA[S.game]) return basis.uitslag(S, pack, punten);
    const r = S.players.map((p, i) => ({ name: p.name, total: punten[i].total })).sort((a, b) => b.total - a.total);
    return { rij: r, winnaar: rij(r.filter(x => x.total === r[0].total)) };
  };
  R.test = { opties, STENEN, voorste, toeval: f => (toeval = f) };
  if (typeof module !== 'undefined') module.exports = R;
})(typeof window !== 'undefined' ? window : globalThis);
