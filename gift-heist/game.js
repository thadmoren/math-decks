// GIFT HEIST: Math 3 Review. Screens: login, map, stop, house, boss.
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const THIEVES = [['RACCOON', '🦝'], ['FOX', '🦊'], ['OWL', '🦉'], ['PENGUIN', '🐧'], ['CAT', '🐱'], ['WOLF', '🐺']];
const MAXG = 3, TROPHY = 5, LOSTCAP = 10;
let ME = null;      // {period, name, pin}
let S = null;       // saved state
let OPEN = ['s1'];
let soundOn = true;

// ---------- state ----------
const fresh = () => ({ v: 1, thief: 0, q: {}, cur: {}, boss: {}, t: 0 });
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
  return { gifts: totalGifts(), hints, wrongs, done, thief: THIEVES[S.thief][1] };
}
let saveTimer = null, dirty = false;
function save() {
  S.t = Date.now(); dirty = true;
  try { localStorage.setItem('gh_s:' + ME.period + '|' + ME.name, JSON.stringify(S)); } catch (e) {}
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
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0); bossStop(); }
function hud() {
  $('#hud').style.display = ME ? 'flex' : 'none'; if (!ME) return;
  $('#hudWho').textContent = THIEVES[S.thief][1] + ' ' + ME.name; $('#hudGifts').textContent = totalGifts();
}

// login
let pickPeriod = null, pickName = null;
async function loginScreen() {
  ME = null; S = null; hud(); show('login'); pickPeriod = pickName = null;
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
  $('#loginMsg').textContent = 'Opening your bag...';
  let r; try { r = await api('login', { period: pickPeriod, name: pickName, pin }); } catch (e) { $('#loginMsg').textContent = 'No connection. Try again.'; return; }
  if (r.err) { $('#loginMsg').textContent = r.err === 'pin' ? 'That PIN is not right. Ask your teacher to reset it.' : 'Could not log in.'; return; }
  ME = { period: pickPeriod, name: pickName, pin }; OPEN = r.open || OPEN;
  let loc = null; try { loc = JSON.parse(localStorage.getItem('gh_s:' + ME.period + '|' + ME.name)); } catch (e) {}
  S = r.state || null;
  if (loc && (!S || (loc.t || 0) > (S.t || 0))) { S = loc; dirty = true; }
  const isNew = !S; S = Object.assign(fresh(), S || {});
  if (isNew) thiefScreen(); else mapScreen();
  if (dirty) pushSave();
}
function thiefScreen() {
  hud(); show('thief'); const box = $('#thieves'); box.innerHTML = '';
  THIEVES.forEach((t, i) => { const b = el('button', 'th' + (S.thief === i ? ' sel' : ''), `<span>${t[1]}</span>${t[0]}`); b.onclick = () => { S.thief = i; save(); mapScreen(); }; box.appendChild(b); });
}

// map
let mapPoll = null;
function mapScreen() {
  hud(); show('map'); sfx.jingle(); drawMap();
  clearInterval(mapPoll); mapPoll = setInterval(async () => { if (!$('#map').classList.contains('on')) return clearInterval(mapPoll); try { const r = await api('open'); if (r.open && r.open.join() !== OPEN.join()) { OPEN = r.open; drawMap(); } } catch (e) {} }, 30000);
}
function drawMap() {
  const box = $('#stops'); box.innerHTML = '';
  STOPS.forEach((st, i) => {
    const open = OPEN.includes(st.id), fd = st.houses.filter(houseDone).length, beat = !!S.boss[st.id];
    const b = el('button', 'stop' + (open ? '' : ' locked') + (beat ? ' beat' : '') + (i === 0 ? ' wide' : ''));
    const days = i === 0 ? '<span class="day">DAY 1</span><span class="day">DAY 2</span>' : `<span class="day">${st.name}</span>`;
    b.innerHTML = `<div class="days">${days}</div><div class="art">${open ? (beat ? '⭐' : '🏘️') : '🔒'}</div><div class="pl">${st.place}</div><div class="tg">${st.targets}</div>` +
      (open ? `<div class="pr">${fd} of ${st.houses.length} houses · boss ${beat ? 'beaten' : 'waiting'}</div>` : '<div class="pr">LOCKED. Your teacher opens this day.</div>');
    b.onclick = () => { if (open) stopScreen(st); else { sfx.wrong(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); } };
    box.appendChild(b);
  });
  $('#bagCount').textContent = totalGifts();
}

// stop (a street of houses)
function stopScreen(st) {
  hud(); show('stop'); $('#stopTitle').textContent = st.name + ' · ' + st.place;
  const box = $('#houses'); box.innerHTML = '';
  const card = (h, locked) => {
    const done = houseDone(h), b = el('button', 'house' + (done ? ' done' : '') + (locked ? ' locked' : ''));
    b.innerHTML = `<div class="art">${locked ? '🔒' : done ? '✅' : '🏠'}</div><div class="tag">${h.tag}</div><div class="ti">${h.title}</div><div class="pr">🎁 ${houseGifts(h)} of ${h.qs.length * MAXG}</div>`;
    b.onclick = () => { if (!locked) houseScreen(st, h); else sfx.wrong(); }; return b;
  };
  st.houses.forEach(h => box.appendChild(card(h, false)));
  const fd = frontDone(st), beat = !!S.boss[st.id];
  const bb = el('button', 'house boss' + (fd ? '' : ' locked') + (beat ? ' done' : ''));
  bb.innerHTML = `<div class="art">${fd ? st.boss.face : '🔒'}</div><div class="tag">BOSS</div><div class="ti">${st.boss.name}</div><div class="pr">${beat ? 'BEATEN. You lost ' + S.boss[st.id].lost + ' gifts.' : fd ? 'READY. Guard your bag!' : 'Rob every house first.'}</div>`;
  bb.onclick = () => { if (fd && !beat) bossScreen(st); else if (!fd) sfx.wrong(); };
  box.appendChild(bb);
  if (st.bonus.length) { box.appendChild(el('div', 'sep', beat ? 'ROUND 2: BONUS GIFTS' : 'ROUND 2 opens when you beat the boss.')); st.bonus.forEach(h => box.appendChild(card(h, !beat))); }
}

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
  const side = $('#hSide'); side.innerHTML = (h.intro ? `<div class="intro">${h.intro}</div>` : '') + (h.img ? `<img src="img/${h.img}.png" class="${h.wide ? 'wide' : ''}" alt="graph from your paper">` : '');
  $('#houseBody').classList.toggle('stack', !!h.wide || (!h.img && !h.intro));
  let i = h.qs.findIndex((q, k) => !S.q[qid(h, k)]);
  const render = () => {
    const main = $('#hMain'); main.innerHTML = '';
    const dots = el('div', 'dots'); h.qs.forEach((q, k) => dots.appendChild(el('span', S.q[qid(h, k)] ? 'd on' : k === i ? 'd cur' : 'd'))); main.appendChild(dots);
    if (i < 0) {
      main.appendChild(el('div', 'doneMsg', `HOUSE ROBBED!<br>🎁 ${houseGifts(h)} of ${h.qs.length * MAXG} gifts in your bag.`));
      const b = el('button', 'big', 'BACK TO THE STREET'); b.onclick = () => stopScreen(st); main.appendChild(b); return;
    }
    const q = h.qs[i], id = qid(h, i), c = S.cur[id] || (S.cur[id] = { h: 0, w: 0 });
    const stake = () => Math.max(1, MAXG - c.h - c.w);
    if (q.img) main.appendChild(Object.assign(el('img', 'qimg'), { src: 'img/' + q.img + '.png', alt: 'graph from your paper' }));
    if (q.p) main.appendChild(el('div', 'prompt', q.p));
    const stakeEl = el('div', 'stake'); const drawStake = () => stakeEl.innerHTML = 'Gifts in this room: ' + '🎁'.repeat(stake()) + '<span class="gone">' + '🎁'.repeat(MAXG - stake()) + '</span>';
    const msg = el('div', 'msg'), hintBox = el('div', 'hints');
    const win = () => {
      S.q[id] = { g: stake(), h: c.h, w: c.w }; delete S.cur[id]; save(); sfx.gift(); hud();
      msg.className = 'msg good'; msg.textContent = 'GOT IT! +' + S.q[id].g + ' gifts'; main.querySelectorAll('button.opt,button.go,input,button.hint').forEach(x => x.disabled = true);
      setTimeout(() => { i = h.qs.findIndex((qq, k) => !S.q[qid(h, k)]); render(); }, 900);
    };
    let lock = false;
    const miss = () => { c.w++; save(); sfx.wrong(); drawStake(); msg.className = 'msg bad'; msg.textContent = 'NOT YET. That cost a gift. Try again.'; main.classList.add('shake'); lock = true; setTimeout(() => { main.classList.remove('shake'); lock = false; }, 1500); };
    if (q.t === 'mc') {
      const order = q.c.map((x, k) => k); if (!q.keep) order.sort(() => Math.random() - .5);
      const opts = el('div', 'opts' + (q.c.length <= 3 ? ' few' : ''));
      order.forEach(k => { const b = el('button', 'opt', q.c[k]); b.dataset.k = k; b.onclick = () => { if (lock) return; if (k === q.a) { b.classList.add('right'); win(); } else { b.classList.add('wrong'); b.disabled = true; miss(); } }; opts.appendChild(b); });
      main.appendChild(opts);
    } else {
      const f = el('div', 'fill', q.f.replace(/\{(\d)\}/g, '<input data-i="$1" inputmode="text" autocomplete="off" size="4">'));
      main.appendChild(f); const ins = [...f.querySelectorAll('input')].sort((a, b) => a.dataset.i - b.dataset.i);
      const go = el('button', 'go big', 'GRAB THE GIFTS');
      const submit = () => { if (lock) return; if (ins.some(x => !x.value.trim())) { msg.className = 'msg'; msg.textContent = 'Fill in every box.'; return; } if (checkIn(q, ins.map(x => x.value))) win(); else miss(); };
      go.onclick = submit; ins.forEach((x, k) => x.onkeydown = e => { if (e.key === 'Enter') { if (ins[k + 1]) ins[k + 1].focus(); else submit(); } });
      main.appendChild(go); setTimeout(() => ins[0] && ins[0].focus(), 50);
    }
    main.appendChild(msg); drawStake(); main.appendChild(stakeEl);
    const showHints = () => { hintBox.innerHTML = ''; q.h.slice(0, c.h).forEach((t, k) => hintBox.appendChild(el('div', 'hintText', `<b>CLUE ${k + 1}:</b> ${t}`))); hb.style.display = c.h >= q.h.length ? 'none' : ''; hb.textContent = stake() > 1 ? 'NEED A CLUE? (costs 1 gift)' : 'NEED A CLUE? (free now)'; };
    const hb = el('button', 'hint'); hb.onclick = () => { c.h++; save(); drawStake(); showHints(); };
    main.appendChild(hb); main.appendChild(hintBox); showHints();
  };
  render();
}

// ---------- boss fight ----------
const B = { on: false };
const GW = 960, GH = 540, GY = 455;
function bossScreen(st) {
  hud(); show('boss'); const cv = $('#cv'), ctx = cv.getContext('2d');
  Object.assign(B, { on: true, st, ctx, phase: 'intro', t: 0, keys: {}, lost: 0, drops: [], shots: [], shotT: 1.6, msgT: 0,
    p: { x: 120, y: GY, vx: 0, vy: 0, on: true, inv: 0, face: 1 }, b: { x: 760, dir: -1, hp: 3, stun: 0, sp: 90 }, base: totalGifts(), last: performance.now() });
  $('#bossBtn').style.display = ''; $('#bossBtn').textContent = 'START (or press SPACE)'; $('#bossBtn').onclick = bossGo;
  bossDraw(); requestAnimationFrame(bossLoop);
}
function bossGo() { if (B.phase === 'intro') { B.phase = 'fight'; $('#bossBtn').style.display = 'none'; } else if (B.phase === 'won') stopScreen(B.st); }
function bossStop() { B.on = false; }
function bossLoop(now) { if (!B.on) return; const dt = Math.min(.033, (now - B.last) / 1000); B.last = now; bossStep(dt); bossDraw(); requestAnimationFrame(bossLoop); }
const carried = () => B.base - B.lost - B.drops.length;
function hurt(fromX) {
  const p = B.p; if (p.inv > 0) return; p.inv = 1.6; p.vy = -420; p.vx = (p.x < fromX ? -1 : 1) * 260; p.on = false; sfx.hurt();
  const n = Math.max(0, Math.min(3, carried(), LOSTCAP - B.lost - B.drops.length));
  for (let k = 0; k < n; k++) B.drops.push({ x: p.x, y: p.y - 40, vx: (Math.random() - .5) * 420, vy: -380 - Math.random() * 200, life: 5, age: 0 });
  B.msg = n ? 'OUCH! You dropped ' + n + '. Grab them back!' : 'OUCH!'; B.msgT = 1.6;
}
function bossStep(dt) {
  if (B.phase !== 'fight') return; B.t += dt; const p = B.p, b = B.b, K = B.keys;
  // player
  const ax = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0);
  if (p.inv < 1.2) p.vx = ax * 330; if (ax) p.face = ax;
  if ((K[' '] || K.ArrowUp) && p.on) { p.vy = -840; p.on = false; sfx.jump(); }
  p.vy += (K.ArrowDown ? 4200 : 2100) * dt; p.x = Math.max(24, Math.min(GW - 24, p.x + p.vx * dt)); p.y += p.vy * dt;
  if (p.y >= GY) { p.y = GY; p.vy = 0; p.on = true; }
  p.inv = Math.max(0, p.inv - dt); B.msgT = Math.max(0, B.msgT - dt);
  // boss
  if (b.stun > 0) b.stun -= dt; else {
    b.x += b.dir * b.sp * dt; if (b.x < 380) b.dir = 1; if (b.x > 880) b.dir = -1;
    B.shotT -= dt; if (B.shotT <= 0) { B.shotT = 2.6 - (3 - b.hp) * .3; B.shots.push({ x: b.x, y: GY - 20, vx: (p.x < b.x ? -1 : 1) * 250 }); }
  }
  const top = GY - 100;
  if (Math.abs(p.x - b.x) < 62 && p.y > top) {
    if (p.vy > 0 && p.y - p.vy * dt <= top + 30 && b.stun <= 0) {
      b.hp--; b.stun = 1.3; b.sp += 28; p.vy = -600; sfx.stomp(); B.msg = b.hp ? 'BONK! ' + b.hp + ' more.' : ''; B.msgT = 1.2;
      if (b.hp <= 0) return bossWin();
    } else if (b.stun <= 0) hurt(b.x);
  }
  for (const s of B.shots) { s.x += s.vx * dt; if (Math.abs(s.x - p.x) < 36 && p.y > GY - 44) { hurt(s.x); s.x = -999; } }
  B.shots = B.shots.filter(s => s.x > -40 && s.x < GW + 40);
  for (const d of B.drops) {
    d.age += dt; d.life -= dt; d.vy += 1600 * dt; d.x = Math.max(16, Math.min(GW - 16, d.x + d.vx * dt)); d.y += d.vy * dt;
    if (d.y >= GY - 14) { d.y = GY - 14; d.vy *= -.45; d.vx *= .7; }
    if (d.age > .6 && Math.abs(d.x - p.x) < 40 && Math.abs(d.y - (p.y - 28)) < 50) { d.got = 1; tone(1500, 0, .08); }
    else if (d.life <= 0) { d.got = 1; B.lost++; }
  }
  B.drops = B.drops.filter(d => !d.got);
}
function bossWin() {
  B.phase = 'won'; B.drops = []; B.shots = [];
  S.boss[B.st.id] = { lost: B.lost }; save(); hud(); sfx.gift(); setTimeout(sfx.jingle, 400);
  $('#bossBtn').style.display = ''; $('#bossBtn').textContent = 'BACK TO THE STREET'; $('#bossBtn').onclick = bossGo;
}
function bossDraw() {
  const c = B.ctx, p = B.p, b = B.b; if (!c) return;
  const g = c.createLinearGradient(0, 0, 0, GH); g.addColorStop(0, '#0b1437'); g.addColorStop(1, '#27407d'); c.fillStyle = g; c.fillRect(0, 0, GW, GH);
  c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 137 + B.t * 12 * (1 + i % 3)) % GW, (i * 71 + B.t * 40 * (1 + i % 2)) % GY, 3, 3);
  c.fillStyle = '#eef4ff'; c.fillRect(0, GY, GW, GH - GY); c.fillStyle = '#c8d6f0'; c.fillRect(0, GY, GW, 6);
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '64px serif'; ['🏠', '🎄', '🏠', '🎄', '🏠'].forEach((e, i) => { c.globalAlpha = .45; c.fillText(e, 110 + i * 190, GY - 2); }); c.globalAlpha = 1;
  // boss
  c.save(); c.font = '104px serif'; if (b.stun > 0) c.globalAlpha = Math.sin(B.t * 40) > 0 ? .35 : .9; c.fillText(B.st.boss.face, b.x, GY - 6); c.restore();
  c.font = '36px serif'; for (const s of B.shots) c.fillText(B.st.boss.shot, s.x, s.y + 12);
  c.font = '30px serif'; for (const d of B.drops) { c.globalAlpha = d.life < 1.5 && Math.sin(B.t * 30) > 0 ? .3 : 1; c.fillText('🎁', d.x, d.y + 10); } c.globalAlpha = 1;
  // player
  c.save(); if (p.inv > 0 && Math.sin(B.t * 40) > 0) c.globalAlpha = .4; c.font = '30px serif'; c.fillText('💰', p.x - p.face * 22, p.y - 22); c.font = '58px serif'; c.fillText(THIEVES[S.thief][1], p.x, p.y - 4); c.restore();
  // hud
  c.textAlign = 'left'; c.font = 'bold 26px Arial'; c.fillStyle = '#fff'; c.fillText(B.st.boss.name + '  ' + '❤️'.repeat(Math.max(0, b.hp)), 20, 40);
  c.textAlign = 'right'; c.fillText('🎁 ' + (B.phase === 'won' ? totalGifts() : carried()), GW - 20, 40);
  c.textAlign = 'center';
  if (B.msgT > 0 && B.msg) { c.font = 'bold 34px Arial'; c.fillStyle = '#ffd54a'; c.fillText(B.msg, GW / 2, 110); }
  const panel = (lines) => { c.fillStyle = 'rgba(8,14,40,.86)'; c.fillRect(50, 130, GW - 100, 250); c.fillStyle = '#fff'; lines.forEach((l, i) => { c.font = (i ? '26px' : 'bold 36px') + ' Arial'; c.fillStyle = i ? '#fff' : '#ffd54a'; c.fillText(l, GW / 2, 190 + i * 44); }); };
  if (B.phase === 'intro') panel([B.st.boss.name + ' wants the gifts back!', 'ARROW KEYS move.  SPACE jumps.', 'Jump over what it throws.', 'Land on its head 3 times.', 'Get touched and you DROP gifts. Grab them fast!']);
  if (B.phase === 'won') panel(['YOU GOT AWAY!', 'Gifts lost in the chase: ' + B.lost, 'Boss trophy: +' + TROPHY + ' gifts', 'Your bag: 🎁 ' + totalGifts()]);
}
addEventListener('keydown', e => { if (!B.on) return; if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); if (e.key === ' ' && B.phase !== 'fight' && !e.repeat) bossGo(); B.keys[e.key] = true; } });
addEventListener('keyup', e => { B.keys[e.key] = false; });

// ---------- wiring ----------
addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.per').forEach(b => b.onclick = () => choosePeriod(+b.dataset.p));
  $('#pinGo').onclick = doLogin; $('#pin').onkeydown = e => { if (e.key === 'Enter') doLogin(); };
  $('#btnMap').onclick = () => ME && mapScreen(); $('#btnThief').onclick = () => ME && thiefScreen();
  $('#btnOut').onclick = async () => { if (dirty) await pushSave(); loginScreen(); };
  $('#btnSound').onclick = () => { soundOn = !soundOn; $('#btnSound').textContent = soundOn ? '🔔' : '🔕'; };
  $('#btnFull').onclick = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else d.documentElement.requestFullscreen().catch(() => {}); };
  $('#stopBack').onclick = () => mapScreen();
  document.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k, dn = e => { e.preventDefault(); B.keys[k] = true; }, up = e => { e.preventDefault(); B.keys[k] = false; }; b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); });
  loginScreen();
});
window.GHT = { B, bossStep, get S() { return S; }, totalGifts, checkIn, hurt };
