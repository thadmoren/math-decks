// TOY WORKSHOP: Math 1 First Semester Review. Same engine as Gift Heist. Screens: login, map, stop (a workshop), house (a station), boss.
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const THIEVES = [['RACCOON', 'raccoon'], ['FOX', 'fox'], ['OWL', 'owl'], ['PENGUIN', 'penguin'], ['ELF', 'elfkid'], ['WOLF', 'wolf']];
const IT = { bell: 0, red: 1, candy: 2, green: 3, star: 4, blue: 5, snow: 6, lock: 7, coal: 8 };
const GIFTS = [IT.red, IT.green, IT.blue];
const IMG = {}; ['raccoon', 'fox', 'owl', 'penguin', 'elfkid', 'wolf', 'snowman', 'reindeer', 'elf', 'santa', 'houses', 'items'].forEach(n => { IMG[n] = new Image(); IMG[n].src = 'art/' + n + '.png'; });
['map', 'street'].forEach(n => { IMG[n] = new Image(); IMG[n].src = 'art/' + n + '.jpg'; });
const ic = (i, cls) => `<i class="it ${cls || ''}" style="background-position:${i * 12.5}% 0"></i>`;
// draw one cell of an atlas with its feet at (x, y)
function spr(c, name, f, cw, ch, x, y, h, flip, rot) { const im = IMG[name]; if (!im.complete || !im.naturalWidth) return; const w = h * cw / ch; c.save(); c.translate(x, y); if (rot) { c.translate(0, -h / 2); c.rotate(rot); c.translate(0, h / 2); } if (flip) c.scale(-1, 1); c.drawImage(im, f * cw, 0, cw, ch, -w / 2, -h, w, h); c.restore(); }
const MAXG = 3, TROPHY = 5, LOSTCAP = 10;
let ME = null;      // {period, name, pin}
let S = null;       // saved state
let OPEN = ['w1'];
let soundOn = true;

// ---------- language ----------
let LANG = 'en';
const ES = {
  'RACCOON': 'MAPACHE', 'FOX': 'ZORRO', 'OWL': 'BÚHO', 'PENGUIN': 'PINGÜINO', 'ELF': 'DUENDE', 'WOLF': 'LOBO',
  'FULL SCREEN': 'PANTALLA COMPLETA', 'MAP': 'MAPA', 'TOY MAKER': 'JUGUETERO', 'SOUND ON': 'SONIDO SÍ', 'SOUND OFF': 'SONIDO NO', 'LOG OUT': 'SALIR',
  'PICK YOUR TOY MAKER': 'ESCOGE TU JUGUETERO', 'WORKSHOP VILLAGE': 'VILLA DE TALLERES',
  'Your toy box: ': 'Tu caja de juguetes: ', ' toys. Fewer clues and fewer misses means more toys.': ' juguetes. Menos pistas y menos errores te dan más juguetes.',
  '◀ MAP': '◀ MAPA', 'NEXT STATION ▶': 'SIGUIENTE ESTACIÓN ▶', '◀ WALK': '◀ CAMINA', 'WALK ▶': 'CAMINA ▶', 'JUMP': 'SALTA',
  'Arrow keys walk. Stop at a door and press ↑ or ENTER. Or click a station.': 'Camina con las flechas. Párate en una puerta y oprime ↑ o ENTER. O haz clic en una estación.',
  '◀ WORKSHOP': '◀ TALLER', 'stations': 'estaciones', ' · boss beaten': ' · jefe vencido', 'LOCKED': 'CERRADO', 'PERIOD': 'PERIODO', 'TOP TOY MAKERS': 'MEJORES JUGUETEROS',
  'Finish every station first!': '¡Primero termina todas las estaciones!', 'Beat the boss first!': '¡Primero vence al jefe!', 'Already beaten!': '¡Ya lo venciste!',
  'of': 'de', 'toys': 'juguetes', 'toy': 'juguete', 'BOSS': 'JEFE', 'BEATEN': 'VENCIDO', 'Finish every station first': 'Primero termina todas las estaciones', 'READY. Guard your toys!': 'LISTO. ¡Cuida tus juguetes!',
  'PRESS ↑ or ENTER': 'OPRIME ↑ o ENTER', 'This workshop is finished!': '¡Este taller está terminado!',
  'STATION DONE!': '¡ESTACIÓN TERMINADA!', 'toys in your toy box.': 'juguetes en tu caja.', 'BACK TO THE WORKSHOP': 'REGRESA AL TALLER',
  'on this bench': 'en esta mesa', 'BUILT IT! +': '¡LO ARMASTE! +',
  'NOT YET. A toy turned into COAL. Try again.': 'TODAVÍA NO. Un juguete se volvió CARBÓN. Intenta otra vez.', 'NOT YET. More COAL for your toy box. Try again.': 'TODAVÍA NO. Más CARBÓN para tu caja de juguetes. Intenta otra vez.',
  'Fill in every box.': 'Llena todas las cajas.', 'BUILD THE TOYS': 'ARMA LOS JUGUETES', 'CLUE': 'PISTA',
  'NEED A CLUE? (costs 1 toy)': '¿NECESITAS UNA PISTA? (cuesta 1 juguete)', 'NEED A CLUE? (free now)': '¿NECESITAS UNA PISTA? (ya es gratis)',
  'START (or press SPACE)': 'EMPIEZA (u oprime ESPACIO)', 'OUCH! You dropped ': '¡AY! Se te cayeron ', '. Grab them back!': '. ¡Recógelos!', 'OUCH!': '¡AY!', 'BONK! ': '¡PUM! Faltan ', ' more.': '.',
  ' is loose in the workshop!': ' anda suelto en el taller!', 'ARROW KEYS move.  SPACE jumps.': 'Las FLECHAS te mueven.  ESPACIO salta.', 'Jump over what it throws.': 'Salta lo que te avienta.', 'Land on its head ': 'Cáele en la cabeza ', ' times.': ' veces.',
  'Get touched and you DROP toys. Grab them fast!': 'Si te toca, se te CAEN juguetes. ¡Recógelos rápido!',
  'WORKSHOP SAVED!': '¡TALLER SALVADO!', 'Toys lost: ': 'Juguetes perdidos: ', 'Boss bonus: +': 'Premio del jefe: +', ' toys': ' juguetes',
  'graph from your paper': 'gráfica de tu hoja',
};
const tr = s => (LANG === 'es' && ES[s]) || s;
const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
function applyLang() {
  STOPS = buildStops(LANG === 'es'); document.documentElement.lang = LANG;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = tr(e.dataset.t); });
  $('#btnSound').textContent = tr(soundOn ? 'SOUND ON' : 'SOUND OFF'); $('#btnLang').textContent = LANG === 'es' ? 'ENGLISH' : 'ESPAÑOL';
}
function setLang(l) { LANG = l; if (S) { S.lang = l; save(); } applyLang(); if (ME && S) mapScreen(); }

// ---------- state ----------
const fresh = () => ({ v: 1, thief: 0, lang: '', q: {}, cur: {}, boss: {}, coal: 0, t: 0 });
const allHouses = st => st.houses.concat(st.bonus);
const qid = (h, i) => h.id + '.' + i;
const houseDone = h => h.qs.every((q, i) => S.q[qid(h, i)]);
const houseGifts = h => h.qs.reduce((n, q, i) => n + ((S.q[qid(h, i)] || {}).g || 0), 0);
const frontDone = st => st.houses.every(houseDone);
function totalGifts() {
  let n = 0;
  for (const k in S.q) n += S.q[k].g;
  for (const k in S.boss) n += TROPHY - (S.boss[k].lost || 0);
  return n;
}
function summary() {
  let hints = 0, wrongs = 0; const done = {};
  for (const k in S.q) { hints += S.q[k].h; wrongs += S.q[k].w; }
  for (const st of STOPS) done[st.id] = [st.houses.filter(houseDone).length, st.houses.length, S.boss[st.id] ? 1 : 0, st.bonus.filter(houseDone).length, st.bonus.length];
  return { gifts: totalGifts(), hints, wrongs, coal: S.coal || 0, done, thief: THIEVES[S.thief][0] };
}
let saveTimer = null, dirty = false;
function save() {
  S.t = Date.now(); dirty = true;
  try { localStorage.setItem('tw_s:' + ME.period + '|' + ME.name, JSON.stringify(S)); } catch (e) {}
  if (!saveTimer) saveTimer = setTimeout(pushSave, 3000);
}
async function pushSave() {
  saveTimer = null; if (!dirty || !ME) return; dirty = false;
  try {
    const r = await api('save', { period: ME.period, name: ME.name, pin: ME.pin, state: S, sum: summary() });
    if (r.open) OPEN = r.open; if (r.err) throw 0; $('#net').textContent = '';
  } catch (e) { dirty = true; $('#net').textContent = 'Saved on this Chromebook. Will send when online.'; saveTimer = setTimeout(pushSave, 15000); }
}
window.addEventListener('pagehide', () => { if (dirty && ME) pushSave(); });

// ---------- sound ----------
let AC = null;
function tone(f, t0, d, type, vol) {
  if (!soundOn) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
    o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d);
  } catch (e) {}
}
const sfx = {
  gift: () => { tone(1319, 0, .18); tone(1760, .09, .3); },
  wrong: () => tone(160, 0, .25, 'sawtooth', .08),
  hurt: () => { tone(300, 0, .12, 'square', .08); tone(180, .1, .2, 'square', .08); },
  stomp: () => { tone(520, 0, .1, 'square', .1); tone(780, .08, .2, 'square', .1); },
  jump: () => tone(660, 0, .08, 'sine', .06),
  jingle: () => { const E = 659, G = 784, C = 523, D = 587; [[E, 0], [E, .2], [E, .4], [E, .8], [E, 1], [E, 1.2], [E, 1.6], [G, 1.8], [C, 2], [D, 2.2], [E, 2.4]].forEach(n => tone(n[0], n[1], n[1] == .4 || n[1] == 1.2 || n[1] == 2.4 ? .5 : .22, 'triangle', .1)); },
};

// ---------- screens ----------
let RAF = 0;
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0); bossStop(); ST.on = false; cancelAnimationFrame(RAF); }
function hud() {
  $('#hud').style.display = ME ? 'flex' : 'none'; if (!ME) return;
  $('#hudWho').innerHTML = `<i class="face" style="background-image:url(art/${THIEVES[S.thief][1]}.png)"></i>${ME.name}`; $('#hudGifts').textContent = totalGifts(); $('#hudCoal').textContent = S.coal || 0;
}

// login
let pickPeriod = null, pickName = null;
async function loginScreen() {
  ME = null; S = null; LANG = 'en'; applyLang(); hud(); show('login'); pickPeriod = pickName = null;
  $('#names').innerHTML = ''; $('#pinBox').style.display = 'none'; $('#loginMsg').textContent = DEMO ? 'DEMO MODE: saves stay in this browser.' : '';
  document.querySelectorAll('.per').forEach(b => b.classList.remove('sel'));
}
async function choosePeriod(p) {
  pickPeriod = p; pickName = null; $('#pinBox').style.display = 'none';
  document.querySelectorAll('.per').forEach(b => b.classList.toggle('sel', +b.dataset.p === p));
  $('#names').innerHTML = 'Loading...';
  let r; try { r = await api('roster', { period: p }); } catch (e) { $('#names').textContent = 'No connection. Try again.'; return; }
  OPEN = r.open || OPEN; $('#names').innerHTML = '';
  for (const n of r.names) {
    const b = el('button', 'nm', n.n); b.onclick = () => {
      pickName = n.n; document.querySelectorAll('.nm').forEach(x => x.classList.toggle('sel', x === b));
      $('#pinBox').style.display = 'block'; $('#pinLabel').textContent = n.pin ? 'Type your 4-digit PIN.' : 'First time! Make a 4-digit PIN. Remember it.';
      $('#pin').value = ''; $('#pin').focus(); $('#loginMsg').textContent = '';
    }; $('#names').appendChild(b);
  }
}
async function doLogin() {
  const pin = $('#pin').value.trim();
  if (!/^\d{4}$/.test(pin)) { $('#loginMsg').textContent = 'A PIN is 4 numbers.'; return; }
  $('#loginMsg').textContent = 'Getting your toys ready...';
  let r; try { r = await api('login', { period: pickPeriod, name: pickName, pin }); } catch (e) { $('#loginMsg').textContent = 'No connection. Try again.'; return; }
  if (r.err) { $('#loginMsg').textContent = r.err === 'pin' ? 'That PIN is not right. Ask your teacher to reset it.' : 'Could not log in.'; return; }
  ME = { period: pickPeriod, name: pickName, pin }; OPEN = r.open || OPEN;
  let loc = null; try { loc = JSON.parse(localStorage.getItem('tw_s:' + ME.period + '|' + ME.name)); } catch (e) {}
  S = r.state || null;
  if (loc && (!S || (loc.t || 0) > (S.t || 0))) { S = loc; dirty = true; }
  const isNew = !S; S = Object.assign(fresh(), S || {}); mapAt = -1;
  LANG = S.lang || ((typeof SPANISH !== 'undefined' && SPANISH.includes(fnv(ME.period + '|' + ME.name))) ? 'es' : 'en'); S.lang = LANG; applyLang();
  if (isNew) thiefScreen(); else mapScreen();
  if (dirty) pushSave();
}
function thiefScreen() {
  hud(); show('thief'); const box = $('#thieves'); box.innerHTML = '';
  THIEVES.forEach((th, i) => { const b = el('button', 'th' + (S.thief === i ? ' sel' : ''), `<i class="thf run" style="background-image:url(art/${th[1]}.png)"></i>${tr(th[0])}`); b.onclick = () => { S.thief = i; save(); mapScreen(); }; box.appendChild(b); });
}

// ---------- the map: a painted town, the thief runs the road between stops ----------
const ROAD = [[2, 26], [9, 33], [17, 38], [25, 40], [33, 40.5], [39, 40.3], [44.5, 40], [53, 41], [60, 40], [66, 39], [74, 40], [80, 42], [87, 41], [94, 45.5]];   // percent of the map picture
const ROADI = [1, 2, 3, 4, 6, 7, 8, 10, 11, 13];                                                    // where each stop sits on the road
let mapPoll = null, mapAt = -1, mapBusy = false;
function mapScreen() {
  hud(); show('map'); sfx.jingle(); mapBusy = false; drawMap(); loadRank();
  clearInterval(mapPoll); mapPoll = setInterval(async () => { if (!$('#map').classList.contains('on')) return clearInterval(mapPoll); try { const r = await api('open'); if (r.open && r.open.join() !== OPEN.join()) { OPEN = r.open; drawMap(); } } catch (e) {} loadRank(); }, 30000);
}
function placeThief(pt, flip, run) { const t = $('#mapThief'); t.style.left = pt[0] + '%'; t.style.top = pt[1] + '%'; t.style.transform = `translate(-50%,-92%) scaleX(${flip ? -1 : 1})`; t.classList.toggle('run', !!run); }
function drawMap() {
  const box = $('#pins'); box.innerHTML = ''; $('#mapThief').style.backgroundImage = `url(art/${THIEVES[S.thief][1]}.png)`;
  placeThief(mapAt < 0 ? ROAD[0] : [ROAD[ROADI[mapAt]][0], ROAD[ROADI[mapAt]][1] + 3]);
  STOPS.forEach((st, i) => {
    const open = OPEN.includes(st.id), fd = st.houses.filter(houseDone).length, beat = !!S.boss[st.id];
    const P = ROAD[ROADI[i]], b = el('button', 'pin' + (i % 2 ? ' up' : ' dn') + (open ? '' : ' locked') + (beat ? ' beat' : '')); b.style.left = P[0] + '%'; b.style.top = P[1] + '%';
    const days = `<span>${st.name}</span>`;
    b.innerHTML = `<div class="ring">${open ? (beat ? ic(IT.star) : ic(IT.red, 'bob')) : ic(IT.lock)}</div><div class="tagbox"><div class="days">${days}</div><div class="pl">${st.place}</div><div class="pr">${open ? `${fd}/${st.houses.length} ${tr('stations')}${beat ? tr(' · boss beaten') : ''}` : tr('LOCKED')}</div></div>`;
    b.onclick = () => { if (mapBusy) return; if (!open) { sfx.wrong(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; } runTo(i, () => stopScreen(st)); };
    box.appendChild(b);
  });
  $('#bagCount').textContent = totalGifts();
}
function runTo(i, done) {
  mapBusy = true; const from = mapAt < 0 ? 0 : ROADI[mapAt], to = ROADI[i], dir = to >= from ? 1 : -1, pts = []; for (let k = from; k !== to + dir; k += dir) pts.push(ROAD[k]);
  mapAt = i; if (pts.length < 2) { mapBusy = false; return done(); }
  let seg = 0, t0 = performance.now(); const per = Math.min(260, 1300 / (pts.length - 1));
  const step = now => { if (!$('#map').classList.contains('on')) return; let u = (now - t0) / per; while (u >= 1 && seg < pts.length - 2) { seg++; t0 += per; u -= 1; }
    if (u >= 1) { const e = pts[pts.length - 1]; placeThief([e[0], e[1] + 3]); mapBusy = false; return done(); }
    const a = pts[seg], b = pts[seg + 1]; placeThief([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.abs(Math.sin(u * Math.PI)) * .8], b[0] < a[0], true); RAF = requestAnimationFrame(step); };
  RAF = requestAnimationFrame(step);
}
async function loadRank() {
  if (!ME) return; let r; try { r = await api('rank', { period: ME.period, name: ME.name }); } catch (e) { return; } if (!r || !r.top) return;
  $('#rank').innerHTML = `<b>${tr('PERIOD')} ${ME.period} ${tr('TOP TOY MAKERS')}</b>` + r.top.map((t, k) => `<div class="${t.n === ME.name ? 'me' : ''}"><span>${k + 1}. ${t.n}</span><span>${t.g}</span></div>`).join('') + (r.rank > r.top.length ? `<div class="me"><span>${r.rank}. ${ME.name}</span><span>${totalGifts()}</span></div>` : '');
}

// ---------- the street: walk it, stop at a door, go in ----------
const ST = { on: false, x: 200, keys: {}, t: 0 };
const SW = 960, SH = 540, SGY = 492, GAP = 300;
function stopScreen(st) {
  hud(); show('stop'); $('#stopTitle').textContent = st.name + ' · ' + st.place + ' · ' + st.pages;
  const spots = []; let x = 420;
  st.houses.forEach((h, k) => { spots.push({ kind: 'house', h, x, art: k % 4 }); x += GAP; });
  spots.push({ kind: 'boss', x: x + 40 }); x += GAP + 80;
  st.bonus.forEach((h, k) => { spots.push({ kind: 'house', h, x, art: (k + 2) % 4, bonus: 1 }); x += GAP; });
  const keepX = ST.st === st ? ST.x : 200;
  Object.assign(ST, { on: true, st, spots, len: x + 200, x: keepX, face: 1, vx: 0, target: null, keys: {}, last: performance.now(), msg: '', msgT: 0, snow: ST.snow || Array.from({ length: 70 }, (_, i) => ({ x: Math.random() * SW, y: Math.random() * SH, s: 1 + Math.random() * 2.5 })) });
  RAF = requestAnimationFrame(streetLoop);
}
const spotLocked = sp => sp.kind === 'boss' ? !frontDone(ST.st) : !!sp.bonus && !S.boss[ST.st.id];
function enterSpot(sp) {
  if (spotLocked(sp)) { sfx.wrong(); ST.msg = tr(sp.kind === 'boss' ? 'Finish every station first!' : 'Beat the boss first!'); ST.msgT = 1.6; return false; }
  if (sp.kind === 'boss') { if (S.boss[ST.st.id]) { ST.msg = tr('Already beaten!'); ST.msgT = 1.4; return false; } bossScreen(ST.st); return true; }
  ST.x = sp.x; houseScreen(ST.st, sp.h); return true;
}
function nearSpot() { let best = null; for (const sp of ST.spots) if (Math.abs(sp.x - ST.x) < 80 && (!best || Math.abs(sp.x - ST.x) < Math.abs(best.x - ST.x))) best = sp; return best; }
function streetLoop(now) {
  if (!ST.on) return; const dt = Math.min(.033, (now - ST.last) / 1000); ST.last = now; ST.t += dt; const K = ST.keys;
  let ax = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0);
  if (ax) ST.target = null;
  if (ST.target) { const d = ST.target.x - ST.x; if (Math.abs(d) < 8) { const sp = ST.target; ST.target = null; ST.x = sp.x; if (!sp.walk && enterSpot(sp)) return; } else ax = Math.sign(d) * 2.2; }
  ST.vx = ax * 300; if (ax) ST.face = Math.sign(ax); ST.x = Math.max(60, Math.min(ST.len - 60, ST.x + ST.vx * dt)); ST.msgT = Math.max(0, ST.msgT - dt);
  streetDraw(); RAF = requestAnimationFrame(streetLoop);
}
function label(c, x, y, lines, colors, sizes) { const w = Math.max(...lines.map((l, i) => { c.font = `bold ${sizes[i]}px Arial`; return c.measureText(l).width; })) + 22, h = sizes.reduce((a, b) => a + b + 5, 8);
  c.fillStyle = 'rgba(10,16,46,.9)'; c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, 10); c.fill(); c.strokeStyle = '#ffd54a'; c.lineWidth = 2; c.stroke(); let yy = y - h + 6; c.textAlign = 'center'; c.textBaseline = 'top';
  lines.forEach((l, i) => { c.font = `bold ${sizes[i]}px Arial`; c.fillStyle = colors[i]; c.fillText(l, x, yy); yy += sizes[i] + 5; }); }
function backdrop(c, cam, t, snow) {
  const im = IMG.street; c.fillStyle = '#0b1437'; c.fillRect(0, 0, SW, SH);
  if (im.complete && im.naturalWidth) { const off = cam * .35, k = Math.floor(off / SW); for (let i = k; i <= k + 1; i++) { c.save(); const x = i * SW - off; if (i % 2) { c.translate(x + SW, 0); c.scale(-1, 1); } else c.translate(x, 0); c.drawImage(im, 0, 0, SW + 1, SH); c.restore(); } }
  c.fillStyle = 'rgba(8,14,44,.28)'; c.fillRect(0, 0, SW, SH);
  c.fillStyle = '#fff'; for (const s of snow) { const x = ((s.x - cam * .6 + t * 14 * s.s) % SW + SW) % SW, y = (s.y + t * 46 * s.s) % SH; c.globalAlpha = .85; c.beginPath(); c.arc(x, y, s.s, 0, 7); c.fill(); } c.globalAlpha = 1;
}
function streetDraw() {
  const c = $('#st').getContext('2d'), cam = Math.max(0, Math.min(ST.len - SW, ST.x - SW / 2)), t = ST.t; backdrop(c, cam, t, ST.snow);
  const near = nearSpot();
  for (const sp of ST.spots) { const x = sp.x - cam; if (x < -200 || x > SW + 200) continue; const locked = spotLocked(sp);
    if (sp.kind === 'house') { const done = houseDone(sp.h); c.globalAlpha = locked ? .55 : 1; spr(c, 'houses', sp.art, 260, 300, x, SGY - 26, 270); c.globalAlpha = 1;
      label(c, x, SGY - 300, [sp.h.tag, sp.h.title, locked ? tr('LOCKED') : `${houseGifts(sp.h)} ${tr('of')} ${sp.h.qs.length * MAXG} ${tr('toys')}`], ['#ffd54a', '#fff', done ? '#6cf09a' : '#cfd9ff'], [13, 16, 14]);
      const icon = locked ? IT.lock : done ? IT.star : GIFTS[sp.art % 3]; c.drawImage(IMG.items, icon * 120, 0, 120, 120, x - 26, SGY - 424 + (done || locked ? 0 : Math.sin(t * 4 + sp.x) * 5), 52, 52);
    } else { const beat = !!S.boss[ST.st.id], B0 = ST.st.boss; c.globalAlpha = locked ? .6 : 1; spr(c, B0.art, beat ? 3 : 0, 280, 260, x, SGY - 6 - (beat ? 0 : Math.abs(Math.sin(t * 3)) * 8), 230); c.globalAlpha = 1;
      label(c, x, SGY - 262, [tr('BOSS'), B0.name, tr(beat ? 'BEATEN' : locked ? 'Finish every station first' : 'READY. Guard your toys!')], ['#ff8a8a', '#fff', beat ? '#6cf09a' : '#ffd54a'], [13, 17, 14]); }
  }
  const run = Math.abs(ST.vx) > 5, px = ST.x - cam; c.fillStyle = 'rgba(0,0,30,.25)'; c.beginPath(); c.ellipse(px, SGY + 2, 34, 8, 0, 0, 7); c.fill();
  spr(c, THIEVES[S.thief][1], run ? 1 + Math.floor(t * 10) % 2 : 0, 200, 200, px, SGY + 4 - (run ? Math.abs(Math.sin(t * 20)) * 4 : Math.sin(t * 3) * 2), 118, ST.face < 0);
  if (near && !run) { const x = near.x - cam, by = SGY - 150 + Math.sin(t * 6) * 6; label(c, x, by, [tr(spotLocked(near) ? 'LOCKED' : 'PRESS ↑ or ENTER')], ['#fff'], [18]); }
  if (ST.msgT > 0) { c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = '#0b1437'; c.strokeText(ST.msg, SW / 2, 70); c.fillStyle = '#ffd54a'; c.fillText(ST.msg, SW / 2, 70); }
  const w = SW - 40, bx = 20, by = SH - 16; c.fillStyle = 'rgba(10,16,46,.7)'; c.fillRect(bx, by, w, 8); for (const sp of ST.spots) { c.fillStyle = sp.kind === 'boss' ? '#ff5a5a' : houseDone(sp.h) ? '#6cf09a' : spotLocked(sp) ? '#8791ad' : '#ffd54a'; c.fillRect(bx + sp.x / ST.len * w - 4, by - 3, 8, 14); } c.fillStyle = '#fff'; c.beginPath(); c.arc(bx + ST.x / ST.len * w, by + 4, 7, 0, 7); c.fill();
}
function streetNext() { const order = ST.spots.filter(sp => !spotLocked(sp) && (sp.kind === 'boss' ? !S.boss[ST.st.id] : !houseDone(sp.h))); if (!order.length) { ST.msg = tr('This workshop is finished!'); ST.msgT = 1.6; return; } ST.target = order[0]; }
addEventListener('keydown', e => { if (!ST.on) return; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); if ((e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') && !e.repeat) { const sp = nearSpot(); if (sp) enterSpot(sp); } else ST.keys[e.key] = true; } });
addEventListener('keyup', e => { ST.keys[e.key] = false; });

// house (questions)
const norm = s => { s = String(s).replace(/[−–]/g, '-').replace(/\s/g, ''); if (s === '') return NaN; const m = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/); return m ? +m[1] / +m[2] : (/^-?\d*\.?\d+$/.test(s) ? +s : NaN); };
function checkIn(q, vals) {
  const v = vals.map(norm), a = q.a.map(norm);
  if (v.some(isNaN)) return false;
  const eq = (x, y) => Math.abs(x - y) < 1e-9;
  if (!q.sets) return a.every((x, i) => eq(x, v[i]));
  const chunk = arr => { const o = []; for (let i = 0; i < arr.length; i += q.sets) o.push(arr.slice(i, i + q.sets)); return o; };
  const A = chunk(a), V = chunk(v), used = [];
  return V.every(c => { const j = A.findIndex((x, k) => !used[k] && x.every((y, m) => eq(y, c[m]))); if (j < 0) return false; used[j] = 1; return true; });
}
function houseScreen(st, h) {
  hud(); show('house'); $('#hTag').textContent = h.tag + ' · ' + h.title; $('#hBack').onclick = () => stopScreen(st);
  const side = $('#hSide'); side.innerHTML = (h.intro ? `<div class="intro">${h.intro}</div>` : '') + (h.img ? `<img src="img/${h.img}.png" class="${h.wide ? 'wide' : ''}" alt="${tr('graph from your paper')}">` : '');
  $('#houseBody').classList.toggle('stack', !!h.wide || (!h.img && !h.intro));
  let i = h.qs.findIndex((q, k) => !S.q[qid(h, k)]);
  const render = () => {
    const main = $('#hMain'); main.innerHTML = '';
    const dots = el('div', 'dots'); h.qs.forEach((q, k) => dots.appendChild(el('span', S.q[qid(h, k)] ? 'd on' : k === i ? 'd cur' : 'd'))); main.appendChild(dots);
    if (i < 0) {
      main.appendChild(el('div', 'doneMsg', `${tr('STATION DONE!')}<br>${ic(IT.red)} ${houseGifts(h)} ${tr('of')} ${h.qs.length * MAXG} ${tr('toys in your toy box.')}`));
      const b = el('button', 'big', tr('BACK TO THE WORKSHOP')); b.onclick = () => stopScreen(st); main.appendChild(b); return;
    }
    const q = h.qs[i], id = qid(h, i), c = S.cur[id] || (S.cur[id] = { h: 0, w: 0 });
    const stake = () => Math.max(1, MAXG - c.h - c.w);
    if (q.img) { side.innerHTML = `<img src="img/${q.img}.png" alt="${tr('graph from your paper')}">`; $('#houseBody').classList.remove('stack'); }
    if (q.p) main.appendChild(el('div', 'prompt', q.p));
    const stakeEl = el('div', 'stake'); const drawStake = () => stakeEl.innerHTML = `<i class="thf" style="background-image:url(art/${THIEVES[S.thief][1]}.png)"></i>` + [0, 1, 2].map(k => k < stake() ? ic(GIFTS[k], 'bob b' + k) : ic(IT.coal, 'coal')).join('') + `<span class="stk">${stake()} ${tr(stake() > 1 ? 'toys' : 'toy')} ${tr('on this bench')}</span>`;
    const msg = el('div', 'msg'), hintBox = el('div', 'hints');
    const win = () => {
      S.q[id] = { g: stake(), h: c.h, w: c.w }; delete S.cur[id]; save(); sfx.gift(); hud(); stakeEl.classList.add('grab');
      msg.className = 'msg good'; msg.textContent = tr('BUILT IT! +') + S.q[id].g + ' ' + tr(S.q[id].g > 1 ? 'toys' : 'toy'); main.querySelectorAll('button.opt,button.go,input,button.hint').forEach(x => x.disabled = true);
      setTimeout(() => { i = h.qs.findIndex((qq, k) => !S.q[qid(h, k)]); render(); }, 900);
    };
    let lock = false;
    const miss = () => { c.w++; S.coal = (S.coal || 0) + 1; hud(); save(); sfx.wrong(); drawStake(); msg.className = 'msg bad'; msg.textContent = tr(stake() > 1 || c.h + c.w <= 2 ? 'NOT YET. A toy turned into COAL. Try again.' : 'NOT YET. More COAL for your toy box. Try again.'); main.classList.add('shake'); lock = true; setTimeout(() => { main.classList.remove('shake'); lock = false; }, 1500); };
    if (q.t === 'mc') {
      const order = q.c.map((x, k) => k); if (!q.keep) order.sort(() => Math.random() - .5);
      const opts = el('div', 'opts' + (q.c.length <= 3 ? ' few' : ''));
      order.forEach(k => { const b = el('button', 'opt', q.c[k]); b.dataset.k = k; b.onclick = () => { if (lock) return; if (k === q.a) { b.classList.add('right'); win(); } else { b.classList.add('wrong'); b.disabled = true; miss(); } }; opts.appendChild(b); });
      main.appendChild(opts);
    } else {
      const f = el('div', 'fill', q.f.replace(/\{(\d)\}/g, '<input data-i="$1" inputmode="text" autocomplete="off" size="4">'));
      main.appendChild(f); const ins = [...f.querySelectorAll('input')].sort((a, b) => a.dataset.i - b.dataset.i);
      const go = el('button', 'go big', tr('BUILD THE TOYS'));
      const submit = () => { if (lock) return; if (ins.some(x => !x.value.trim())) { msg.className = 'msg'; msg.textContent = tr('Fill in every box.'); return; } if (checkIn(q, ins.map(x => x.value))) win(); else miss(); };
      go.onclick = submit; ins.forEach((x, k) => x.onkeydown = e => { if (e.key === 'Enter') { if (ins[k + 1]) ins[k + 1].focus(); else submit(); } });
      main.appendChild(go); setTimeout(() => ins[0] && ins[0].focus(), 50);
    }
    main.appendChild(msg); drawStake(); main.appendChild(stakeEl);
    const showHints = () => { hintBox.innerHTML = ''; q.h.slice(0, c.h).forEach((tx, k) => hintBox.appendChild(el('div', 'hintText', `<b>${tr('CLUE')} ${k + 1}:</b> ${tx}`))); hb.style.display = c.h >= q.h.length ? 'none' : ''; hb.textContent = tr(stake() > 1 ? 'NEED A CLUE? (costs 1 toy)' : 'NEED A CLUE? (free now)'); };
    const hb = el('button', 'hint'); hb.onclick = () => { c.h++; save(); drawStake(); showHints(); };
    main.appendChild(hb); main.appendChild(hintBox); showHints();
  };
  render();
}

// ---------- boss fight ----------
const B = { on: false, keys: {} };
const GW = 960, GH = 540, GY = 470;
function bossScreen(st) {
  hud(); show('boss'); const cv = $('#cv'), ctx = cv.getContext('2d');
  Object.assign(B, { on: true, st, ctx, phase: 'intro', t: 0, keys: {}, lost: 0, drops: [], shots: [], puffs: [], shotT: 1.6, msgT: 0, shake: 0,
    snow: Array.from({ length: 60 }, () => ({ x: Math.random() * GW, y: Math.random() * GH, s: 1 + Math.random() * 2.5 })),
    p: { x: 120, y: GY, vx: 0, vy: 0, on: true, inv: 0, face: 1 }, b: { x: 760, dir: -1, hp: 3, stun: 0, sp: 90, throwT: 0 }, base: totalGifts(), last: performance.now() });
  // the last five workshops have tougher bosses: more hits, faster, throws more often, and from level 3 throws two at a time
  const lv = Math.max(0, STOPS.findIndex(x => x.id === st.id) - 4); B.lv = lv; B.b.hp = B.b.max = lv >= 4 ? 5 : lv >= 1 ? 4 : 3; B.b.sp = 90 + 18 * lv; B.second = 0;
  $('#bossBtn').style.display = ''; $('#bossBtn').textContent = tr('START (or press SPACE)'); $('#bossBtn').onclick = bossGo;
  bossDraw(); requestAnimationFrame(bossLoop);
}
function bossGo() { if (B.phase === 'intro') { B.phase = 'fight'; $('#bossBtn').style.display = 'none'; } else if (B.phase === 'won') stopScreen(B.st); }
function bossStop() { B.on = false; }
function bossLoop(now) { if (!B.on) return; const dt = Math.min(.033, (now - B.last) / 1000); B.last = now; bossStep(dt); bossDraw(); requestAnimationFrame(bossLoop); }
const carried = () => B.base - B.lost - B.drops.length;
function puff(x, y, n, col) { for (let k = 0; k < n; k++) B.puffs.push({ x, y, vx: (Math.random() - .5) * 360, vy: -Math.random() * 320, life: .6, col }); }
function hurt(fromX) {
  const p = B.p; if (p.inv > 0) return; p.inv = 1.6; p.vy = -420; p.vx = (p.x < fromX ? -1 : 1) * 260; p.on = false; sfx.hurt(); B.shake = .35; puff(p.x, p.y - 50, 10, '#ff8a8a');
  const n = Math.max(0, Math.min(3, carried(), LOSTCAP - B.lost - B.drops.length));
  for (let k = 0; k < n; k++) B.drops.push({ x: p.x, y: p.y - 40, vx: (Math.random() - .5) * 420, vy: -380 - Math.random() * 200, life: 5, age: 0, ic: GIFTS[k % 3], rot: Math.random() * 6 });
  B.msg = n ? tr('OUCH! You dropped ') + n + tr('. Grab them back!') : tr('OUCH!'); B.msgT = 1.6;
}
function bossStep(dt) {
  if (B.phase !== 'fight') { B.t += dt; return; } B.t += dt; const p = B.p, b = B.b, K = B.keys;
  const ax = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0);
  if (p.inv < 1.2) p.vx = ax * 330; if (ax) p.face = ax;
  if ((K[' '] || K.ArrowUp) && p.on) { p.vy = -920; p.on = false; sfx.jump(); puff(p.x, GY, 4, '#fff'); }
  p.vy += (K.ArrowDown ? 4400 : 2100) * dt; p.x = Math.max(24, Math.min(GW - 24, p.x + p.vx * dt)); p.y += p.vy * dt;
  if (p.y >= GY) { p.y = GY; p.vy = 0; p.on = true; }
  p.inv = Math.max(0, p.inv - dt); B.msgT = Math.max(0, B.msgT - dt); B.shake = Math.max(0, B.shake - dt); b.throwT = Math.max(0, b.throwT - dt);
  if (b.stun > 0) b.stun -= dt; else {
    b.x += b.dir * b.sp * dt; if (b.x < 380) b.dir = 1; if (b.x > 880) b.dir = -1;
    const throwIt = () => { b.throwT = .45; B.shots.push({ x: b.x, y: GY - 22, vx: (p.x < b.x ? -1 : 1) * (250 + 25 * B.lv) }); };
    B.shotT -= dt; if (B.shotT <= 0) { B.shotT = Math.max(1, 2.6 - .2 * B.lv - (b.max - b.hp) * .25); throwIt(); if (B.lv >= 3) B.second = .32; }
    if (B.second > 0) { B.second -= dt; if (B.second <= 0) throwIt(); }
  }
  const top = GY - 135;
  if (Math.abs(p.x - b.x) < 62 && p.y > top) {
    if (p.vy > 0 && p.y - p.vy * dt <= top + 30 && b.stun <= 0) {
      b.hp--; b.stun = 1.3 - .08 * B.lv; b.sp += 28; p.vy = -620; sfx.stomp(); B.shake = .25; puff(b.x, top, 14, '#ffd54a'); B.msg = b.hp ? tr('BONK! ') + b.hp + tr(' more.') : ''; B.msgT = 1.2;
      if (b.hp <= 0) return bossWin();
    } else if (b.stun <= 0) hurt(b.x);
  }
  for (const s of B.shots) { s.x += s.vx * dt; if (Math.abs(s.x - p.x) < 36 && p.y > GY - 46) { hurt(s.x); puff(s.x, s.y, 8, '#fff'); s.x = -999; } }
  B.shots = B.shots.filter(s => s.x > -40 && s.x < GW + 40);
  for (const d of B.drops) {
    d.age += dt; d.life -= dt; d.vy += 1600 * dt; d.x = Math.max(16, Math.min(GW - 16, d.x + d.vx * dt)); d.y += d.vy * dt; d.rot += d.vx * dt * .02;
    if (d.y >= GY - 16) { d.y = GY - 16; d.vy *= -.45; d.vx *= .7; }
    if (d.age > .6 && Math.abs(d.x - p.x) < 40 && Math.abs(d.y - (p.y - 28)) < 56) { d.got = 1; tone(1500, 0, .08); puff(d.x, d.y, 4, '#6cf09a'); }
    else if (d.life <= 0) { d.got = 1; B.lost++; puff(d.x, d.y, 6, '#555'); }
  }
  B.drops = B.drops.filter(d => !d.got);
  for (const q of B.puffs) { q.life -= dt; q.vy += 900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; } B.puffs = B.puffs.filter(q => q.life > 0);
}
function bossWin() {
  B.phase = 'won'; B.drops = []; B.shots = [];
  S.boss[B.st.id] = { lost: B.lost }; save(); hud(); sfx.gift(); setTimeout(sfx.jingle, 400);
  $('#bossBtn').style.display = ''; $('#bossBtn').textContent = tr('BACK TO THE WORKSHOP'); $('#bossBtn').onclick = bossGo;
}
function bossDraw() {
  const c = B.ctx, p = B.p, b = B.b, t = B.t, bo = B.st.boss; if (!c) return;
  c.save(); if (B.shake > 0) c.translate((Math.random() - .5) * 14, (Math.random() - .5) * 10);
  backdrop(c, 300 + Math.sin(t * .15) * 40, t, B.snow);
  // boss: dizzy when stunned or beaten, throwing, else walking
  const down = b.stun > 0 || B.phase === 'won', bf = down ? 3 : b.throwT > 0 ? 2 : Math.floor(t * 4) % 2, flip = !down && p.x > b.x;
  c.fillStyle = 'rgba(0,0,30,.25)'; c.beginPath(); c.ellipse(b.x, GY + 2, 70, 12, 0, 0, 7); c.fill();
  spr(c, bo.art, bf, 280, 260, b.x, GY + 6 - (down ? 0 : Math.abs(Math.sin(t * 6)) * 6), 205, flip);
  if (down) for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.1; c.drawImage(IMG.items, IT.star * 120, 0, 120, 120, b.x + Math.cos(a) * 54 - 15, GY - 150 + Math.sin(a) * 14 - 15, 30, 30); }
  for (const s of B.shots) { c.save(); c.translate(s.x, s.y); c.rotate(s.x * .03); c.drawImage(IMG.items, bo.shot * 120, 0, 120, 120, -24, -24, 48, 48); c.restore(); }
  for (const d of B.drops) { c.save(); c.globalAlpha = d.life < 1.5 && Math.sin(t * 30) > 0 ? .3 : 1; c.translate(d.x, d.y); c.rotate(d.rot); c.drawImage(IMG.items, d.ic * 120, 0, 120, 120, -20, -20, 40, 40); c.restore(); }
  // thief
  const run = Math.abs(p.vx) > 5 && p.on, pf = !p.on ? 3 : run ? 1 + Math.floor(t * 10) % 2 : 0;
  c.fillStyle = 'rgba(0,0,30,.25)'; c.beginPath(); c.ellipse(p.x, GY + 2, 30, 7, 0, 0, 7); c.fill();
  c.save(); if (p.inv > 0 && Math.sin(t * 40) > 0) c.globalAlpha = .4; spr(c, THIEVES[S.thief][1], pf, 200, 200, p.x, p.y + 4 - (pf === 0 ? Math.sin(t * 3) * 2 : 0), 112, p.face < 0, p.inv > 1.2 ? Math.sin(t * 30) * .4 : 0); c.restore();
  for (const q of B.puffs) { c.globalAlpha = Math.max(0, q.life / .6); c.fillStyle = q.col; c.beginPath(); c.arc(q.x, q.y, 5, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.restore();
  // hud
  c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.font = 'bold 26px Arial'; c.lineWidth = 5; c.strokeStyle = '#0b1437'; c.fillStyle = '#fff'; c.strokeText(bo.name, 20, 40); c.fillText(bo.name, 20, 40);
  const nw = c.measureText(bo.name).width; for (let k = 0; k < b.max; k++) { c.fillStyle = k < b.hp ? '#ff3b4e' : 'rgba(255,255,255,.25)'; c.beginPath(); const hx = 44 + nw + k * 34, hy = 30; c.moveTo(hx, hy + 9); c.bezierCurveTo(hx - 18, hy - 6, hx - 8, hy - 18, hx, hy - 7); c.bezierCurveTo(hx + 8, hy - 18, hx + 18, hy - 6, hx, hy + 9); c.fill(); }
  const gtxt = String(B.phase === 'won' ? totalGifts() : carried()); c.textAlign = 'right'; c.fillStyle = '#fff'; c.strokeText(gtxt, GW - 20, 40); c.fillText(gtxt, GW - 20, 40); c.drawImage(IMG.items, IT.red * 120, 0, 120, 120, GW - 66 - c.measureText(gtxt).width, 10, 40, 40);
  c.textAlign = 'center';
  if (B.msgT > 0 && B.msg) { c.font = 'bold 34px Arial'; c.strokeText(B.msg, GW / 2, 110); c.fillStyle = '#ffd54a'; c.fillText(B.msg, GW / 2, 110); }
  const panel = (lines) => { c.fillStyle = 'rgba(8,14,40,.88)'; c.beginPath(); c.roundRect(50, 120, GW - 100, 250, 18); c.fill(); c.strokeStyle = '#ffd54a'; c.lineWidth = 3; c.stroke(); lines.forEach((l, i) => { c.font = (i ? '26px' : 'bold 36px') + ' Arial'; c.fillStyle = i ? '#fff' : '#ffd54a'; c.fillText(l, GW / 2, 180 + i * 44); }); };
  if (B.phase === 'intro') panel([(LANG === 'es' ? '¡' : '') + bo.name + tr(' is loose in the workshop!'), tr('ARROW KEYS move.  SPACE jumps.'), tr('Jump over what it throws.'), tr('Land on its head ') + B.b.max + tr(' times.'), tr('Get touched and you DROP toys. Grab them fast!')]);
  if (B.phase === 'won') panel([tr('WORKSHOP SAVED!'), tr('Toys lost: ') + B.lost, tr('Boss bonus: +') + TROPHY + tr(' toys'), tr('Your toy box: ') + totalGifts() + tr(' toys')]);
}
addEventListener('keydown', e => { if (!B.on) return; if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); if (e.key === ' ' && B.phase !== 'fight' && !e.repeat) bossGo(); B.keys[e.key] = true; } });
addEventListener('keyup', e => { B.keys[e.key] = false; });

// ---------- wiring ----------
addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.per').forEach(b => b.onclick = () => choosePeriod(+b.dataset.p));
  $('#pinGo').onclick = doLogin; $('#pin').onkeydown = e => { if (e.key === 'Enter') doLogin(); };
  $('#btnMap').onclick = () => ME && mapScreen(); $('#btnThief').onclick = () => ME && thiefScreen();
  $('#btnOut').onclick = async () => { if (dirty) await pushSave(); loginScreen(); };
  $('#btnSound').onclick = () => { soundOn = !soundOn; $('#btnSound').textContent = tr(soundOn ? 'SOUND ON' : 'SOUND OFF'); };
  $('#btnLang').onclick = () => ME && setLang(LANG === 'es' ? 'en' : 'es');
  $('#btnFull').onclick = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else d.documentElement.requestFullscreen().catch(() => {}); };
  $('#stopBack').onclick = () => mapScreen(); $('#stNext').onclick = streetNext;
  $('#st').addEventListener('pointerdown', e => { const r = e.target.getBoundingClientRect(), wx = (e.clientX - r.left) / r.width * SW + Math.max(0, Math.min(ST.len - SW, ST.x - SW / 2)); let best = null; for (const sp of ST.spots) if (Math.abs(sp.x - wx) < 130 && (!best || Math.abs(sp.x - wx) < Math.abs(best.x - wx))) best = sp; ST.target = best || { x: Math.max(60, Math.min(ST.len - 60, wx)), walk: 1 }; });
  document.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k, dn = e => { e.preventDefault(); B.keys[k] = true; ST.keys[k] = true; }, up = e => { e.preventDefault(); B.keys[k] = false; ST.keys[k] = false; }; b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); });
  loginScreen();
});
window.GHT = { B, ST, bossStep, get S() { return S; }, totalGifts, checkIn, hurt,
  enterHouse: k => { const sp = ST.spots.filter(s => s.kind === 'house')[k]; return enterSpot(sp); }, enterBoss: () => enterSpot(ST.spots.find(s => s.kind === 'boss')) };
