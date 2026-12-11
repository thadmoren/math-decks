// One API for the game and the command page. With no API_URL it runs a copy of the server in localStorage (demo mode).
const DEMO = !API_URL;
function localDb() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem('twdb')); } catch (e) {}
  if (!d) d = { roster: { 1: ['Demo Fox', 'Demo Owl', 'Demo Cat'], 3: ['Demo Wolf', 'Demo Penguin'], 4: ['Demo Raccoon', 'Demo Elf'] }, saves: {}, open: ['w1'] };
  return d;
}
function localPut(d) { try { localStorage.setItem('twdb', JSON.stringify(d)); } catch (e) {} }
function localApi(b) {
  const d = localDb(), key = b.period + '|' + b.name, row = d.saves[key];
  const names = p => (d.roster[p] || []).map(n => ({ n, pin: !!(d.saves[p + '|' + n] && d.saves[p + '|' + n].pin) }));
  switch (b.a) {
    case 'roster': return { names: names(b.period), open: d.open };
    case 'open': return { open: d.open };
    case 'login': {
      if (!(d.roster[b.period] || []).includes(b.name)) return { err: 'name' };
      if (!/^\d{4}$/.test(b.pin || '')) return { err: 'pin' };
      let r = row || (d.saves[key] = { pin: '', state: null, sum: null, updated: 0 });
      if (!r.pin) r.pin = b.pin; else if (r.pin !== b.pin) return { err: 'pin' };
      localPut(d); return { state: r.state, open: d.open };
    }
    case 'save': {
      if (!row || row.pin !== b.pin) return { err: 'pin' };
      row.state = b.state; row.sum = b.sum; row.updated = Date.now(); localPut(d); return { ok: 1, open: d.open };
    }
    case 'rank': {
      const list = (d.roster[b.period] || []).map(n => ({ n, g: ((d.saves[b.period + '|' + n] || {}).sum || {}).gifts || 0 })).sort((x, y) => y.g - x.g);
      return { rank: list.findIndex(x => x.n === b.name) + 1, of: list.length, top: list.slice(0, 5) };
    }
    case 't_all': {
      const out = [];
      for (const p of [1, 3, 4]) for (const n of d.roster[p] || []) { const r = d.saves[p + '|' + n] || {}; out.push({ period: p, name: n, pin: !!r.pin, sum: r.sum || null, updated: r.updated || 0 }); }
      return { students: out, open: d.open };
    }
    case 't_open': d.open = b.open; localPut(d); return { open: d.open };
    case 't_resetpin': if (row) { row.pin = ''; localPut(d); } return { ok: 1 };
    case 't_reset': delete d.saves[key]; localPut(d); return { ok: 1 };
  }
  return { err: 'action' };
}
async function api(a, data) {
  const body = Object.assign({ a }, data || {});
  if (DEMO) return localApi(body);
  // text/plain keeps the browser from sending a preflight that Apps Script cannot answer
  const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
  return r.json();
}
