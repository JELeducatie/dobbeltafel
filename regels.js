/* Spelregels van Keer op Keer, Keer op Keer Kids en Clever.
   De iPad is de scheidsrechter: elke zet loopt via Regels.doe(); wat niet mag wordt geweigerd met een reden. */
(function (root) {
  'use strict';
  const KLEUR = ['groene', 'gele', 'blauwe', 'roze', 'oranje'], HET = ['groen', 'geel', 'blauw', 'roze', 'oranje'];
  const CLEVERNAAM = ['wit', 'geel', 'blauw', 'groen', 'oranje', 'paars'];
  const MAX = { kok: 6, kids: 4, clever: 4 };
  const COLS = { kok: 15, kids: 13 };
  const GEEL = ['365X', '21X5', '1X24', 'X346'];
  const GROEN_MIN = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 6];
  let toeval = n => { const a = new Uint32Array(1); root.crypto.getRandomValues(a); return a[0] % n; };

  const nieuw = game => ({ v: 3, game, fase: 'lobby', players: [], turn: 0, n: 0, roll: null, used: [], dice: null, worp: 0, ronde: 0, log: [] });
  const speler = (S, id) => S.players.find(p => p.id === id);
  const actief = S => S.players[S.turn];
  const solo = S => S.players.length === 1;
  const log = (S, t) => { S.log.push(t); if (S.log.length > 8) S.log.shift(); };

  function meedoen(S, id, naam) {
    let p = speler(S, id);
    naam = String(naam || '').trim().slice(0, 20) || 'Speler';
    if (p) { p.name = naam; return null; }
    if (S.fase !== 'lobby') return 'Het spel is al begonnen. Doe de volgende keer mee.';
    if (S.players.length >= MAX[S.game]) return 'De tafel is vol (maximaal ' + MAX[S.game] + ' spelers).';
    let uniek = naam, k = 2;
    while (S.players.some(q => q.name === uniek)) uniek = naam + ' ' + k++;
    S.players.push({ id, name: uniek, x: [], w: {}, done: {}, klaar: false, her: 0, plus: 0, extra: [], pend: [] });
    log(S, uniek + ' schuift aan');
    return null;
  }

  function start(S, pack) {
    if (S.fase !== 'lobby') return 'Het spel loopt al.';
    if (!S.players.length) return 'Er zit nog niemand aan tafel.';
    S.turn = toeval(S.players.length);
    log(S, actief(S).name + ' mag beginnen (geloot)');
    if (S.game === 'clever') {
      S.players = [...S.players.slice(S.turn), ...S.players.slice(0, S.turn)]; S.turn = 0;
      S.rondes = S.players.length >= 4 ? 4 : S.players.length === 3 ? 5 : 6;
      nieuweRonde(S, pack);
      nieuweBeurt(S);
    } else S.fase = 'gooi';
    return null;
  }

  /* ---------------- Keer op Keer (Kids) ---------------- */
  const vakken = pack => pack.spots.filter(s => s.k === 'c').length;
  const jokers = pack => pack.spots.map((s, i) => (s.k === 'j' ? i : -1)).filter(i => i >= 0);
  function buren(game, i, totaal) {
    const c = COLS[game], uit = [];
    if (i % c) uit.push(i - 1);
    if (i % c < c - 1) uit.push(i + 1);
    if (i >= c) uit.push(i - c);
    if (i + c < totaal) uit.push(i + c);
    return uit;
  }
  const jokersOver = (pack, p) => jokers(pack).filter(i => !p.x.includes(i)).length;

  // mag dit groepje vakjes? (Keer op Keer) geeft null of de reden
  function kokFout(pack, p, kleur, getal, cellen) {
    const tot = vakken(pack), x = new Set(p.x), s = new Set(cellen);
    if (!s.size) return 'Tik de vakjes aan die je wilt aankruisen.';
    if (s.size !== cellen.length || cellen.some(i => !(i >= 0 && i < tot))) return 'Die vakjes bestaan niet.';
    if (cellen.some(i => x.has(i))) return 'Een van die vakjes is al aangekruist.';
    const k = pack.spots[cellen[0]].c;
    if (cellen.some(i => pack.spots[i].c !== k)) return 'Alle kruisjes moeten dezelfde kleur hebben.';
    if (kleur !== 5 && k !== kleur) return 'Je koos de ' + KLEUR[kleur] + ' dobbelsteen: kruis alleen ' + KLEUR[kleur] + ' vakjes aan.';
    const gezien = new Set([cellen[0]]), rij = [cellen[0]];
    while (rij.length) for (const b of buren('kok', rij.pop(), tot)) if (s.has(b) && !gezien.has(b)) { gezien.add(b); rij.push(b); }
    if (gezien.size !== s.size) return 'De kruisjes moeten aan elkaar vastzitten (schuin telt niet).';
    if (getal !== null && s.size !== getal) return 'Je moet precies ' + getal + ' vakje' + (getal > 1 ? 's' : '') + ' aankruisen (nu ' + s.size + ').';
    if (getal === null && s.size > 5) return 'Met het vraagteken kies je hooguit 5 vakjes.';
    if (!cellen.some(i => i % 15 === 7 || buren('kok', i, tot).some(b => x.has(b))))
      return x.size && p.x.some(i => i < tot) ? 'Minstens één kruisje moet naast een eerder kruisje liggen of in kolom H.' : 'Je eerste kruisje moet in kolom H.';
    return null;
  }

  // alle toegestane groepjes van precies n vakjes
  function kokGroepen(pack, p, kleur, n) {
    const tot = vakken(pack), x = new Set(p.x), gezien = new Set(), uit = [];
    const vrij = i => !x.has(i) && (kleur === 5 || pack.spots[i].c === kleur);
    function groei(set) {
      const sleutel = [...set].sort((a, b) => a - b).join(',');
      if (gezien.has(sleutel)) return;
      gezien.add(sleutel);
      if (set.size === n) { const l = [...set]; if (!kokFout(pack, p, kleur, n, l)) uit.push(l); return; }
      for (const i of set) for (const b of buren('kok', i, tot))
        if (!set.has(b) && vrij(b) && pack.spots[b].c === pack.spots[i].c) groei(new Set(set).add(b));
    }
    for (let i = 0; i < tot; i++) if (vrij(i)) groei(new Set([i]));
    return uit;
  }

  // dierenverblijf: aaneengesloten vakken van dezelfde kleur
  function verblijf(pack, i) {
    const tot = vakken(pack), g = new Set([i]), rij = [i];
    while (rij.length) for (const b of buren('kids', rij.pop(), tot))
      if (!g.has(b) && pack.spots[b].c === pack.spots[i].c) { g.add(b); rij.push(b); }
    return [...g].sort((a, b) => a - b);
  }
  function verblijven(pack, p, kleur) {
    const tot = vakken(pack), x = new Set(p.x), gehad = new Set(), uit = [];
    for (let i = 0; i < tot; i++) {
      if (gehad.has(i) || (kleur !== null && pack.spots[i].c !== kleur)) continue;
      const g = verblijf(pack, i); g.forEach(v => gehad.add(v));
      if (g.some(v => x.has(v))) continue;
      if (g.some(v => pack.spots[v].s || buren('kids', v, tot).some(b => x.has(b)))) uit.push(g);
    }
    return uit;
  }

  // welke dobbelstenen mag deze speler nu gebruiken
  function vrijeStenen(S, p) {
    const kleur = [0, 1, 2], getal = [3, 4, 5];
    if (S.game === 'kids') return { kleur: kleur.filter(d => p === actief(S) || !S.used.includes(d)), getal: [] };
    if (solo(S)) return { kleur: [0, 1], getal: [3, 4] };
    const alles = p === actief(S) || S.n <= 3;
    return { kleur: kleur.filter(d => alles || !S.used.includes(d)), getal: getal.filter(d => alles || !S.used.includes(d)) };
  }
  // mag deze speler nu kiezen, of wacht hij op de actieve speler
  const magKiezen = (S, p) => S.fase === 'kies' && !p.klaar && (p === actief(S) || actief(S).klaar || (S.game === 'kok' && S.n <= 3));

  // alle combinaties waarmee iets kan
  function mogelijk(S, pack, p) {
    const v = vrijeStenen(S, p), uit = [];
    if (S.game === 'kids') {
      for (const d of v.kleur) {
        const k = S.roll[d];
        if (k === 5) { if (jokers(pack).some(i => !p.x.includes(i))) uit.push([d]); }
        else if (verblijven(pack, p, k).length) uit.push([d]);
      }
      return uit;
    }
    const over = jokersOver(pack, p);
    for (const c of v.kleur) for (const g of v.getal) {
      const kv = S.roll[c], gv = S.roll[g];
      if ((kv === 5) + (gv === 5) > over) continue;
      const ns = gv === 5 ? [1, 2, 3, 4, 5] : [gv + 1];
      if (ns.some(n => kokGroepen(pack, p, kv, n).length)) uit.push([c, g]);
    }
    return uit;
  }

  function vink(S, p, pack, nieuweVakken) {
    p.x.push(...nieuweVakken);
    // volle kolommen en kleuren onthouden bij de worp waarin ze vol raakten
    const groepen = {};
    pack.spots.forEach((s, i) => { if (s.k === 'c') for (const g of ['col' + s.col, 'clr' + s.c]) (groepen[g] ??= []).push(i); });
    for (const g in groepen) if (p.done[g] === undefined && groepen[g].every(i => p.x.includes(i))) {
      const eerste = !S.players.some(q => q.done[g] !== undefined && q.done[g] < S.n);
      p.done[g] = S.n;
      const n = +g.slice(3);
      if (g.startsWith('col')) log(S, p.name + ' heeft kolom ' + (S.game === 'kok' ? 'ABCDEFGHIJKLMNO'[n] : n + 1) + ' vol' + (eerste ? ' – als eerste!' : ''));
      else log(S, p.name + ' heeft alle ' + KLEUR[n] + ' vakjes' + (S.game === 'kok' ? (eerste ? ' – 5 bonuspunten!' : ' – 3 bonuspunten') : ''));
    }
  }

  function kokDoe(S, pack, p, a) {
    if (a.t === 'gooi') {
      if (S.fase !== 'gooi') return 'Er is al gegooid. Kies eerst met de dobbelstenen die er liggen.';
      if (p !== actief(S)) return 'Alleen ' + actief(S).name + ' mag nu gooien.';
      S.roll = Array.from({ length: S.game === 'kids' ? 3 : 6 }, () => toeval(6));
      S.used = []; S.n++; S.fase = 'kies';
      S.players.forEach(q => (q.klaar = false));
      return null;
    }
    if (S.fase !== 'kies') return 'Er is nog niet gegooid.';
    if (p.klaar) return 'Je hebt voor deze worp al gekozen.';
    if (!magKiezen(S, p)) return actief(S).name + ' kiest eerst.';
    const isActief = p === actief(S);
    if (a.t === 'pas') {
      if (S.game === 'kids' && mogelijk(S, pack, p).length) return 'Er is nog een dobbelsteen waarmee je iets kunt invullen, dus passen mag niet.';
      p.klaar = true;
      log(S, p.name + ' slaat deze worp over');
    } else if (a.t === 'kies') {
      const v = vrijeStenen(S, p), d = Array.isArray(a.dice) ? a.dice : [];
      const cellen = Array.isArray(a.cells) ? a.cells.map(Number) : [];
      if (!v.kleur.includes(d[0]) || (S.game === 'kok' && !v.getal.includes(d[1]))) return 'Die dobbelsteen mag je nu niet gebruiken.';
      if (S.game === 'kok') {
        const kv = S.roll[d[0]], gv = S.roll[d[1]], nodig = (kv === 5) + (gv === 5);
        const over = jokersOver(pack, p);
        if (nodig > over) return over ? 'Je hebt nog maar 1 joker (uitroepteken) over.' : 'Je hebt geen jokers meer.';
        const fout = kokFout(pack, p, kv, gv === 5 ? null : gv + 1, cellen);
        if (fout) return fout;
        const j = jokers(pack).filter(i => !p.x.includes(i)).slice(0, nodig);
        log(S, p.name + ' kruist ' + cellen.length + ' ' + KLEUR[pack.spots[cellen[0]].c] + ' aan' + (nodig ? ' (' + nodig + ' joker)' : ''));
        vink(S, p, pack, [...cellen, ...j]);
      } else {
        const k = S.roll[d[0]];
        const past = (q, lijst) => lijst.some(g => g.join() === verblijf(pack, q).join());
        if (k === 5) {
          const j = jokers(pack).filter(i => !p.x.includes(i))[0];
          if (j === undefined) return 'Alle uitroeptekens zijn al gebruikt: kies een andere dobbelsteen.';
          const kameleon = (jokers(pack).indexOf(j) + 1) % 2 === 0;
          let extra = [];
          if (kameleon && verblijven(pack, p, null).length) {
            if (!cellen.length) return 'De kameleon komt! Kies ook een dierenverblijf naar keuze.';
            if (!past(cellen[0], verblijven(pack, p, null))) return 'Dat verblijf mag niet: het heeft een ster nodig of moet aan een aangekruist verblijf grenzen.';
            extra = verblijf(pack, cellen[0]);
          }
          log(S, p.name + ' kruist een uitroepteken aan' + (extra.length ? ' en krijgt de kameleon' : ''));
          vink(S, p, pack, [j, ...extra]);
        } else {
          if (!cellen.length) return 'Tik een ' + HET[k] + ' dierenverblijf aan.';
          if (pack.spots[cellen[0]].c !== k) return 'Kies een ' + HET[k] + ' dierenverblijf.';
          if (!past(cellen[0], verblijven(pack, p, k))) return p.x.includes(cellen[0]) ? 'Dat verblijf is al aangekruist.' : 'Dat verblijf mag niet: het heeft een ster nodig of moet aan een aangekruist verblijf grenzen.';
          log(S, p.name + ' voert een ' + HET[k] + ' verblijf');
          vink(S, p, pack, verblijf(pack, cellen[0]));
        }
      }
      if (isActief) S.used = d.slice(0, S.game === 'kids' ? 1 : 2);
      p.klaar = true;
    } else return 'Dat kan nu niet.';
    if (S.players.every(q => q.klaar)) volgendeWorp(S);
    return null;
  }

  function volgendeWorp(S) {
    const vol = S.players.some(q => Object.keys(q.done).filter(g => g.startsWith('clr')).length >= 2);
    if (vol || (solo(S) && S.game === 'kok' && S.n >= 30)) { S.fase = 'einde'; log(S, 'Het spel is afgelopen'); return; }
    S.turn = (S.turn + 1) % S.players.length;
    S.fase = 'gooi'; S.roll = null; S.used = [];
  }

  /* ---------------- Clever ---------------- */
  const plek = (pack, g, i) => pack.spots.findIndex(s => s.g === g && s.i === i);
  const gevuld = (p, n) => p.x.includes(n) || p.w[n] !== undefined;
  const volgende = (pack, p, g) => { for (let i = 0; i < 11; i++) { const n = plek(pack, g, i); if (!gevuld(p, n)) return n; } return -1; };
  const vorige = (pack, p, g, n) => (pack.spots[n].i ? p.w[plek(pack, g, pack.spots[n].i - 1)] : 0);
  const geelGetal = i => +GEEL[Math.floor(i / 4)][i % 4];
  const blauwGetal = i => i + 1;
  const lees = (S, pack, p) => root.cleverRead(pack, { x: p.x, w: p.w, round: S.ronde });
  const acties = (S, pack, p) => { const r = lees(S, pack, p); return { her: Math.min(r.her, 7) - p.her, plus: Math.min(r.plus, 7) - p.plus }; };

  // waar mag dobbelsteen d op het blad van p worden ingevuld
  function doelen(pack, p, dice, d) {
    const v = dice[d].v, uit = [];
    const geel = w => pack.spots.forEach((s, n) => { if (s.g === 'geel' && !gevuld(p, n) && geelGetal(s.i) === w) uit.push({ spot: n }); });
    const blauw = () => pack.spots.forEach((s, n) => { if (s.g === 'blauw' && !gevuld(p, n) && blauwGetal(s.i) === dice[0].v + dice[2].v) uit.push({ spot: n }); });
    const groen = () => { const n = volgende(pack, p, 'groen'); if (n >= 0 && v >= GROEN_MIN[pack.spots[n].i]) uit.push({ spot: n }); };
    const oranje = () => { const n = volgende(pack, p, 'oranje'); if (n >= 0) uit.push({ spot: n, val: v * (pack.spots[n].m || 1) }); };
    const paars = () => { const n = volgende(pack, p, 'paars'); if (n < 0) return; const q = vorige(pack, p, 'paars', n); if (!q || q === 6 || v > q) uit.push({ spot: n, val: v }); };
    if (d === 0 || d === 1) geel(v);
    if (d === 0 || d === 2) blauw();
    if (d === 0 || d === 3) groen();
    if (d === 0 || d === 4) oranje();
    if (d === 0 || d === 5) paars();
    return uit;
  }

  // keuzes voor een openstaande bonus
  function bonusDoelen(pack, p, soort) {
    const vrij = g => pack.spots.map((s, n) => (s.g === g && !gevuld(p, n) ? { spot: n } : null)).filter(Boolean);
    const volg = (g, val) => { const n = volgende(pack, p, g); return n < 0 ? [] : [val === undefined ? { spot: n } : { spot: n, val }]; };
    if (soort === 'blauw-X') return vrij('blauw');
    if (soort === 'geel-X') return vrij('geel');
    const oranje = () => { const n = volgende(pack, p, 'oranje'); return n < 0 ? [] : [{ spot: n, val: 6 * (pack.spots[n].m || 1) }]; };
    return [...vrij('geel'), ...vrij('blauw'), ...volg('groen'), ...oranje(), ...volg('paars', 6)];
  }

  function zet(p, doel) { if (doel.val === undefined) p.x.push(doel.spot); else p.w[doel.spot] = doel.val; }

  // verwerk nieuwe bonussen (ook kettingreacties)
  function bonussen(S, pack, p, voor) {
    const over = [...voor];
    for (const b of lees(S, pack, p).bonus) {
      const i = over.indexOf(b);
      if (i >= 0) { over.splice(i, 1); continue; }
      const eerder = lees(S, pack, p).bonus;
      if (b === 'vos') log(S, p.name + ' verdient een vos 🦊');
      else if (b === 'plus') log(S, p.name + ' krijgt een +1-actie');
      else if (b === 'her') log(S, p.name + ' krijgt een herworp');
      else if (b === 'blauw-X' || b === 'geel-X') { if (bonusDoelen(pack, p, b).length) p.pend.push(b); }
      else {
        const [g, waarde] = b === 'groen-X' ? ['groen'] : b === 'paars-6' ? ['paars', 6] : ['oranje', +b.split('-')[1]];
        const n = volgende(pack, p, g);
        if (n < 0) continue;
        if (g === 'groen') p.x.push(n); else p.w[n] = waarde * (g === 'oranje' ? pack.spots[n].m || 1 : 1);
        log(S, p.name + ' krijgt een bonus: ' + (g === 'groen' ? 'kruis bij groen' : p.w[n] + ' bij ' + g));
        bonussen(S, pack, p, eerder);
      }
    }
  }
  function vulIn(S, pack, p, doel) {
    const voor = lees(S, pack, p).bonus;
    zet(p, doel);
    bonussen(S, pack, p, voor);
  }

  function nieuweRonde(S, pack) {
    S.ronde++;
    log(S, 'Ronde ' + S.ronde + ' van ' + S.rondes + (S.ronde === 1 || S.ronde === 3 ? ': iedereen krijgt een herworp' : S.ronde === 2 ? ': iedereen krijgt een +1-actie' : S.ronde === 4 ? ': iedereen kiest een X of een 6' : ''));
    if (S.ronde === 4) S.players.forEach(p => p.pend.push('r4'));
  }
  function nieuweBeurt(S) {
    S.fase = 'gooi'; S.worp = 0; S.dice = null;
    S.players.forEach(p => { p.klaar = false; p.extra = []; });
  }
  const gooi = stenen => stenen.forEach(d => (d.v = 1 + toeval(6)));

  function naActief(S) {
    S.dice.forEach(d => { if (d.st === 'pool') d.st = 'tray'; });
    if (solo(S)) S.fase = 'sologooi'; else S.fase = 'passief';
    S.players.forEach(p => (p.klaar = false));
  }

  // uit welke dobbelstenen kiest een passieve speler
  function passiefStenen(S, pack, p) {
    const met = st => S.dice.map((d, i) => (d.st === st && doelen(pack, p, S.dice, i).length ? i : -1)).filter(i => i >= 0);
    const dienblad = met('tray');
    return dienblad.length ? dienblad : met('picked');
  }

  // wie in de passieve fase niets meer te doen heeft, is klaar
  function afronden(S, pack) {
    if (S.fase !== 'passief' && S.fase !== 'slot') return;
    for (const p of S.players) {
      if (p.klaar || p.pend.length) continue;
      const passieveKeuze = S.fase === 'passief' && (p !== actief(S) || solo(S)) && !p.koos;
      if (passieveKeuze && passiefStenen(S, pack, p).length) continue;
      const kanPlus = acties(S, pack, p).plus > 0 && S.dice.some((d, i) => !p.extra.includes(i) && doelen(pack, p, S.dice, i).length);
      if (!kanPlus) p.klaar = true;
    }
    if (!S.players.every(p => p.klaar)) return;
    if (S.fase === 'slot') { S.fase = 'einde'; log(S, 'Het spel is afgelopen'); return; }
    S.players.forEach(p => (p.koos = false));
    S.turn = solo(S) ? 0 : (S.turn + 1) % S.players.length;
    if (S.turn === 0) {
      if (S.ronde >= S.rondes) {
        S.fase = 'slot';
        S.players.forEach(p => { p.klaar = false; p.extra = []; });
        log(S, 'Laatste kans: gebruik je overgebleven +1-acties');
        return afronden(S, pack);
      }
      nieuweRonde(S, pack);
    }
    nieuweBeurt(S);
  }

  function cleverDoe(S, pack, p, a) {
    if (S.fase === 'einde') return 'Het spel is afgelopen.';
    const isActief = p === actief(S);
    if (a.t === 'bonus') {
      if (!p.pend.length) return 'Je hebt geen bonus openstaan.';
      const doel = bonusDoelen(pack, p, p.pend[0]).find(t => t.spot === a.spot);
      if (!doel) return 'Voor deze bonus mag dat vakje niet.';
      p.pend.shift();
      vulIn(S, pack, p, doel);
      afronden(S, pack);
      return null;
    }
    if (p.pend.length) return 'Verzilver eerst je bonus.';
    const wachtBonus = S.players.filter(q => q.pend.length);
    if (a.t === 'gooi') {
      if (S.fase === 'sologooi') {
        S.dice = Array.from({ length: 6 }, () => ({ v: 1, st: 'picked' })); gooi(S.dice);
        S.dice.map((d, i) => [d.v, toeval(1000), i]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).slice(0, 3).forEach(([, , i]) => (S.dice[i].st = 'tray'));
        S.fase = 'passief'; p.klaar = false; p.extra = []; p.koos = false; S.n++;
        afronden(S, pack);
        return null;
      }
      if (S.fase !== 'gooi') return 'Je hebt al gegooid: kies eerst een dobbelsteen.';
      if (!isActief) return 'Alleen ' + actief(S).name + ' mag nu gooien.';
      if (wachtBonus.length) return 'Wacht tot ' + wachtBonus.map(q => q.name).join(' en ') + ' de bonus heeft gekozen.';
      if (!S.dice) S.dice = Array.from({ length: 6 }, () => ({ v: 1, st: 'pool' }));
      gooi(S.dice.filter(d => d.st === 'pool'));
      S.worp++; S.n++; S.fase = 'kies';
      return null;
    }
    if (a.t === 'her') {
      if (!isActief || S.fase !== 'kies') return 'Opnieuw gooien mag alleen de actieve speler, direct na zijn worp.';
      if (acties(S, pack, p).her < 1) return 'Je hebt geen herworp-actie meer.';
      p.her++; S.n++;
      gooi(S.dice.filter(d => d.st === 'pool'));
      log(S, p.name + ' gooit opnieuw');
      return null;
    }
    const volgendeWorpOfEinde = () => {
      if (S.worp >= 3 || !S.dice.some(d => d.st === 'pool')) { naActief(S); afronden(S, pack); }
      else S.fase = 'gooi';
    };
    if (a.t === 'niets') {
      if (!isActief || S.fase !== 'kies') return 'Dat kan nu niet.';
      if (S.dice.some((d, i) => d.st === 'pool' && doelen(pack, p, S.dice, i).length)) return 'Er is nog een dobbelsteen die je kunt gebruiken.';
      log(S, p.name + ' kan niets met deze worp');
      volgendeWorpOfEinde();
      return null;
    }
    if (a.t === 'zet') {
      const d = S.dice?.[a.die];
      if (!d) return 'Kies eerst een dobbelsteen.';
      const doel = doelen(pack, p, S.dice, a.die).find(t => t.spot === a.spot);
      if (a.extra) {
        if (!(S.fase === 'slot' || (S.fase === 'passief' && (isActief && !solo(S) ? true : p.koos || !passiefStenen(S, pack, p).length)))) return 'Een +1-actie doe je aan het einde van je beurt.';
        if (p.klaar) return 'Je beurt is al klaar.';
        if (acties(S, pack, p).plus < 1) return 'Je hebt geen +1-actie meer.';
        if (p.extra.includes(a.die)) return 'Die dobbelsteen heb je al als extra gekozen.';
        if (!doel) return 'Met deze dobbelsteen kun je dat vakje niet invullen.';
        p.plus++; p.extra.push(a.die);
        log(S, p.name + ' gebruikt een +1 (' + CLEVERNAAM[a.die] + ' ' + d.v + ')');
        vulIn(S, pack, p, doel);
        afronden(S, pack);
        return null;
      }
      if (!doel) return 'Met deze dobbelsteen kun je dat vakje niet invullen.';
      if (S.fase === 'kies') {
        if (!isActief) return 'Wacht: ' + actief(S).name + ' is aan het kiezen.';
        if (d.st !== 'pool') return 'Die dobbelsteen is niet meer beschikbaar.';
        d.st = 'picked';
        S.dice.forEach(o => { if (o.st === 'pool' && o.v < d.v) o.st = 'tray'; });
        log(S, p.name + ' kiest ' + CLEVERNAAM[a.die] + ' ' + d.v);
        vulIn(S, pack, p, doel);
        volgendeWorpOfEinde();
        return null;
      }
      if (S.fase === 'passief' && (!isActief || solo(S)) && !p.koos) {
        if (!passiefStenen(S, pack, p).includes(a.die)) return 'Kies een dobbelsteen van het zilveren dienblad.';
        p.koos = true;
        log(S, p.name + ' neemt ' + CLEVERNAAM[a.die] + ' ' + d.v);
        vulIn(S, pack, p, doel);
        afronden(S, pack);
        return null;
      }
      return S.fase === 'passief' ? 'Je hebt al een dobbelsteen gekozen.' : 'Er is nog niet gegooid.';
    }
    if (a.t === 'klaar') {
      if (S.fase !== 'passief' && S.fase !== 'slot') return 'Je beurt is nog niet voorbij.';
      if (S.fase === 'passief' && (!isActief || solo(S)) && !p.koos && passiefStenen(S, pack, p).length) return 'Kies eerst een dobbelsteen van het dienblad: overslaan mag niet.';
      p.klaar = true;
      afronden(S, pack);
      return null;
    }
    return 'Dat kan nu niet.';
  }

  /* ---------------- algemeen ---------------- */
  function doe(S, pack, id, a) {
    const p = speler(S, id);
    if (!p) return 'Je zit niet aan tafel.';
    if (S.fase === 'lobby') return 'Wacht tot het spel op de iPad is gestart.';
    if (S.fase === 'einde') return 'Het spel is afgelopen.';
    return S.game === 'clever' ? cleverDoe(S, pack, p, a) : kokDoe(S, pack, p, a);
  }

  // een speler die weg is: doe voor hem het minimale
  function slaOver(S, pack, id) {
    const p = speler(S, id);
    if (!p || S.fase === 'lobby' || S.fase === 'einde') return;
    log(S, p.name + ' wordt overgeslagen');
    if (S.game !== 'clever') {
      if (S.fase === 'gooi' && p === actief(S)) S.turn = (S.turn + 1) % S.players.length;
      else if (S.fase === 'kies') { p.klaar = true; if (S.players.every(q => q.klaar)) volgendeWorp(S); }
      return;
    }
    p.pend = [];
    if (p === actief(S) && (S.fase === 'gooi' || S.fase === 'kies')) {
      S.dice ??= Array.from({ length: 6 }, () => ({ v: 1 + toeval(6), st: 'pool' }));
      naActief(S);
    }
    if (S.fase === 'passief' || S.fase === 'slot') { p.klaar = true; p.koos = true; afronden(S, pack); }
  }

  // wat staat er nu te gebeuren, voor speler id (of voor de tafel als id ontbreekt)
  function uitleg(S, pack, id) {
    const p = id && speler(S, id), a = actief(S), wie = l => l.map(q => q.name).join(', ');
    if (S.fase === 'lobby') return { kop: 'Wachten tot iedereen zit', doe: p ? 'Start het spel op de iPad als iedereen er is.' : 'Is iedereen er? Tik op Start.', wacht: '' };
    if (S.fase === 'einde') return { kop: 'Einde van het spel', doe: 'Bekijk de uitslag.', wacht: '' };
    if (S.game !== 'clever') {
      if (S.fase === 'gooi') return { kop: p === a ? 'Jij gooit' : a.name + ' gooit', doe: p === a ? 'Schud je telefoon of tik op Gooi.' : 'Even wachten.', wacht: a.name };
      const wacht = wie(S.players.filter(q => !q.klaar)), eerst = S.game === 'kok' && S.n <= 3 && !solo(S);
      const kop = 'Worp ' + S.n + (solo(S) && S.game === 'kok' ? ' van 30' : '') + (eerst ? ': iedereen kiest uit alle dobbelstenen' : ': ' + a.name + ' kiest eerst');
      if (!p) return { kop, doe: 'Nog bezig: ' + wacht, wacht };
      if (p.klaar) return { kop, doe: '✓ Klaar. Wachten op ' + wacht + '.', wacht };
      if (!magKiezen(S, p)) return { kop, doe: 'Wacht tot ' + a.name + ' gekozen heeft.', wacht };
      if (!mogelijk(S, pack, p).length) return { kop, doe: 'Je kunt met geen enkele dobbelsteen iets. Tik op Overslaan.', wacht };
      return { kop, wacht, doe: S.game === 'kids' ? 'Kies een kleur en tik daarna een verblijf aan.' : 'Kies een kleur en een cijfer, tik de vakjes aan en bevestig.' };
    }
    const bonus = S.players.filter(q => q.pend.length);
    const kop = S.fase === 'slot' ? 'Laatste +1-acties' : 'Ronde ' + S.ronde + ' van ' + S.rondes + ' · ' + (S.fase === 'passief' || S.fase === 'sologooi' ? 'dienblad' : a.name + ', worp ' + Math.max(1, S.fase === 'gooi' ? S.worp + 1 : S.worp) + ' van 3');
    const nog = S.fase === 'gooi' || S.fase === 'kies' ? [a] : S.players.filter(q => !q.klaar);
    const wacht = wie(bonus.length ? bonus : nog);
    if (!p) return { kop, doe: 'Nog bezig: ' + wacht, wacht };
    if (p.pend.length) {
      const t = { 'blauw-X': 'Bonus! Kruis een blauw vakje naar keuze aan.', 'geel-X': 'Bonus! Kruis een geel vakje naar keuze aan.', r4: 'Ronde 4: kies gratis een kruis (geel, blauw, groen) of een 6 (oranje, paars).' }[p.pend[0]];
      return { kop, doe: t, wacht };
    }
    if (S.fase === 'gooi') return { kop, wacht, doe: p === a ? (bonus.length ? 'Wachten op de bonus van ' + wie(bonus) + '.' : 'Schud je telefoon of tik op Gooi.') : a.name + ' gaat gooien.' };
    if (S.fase === 'kies') {
      if (p !== a) return { kop, wacht, doe: a.name + ' kiest een dobbelsteen.' };
      if (!S.dice.some((d, i) => d.st === 'pool' && doelen(pack, p, S.dice, i).length)) return { kop, wacht, doe: 'Geen enkele dobbelsteen past. Gebruik een herworp of tik op Niets mogelijk.' };
      return { kop, wacht, doe: 'Kies een dobbelsteen, tik een oplichtend vakje aan en bevestig.' };
    }
    if (S.fase === 'sologooi') return { kop, wacht, doe: 'Gooi alle zes voor je passieve beurt.' };
    if (p.klaar) return { kop, wacht, doe: '✓ Klaar. Wachten op ' + wacht + '.' };
    if (S.fase === 'passief' && (p !== a || solo(S)) && !p.koos && passiefStenen(S, pack, p).length) {
      const blad = passiefStenen(S, pack, p).every(i => S.dice[i].st === 'tray');
      return { kop, wacht, doe: blad ? 'Kies één dobbelsteen van het zilveren dienblad.' : 'Niets past op het dienblad: kies een dobbelsteen van ' + a.name + '.' };
    }
    return { kop, wacht, doe: 'Je mag een +1-actie gebruiken: kies een dobbelsteen. Of tik op Klaar.' };
  }

  function uitslag(S, pack, punten) {
    const rij = S.players.map((p, i) => ({ name: p.name, total: punten[i].total,
      extra: S.game === 'kok' ? jokersOver(pack, p) : S.game === 'clever' ? Math.max(...Object.values(lees(S, pack, p).punten)) : 0 }));
    rij.sort((a, b) => b.total - a.total || b.extra - a.extra);
    const w = rij.filter(r => r.total === rij[0].total && r.extra === rij[0].extra);
    return { rij, winnaar: w.map(r => r.name).join(' en ') };
  }

  const Regels = { nieuw, meedoen, start, doe, slaOver, uitleg, uitslag, speler, actief, solo, log, vakken, jokers, jokersOver,
    kokFout, kokGroepen, verblijf, verblijven, vrijeStenen, magKiezen, mogelijk, doelen, bonusDoelen, passiefStenen, acties,
    zetToeval: f => (toeval = f) };
  if (typeof module !== 'undefined') module.exports = Regels; else root.Regels = Regels;
})(typeof window !== 'undefined' ? window : globalThis);
