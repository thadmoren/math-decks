// Gift Heist content: Math 3 Review, 5 days. Every answer is checked in tools/verify.py.
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const rt = x => `<span class="rt">&radic;<span>${x}</span></span>`;
const sg = n => (n < 0 ? '− ' + (-n) : '+ ' + n);
const nn = n => String(n).replace('-', '−');
const mc = (p, c, a, h, x) => Object.assign({ t: 'mc', p, c, a, h }, x || {});
const inp = (p, f, a, h, x) => Object.assign({ t: 'in', p, f, a: a.map(String), h }, x || {});

// ---------- generators ----------
function miss(b) {
  const half = Math.abs(b / 2), s = b < 0 ? '−' : '+';
  return inp('Fill in the missing numbers.', `x² ${s} ${Math.abs(b)}x + {0} = (x ${s} {1})²`, [half * half, half],
    [`Take HALF of the middle number. Half of ${Math.abs(b)} is ${half}.`, `Now SQUARE it: ${half} · ${half}. The half itself goes in the parentheses.`]);
}
function vert(eq, h, k) {
  return inp(`y = ${eq}`, 'vertex ( {0} , {1} )', [h, k],
    ['Graphing form is y = a(x − h)² + k. The vertex is (h, k).', 'The number INSIDE flips its sign. The number OUTSIDE stays the same.']);
}
function sq(n) {
  return inp(`${rt('x')} = ${n}`, 'x = {0}', [n * n],
    ['Squaring undoes a square root. Square BOTH sides.', `x = ${n}² . Multiply ${n} · ${n}.`]);
}
function xbot(n, q) {
  return inp(`${fr(n, 'x')} = ${q}`, 'x = {0}', [n / q],
    ['Multiply both sides by x to get it off the bottom.', `${n} = ${q}x. Now divide by ${q}.`]);
}
function cts(b, c, id) {
  const h = b / 2, k = c - h * h, s = b < 0 ? '−' : '+', ah = Math.abs(h);
  const fx = `f(x) = x² ${s} ${Math.abs(b)}x ${sg(c)}`;
  const f = (sign, kk) => `(x ${sign} ${ah})² ${sg(kk)}`;
  const o = b < 0 ? '+' : '−';
  return [
    mc(`${fx}<br>Complete the square. Which one is f(x)?`, [f(s, k), f(s, c), f(s, c + h * h), f(o, k)], 0,
      [`Half of ${nn(b)} is ${nn(h)}. Square it: ${h * h}.`, `Add ${h * h} and take ${h * h} away: (x² ${s} ${Math.abs(b)}x + ${h * h}) ${sg(c)} − ${h * h}.`]),
    inp(`${fx}<br>Now the vertex.`, 'vertex ( {0} , {1} )', [-h, k],
      ['Use your graphing form. The vertex is (h, k).', 'The number inside the parentheses flips its sign. The number outside stays.'])
  ];
}
function ctsOdd(b, c) {
  const s = b < 0 ? '−' : '+', ab = Math.abs(b), o = b < 0 ? '+' : '−';
  const num = 4 * c - b * b; // k = num/4
  const fx = `f(x) = x² ${s} ${ab}x ${sg(c)}`;
  const kf = n => (n < 0 ? '− ' : '+ ') + fr(Math.abs(n), 4);
  const f = (sign, n) => `(x ${sign} ${fr(ab, 2)})² ${kf(n)}`;
  const sf = (n, d) => (n < 0 ? '−' : '') + fr(Math.abs(n), d), pt = (n1, n2) => `( ${sf(n1, 2)} , ${sf(n2, 4)} )`;
  return [
    mc(`${fx}<br>Complete the square. Which one is f(x)?`, [f(s, num), f(s, 4 * c + b * b), f(o, num), `(x ${s} ${fr(ab, 2)})² ${sg(c)}`], 0,
      [`Half of ${nn(b)} is ${b < 0 ? '−' : ''}${ab}/2. Squared, that is ${b * b}/4.`, `Add ${b * b}/4 and take ${b * b}/4 away. ${c} is ${4 * c}/4, so ${4 * c}/4 − ${b * b}/4 = ?`]),
    mc(`${fx}<br>Now the vertex.`, [pt(-b, num), pt(b, num), pt(-b, -num), pt(b, 4 * c)], 0,
      ['The vertex is (h, k) from your graphing form.', 'The fraction inside flips its sign. The fraction outside stays.'], { chk: [`${-b}/2`, `${num}/4`] })
  ];
}
function radical2(a, b, c) { // a√(x+b) = c
  const r = c / a, x = r * r - b;
  return inp(`${a}${rt('x ' + sg(b))} = ${c}`, 'x = {0}', [x],
    [`Get the root ALONE first. Divide both sides by ${a}: the root equals ${r}.`, `Square both sides: x ${sg(b)} = ${r * r}. Now solve for x.`]);
}
function cross(a, b, c) { // a/x = b/(x-c)
  const x = a * c / (a - b);
  return [
    inp(`${fr(a, 'x')} = ${fr(b, 'x − ' + c)}`, 'x = {0}', [x],
      [`Cross multiply: ${a}(x − ${c}) = ${b}x.`, `${a}x − ${a * c} = ${b}x, so ${a - b}x = ${a * c}.`]),
    inp(`${fr(a, 'x')} = ${fr(b, 'x − ' + c)}<br>What can x NOT be?`, 'excluded: x ≠ {0} , {1}', [0, c],
      ['A bottom can never be 0.', `Which x makes the bottom x equal 0? Which x makes x − ${c} equal 0?`], { sets: 1 })
  ];
}
function fake(n, r, e) { // √(x+n) = x
  return inp(`${rt('x + ' + n)} = x`, 'real answer: x = {0} &nbsp; extraneous: x = {1}', [r, e],
    [`Square both sides: x + ${n} = x². Move it all to one side: x² − x − ${n} = 0.`, `Factor: (x − ${r})(x + ${-e}) = 0. Check BOTH in the first equation. A square root is never negative.`]);
}
function nosol(k, m) { // x/(x-k) = k/(x-k) + m
  const eq = `${fr('x', 'x − ' + k)} = ${fr(k, 'x − ' + k)} + ${m}`;
  return [
    inp(eq, 'The algebra gives x = {0}', [k],
      [`Multiply EVERY piece by (x − ${k}): x = ${k} + ${m}(x − ${k}).`, `x = ${k} + ${m}x − ${m * k}. Get the x terms on one side.`]),
    mc(`${eq}<br>So what is the answer?`, ['no solution', `x = ${k}`, 'x = 0', 'all real numbers'], 0,
      [`Put x = ${k} back in the first equation. Look at the bottoms.`, 'If the only answer makes a bottom 0, it is fake.'])
  ];
}
function moved(par, h, k, opts) {
  const lr = h < 0 ? 'LEFT' : 'RIGHT', ud = k < 0 ? 'DOWN' : 'UP';
  return [
    mc('How did the graph move?', [`${lr} ${Math.abs(h)}, ${ud} ${Math.abs(k)}`, `${h < 0 ? 'RIGHT' : 'LEFT'} ${Math.abs(h)}, ${ud} ${Math.abs(k)}`, `${lr} ${Math.abs(k)}, ${ud} ${Math.abs(h)}`, `${lr} ${Math.abs(h)}, ${k < 0 ? 'UP' : 'DOWN'} ${Math.abs(k)}`], 0,
      ["Follow the locator point. It is where the parent's (0, 0) lands.", 'Count boxes sideways first. Then count boxes up or down.']),
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [h, k],
      ['Find the corner or turning point of the solid graph.', 'Read its x first, then its y.']),
    mc('Which equation is it?', opts, 0,
      ['Put h and k into y = f(x − h) + k.', 'The h flips its sign inside. The k keeps its sign outside.'])
  ];
}
const EON = ['EVEN', 'ODD', 'NEITHER'];
const eon = (img, a) => mc('Even, odd, or neither?', EON, a,
  ['EVEN: fold on the y-axis and the sides match. ODD: spin half a turn around (0, 0) and it looks the same.', 'A graph slid left or right is usually NEITHER.'], { img, keep: 1 });

// ---------- the four stops ----------
const STOPS = [
{ id: 's1', name: 'DAYS 1 + 2', place: 'Candy Cane Lane', targets: 'Targets 1, 2, 3', boss: { name: 'SNOWMAN SENTRY', art: 'snowman', shot: 6, hp: 3, sp: 90, every: 2.6, vs: 250, moves: ['roll'] },
  houses: [
  { id: 'a1', tag: 'TARGET 1 · 01', title: 'MATCH THE STORY', img: 'd1t1_1', wide: 1, intro: 'Ana drives away from home. She stops for gas. Then she drives even farther away, faster than before.', qs: [
    mc('Which graph matches?', ['GRAPH A', 'GRAPH B', 'GRAPH C'], 1, ['Going up = moving away. Flat = stopped. Going down = coming back.', 'She never comes back home. After the stop the line must be STEEPER.'], { keep: 1 })] },
  { id: 'a2', tag: 'TARGET 1 · 02', title: 'MAX AND MIN', img: 'd1t1_2', qs: [
    inp('Find the top of the hill.', 'relative max: ( {0} , {1} )', [1, 3], ['Relative max is the top of a hill.', 'Write a point (x, y). Go to the hill top, read x, then read y.']),
    inp('Find the bottom of the valley.', 'relative min: ( {0} , {1} )', [-1, -1], ['Relative min is the bottom of a valley.', 'The valley is left of the y-axis and below the x-axis.'])] },
  { id: 'a3', tag: 'TARGET 1 · 03', title: 'UP, DOWN, AND ENDS', img: 'd1t1_3', qs: [
    inp('k(x) is increasing:', 'from x = {0} to x = {1}', [-1, 1], ['Read left to right, like a book. Uphill is increasing.', 'It goes uphill from the valley to the hill top. Use the x-values.']),
    mc('The LEFT end:', ['RISES', 'FALLS'], 0, ['Look at the arrow on the far left.', 'Does that arrow point up or down?'], { keep: 1 }),
    mc('The RIGHT end:', ['RISES', 'FALLS'], 1, ['Look at the arrow on the far right.', 'Does that arrow point up or down?'], { keep: 1 })] },
  { id: 'a4', tag: 'TARGET 1 · 04', title: 'GRAPH WITH A STORY', img: 'd1t1_4', intro: 'A kite flies. t = minutes. h = feet high.', qs: [
    inp('Height at 3 minutes:', '{0} feet', [200], ['Go to t = 3 on the bottom.', 'Go straight up to the graph. Read the height on the left.']),
    inp('The kite is coming down:', 'from t = {0} to t = {1}', [5, 9], ['Coming down means the graph goes downhill.', 'Where does the flat part end? Where does the graph touch the bottom?']),
    inp('Max height:', '{0} feet', [200], ['Max height is the highest the graph gets.', 'Read the height of the flat top.']),
    inp('Domain:', '{0} ≤ t ≤ {1}', [0, 9], ['Domain is the t-values: where the graph starts and stops.', 'It starts at t = 0. Where does it end?'])] },

  { id: 'b1', tag: 'TARGET 2 · 01', title: 'ADD', intro: 'f(x) = 5x + 1 &nbsp; g(x) = x − 3 &nbsp; h(x) = 4x − 6 &nbsp; k(x) = −2x + 5', qs: [
    mc('f(x) + g(x) =', ['6x − 2', '6x + 4', '5x − 2', '6x − 3'], 0, ['Put them together: (5x + 1) + (x − 3).', 'Combine like terms: 5x + x, then 1 − 3.']),
    mc('h(x) + k(x) =', ['2x − 1', '6x − 1', '2x − 11', '2x + 11'], 0, ['Put them together: (4x − 6) + (−2x + 5).', 'Combine like terms: 4x − 2x, then −6 + 5.'])] },
  { id: 'b2', tag: 'TARGET 2 · 02', title: 'SUBTRACT', intro: 'f(x) = 5x + 1 &nbsp; g(x) = x − 3 &nbsp; h(x) = 4x − 6 &nbsp; k(x) = −2x + 5', qs: [
    mc('f(x) − g(x) =', ['4x + 4', '4x − 2', '6x − 2', '4x − 4'], 0, ['The minus hits EVERY term of g. Flip both signs.', '5x + 1 − x + 3. Now combine like terms.']),
    mc('h(x) − k(x) =', ['6x − 11', '2x − 1', '6x − 1', '2x − 11'], 0, ['The minus hits EVERY term of k. Flip both signs.', '4x − 6 + 2x − 5. Now combine like terms.'])] },
  { id: 'b3', tag: 'TARGET 2 · 03', title: 'MULTIPLY', intro: 'f(x) = 5x + 1 &nbsp; g(x) = x − 3 &nbsp; Use a box. Every term times every term.', qs: [
    inp('Fill in the box. Type just the number in front.', '<table class="box"><tr><td></td><td>5x</td><td>+1</td></tr><tr><td>x</td><td>{0} x²</td><td>{1} x</td></tr><tr><td>−3</td><td>{2} x</td><td>{3}</td></tr></table>', [5, 1, -15, -3], ['Each box is its row times its column.', 'x · 5x = 5x². x · 1 = 1x. −3 · 5x = ? −3 · 1 = ?']),
    mc('f(x) · g(x) =', ['5x² − 14x − 3', '5x² − 16x − 3', '5x² − 14x + 3', '5x² + 14x − 3'], 0, ['Add the four boxes.', 'The two x boxes are like terms: 1x − 15x.'])] },
  { id: 'b4', tag: 'TARGET 2 · 04', title: 'READ IT OFF THE GRAPHS', img: 'd1t2_4', intro: 'Go to x first. Then read the height of each line.', qs: [
    inp('Read both lines at x = 2.', 'f(2) = {0} &nbsp; g(2) = {1}', [3, 0], ['Go to x = 2. Go up or down to line f. Read the height.', 'Line g touches the x-axis at x = 2. What height is that?']),
    inp('', 'f(2) + g(2) = {0}', [3], ['Use the two heights you just read.', 'Add them.']),
    inp('', 'f(3) − g(3) = {0}', [6], ['At x = 3, line f is at 5. Line g is BELOW the x-axis.', '5 − (−1). Subtracting a negative adds.']),
    inp('', 'f(0) · g(0) = {0}', [-2], ['x = 0 is the y-axis. Read where each line crosses it.', 'f crosses at −1. g crosses at 2. Multiply.']),
    inp('', 'f(1) + g(1) = {0}', [2], ['Go to x = 1. The lines cross there.', 'Both heights are 1. Add them.'])] },
  { id: 'b5', tag: 'TARGET 2 · 05', title: 'PROFIT STORY', intro: 'A club sells shirts. R(x) = 9x is money in. C(x) = 3x + 90 is money out.', qs: [
    mc('P(x) =', ['6x − 90', '6x + 90', '12x + 90', '12x − 90'], 0, ['Profit = money in − money out. P(x) = R(x) − C(x).', '9x − (3x + 90). The minus hits BOTH terms.']),
    inp('', 'P(10) = {0}', [-30], ['Put 10 in for x in your P(x).', '6(10) − 90.']),
    mc('Is P(10) a profit or a loss?', ['PROFIT', 'LOSS'], 1, ['Look at the sign of P(10).', 'Negative money means the club lost money.'], { keep: 1 }),
    inp('', 'break even at x = {0}', [15], ['Break even means P(x) = 0.', '6x − 90 = 0, so 6x = 90.'])] },

  { id: 'c1', tag: 'TARGET 3 · 01', title: 'THE MISSING NUMBER', qs: [miss(4), miss(-12), miss(20)] },
  { id: 'c2', tag: 'TARGET 3 · 02', title: 'READ THE VERTEX', qs: [vert('3(x + 2)² − 5', -2, -5), vert('−(x − 6)² + 4', 6, 4), vert('(x − 1)² + 9', 1, 9)] },
  { id: 'c3', tag: 'TARGET 3 · 03', title: 'COMPLETE THE SQUARE', qs: [...cts(2, -7), ...cts(-12, 30)] },
  { id: 'c4', tag: 'TARGET 3 · 04', title: 'PICK THE FORM', intro: 'p(x) = x² − 8x + 12 &nbsp;=&nbsp; (x − 2)(x − 6) &nbsp;=&nbsp; (x − 4)² − 4', qs: [
    inp('', 'zeros: x = {0} and {1}', [2, 6], ['Zeros come from FACTORED form.', 'Each factor equals 0. x − 2 = 0 and x − 6 = 0.'], { sets: 1 }),
    inp('', 'vertex: ( {0} , {1} )', [4, -4], ['The vertex comes from GRAPHING form.', '(x − 4)² − 4. Inside flips its sign. Outside stays.']),
    inp('', 'y-intercept: ( {0} , {1} )', [0, 12], ['The y-intercept comes from STANDARD form.', 'Put x = 0 into x² − 8x + 12.'])] },
  { id: 'c5', tag: 'TARGET 3 · 05', title: 'BOSS LEVEL: ODD NUMBER', qs: ctsOdd(5, 2) },
  ],
  bonus: [
  { id: 'cr1', tag: 'ROUND 2 · 01', title: 'THE MISSING NUMBER', qs: [miss(8), miss(-14), miss(18), miss(-2)] },
  { id: 'cr2', tag: 'ROUND 2 · 02', title: 'READ THE VERTEX', qs: [vert('(x − 4)² + 6', 4, 6), vert('2(x + 7)² − 3', -7, -3), vert('−(x + 1)² + 8', -1, 8), vert('5(x − 9)² − 2', 9, -2)] },
  { id: 'cr3', tag: 'ROUND 2 · 03', title: 'COMPLETE THE SQUARE', qs: [...cts(10, 21), ...cts(-6, 13), ...cts(4, -3)] },
  { id: 'cr4', tag: 'ROUND 2 · 04', title: 'PICK THE FORM', intro: 'p(x) = x² − 4x − 5 &nbsp;=&nbsp; (x − 5)(x + 1) &nbsp;=&nbsp; (x − 2)² − 9', qs: [
    inp('', 'zeros: x = {0} and {1}', [5, -1], ['Zeros come from FACTORED form.', 'x − 5 = 0 and x + 1 = 0.'], { sets: 1 }),
    inp('', 'vertex: ( {0} , {1} )', [2, -9], ['The vertex comes from GRAPHING form.', '(x − 2)² − 9. Inside flips its sign. Outside stays.']),
    inp('', 'y-intercept: ( {0} , {1} )', [0, -5], ['The y-intercept comes from STANDARD form.', 'Put x = 0 into x² − 4x − 5.']),
    mc('Which form shows the vertex?', ['STANDARD', 'FACTORED', 'GRAPHING'], 2, ['One form has (x − h)² + k in it.', 'It is also called vertex form.'], { keep: 1 })] },
  { id: 'cr5', tag: 'ROUND 2 · 05', title: 'BOSS LEVEL: ODD NUMBER', qs: [...ctsOdd(7, 10), ...ctsOdd(-3, 5)] },
  ] },

{ id: 's2', name: 'DAY 3', place: 'Mistletoe Mile', targets: 'Target 4', boss: { name: 'GUARD REINDEER', art: 'reindeer', shot: 0, hp: 4, sp: 112, every: 2.35, vs: 275, moves: ['roll', 'bounce'] },
  houses: [
  { id: 'd1', tag: 'TARGET 4 · 01', title: 'HOW DID IT MOVE?', img: 'd3_1', intro: 'The dashed graph is y = x².', qs: moved('x²', -2, 3, ['y = (x + 2)² + 3', 'y = (x − 2)² + 3', 'y = (x + 2)² − 3', 'y = (x + 3)² − 2']) },
  { id: 'd2', tag: 'TARGET 4 · 02', title: 'WRITE THE EQUATION', img: 'd3_2', intro: 'The parent is y = |x|.', qs: [
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [2, -3], ['Find the corner of the V.', 'Read its x first, then its y.']),
    mc('Which equation is it?', ['y = |x − 2| − 3', 'y = |x + 2| − 3', 'y = |x − 2| + 3'], 0, ['Put h and k into y = |x − h| + k.', 'The h flips its sign inside. The k keeps its sign outside.'])] },
  { id: 'd3', tag: 'TARGET 4 · 03', title: 'SQUARE ROOT GRAPH', img: 'd3_3', intro: `The parent is y = ${rt('x')}.`, qs: [
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [-3, 1], ['The locator is the big dot where the graph starts.', 'Read its x first, then its y.']),
    mc('Which equation is it?', [`y = ${rt('x + 3')} + 1`, `y = ${rt('x − 3')} + 1`, `y = ${rt('x + 3')} − 1`, `y = ${rt('x + 1')} − 3`], 0, [`Put h and k into y = ${rt('x − h')} + k.`, 'The h flips its sign inside. The k keeps its sign outside.']),
    inp('', 'domain: x ≥ {0}', [-3], ['A square root graph starts at the locator and goes right.', 'So the domain starts at h.'])] },
  { id: 'd4', tag: 'TARGET 4 · 04', title: 'EVEN, ODD, OR NEITHER', qs: [eon('d3_4a', 0), eon('d3_4b', 1), eon('d3_4c', 2)] },
  ],
  bonus: [
  { id: 'dr1', tag: 'ROUND 2 · 01', title: 'HOW DID IT MOVE?', img: 'd3r_1', intro: 'The dashed graph is y = |x|.', qs: moved('|x|', 3, 2, ['y = |x − 3| + 2', 'y = |x + 3| + 2', 'y = |x − 3| − 2', 'y = |x − 2| + 3']) },
  { id: 'dr2', tag: 'ROUND 2 · 02', title: 'WRITE THE EQUATION', img: 'd3r_2', intro: 'The parent is y = x². It is not stretched.', qs: [
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [-4, -2], ['Find the bottom of the parabola.', 'Read its x first, then its y.']),
    mc('Which equation is it?', ['y = (x + 4)² − 2', 'y = (x − 4)² − 2', 'y = (x + 4)² + 2', 'y = (x + 2)² − 4'], 0, ['Put h and k into y = (x − h)² + k.', 'The h flips its sign inside. The k keeps its sign outside.'])] },
  { id: 'dr3', tag: 'ROUND 2 · 03', title: 'SQUARE ROOT GRAPH', img: 'd3r_3', intro: `The parent is y = ${rt('x')}.`, qs: [
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [1, -3], ['The locator is the big dot where the graph starts.', 'Read its x first, then its y.']),
    mc('Which equation is it?', [`y = ${rt('x − 1')} − 3`, `y = ${rt('x + 1')} − 3`, `y = ${rt('x − 1')} + 3`, `y = ${rt('x − 3')} + 1`], 0, [`Put h and k into y = ${rt('x − h')} + k.`, 'The h flips its sign inside. The k keeps its sign outside.']),
    inp('', 'domain: x ≥ {0}', [1], ['A square root graph starts at the locator and goes right.', 'So the domain starts at h.'])] },
  { id: 'dr4', tag: 'ROUND 2 · 04', title: 'EVEN, ODD, OR NEITHER', qs: [eon('d3r_4a', 0), eon('d3r_4b', 1), eon('d3r_4c', 2), eon('d3r_4d', 0)] },
  { id: 'dr5', tag: 'ROUND 2 · 05', title: 'NO GRAPH THIS TIME', qs: [
    mc('y = (x + 5)² − 1<br>How did it move?', ['LEFT 5, DOWN 1', 'RIGHT 5, DOWN 1', 'LEFT 5, UP 1', 'LEFT 1, DOWN 5'], 0, ['h slides it left or right. The sign flips.', '(x + 5) means h = −5. The − 1 outside is k.']),
    inp('y = (x + 5)² − 1', 'locator point ( {0} , {1} )', [-5, -1], ['The locator point is (h, k).', 'Inside flips its sign. Outside stays.']),
    inp('y = |x − 6| + 4', 'locator point ( {0} , {1} )', [6, 4], ['The locator point is (h, k).', 'Inside flips its sign. Outside stays.']),
    inp(`y = ${rt('x + 2')} − 7`, 'locator point ( {0} , {1} )', [-2, -7], ['The locator point is (h, k).', 'Inside flips its sign. Outside stays.']),
    inp(`y = ${rt('x + 2')} − 7`, 'domain: x ≥ {0}', [-2], ['A square root graph starts at the locator and goes right.', 'So the domain starts at h.'])] },
  { id: 'dr6', tag: 'ROUND 2 · 06', title: 'CUBIC GRAPH', img: 'd3r_6', intro: 'The parent is y = x³. It is not stretched. The dot is the locator point.', qs: [
    inp('Where is the locator point?', 'locator point ( {0} , {1} )', [-2, 1], ['The locator is the big dot.', 'Read its x first, then its y.']),
    mc('Which equation is it?', ['y = (x + 2)³ + 1', 'y = (x − 2)³ + 1', 'y = (x + 2)³ − 1', 'y = (x + 1)³ − 2'], 0, ['Put h and k into y = (x − h)³ + k.', 'The h flips its sign inside. The k keeps its sign outside.'])] },
  ] },

{ id: 's3', name: 'DAY 4', place: 'Tinsel Terrace', targets: 'Target 5', boss: { name: 'ELF CAPTAIN', art: 'elf', shot: 2, hp: 4, sp: 132, every: 2.15, vs: 300, moves: ['roll', 'double', 'bounce'] },
  houses: [
  { id: 'e1', tag: 'TARGET 5 · 01', title: 'UNDO A SQUARE ROOT', qs: [sq(5), sq(11)] },
  { id: 'e2', tag: 'TARGET 5 · 02', title: 'TWO-STEP RADICAL', qs: [radical2(5, -1, 15)] },
  { id: 'e3', tag: 'TARGET 5 · 03', title: 'x ON THE BOTTOM', qs: [xbot(18, 6), xbot(28, 4)] },
  { id: 'e4', tag: 'TARGET 5 · 04', title: 'CROSS MULTIPLY', qs: cross(12, 4, 2) },
  { id: 'e5', tag: 'TARGET 5 · 05', title: 'FAKE ANSWERS', qs: [fake(30, 6, -5)] },
  { id: 'e6', tag: 'TARGET 5 · 06', title: 'NO SOLUTION', qs: nosol(6, 3) },
  ],
  bonus: [
  { id: 'er1', tag: 'ROUND 2 · 01', title: 'UNDO A SQUARE ROOT', qs: [sq(9), sq(12), sq(4)] },
  { id: 'er2', tag: 'ROUND 2 · 02', title: 'TWO-STEP RADICAL', qs: [radical2(3, 4, 18), radical2(2, -5, 8)] },
  { id: 'er3', tag: 'ROUND 2 · 03', title: 'x ON THE BOTTOM', qs: [xbot(24, 8), xbot(45, 9), xbot(60, 5)] },
  { id: 'er4', tag: 'ROUND 2 · 04', title: 'CROSS MULTIPLY', qs: [...cross(10, 2, 4), ...cross(9, 3, 2)] },
  { id: 'er5', tag: 'ROUND 2 · 05', title: 'FAKE ANSWERS', qs: [fake(42, 7, -6)] },
  { id: 'er6', tag: 'ROUND 2 · 06', title: 'NO SOLUTION', qs: nosol(7, 2) },
  ] },

{ id: 's4', name: 'DAY 5', place: 'North Star Square', targets: 'Target 6', boss: { name: 'THE BIG GUY', art: 'santa', shot: 3, hp: 5, sp: 150, every: 1.95, vs: 320, moves: ['roll', 'lob', 'double', 'bounce', 'lob'] },
  houses: [
  { id: 'g1', tag: 'TARGET 6 · 01', title: 'GRAPH AN INEQUALITY', intro: 'Graph each one on your paper too.', qs: [
    mc('y ≤ x + 2<br>What kind of line?', ['SOLID', 'DASHED'], 0, ['< and > get a dashed line. ≤ and ≥ get a solid line.', 'This one has the "or equal to" bar under it.'], { keep: 1 }),
    mc('y ≤ x + 2<br>Test (0, 0). Is it true or false?', ['TRUE', 'FALSE'], 0, ['Put 0 in for x and 0 in for y.', 'Is 0 ≤ 2?'], { keep: 1 }),
    mc('y > −2x + 3<br>What kind of line?', ['SOLID', 'DASHED'], 1, ['< and > get a dashed line. ≤ and ≥ get a solid line.', 'This one has NO "or equal to" bar.'], { keep: 1 }),
    mc('y > −2x + 3<br>Test (0, 0). Is it true or false?', ['TRUE', 'FALSE'], 1, ['Put 0 in for x and 0 in for y.', 'Is 0 > 3?'], { keep: 1 }),
    mc('y > −2x + 3<br>Which side do you shade?', ['The side WITH (0, 0)', 'The OTHER side'], 1, ['TRUE means shade the side with (0, 0).', 'The test was FALSE, so (0, 0) is not in the answer.'], { keep: 1 })] },
  { id: 'g2', tag: 'TARGET 6 · 02', title: 'WRITE AN INEQUALITY', qs: [
    mc('Adult tickets cost $8. Kid tickets cost $5. The club needs at least $200.<br>x = adult tickets, y = kid tickets', ['8x + 5y ≥ 200', '8x + 5y ≤ 200', '8x + 5y > 200', '5x + 8y ≥ 200'], 0, ['Each price goes with its letter.', '"At least" means that much or more.']),
    mc('A van holds at most 12 people: x adults and y kids.', ['x + y ≤ 12', 'x + y ≥ 12', 'x + y < 12', 'xy ≤ 12'], 0, ['Count people: adults plus kids.', '"At most" means that many or fewer.']),
    mc('Pens cost $2. Notebooks cost $4. Leo has less than $30.<br>x = pens, y = notebooks', ['2x + 4y < 30', '2x + 4y ≤ 30', '4x + 2y < 30', '2x + 4y > 30'], 0, ['Each price goes with its letter.', '"Less than" has no "or equal to".'])] },
  { id: 'g3', tag: 'TARGET 6 · 03', title: 'SHADE THE REGION', intro: 'y ≤ −x + 4 &nbsp; y ≤ −3x + 6 &nbsp; x ≥ 0 &nbsp; y ≥ 0<br>Graph and shade on your paper.', qs: [
    inp('List the four vertices (the corners). Any order.', '( {0} , {1} ) &nbsp; ( {2} , {3} )<br>( {4} , {5} ) &nbsp; ( {6} , {7} )', [0, 0, 2, 0, 1, 3, 0, 4], ['(0, 0) is one corner. y = −x + 4 hits the y-axis at 4. y = −3x + 6 hits the x-axis at 2.', 'The last corner is where the two lines cross: −x + 4 = −3x + 6.'], { sets: 2 })] },
  { id: 'g4', tag: 'TARGET 6 · 04', title: 'WRITE THE SYSTEM', qs: [
    mc('A club sells x shirts for $8 each and y hats for $5 each. It wants at least $200.<br>Write the MONEY rule.', ['8x + 5y ≥ 200', '8x + 5y ≤ 200', 'x + y ≥ 200', '5x + 8y ≥ 200'], 0, ['Count dollars in this rule.', '"At least" means that much or more.']),
    mc('The club has at most 40 things to sell.<br>Write the THINGS rule.', ['x + y ≤ 40', 'x + y ≥ 40', '8x + 5y ≤ 40', 'x + y < 40'], 0, ['Count things in this rule: shirts plus hats.', '"At most" means that many or fewer.']),
    mc('Rosa buys x apps for $2 each and y songs for $1 each. She has at most $30.<br>Write the MONEY rule.', ['2x + y ≤ 30', '2x + y ≥ 30', 'x + 2y ≤ 30', 'x + y ≤ 30'], 0, ['Count dollars in this rule.', 'A song costs $1, so y songs cost y dollars.']),
    mc('Her phone can hold at most 20 more downloads.<br>Write the DOWNLOADS rule.', ['x + y ≤ 20', 'x + y ≥ 20', '2x + y ≤ 20', 'x + y < 20'], 0, ['Count downloads: apps plus songs.', '"At most" means that many or fewer.'])] },
  { id: 'g5', tag: 'TARGET 6 · 05', title: 'GRAPH IT AND CHECK A POINT', intro: 'Jay works x hours at a store for $10 an hour and y hours tutoring for $20 an hour. He can work at most 12 hours. He wants at least $160.', qs: [
    mc('Write the HOURS rule.', ['x + y ≤ 12', 'x + y ≥ 12', '10x + 20y ≤ 12', 'x + y < 12'], 0, ['Count hours: store plus tutoring.', '"At most" means that many or fewer.']),
    mc('Write the MONEY rule.', ['10x + 20y ≥ 160', '10x + 20y ≤ 160', '20x + 10y ≥ 160', 'x + y ≥ 160'], 0, ['Each pay rate goes with its letter.', '"At least" means that much or more.']),
    mc('Does (4, 7) work?', ['YES', 'NO'], 0, ['Put x = 4 and y = 7 into BOTH rules.', '4 + 7 = 11 hours. 10(4) + 20(7) = 180 dollars.'], { keep: 1 }),
    mc('Does (10, 2) work?', ['YES', 'NO'], 1, ['Put x = 10 and y = 2 into BOTH rules.', '10 + 2 = 12 hours. 10(10) + 20(2) = 140 dollars.'], { keep: 1 })] },
  ],
  bonus: [] },
];
// One stop per Target (Thad 2026-12-14). No boss until the end of Target 3; Targets 4, 5, 6 keep theirs.
(() => { const [A, D3, D4, D5] = STOPS.splice(0, 4), pick = c => A.houses.filter(h => h.id[0] === c);
  STOPS.push(
    { id: 't1', name: 'TARGET 1', day: 'DAYS 1 + 2', place: 'Candy Cane Lane', targets: 'Target 1', boss: null, houses: pick('a'), bonus: [] },
    { id: 't2', name: 'TARGET 2', day: 'DAYS 1 + 2', place: 'Gumdrop Row', targets: 'Target 2', boss: null, houses: pick('b'), bonus: [] },
    { id: 't3', name: 'TARGET 3', day: 'DAYS 1 + 2', place: 'Peppermint Place', targets: 'Target 3', boss: A.boss, houses: pick('c'), bonus: A.bonus },
    Object.assign(D3, { id: 't4', name: 'TARGET 4', day: 'DAY 3' }), Object.assign(D4, { id: 't5', name: 'TARGET 5', day: 'DAY 4' }), Object.assign(D5, { id: 't6', name: 'TARGET 6', day: 'DAY 5' })); })();
if (typeof module !== 'undefined') module.exports = { STOPS };
