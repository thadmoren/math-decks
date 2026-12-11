// Toy Workshop content: Math 1 First Semester Review (20 pages, 10 targets). Answers match the packet KEY and are checked in tools/verify.js.
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const sg = n => (n < 0 ? '− ' + (-n) : '+ ' + n);
const nn = n => String(n).replace('-', '−');
const mc = (p, c, a, h, x) => Object.assign({ t: 'mc', p, c, a, h }, x || {});
const inp = (p, f, a, h, x) => Object.assign({ t: 'in', p, f, a: a.map(String), h }, x || {});
const tbl = rows => '<table class="tb">' + rows.map(r => '<tr>' + r.map((c, i) => `<t${i ? 'd' : 'h'}>${nn(c)}</t${i ? 'd' : 'h'}>`).join('') + '</tr>').join('') + '</table>';

// ---------- helpers ----------
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? nn(n) : (n < 0 ? '−' : '') + fr(Math.abs(n), d); };
const mx = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? (n === 1 ? 'x' : n === -1 ? '−x' : nn(n) + 'x') : (n < 0 ? '−' : '') + fr(Math.abs(n), d) + 'x'; };
const line = (n, d, b) => 'y = ' + mx(n, d) + (b ? ' ' + sg(b) : '');
function eqChoices(n, d, b) { // the right one first
  const out = [line(n, d, b)], add = s => { if (!out.includes(s) && out.length < 4) out.push(s); };
  add(line(-n, d, b)); add(line(n, d, b ? -b : 2));
  if (Math.abs(n) !== d) add(line(n < 0 ? -d : d, Math.abs(n), b));
  add(line(n, d, b + 1)); add(line(-n, d, -b)); add(line(n, d, b + 2));
  return out;
}
const slopes = (n, d) => { const s = n < 0 ? -1 : 1, a = Math.abs(n); return [F(n, d), F(-n, d), F(s * d, a), F(-s * d, a)]; };
const solve = (p, a, h) => inp(p, 'x = {0}', [a], h);
const next = (p, c, h) => mc(p + '<br>Which line comes next?', c, 0, h);

function graphLine(n, d, b) {
  const eq = line(n, d, b), a = Math.abs(n), ud = n < 0 ? 'DOWN' : 'UP', du = n < 0 ? 'UP' : 'DOWN';
  return [
    inp(`${eq}<br>Where do you START?`, 'Put a dot at ( 0 , {0} )', [b], ['b is the number on the END of the equation. It is the start.', 'Start on the y-axis at b. Keep its sign.']),
    mc(`${eq}<br>From the start, how do you move?`, [`${ud} ${a}, RIGHT ${d}`, `${du} ${a}, RIGHT ${d}`, `${ud} ${d}, RIGHT ${a}`, `${du} ${d}, RIGHT ${a}`], 0,
      ['The slope is rise over run. The TOP number is the rise. The BOTTOM number is the run.' + (d === 1 ? ' A whole number goes over 1.' : ''), n < 0 ? 'A negative slope means go DOWN, then right.' : 'A positive slope means go UP, then right.'])
  ];
}
function writeLine(img, n, d, b) {
  return [
    inp('Where does the line cross the y-axis?', 'b = {0}', [b], ['Find where the line crosses the up-and-down axis.', 'Read that number. Below zero is negative.'], { img }),
    mc('Which equation is it?', eqChoices(n, d, b), 0, ['From b, move to the NEXT grid point on the line. Count the rise, then the run.', `It goes ${n < 0 ? 'down' : 'up'} ${Math.abs(n)} and right ${d}. m goes in front of x. b goes on the end.`], { img })
  ];
}
const area = (title, f, a, sum) => [
  inp(`${title}<br>Fill in the boxes of the area model.`, f, a, ['One factor goes on top. One goes on the side. Multiply to fill each box.', 'Watch the signs. Same signs make a positive. Different signs make a negative.']),
  mc(`${title}<br>Add the boxes. Which sum is it?`, sum, 0, ['The two x boxes are like terms. Combine them.', 'x² comes first. Then the x term. Then the plain number.'])
];
const ev = (p, a, h) => inp(p, '= {0}', [a], h);
const fn3 = (p, c, h) => mc(p, c, 0, h);
const vlt = (img, isFn) => mc('Vertical line test. Function or not?', ['FUNCTION', 'NOT a function'], isFn ? 0 : 1,
  ['Slide a pencil straight up-and-down across the graph.', isFn ? 'Does the pencil ever touch the graph in 2 places at once? If it never does, it passes.' : 'Find a spot where the pencil touches the graph in 2 places at once.'], { keep: 1, img });
const dr = (img, D, R, hd, hr) => [
  mc('What is the DOMAIN?', D, 0, ['Domain is all the x-values. Read the graph LEFT to RIGHT.', hd], { img }),
  mc('What is the RANGE?', R, 0, ['Range is all the y-values. Read the graph BOTTOM to TOP.', hr], { img })
];
const slopeG = (img, n, d) => mc('Find the slope of the line.', slopes(n, d), 0, ['Pick two grid points on the line. Draw a slope triangle.', 'Rise over run. ' + (n < 0 ? 'It goes DOWN from left to right, so the rise is negative.' : 'It goes UP from left to right, so the rise is positive.')], { img });
function two(x1, y1, x2, y2) { // slope from two points, whole-number answer
  const dy = y2 - y1, dx = x2 - x1, P = v => (v < 0 ? `(${nn(v)})` : v);
  return inp(`(${nn(x1)}, ${nn(y1)}) and (${nn(x2)}, ${nn(y2)})`, 'm = {0}', [dy / dx], ['Subtract the y’s on top. Subtract the x’s on the bottom. SAME ORDER both times.', `(${nn(y2)} − ${P(y1)}) ÷ (${nn(x2)} − ${P(x1)}) = ${nn(dy)} ÷ ${nn(dx)}`]);
}
function ptSlope(n, d, px, py) {
  const prod = n * px / d, b = py - prod, m = F(n, d);
  return [
    inp(`m = ${m} &nbsp; through (${nn(px)}, ${nn(py)})<br>Put them into y = mx + b. Solve for b.`, 'b = {0}', [b],
      [`The x of the point goes in for x. The y goes in for y: ${nn(py)} = ${m}(${nn(px)}) + b.`, `${m} · ${px < 0 ? '(' + nn(px) + ')' : px} = ${nn(prod)}. So ${nn(py)} = ${nn(prod)} + b. ${prod > 0 ? 'Subtract ' + prod + ' from' : 'Add ' + (-prod) + ' to'} both sides.`]),
    mc(`m = ${m} &nbsp; through (${nn(px)}, ${nn(py)})<br>Now write the equation.`, eqChoices(n, d, b), 0, ['Write y = mx + b with your m and your b.', 'm goes in front of x. b goes on the end. The y of the point is NOT b.'])
  ];
}
function twoPts(x1, y1, x2, y2) {
  const dy = y2 - y1, dx = x2 - x1, g = gcd(dy, dx), s = dx < 0 ? -1 : 1, n = s * dy / g, d = s * dx / g, b = y1 - n * x1 / d, P = v => (v < 0 ? `(${nn(v)})` : v);
  const pts = `(${nn(x1)}, ${nn(y1)}) and (${nn(x2)}, ${nn(y2)})`;
  const hm = ['m = (y₂ − y₁) ÷ (x₂ − x₁). Subtract the y’s on top and the x’s on the bottom.', `(${nn(y2)} − ${P(y1)}) ÷ (${nn(x2)} − ${P(x1)}) = ${nn(dy)} ÷ ${nn(dx)}` + (d === 1 ? '' : '. Simplify the fraction.')];
  return [
    d === 1 ? inp(`${pts}<br>Step 1: find the slope.`, 'm = {0}', [n], hm) : mc(`${pts}<br>Step 1: find the slope.`, slopes(n, d), 0, hm),
    mc(`${pts}<br>Now find b and write the equation.`, eqChoices(n, d, b), 0, [`Use the point (${nn(x1)}, ${nn(y1)}): ${nn(y1)} = ${F(n, d)}(${nn(x1)}) + b. Solve for b.`, `${F(n, d)} · ${P(x1)} = ${nn(n * x1 / d)}. So b = ${nn(y1)} − ${P(n * x1 / d)}.`])
  ];
}
const RULES = ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (y, −x)', '(x, y) → (−y, x)'];
function move(img, what, rule, names, pre, post, h2) {
  const f = names.map((L, i) => `${L}′( {${2 * i}} , {${2 * i + 1}} )`).join(' &nbsp; ');
  return [
    mc(`${what}<br>Which rule do you use?`, RULES, rule, ['Look at the rules box on your paper.', h2], { keep: 1, img }),
    inp(`${what}<br>Write the new corners.`, f, post, [names.map((L, i) => `${L} is (${nn(pre[2 * i])}, ${nn(pre[2 * i + 1])})`).join('. ') + '.', 'Use the rule on each corner: ' + RULES[rule] + '.'], { img })
  ];
}
const RS = ['0.95', '−0.85', '0.5', '−0.4', '0.1'];
const DS = ['POSITIVE and STRONG', 'NEGATIVE and STRONG', 'POSITIVE and MODERATE', 'NEGATIVE and MODERATE', 'WEAK, almost no pattern'];
const scat = (img, k) => [
  mc('Describe this scatterplot.', DS, k, ['Dots going UP from left to right are positive. Dots going DOWN are negative.', 'Dots that hug a line tightly are STRONG. A loose cloud is WEAK.'], { keep: 1, img }),
  mc('Pick its r from the box.', RS, k, ['The SIGN of r matches the direction.', '0.7 to 1 is strong. 0.3 to 0.7 is moderate. 0 to 0.3 is weak.'], { keep: 1, img })
];
const REAL = 'ℝ (all real numbers)';

const STOPS = [
// ===================== ANCHOR TARGET 1 =====================
{ id: 'w1', name: 'ANCHOR TARGET 1', place: 'Equation Workshop', pages: 'pages 1–2', boss: { name: 'SNOWMAN SENTRY', art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w1a', tag: 'ANCHOR 1 · #1–2', title: 'UNDO IT', qs: [
    solve('x + 8 = 3', -5, ['Undo + 8. Subtract 8 from BOTH sides.', '3 − 8 goes below zero.']),
    solve('4x − 7 = 21', 7, ['Undo − 7 first. Add 7 to both sides: 4x = 28.', 'Now undo × 4. Divide 28 by 4.'])] },
  { id: 'w1b', tag: 'ANCHOR 1 · #3–4', title: 'DISTRIBUTE FIRST', qs: [
    next('3(x − 2) = 24', ['3x − 6 = 24', '3x − 2 = 24', '3x + 6 = 24', 'x − 6 = 24'], ['The 3 multiplies EVERY term inside.', '3 · x = 3x and 3 · (−2) = −6.']),
    solve('3(x − 2) = 24', 10, ['You have 3x − 6 = 24. Add 6 to both sides: 3x = 30.', 'Divide 30 by 3.']),
    next('−2(x + 5) = 6', ['−2x − 10 = 6', '−2x + 10 = 6', '−2x + 5 = 6', '2x − 10 = 6'], ['The −2 multiplies EVERY term inside.', '−2 · x = −2x and −2 · 5 = −10.']),
    solve('−2(x + 5) = 6', -8, ['You have −2x − 10 = 6. Add 10 to both sides: −2x = 16.', 'Divide 16 by −2. Different signs make a negative.'])] },
  { id: 'w1c', tag: 'ANCHOR 1 · #5–6', title: 'COMBINE FIRST', qs: [
    next('2x − 5x + 9 = 18', ['−3x + 9 = 18', '7x + 9 = 18', '3x + 9 = 18', '−3x = 18'], ['Put the like terms together: 2x and −5x.', '2 − 5 = −3. The 9 stays.']),
    solve('2x − 5x + 9 = 18', -3, ['You have −3x + 9 = 18. Subtract 9 from both sides: −3x = 9.', 'Divide 9 by −3.']),
    next('x − 4x − 6 = 9', ['−3x − 6 = 9', '−4x − 6 = 9', '5x − 6 = 9', '3x − 6 = 9'], ['x means 1x. Combine 1x and −4x.', '1 − 4 = −3.']),
    solve('x − 4x − 6 = 9', -5, ['You have −3x − 6 = 9. Add 6 to both sides: −3x = 15.', 'Divide 15 by −3.'])] },
  { id: 'w1d', tag: 'ANCHOR 1 · #7–8', title: 'x ON BOTH SIDES', qs: [
    solve('4x + 2 = 6x − 8', 5, ['Subtract the smaller x-term, 4x, from BOTH sides: 2 = 2x − 8.', 'Add 8 to both sides: 10 = 2x. Divide by 2.']),
    solve('7x − 3 = 2x + 12', 3, ['Subtract 2x from both sides: 5x − 3 = 12.', 'Add 3 to both sides: 5x = 15. Divide by 5.'])] },
  { id: 'w1e', tag: 'ANCHOR 1 · #9–10', title: 'HOW MANY SOLUTIONS?', qs: [
    mc('2(x + 4) = 2x + 8<br>How many solutions?', ['ONE solution', 'NO solution', 'INFINITE solutions'], 2, ['Distribute: 2x + 8 = 2x + 8. Subtract 2x from both sides.', 'You get 8 = 8. x is gone and both sides MATCH.'], { keep: 1 }),
    mc('3(x + 2) = 3x + 10<br>How many solutions?', ['ONE solution', 'NO solution', 'INFINITE solutions'], 1, ['Distribute: 3x + 6 = 3x + 10. Subtract 3x from both sides.', 'You get 6 = 10. x is gone and both sides FIGHT.'], { keep: 1 })] },
  { id: 'w1f', tag: 'ANCHOR 1 · #11–12', title: 'ALL FOUR STEPS', qs: [
    solve('5(x − 1) = 2x + 7', 4, ['Distribute: 5x − 5 = 2x + 7. Subtract 2x from both sides: 3x − 5 = 7.', 'Add 5 to both sides: 3x = 12. Divide by 3.']),
    solve('6x − 2x + 5 = 2x + 11', 3, ['Combine first: 4x + 5 = 2x + 11. Subtract 2x from both sides: 2x + 5 = 11.', 'Subtract 5 from both sides: 2x = 6. Divide by 2.'])] },
  ] },

// ===================== ANCHOR TARGET 2 =====================
{ id: 'w2', name: 'ANCHOR TARGET 2', place: 'Line Workshop', pages: 'pages 3–4', boss: { name: 'GUARD REINDEER', art: 'reindeer', shot: 0 }, bonus: [],
  houses: [
  { id: 'w2a', tag: 'ANCHOR 2 · #1–2', title: 'START, RISE, RUN', intro: 'Graph each line on your paper too.', qs: [...graphLine(2, 3, -1), ...graphLine(-3, 2, 2)] },
  { id: 'w2b', tag: 'ANCHOR 2 · #3 and #6', title: 'NEGATIVE SLOPES', intro: 'Graph each line on your paper too.', qs: [...graphLine(-2, 1, 3), ...graphLine(-1, 4, -2)] },
  { id: 'w2c', tag: 'ANCHOR 2 · #4–5', title: 'SPECIAL LINES', qs: [
    mc('x = −3<br>What does this line look like?', ['Straight UP AND DOWN through −3 on the x-axis', 'FLAT through −3 on the y-axis', 'Slanted, starting at −3', 'FLAT through −3 on the x-axis'], 0, ['x = a number is NOT a slanted line.', 'Every point on it has x = −3. Find −3 on the x-axis.']),
    mc('y = 4<br>What does this line look like?', ['FLAT through 4 on the y-axis', 'Straight UP AND DOWN through 4 on the x-axis', 'Slanted, with slope 4', 'Straight UP AND DOWN through 4 on the y-axis'], 0, ['y = a number is a FLAT line.', 'Every point on it has y = 4. Find 4 on the y-axis.'])] },
  { id: 'w2d', tag: 'ANCHOR 2 · #7–8', title: 'WRITE THE EQUATION', qs: [...writeLine('at2_7', 2, 1, -3), ...writeLine('at2_8', -1, 2, 1)] },
  { id: 'w2e', tag: 'ANCHOR 2 · #9–10', title: 'WRITE THE EQUATION', qs: [...writeLine('at2_9', 3, 4, 1), ...writeLine('at2_10', -3, 1, 4)] },
  { id: 'w2f', tag: 'ANCHOR 2 · #11–12', title: 'FLAT AND STRAIGHT UP', qs: [
    mc('Which equation is it?', ['y = −2', 'x = −2', 'y = −2x', 'y = x − 2'], 0, ['A FLAT line is y = a number. Its slope is 0.', 'Which number does it cross on the y-axis?'], { img: 'at2_11' }),
    mc('Which equation is it?', ['x = 3', 'y = 3', 'y = 3x', 'y = x + 3'], 0, ['A straight UP-AND-DOWN line is x = a number.', 'Which number does it cross on the x-axis?'], { img: 'at2_12' })] },
  ] },

// ===================== TARGET 1 =====================
{ id: 'w3', name: 'TARGET 1', place: 'Simplify Workshop', pages: 'pages 5–6', boss: { name: 'ELF CAPTAIN', art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w3a', tag: 'TARGET 1 · #1–3', title: 'ORDER OF OPERATIONS', qs: [
    ev('20 + 6 ÷ 2', 23, ['Divide comes before add.', '6 ÷ 2 = 3. Then 20 + 3.']),
    ev('3 · 4 − 8 ÷ 2', 8, ['Multiply and divide first, left to right.', '3 · 4 = 12 and 8 ÷ 2 = 4. Then subtract.']),
    ev('(9 − 5)² + 1', 17, ['Parentheses first: 9 − 5 = 4.', 'Then the exponent: 4² = 16. Then add 1.'])] },
  { id: 'w3b', tag: 'TARGET 1 · #4–6', title: 'LIKE TERMS', qs: [
    mc('3x − 5x + 7', ['−2x + 7', '2x + 7', '−8x + 7', '5x'], 0, ['Like terms have the same letter. Combine 3x and −5x.', '3 − 5 = −2. The 7 has no x, so it stays by itself.']),
    mc('4x − 7x + 9 − 2', ['−3x + 7', '3x + 7', '−3x + 11', '4x'], 0, ['Combine the x terms. Then combine the plain numbers.', '4 − 7 = −3. And 9 − 2 = 7.']),
    mc('5x² − 2x² + x', ['3x² + x', '4x²', '3x⁴ + x', '7x² + x'], 0, ['x² and x are NOT like terms. They have different powers.', '5 − 2 = 3. The x stays by itself.'])] },
  { id: 'w3c', tag: 'TARGET 1 · #7–9', title: 'DISTRIBUTE', qs: [
    mc('4(x − 5)', ['4x − 20', '4x − 5', '4x + 20', 'x − 20'], 0, ['The 4 multiplies EVERY term inside.', '4 · x and 4 · (−5).']),
    mc('−3(x + 6)', ['−3x − 18', '−3x + 18', '−3x + 6', '3x − 18'], 0, ['A negative outside flips every sign inside.', '−3 · x and −3 · 6.']),
    mc('2(3x − 4) + 5', ['6x − 3', '6x + 1', '6x − 13', '5x − 3'], 0, ['Distribute first: 6x − 8. Then bring down the + 5.', '−8 + 5 = ?'])] },
  { id: 'w3d', tag: 'TARGET 1 · #10–12', title: 'DISTRIBUTE TWICE', qs: [
    mc('3(x + 4) − 2(x − 2)', ['x + 16', 'x + 8', '5x + 16', 'x + 10'], 0, ['Distribute each one: 3x + 12 and −2x + 4.', 'Watch the minus! −2 · (−2) = +4. Now combine.']),
    mc('5(x + 1) − 3(x − 3)', ['2x + 14', '2x − 4', '8x + 14', '2x + 8'], 0, ['Distribute each one: 5x + 5 and −3x + 9.', 'Combine the x terms. Then combine the numbers.']),
    mc('2(x − 5) − 4(x + 1)', ['−2x − 14', '−2x − 6', '6x − 14', '−2x − 9'], 0, ['Distribute each one: 2x − 10 and −4x − 4.', 'Combine the x terms. Then combine the numbers.'])] },
  { id: 'w3e', tag: 'TARGET 1 · #13–14', title: 'AREA MODEL', qs: [
    ...area('(x + 4)(x − 2)', 'x · x = x² &nbsp; x · (−2) = {0}x<br>4 · x = {1}x &nbsp; 4 · (−2) = {2}', [-2, 4, -8], ['x² + 2x − 8', 'x² − 2x − 8', 'x² + 6x − 8', 'x² + 2x + 8']),
    ...area('(x + 5)(x + 1)', 'x · x = x² &nbsp; x · 1 = {0}x<br>5 · x = {1}x &nbsp; 5 · 1 = {2}', [1, 5, 5], ['x² + 6x + 5', 'x² + 5x + 5', 'x² + 6x + 6', 'x² + 5'])] },
  { id: 'w3f', tag: 'TARGET 1 · #15–16', title: 'AREA MODEL', qs: [
    ...area('(x − 3)(x − 2)', 'x · x = x² &nbsp; x · (−2) = {0}x<br>−3 · x = {1}x &nbsp; −3 · (−2) = {2}', [-2, -3, 6], ['x² − 5x + 6', 'x² − 5x − 6', 'x² + 5x + 6', 'x² − 6x + 6']),
    ...area('(2x + 1)(x + 3)', '2x · x = {0}x² &nbsp; 2x · 3 = {1}x<br>1 · x = {2}x &nbsp; 1 · 3 = {3}', [2, 6, 1, 3], ['2x² + 7x + 3', '2x² + 6x + 3', '2x² + 7x + 4', 'x² + 7x + 3'])] },
  ] },

// ===================== TARGET 2 =====================
{ id: 'w4', name: 'TARGET 2', place: 'Function Workshop', pages: 'pages 7–8', boss: { name: 'THE BIG GUY', art: 'santa', shot: 3 }, bonus: [],
  houses: [
  { id: 'w4a', tag: 'TARGET 2 · #1–6', title: 'PLUG IT IN', intro: 'f(x) = 3x − 1<br>g(x) = −2x + 4<br>h(x) = x² − 5', qs: [
    ev('f(5)', 14, ['f(5) means put 5 in for x in the f rule.', '3(5) − 1 = 15 − 1.']),
    ev('f(−2)', -7, ['Put −2 in for x. Use parentheses!', '3(−2) − 1 = −6 − 1.']),
    ev('g(6)', -8, ['Use the g rule this time. Put 6 in for x.', '−2(6) + 4 = −12 + 4.']),
    ev('g(−3)', 10, ['Put −3 in for x in the g rule.', '−2(−3) + 4 = 6 + 4.']),
    ev('h(3)', 4, ['Use the h rule. Put 3 in for x.', '3² − 5 = 9 − 5.']),
    ev('h(−3)', 4, ['(−3)² means (−3)(−3). Same signs make a positive.', '9 − 5 = ?'])] },
  { id: 'w4b', tag: 'TARGET 2 · #7–9', title: 'BACKWARDS', qs: [
    solve('r(x) = 4x + 9<br>r(x) = 41. Find x.', 8, ['The OUTPUT is 41. Set the rule equal to 41: 4x + 9 = 41.', 'Subtract 9: 4x = 32. Divide by 4.']),
    solve('q(x) = x ÷ 3 + 7<br>q(x) = 12. Find x.', 15, ['x ÷ 3 + 7 = 12. Subtract 7 from both sides.', 'x ÷ 3 = 5. Undo ÷ 3 by multiplying by 3.']),
    solve('f(x) = 3x − 1<br>f(x) = 20. Find x.', 7, ['3x − 1 = 20. Add 1 to both sides.', '3x = 21. Divide by 3.'])] },
  { id: 'w4c', tag: 'TARGET 2 · #10–13', title: 'READ THE GRAPH', img: 't2_h', qs: [
    ev('h(−3)', 2, ['Go to x = −3 on the x-axis.', 'Go up or down to the graph. Read the y.']),
    ev('h(1)', -2, ['Go to x = 1 on the x-axis.', 'The graph is BELOW the x-axis there. Read the y.']),
    ev('h(4)', 4, ['Go to x = 4 on the x-axis.', 'Go up to the graph. Read the y.']),
    ev('h(−5)', -2, ['Go to x = −5 on the x-axis.', 'The graph is BELOW the x-axis there. Read the y.'])] },
  { id: 'w4d', tag: 'TARGET 2 · #14–16', title: 'FIND EVERY x', img: 't2_h', qs: [
    inp('Every x where h(x) = 0. Any order.', 'x = {0} , {1} , {2}', [-4, 0, 2], ['The output is 0. Find every place the graph touches the x-axis.', 'There are three places. Read the x of each one.'], { sets: 1 }),
    inp('h(x) = 4. Find every x. Any order.', 'x = {0} and {1}', [-2, 4], ['Go to the height y = 4.', 'Find every point on the graph at that height. Read the x’s.'], { sets: 1 }),
    inp('h(x) = −2. Find every x. Any order.', 'x = {0} and {1}', [-5, 1], ['Go to the height y = −2. That is below the x-axis.', 'Find every point on the graph at that height. Read the x’s.'], { sets: 1 })] },
  { id: 'w4e', tag: 'TARGET 2 · #17–19', title: 'READ THE TABLE', intro: tbl([['x', -3, 0, 3, 6, 9], ['m(x)', 1, 2, 3, 4, 5]]), qs: [
    ev('m(9)', 5, ['Find 9 in the x row.', 'Read the number under it.']),
    ev('m(−3)', 1, ['Find −3 in the x row.', 'Read the number under it.']),
    solve('m(x) = 3', 3, ['This time 3 is the OUTPUT. Find 3 in the m(x) row.', 'Read the x above it.'])] },
  { id: 'w4f', tag: 'TARGET 2 · #20–22', title: 'FUNCTION MACHINES', qs: [
    inp('input: 7<br>× 2, then − 5', 'output: {0}', [9], ['Do the steps in order.', '7 × 2 = 14. Then 14 − 5.']),
    inp('+ 3, then × 4<br>output: 32', 'input: {0}', [5], ['Work BACKWARDS. Undo × 4 first: 32 ÷ 4 = 8.', 'Now undo + 3.']),
    inp('input: −4<br>square, then + 1', 'output: {0}', [17], ['(−4)² means (−4)(−4). Same signs make a positive.', '16 + 1 = ?'])] },
  { id: 'w4g', tag: 'TARGET 2 · #23', title: 'PHONE PLAN', intro: 'C(m) = 0.5m + 20<br>The cost in dollars of a phone plan with m minutes.', qs: [
    inp('Find C(100).', 'C(100) = {0}', [70], ['Put 100 in for m.', '0.5(100) = 50. Then add 20.']),
    mc('What does C(100) = 70 mean?', ['100 minutes cost $70', '70 minutes cost $100', 'Each minute costs $70', 'The plan starts at $70'], 0, ['The number inside the ( ) is the INPUT: minutes.', 'The answer is the OUTPUT: dollars.']),
    inp('The bill was $45. How many minutes?<br>0.5m + 20 = 45', 'm = {0}', [50], ['Subtract 20 from both sides: 0.5m = 25.', 'Divide 25 by 0.5. That is the same as doubling it.'])] },
  ] },

// ===================== TARGET 3 =====================
{ id: 'w5', name: 'TARGET 3', place: 'Domain and Range Workshop', pages: 'pages 9–10', boss: { name: 'FROSTY FOREMAN', art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w5a', tag: 'TARGET 3 · #1–3', title: 'IS IT A FUNCTION?', qs: [
    fn3(tbl([['x', 1, 2, 3, 4], ['y', 5, 5, 6, 7]]), ['FUNCTION. Every x has only ONE y.', 'NOT a function. y = 5 shows up twice.', 'NOT a function. x = 1 has two y’s.'], ['Look for the SAME x with two DIFFERENT y’s.', 'The x’s are 1, 2, 3, 4. None repeat. A repeated y is fine.']),
    fn3(tbl([['x', 2, 4, 2, 6], ['y', 1, 3, 8, 5]]), ['NOT a function. x = 2 has two y’s: 1 and 8.', 'FUNCTION. Every x has only ONE y.', 'FUNCTION. The y’s are all different.'], ['Look for the SAME x with two DIFFERENT y’s.', 'Look at the x row. Does any number show up twice?']),
    fn3(tbl([['x', -3, 0, 3, 6], ['y', 9, 0, 9, 36]]), ['FUNCTION. Every x has only ONE y.', 'NOT a function. y = 9 shows up twice.', 'NOT a function. x = 3 has two y’s.'], ['Look for the SAME x with two DIFFERENT y’s.', 'Two different x’s with the same y is fine.'])] },
  { id: 'w5b', tag: 'TARGET 3 · #4–5', title: 'LISTS OF POINTS', qs: [
    fn3('{(1, 2), (2, 4), (3, 6), (1, 8)}', ['NOT a function. x = 1 has two y’s: 2 and 8.', 'FUNCTION. Every x has only ONE y.', 'FUNCTION. The y’s are all different.'], ['The x is the FIRST number in each point.', 'List the x’s: 1, 2, 3, 1. Does one repeat?']),
    fn3('{(−1, 0), (0, 0), (1, 0), (2, 0)}', ['FUNCTION. Every x has only ONE y.', 'NOT a function. y = 0 shows up four times.', 'NOT a function. x = 0 has two y’s.'], ['The x is the FIRST number in each point.', 'The x’s are −1, 0, 1, 2. None repeat. A repeated y is fine.'])] },
  { id: 'w5c', tag: 'TARGET 3 · #6–8', title: 'VERTICAL LINE TEST', qs: [vlt('t3_6', 1), vlt('t3_7', 1), vlt('t3_8', 1)] },
  { id: 'w5d', tag: 'TARGET 3 · #9–11', title: 'VERTICAL LINE TEST', qs: [vlt('t3_9', 0), vlt('t3_10', 0), vlt('t3_11', 0)] },
  { id: 'w5e', tag: 'TARGET 3 · #12–13', title: 'DOMAIN AND RANGE', qs: [
    ...dr('t3_12', ['−4 ≤ x ≤ 2', '−4 < x < 2', '1 ≤ x ≤ 4', '−2 ≤ x ≤ 4'], ['1 ≤ y ≤ 4', '1 < y < 4', '−4 ≤ y ≤ 2', 'y ≥ 1'], 'It starts at x = −4 and ends at x = 2. Closed dots count, so use ≤.', 'The lowest point is at y = 1. The highest is at y = 4. Closed dots count.'),
    ...dr('t3_13', ['x ≥ −2', 'x > −2', 'x ≤ −2', 'x ≥ 3'], ['y ≤ 3', 'y < 3', 'y ≥ 3', 'y ≤ −2'], 'It starts at the closed dot at x = −2. The arrow keeps going right forever.', 'The highest point is the closed dot at y = 3. The arrow keeps going down forever.')] },
  { id: 'w5f', tag: 'TARGET 3 · #14–15', title: 'DOMAIN AND RANGE', qs: [
    ...dr('t3_14', ['−5 < x < 1', '−5 ≤ x ≤ 1', '−4 < x < 2', 'x > −5'], ['−4 < y < 2', '−4 ≤ y ≤ 2', '−5 < y < 1', 'y < 2'], 'It goes from x = −5 to x = 1. Open circles do NOT count, so use <.', 'It goes from y = −4 up to y = 2. Open circles do NOT count.'),
    ...dr('t3_15', [REAL, 'x ≥ −3', '−2 ≤ x ≤ 2', 'x ≥ 0'], ['y ≥ −3', 'y > −3', REAL, 'y ≤ −3'], 'Both arrows keep going, left AND right, forever.', 'The lowest point is at y = −3. The arrows keep going up forever.')] },
  { id: 'w5g', tag: 'TARGET 3 · #16–17', title: 'DOMAIN AND RANGE', qs: [
    ...dr('t3_16', ['x > 1', 'x ≥ 1', 'x > −2', 'x < 1'], ['y > −2', 'y ≥ −2', 'y > 1', 'y < −2'], 'It starts at the OPEN circle at x = 1. The arrow keeps going right forever.', 'It starts at the OPEN circle at y = −2. The arrow keeps going up forever.'),
    ...dr('t3_17', ['−3 ≤ x ≤ 4', '−3 < x < 4', 'x = 2', REAL], ['y = 2', '−3 ≤ y ≤ 4', 'y ≥ 2', REAL], 'It starts at x = −3 and ends at x = 4. Closed dots count.', 'It is FLAT. Every point has the same height.')] },
  { id: 'w5h', tag: 'TARGET 3 · #18', title: 'BIKE RIDE', intro: 'Lena rides her bike for 6 hours at 10 miles per hour. The graph shows distance vs. time.', qs: [
    inp('Domain (hours):', '{0} ≤ x ≤ {1}', [0, 6], ['Domain is the x-values: the HOURS.', 'She starts at 0 hours. When does she stop?']),
    inp('Range (miles):', '{0} ≤ y ≤ {1}', [0, 60], ['Range is the y-values: the MILES.', 'She starts at 0 miles. How far is 6 hours at 10 miles per hour?'])] },
  ] },

// ===================== TARGET 4 =====================
{ id: 'w6', name: 'TARGET 4', place: 'Slope Workshop', pages: 'pages 11–12', boss: { name: 'RUNAWAY REINDEER', art: 'reindeer', shot: 0 }, bonus: [],
  houses: [
  { id: 'w6a', tag: 'TARGET 4 · #1', title: '4 TYPES OF SLOPE', img: 't4_1', qs: [
    mc('Which line has a NEGATIVE slope?', ['A', 'B', 'C', 'D'], 0, ['Read left to right, like a book.', 'Negative falls from left to right. Going down a hill.'], { keep: 1 }),
    mc('Which line has a POSITIVE slope?', ['A', 'B', 'C', 'D'], 3, ['Read left to right, like a book.', 'Positive rises from left to right. Going up a hill.'], { keep: 1 }),
    mc('Which line has a slope of ZERO?', ['A', 'B', 'C', 'D'], 1, ['Zero slope has no rise at all.', 'Find the FLAT line.'], { keep: 1 }),
    mc('Which line has an UNDEFINED slope?', ['A', 'B', 'C', 'D'], 2, ['Undefined has no run at all.', 'Find the line that goes straight up and down.'], { keep: 1 })] },
  { id: 'w6b', tag: 'TARGET 4 · #2–4', title: 'SLOPE FROM AN EQUATION', qs: [
    mc(`y = ${fr(3, 4)}x + 3<br>m = ?`, [fr(3, 4), fr(4, 3), '3', '−' + fr(3, 4)], 0, ['The slope is the number in FRONT of x.', 'Not the 3 on the end. That one is b.']),
    inp('y = −5x + 2', 'm = {0}', [-5], ['The slope is the number in FRONT of x.', 'Keep its sign.']),
    inp('y = 7', 'm = {0}', [0], ['y = 7 is a FLAT line. There is no x in it.', 'A flat line has no rise. 0 ÷ anything = ?'])] },
  { id: 'w6c', tag: 'TARGET 4 · #5–6', title: 'SLOPE TRIANGLES', qs: [slopeG('t4_5', 2, 3), slopeG('t4_6', -3, 1)] },
  { id: 'w6d', tag: 'TARGET 4 · #7–8', title: 'SLOPE TRIANGLES', qs: [slopeG('t4_7', 1, 4), slopeG('t4_8', -5, 2)] },
  { id: 'w6e', tag: 'TARGET 4 · #9–11', title: 'SLOPE FROM TWO POINTS', qs: [two(1, 2, 4, 11), two(-2, 5, 2, -3),
    mc('(0, −4) and (6, 0)<br>m = ?', [fr(2, 3), '−' + fr(2, 3), fr(3, 2), '−4'], 0, ['Subtract the y’s on top. Subtract the x’s on the bottom.', '(0 − (−4)) ÷ (6 − 0) = 4 ÷ 6. Simplify the fraction.'])] },
  { id: 'w6f', tag: 'TARGET 4 · #12–14', title: 'ZERO OR UNDEFINED?', qs: [
    mc('(3, 7) and (−5, 7)<br>m = ?', ['0', 'UNDEFINED', '−8', '7'], 0, ['(7 − 7) ÷ (−5 − 3). What is the top?', 'The top is 0. 0 ÷ −8 = ?'], { keep: 1 }),
    two(-3, -8, 1, 4),
    mc('(2, 5) and (2, −6)<br>m = ?', ['0', 'UNDEFINED', '−11', '11'], 1, ['(−6 − 5) ÷ (2 − 2). What is the bottom?', 'The bottom is 0. You can’t divide by 0.'], { keep: 1 })] },
  { id: 'w6g', tag: 'TARGET 4 · #15–16', title: 'TABLE AND TUTOR', intro: '#15 ' + tbl([['x', 0, 3, 6, 9], ['y', 8, 6, 4, 2]]) + '#16 A tutor charges y = 25x + 15.<br>x = hours. y = total cost in dollars.', qs: [
    mc('#15 Find the slope from the table.', ['−' + fr(2, 3), fr(2, 3), '−' + fr(3, 2), '−2'], 0, ['Pick two rows. Change in y over change in x.', 'y goes DOWN 2 each time x goes UP 3.']),
    inp('#16 The tutor.', 'slope = {0}', [25], ['The slope is the number in FRONT of x.', 'y = 25x + 15.']),
    mc('#16 What does the slope mean?', ['$25 for every 1 hour', '$25 to start', '25 hours of tutoring', '$15 for every 1 hour'], 0, ['The slope is the RATE OF CHANGE.', 'How much y changes for every ONE more x.']),
    inp('#16 The tutor.', 'y-intercept = {0}', [15], ['The y-intercept is b, the number on the end.', 'y = 25x + 15.']),
    mc('#16 What does the y-intercept mean?', ['A $15 starting fee at 0 hours', '$15 for every 1 hour', '15 hours of tutoring', 'A $25 starting fee'], 0, ['The y-intercept is the y when x = 0.', 'It is the cost before any hours start.'])] },
  { id: 'w6h', tag: 'TARGET 4 · #17', title: 'TRICYCLE RACE', intro: 'Hannah’s tricycle race.' + tbl([['Time (sec)', 5, 10, 15], ['Distance (m)', 12, 20, 28]]), qs: [
    inp('Find the slope. Type it as a decimal.', '{0} meters per second', [1.6], ['Change in distance ÷ change in time.', '(20 − 12) ÷ (10 − 5) = 8 ÷ 5.']),
    inp('Did she get a head start? How far?', 'yes, {0} meters', [4], ['Go back to 0 seconds. In 5 seconds she rides 1.6 · 5 = 8 meters.', 'She was at 12 meters after 5 seconds. 12 − 8 = ?']),
    mc('Which equation is it?', ['y = 1.6x + 4', 'y = 4x + 1.6', 'y = 1.6x + 12', 'y = 8x + 5'], 0, ['y = mx + b. The slope is m.', 'The head start is b.'])] },
  ] },

// ===================== TARGET 5 =====================
{ id: 'w7', name: 'TARGET 5', place: 'Equation Builder Workshop', pages: 'pages 13–14', boss: { name: 'ELF INSPECTOR', art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w7a', tag: 'TARGET 5 · #1–2', title: 'SLOPE AND A POINT', qs: [...ptSlope(2, 1, -4, 1), ...ptSlope(-3, 1, 2, 1)] },
  { id: 'w7b', tag: 'TARGET 5 · #3–4', title: 'FRACTION SLOPES', qs: [...ptSlope(1, 2, 6, -1), ...ptSlope(-2, 3, 3, 2)] },
  { id: 'w7c', tag: 'TARGET 5 · #5–6', title: 'FRACTION SLOPES', qs: [...ptSlope(3, 4, -4, -2), ...ptSlope(-1, 5, 10, 3)] },
  { id: 'w7d', tag: 'TARGET 5 · #7–8', title: 'TWO POINTS', qs: [...twoPts(3, 7, 8, 17), ...twoPts(1, -3, 4, 6)] },
  { id: 'w7e', tag: 'TARGET 5 · #9–10', title: 'TWO POINTS', qs: [...twoPts(-2, 9, 2, 1), ...twoPts(0, -5, 4, -3)] },
  { id: 'w7f', tag: 'TARGET 5 · #11–12', title: 'TWO POINTS', qs: [...twoPts(-3, 4, 3, 0), ...twoPts(5, 1, -5, -5)] },
  { id: 'w7g', tag: 'TARGET 5 · #13', title: 'ERROR ANALYSIS', intro: 'Jordan says the line with slope 3 through (2, 5) is y = 3x + 5.', qs: [
    mc('What mistake did Jordan make?', ['He used the y of the point as b.', 'He used the wrong slope.', 'He forgot to write the x.', 'He mixed up m and b.'], 0, ['Look at the 5 in his equation. Where did it come from?', 'The y of the point is NOT b, unless the point is on the y-axis.']),
    inp('Fix it. 5 = 3(2) + b', 'b = {0}', [-1], ['3(2) = 6. So 5 = 6 + b.', 'Subtract 6 from both sides.']),
    mc('Write the correct equation.', ['y = 3x − 1', 'y = 3x + 5', 'y = 3x + 1', 'y = −x + 3'], 0, ['y = mx + b with m = 3.', 'Use the b you just found.'])] },
  ] },

// ===================== TARGET 6 =====================
{ id: 'w8', name: 'TARGET 6', place: 'Transformation Workshop', pages: 'pages 15–16', boss: { name: 'THE BIG BOSS', art: 'santa', shot: 3 }, bonus: [],
  houses: [
  { id: 'w8a', tag: 'TARGET 6 · #1', title: 'REFLECT ACROSS THE y-AXIS', qs: move('t6_1', 'Reflect across the y-axis.', 0, ['P', 'Q', 'R'], [1, 1, 5, 1, 1, 4], [-1, 1, -5, 1, -1, 4], 'A flip left to right changes the sign of x. The y stays.') },
  { id: 'w8b', tag: 'TARGET 6 · #2', title: 'REFLECT ACROSS THE x-AXIS', qs: move('t6_2', 'Reflect across the x-axis.', 1, ['J', 'K', 'L'], [-3, 2, -1, 5, 2, 2], [-3, -2, -1, -5, 2, -2], 'A flip up and down changes the sign of y. The x stays.') },
  { id: 'w8c', tag: 'TARGET 6 · #3', title: 'ROTATE 90° CLOCKWISE', qs: move('t6_3', 'Rotate 90° clockwise ↻ about the origin.', 2, ['A', 'B', 'C'], [1, 1, 4, 1, 1, 3], [1, -1, 1, -4, 3, -1], 'Clockwise: swap the numbers, then make the NEW y negative.') },
  { id: 'w8d', tag: 'TARGET 6 · #4', title: 'ROTATE 90° COUNTER-CLOCKWISE', qs: move('t6_4', 'Rotate 90° counter-clockwise ↺ about the origin.', 3, ['D', 'E', 'F'], [2, 1, 5, 1, 5, 3], [-1, 2, -1, 5, -3, 5], 'Counter-clockwise: swap the numbers, then make the NEW x negative.') },
  { id: 'w8e', tag: 'TARGET 6 · #5–6', title: 'FIND THE RULE', qs: [
    inp('#5 &nbsp; A(1, 2) → A′(4, −1)<br>B(3, 2) → B′(6, −1) &nbsp; C(3, 5) → C′(6, 2)', '(x, y) → ( x + {0} , y − {1} )', [3, 3], ['Compare A to A′. x went from 1 to 4. How much was added?', 'y went from 2 down to −1. How far down is that?']),
    mc('#5 Name the transformation.', ['TRANSLATION (slide)', 'REFLECTION (flip)', 'ROTATION (turn)'], 0, ['Every point moved the same way: right, then down.', 'Nothing flipped and nothing turned.'], { keep: 1 }),
    mc('#6 &nbsp; A(2, 1) → A′(−2, 1)<br>B(5, 1) → B′(−5, 1) &nbsp; C(2, 4) → C′(−2, 4)', ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (x − 4, y)', '(x, y) → (−x, −y)'], 0, ['Every x changed its sign. Every y stayed the same.', 'Check B too: 5 became −5. That is not “subtract 4”.']),
    mc('#6 Name the transformation.', ['REFLECTION across the y-axis', 'REFLECTION across the x-axis', 'TRANSLATION (slide)', 'ROTATION 180°'], 0, ['Every x changed sign. That is a flip left to right.', 'A left-to-right flip goes across the up-and-down axis.'])] },
  { id: 'w8f', tag: 'TARGET 6 · #7–8', title: 'PARALLEL LINES', qs: [
    inp('#7 PARALLEL to y = 3x − 4', 'm = {0}', [3], ['PARALLEL lines have the SAME slope.', 'The slope of y = 3x − 4 is the number in front of x.']),
    mc('#7 PARALLEL to y = 3x − 4 through (0, 7)', eqChoices(3, 1, 7), 0, ['The point (0, 7) is ON the y-axis. So b = 7.', 'y = mx + b with m = 3.']),
    inp('#8 PARALLEL to y = −2x + 1', 'm = {0}', [-2], ['PARALLEL lines have the SAME slope.', 'The slope of y = −2x + 1 is the number in front of x.']),
    inp('#8 through (3, 4): &nbsp; 4 = −2(3) + b', 'b = {0}', [10], ['−2(3) = −6. So 4 = −6 + b.', 'Add 6 to both sides.']),
    mc('#8 Write the equation.', eqChoices(-2, 1, 10), 0, ['y = mx + b with your m and your b.', 'm = −2 and b = 10.'])] },
  { id: 'w8g', tag: 'TARGET 6 · #9–10', title: 'PERPENDICULAR LINES', qs: [
    mc(`#9 PERPENDICULAR to y = ${fr(2, 3)}x − 4<br>m = ?`, slopes(-3, 2), 0, ['PERPENDICULAR: flip the fraction AND change the sign.', 'Two-thirds flipped is three-halves. Now make it negative.']),
    inp(`#9 through (4, 6): &nbsp; 6 = −${fr(3, 2)}(4) + b`, 'b = {0}', [12], ['Three-halves of 4 is 6. With the minus sign it is −6.', '6 = −6 + b. Add 6 to both sides.']),
    mc('#9 Write the equation.', eqChoices(-3, 2, 12), 0, ['y = mx + b with your m and your b.', 'The slope is negative three-halves. b = 12.']),
    inp(`#10 PERPENDICULAR to y = ${fr(1, 2)}x + 3`, 'm = {0}', [-2], ['Flip the fraction AND change the sign.', 'One-half flipped is 2. Now make it negative.']),
    inp('#10 through (2, −1): &nbsp; −1 = −2(2) + b', 'b = {0}', [3], ['−2(2) = −4. So −1 = −4 + b.', 'Add 4 to both sides.']),
    mc('#10 Write the equation.', eqChoices(-2, 1, 3), 0, ['y = mx + b with your m and your b.', 'm = −2 and b = 3.'])] },
  ] },

// ===================== TARGET 7 =====================
{ id: 'w9', name: 'TARGET 7', place: 'Scatterplot Workshop', pages: 'pages 17–18', boss: { name: 'BLIZZARD BOUNCER', art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w9a', tag: 'TARGET 7 · #1–2', title: 'PICK THE r', qs: [...scat('t7_1', 1), ...scat('t7_2', 4)] },
  { id: 'w9b', tag: 'TARGET 7 · #3–5', title: 'PICK THE r', qs: [...scat('t7_3', 3), ...scat('t7_4', 2), ...scat('t7_5', 0)] },
  { id: 'w9c', tag: 'TARGET 7 · #6', title: 'JUST THE NUMBER', qs: [
    mc('A scatterplot has r = −0.92.', ['STRONG and NEGATIVE', 'STRONG and POSITIVE', 'WEAK and NEGATIVE', 'MODERATE and NEGATIVE'], 0, ['The sign of r is the direction.', '0.92 is between 0.7 and 1.']),
    mc('Another one has r = 0.2.', ['WEAK and POSITIVE', 'WEAK and NEGATIVE', 'STRONG and POSITIVE', 'MODERATE and POSITIVE'], 0, ['The sign of r is the direction. No minus sign means positive.', '0.2 is between 0 and 0.3.'])] },
  { id: 'w9d', tag: 'TARGET 7 · #7', title: 'CALORIES', intro: 'Hours exercised vs. calories burned.<br>LSRL: y = 82x + 178' + tbl([['Hours', 1, 2, 3, 4, 6, 7, 8, 9], ['Calories', 260, 350, 420, 520, 650, 760, 820, 920]]), wide: 1, qs: [
    inp('a) Predict the calories burned for 5 hours.', '82(5) + 178 = {0}', [588], ['Put 5 in for x. 82 · 5 = 410.', '410 + 178 = ?']),
    inp('b) Predict the calories for 4 hours.', 'predicted = {0}', [506], ['Put 4 in for x. 82 · 4 = 328.', '328 + 178 = ?']),
    inp('b) Now find the residual for 4 hours.', 'actual − predicted = {0}', [14], ['The table says the ACTUAL for 4 hours is 520.', '520 − 506 = ?']),
    mc('c) Is the 4-hour dot above or below the line?', ['ABOVE the line', 'BELOW the line', 'ON the line'], 0, ['Look at the sign of the residual.', 'A positive residual means the real dot is higher than predicted.'], { keep: 1 }),
    mc('d) What does the slope 82 mean?<br>For every 1 more hour, we predict...', ['82 more calories burned', '178 more calories burned', '82 more hours', '1 more calorie burned'], 0, ['The slope is how much y changes for ONE more x.', 'y is calories. x is hours.'])] },
  { id: 'w9e', tag: 'TARGET 7 · #8–9', title: 'STUDY TIME', intro: 'Hours studied vs. final grade.<br>LSRL: y = 4.5x + 55', qs: [
    inp('a) Predict the grade for 4 hours of studying.', 'predicted grade = {0}', [73], ['Put 4 in for x. 4.5 · 4 = 18.', '18 + 55 = ?']),
    inp('b) A student studied 5 hours. Predict the grade.', 'predicted = {0}', [77.5], ['Put 5 in for x. 4.5 · 5 = 22.5.', '22.5 + 55 = ?']),
    inp('b) That student got an 82. Find the residual.', 'residual = {0}', [4.5], ['Residual = actual − predicted.', '82 − 77.5 = ?']),
    mc('c) What does the y-intercept 55 mean?', ['A student who studies 0 hours is predicted to get a 55', 'Each hour of studying adds 55 points', 'A student who studies 55 hours gets a 0', 'The highest grade is 55'], 0, ['The y-intercept is the predicted y when x = 0.', 'x is hours studied. y is the grade.']),
    mc('d) Would you trust this line for 30 hours of studying?', ['NO. 30 hours is far outside the data.', 'YES. The line works for any number.', 'YES. It predicts a grade of 100.', 'NO. The slope is too small.'], 0, ['Put 30 in: 4.5(30) + 55 = 190.', 'Can a grade be 190?']),
    inp('#9 &nbsp; r = 0.6, so r² = 0.36.', '{0} % of the change in grades comes from study time', [36], ['r² tells you the percent.', 'Write 0.36 as a percent. Move the decimal 2 places.'])] },
  ] },

// ===================== TARGET 8 =====================
{ id: 'w10', name: 'TARGET 8', place: 'Data Workshop', pages: 'pages 19–20', boss: { name: 'CAPTAIN JINGLE', art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w10a', tag: 'TARGET 8 · #1', title: 'CENTER AND SPREAD', intro: 'Data set:<br>9, 22, 7, 15, 26, 12, 19, 5, 17, 23, 11', qs: [
    inp('Find the range.', 'range = {0}', [21], ['Put them in order first: 5, 7, 9, 11, 12, 15, 17, 19, 22, 23, 26.', 'Range = biggest − smallest.']),
    mc('Find the mean.', ['about 15.1', 'about 16.6', '15', 'about 13.8'], 0, ['Add them all up: 166. Count them: 11 numbers.', '166 ÷ 11 ≈ ?']),
    inp('Find the median.', 'median = {0}', [15], ['The median is the MIDDLE number of the ordered list.', 'There are 11 numbers, so it is the 6th one: 5, 7, 9, 11, 12, __']),
    inp('Find the quartiles.', 'Q1 = {0} &nbsp; Q3 = {1}', [9, 22], ['Leave the median out. Lower half: 5, 7, 9, 11, 12. Upper half: 17, 19, 22, 23, 26.', 'Q1 is the middle of the lower half. Q3 is the middle of the upper half.']),
    inp('Find the IQR.', 'IQR = {0}', [13], ['IQR = Q3 − Q1.', '22 − 9 = ?'])] },
  { id: 'w10b', tag: 'TARGET 8 · #2', title: 'CENTER AND SPREAD', intro: 'Data set:<br>14, 8, 20, 11, 8, 17, 23, 11, 8', qs: [
    inp('Find the range.', 'range = {0}', [15], ['Put them in order first: 8, 8, 8, 11, 11, 14, 17, 20, 23.', 'Range = biggest − smallest.']),
    mc('Find the mean.', ['about 13.3', 'about 15', '11', 'about 12'], 0, ['Add them all up: 120. Count them: 9 numbers.', '120 ÷ 9 ≈ ?']),
    inp('Find the mode.', 'mode = {0}', [8], ['The mode is the number that shows up the MOST.', 'Which number is in the list three times?']),
    inp('Find the median.', 'median = {0}', [11], ['The median is the MIDDLE number of the ordered list.', 'There are 9 numbers, so it is the 5th one: 8, 8, 8, 11, __']),
    inp('Find the quartiles.', 'Q1 = {0} &nbsp; Q3 = {1}', [8, 18.5], ['Leave the median out. Lower half: 8, 8, 8, 11. Upper half: 14, 17, 20, 23.', 'Each half has TWO middle numbers. Add them and divide by 2.']),
    inp('Find the IQR.', 'IQR = {0}', [10.5], ['IQR = Q3 − Q1.', '18.5 − 8 = ?'])] },
  { id: 'w10c', tag: 'TARGET 8 · #3', title: 'HISTOGRAM', intro: 'Books read by 25 students:<br>12, 25, 8, 31, 19, 22, 14, 27, 35, 9, 17, 23, 29, 11, 20, 33, 16, 24, 6, 28, 21, 15, 38, 26, 18', wide: 1, qs: [
    inp('Find the minimum and the maximum.', 'Min: {0} &nbsp; Max: {1}', [6, 38], ['The minimum is the smallest number.', 'The maximum is the biggest number.']),
    inp('Tally each number. Type each frequency.', '0–9: {0} &nbsp; 10–19: {1}<br>20–29: {2} &nbsp; 30–39: {3}', [3, 8, 10, 4], ['Tally each number into its interval. Cross them off as you go.', 'The four counts must add up to 25.']),
    mc('How do you draw the bars?', ['The bars TOUCH. The height is the frequency.', 'Leave a gap between the bars.', 'Every bar is the same height.'], 0, ['Look at step 4 on your paper.', 'A histogram is not a bar graph. No gaps.'])] },
  { id: 'w10d', tag: 'TARGET 8 · #4', title: 'TWO BOX PLOTS', img: 't8_4', wide: 1, intro: 'Two classes recorded minutes of reading per night.', qs: [
    inp('a) Find each median.', 'A = {0} &nbsp; B = {1}', [30, 30], ['The median is the line INSIDE the box.', 'Read the number under each line.']),
    inp('b) Find each IQR.', 'A = {0} &nbsp; B = {1}', [20, 10], ['IQR is the width of the box: Q3 − Q1.', 'Read the left edge and the right edge of each box. Subtract.']),
    inp('c) Find each range.', 'A = {0} &nbsp; B = {1}', [45, 35], ['Range = max − min.', 'Read the two ends of the whiskers. Subtract.']),
    mc('d) Which class is more consistent?', ['CLASS A', 'CLASS B'], 1, ['Consistent means the data is close together.', 'A small box and a small range means close together.'], { keep: 1 }),
    inp('e) What percent of Class A read over 40 minutes?', '{0} %', [25], ['40 is the right edge of the Class A box. That is Q3.', 'Each part of a box plot holds 25% of the data. Only the right whisker is over 40.'])] },
  ] },
];
if (typeof module !== 'undefined') module.exports = { STOPS };
