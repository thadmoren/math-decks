// Toy Workshop content: Math 1 First Semester Review (20 pages, 10 targets). Answers match the packet KEY.
// buildStops(true) gives the Spanish version. Same ids and same answers, so a save works in both languages.
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const sg = n => (n < 0 ? '− ' + (-n) : '+ ' + n);
const nn = n => String(n).replace('-', '−');
const mc = (p, c, a, h, x) => Object.assign({ t: 'mc', p, c, a, h }, x || {});
const inp = (p, f, a, h, x) => Object.assign({ t: 'in', p, f, a: a.map(String), h }, x || {});
const tbl = rows => '<table class="tb">' + rows.map(r => '<tr>' + r.map((c, i) => `<t${i ? 'd' : 'h'}>${nn(c)}</t${i ? 'd' : 'h'}>`).join('') + '</tr>').join('') + '</table>';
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

function buildStops(ES) {
const L = (en, es) => (ES ? es : en);
const solve = (p, a, h) => inp(p, 'x = {0}', [a], h);
const next = (p, c, h) => mc(p + '<br>' + L('Which line comes next?', '¿Qué renglón sigue?'), c, 0, h);
const and = L('and', 'y');

function graphLine(n, d, b) {
  const eq = line(n, d, b), a = Math.abs(n), U = L('UP', 'SUBE'), D = L('DOWN', 'BAJA'), R = L('RIGHT', 'DERECHA'), ud = n < 0 ? D : U, du = n < 0 ? U : D;
  return [
    inp(`${eq}<br>` + L('Where do you START?', '¿Dónde EMPIEZAS?'), L('Put a dot at ( 0 , {0} )', 'Pon un punto en ( 0 , {0} )'), [b],
      [L('b is the number on the END of the equation. It is the start.', 'b es el número al FINAL de la ecuación. Ahí empiezas.'), L('Start on the y-axis at b. Keep its sign.', 'Empieza en el eje y, en b. Conserva su signo.')]),
    mc(`${eq}<br>` + L('From the start, how do you move?', 'Desde el inicio, ¿cómo te mueves?'), [`${ud} ${a}, ${R} ${d}`, `${du} ${a}, ${R} ${d}`, `${ud} ${d}, ${R} ${a}`, `${du} ${d}, ${R} ${a}`], 0,
      [L('The slope is rise over run. The TOP number is the rise. The BOTTOM number is the run.', 'La pendiente es subida entre avance. El número de ARRIBA es la subida. El de ABAJO es el avance.') + (d === 1 ? L(' A whole number goes over 1.', ' Un número entero va sobre 1.') : ''),
        n < 0 ? L('A negative slope means go DOWN, then right.', 'Pendiente negativa: BAJA y luego ve a la derecha.') : L('A positive slope means go UP, then right.', 'Pendiente positiva: SUBE y luego ve a la derecha.')])
  ];
}
function writeLine(img, n, d, b) {
  return [
    inp(L('Where does the line cross the y-axis?', '¿Dónde cruza la recta el eje y?'), 'b = {0}', [b],
      [L('Find where the line crosses the up-and-down axis.', 'Busca dónde la recta cruza el eje vertical.'), L('Read that number. Below zero is negative.', 'Lee ese número. Debajo de cero es negativo.')], { img }),
    mc(L('Which equation is it?', '¿Cuál es la ecuación?'), eqChoices(n, d, b), 0,
      [L('From b, move to the NEXT grid point on the line. Count the rise, then the run.', 'Desde b, ve al SIGUIENTE punto de la cuadrícula sobre la recta. Cuenta la subida y luego el avance.'),
        L(`It goes ${n < 0 ? 'down' : 'up'} ${Math.abs(n)} and right ${d}. m goes in front of x. b goes on the end.`, `${n < 0 ? 'Baja' : 'Sube'} ${Math.abs(n)} y avanza ${d} a la derecha. m va delante de x. b va al final.`)], { img })
  ];
}
const area = (title, f, a, sum) => [
  inp(`${title}<br>` + L('Fill in the boxes of the area model.', 'Llena las cajas del modelo de área.'), f, a,
    [L('One factor goes on top. One goes on the side. Multiply to fill each box.', 'Un factor va arriba. El otro va al lado. Multiplica para llenar cada caja.'), L('Watch the signs. Same signs make a positive. Different signs make a negative.', 'Cuida los signos. Signos iguales dan positivo. Signos diferentes dan negativo.')]),
  mc(`${title}<br>` + L('Add the boxes. Which sum is it?', 'Suma las cajas. ¿Cuál es la suma?'), sum, 0,
    [L('The two x boxes are like terms. Combine them.', 'Las dos cajas con x son términos semejantes. Júntalas.'), L('x² comes first. Then the x term. Then the plain number.', 'Primero va x². Luego el término con x. Luego el número solo.')])
];
const ev = (p, a, h) => inp(p, '= {0}', [a], h);
const FN = L('FUNCTION', 'FUNCIÓN'), NOTFN = L('NOT a function', 'NO es función');
const fnYes = FN + L('. Every x has only ONE y.', '. Cada x tiene solo UNA y.');
const fnH1 = L('Look for the SAME x with two DIFFERENT y’s.', 'Busca la MISMA x con dos y DIFERENTES.');
const vlt = (img, isFn) => mc(L('Vertical line test. Function or not?', 'Prueba de la línea vertical. ¿Es función o no?'), [FN, NOTFN], isFn ? 0 : 1,
  [L('Slide a pencil straight up-and-down across the graph.', 'Desliza un lápiz en posición vertical a través de la gráfica.'),
    isFn ? L('Does the pencil ever touch the graph in 2 places at once? If it never does, it passes.', '¿El lápiz toca la gráfica en 2 lugares al mismo tiempo? Si nunca pasa, sí es función.') : L('Find a spot where the pencil touches the graph in 2 places at once.', 'Busca un lugar donde el lápiz toca la gráfica en 2 lugares al mismo tiempo.')], { keep: 1, img });
const dr = (img, D, R, hd, hr) => [
  mc(L('What is the DOMAIN?', '¿Cuál es el DOMINIO?'), D, 0, [L('Domain is all the x-values. Read the graph LEFT to RIGHT.', 'El dominio son todos los valores de x. Lee la gráfica de IZQUIERDA a DERECHA.'), hd], { img }),
  mc(L('What is the RANGE?', '¿Cuál es el RANGO?'), R, 0, [L('Range is all the y-values. Read the graph BOTTOM to TOP.', 'El rango son todos los valores de y. Lee la gráfica de ABAJO hacia ARRIBA.'), hr], { img })
];
const slopeG = (img, n, d) => mc(L('Find the slope of the line.', 'Encuentra la pendiente de la recta.'), slopes(n, d), 0,
  [L('Pick two grid points on the line. Draw a slope triangle.', 'Escoge dos puntos de la cuadrícula sobre la recta. Dibuja un triángulo de pendiente.'),
    L('Rise over run. ', 'Subida entre avance. ') + (n < 0 ? L('It goes DOWN from left to right, so the rise is negative.', 'BAJA de izquierda a derecha, así que la subida es negativa.') : L('It goes UP from left to right, so the rise is positive.', 'SUBE de izquierda a derecha, así que la subida es positiva.'))], { img });
const twoH1 = L('Subtract the y’s on top. Subtract the x’s on the bottom. SAME ORDER both times.', 'Resta las y arriba. Resta las x abajo. En el MISMO ORDEN las dos veces.');
function two(x1, y1, x2, y2) { // slope from two points, whole-number answer
  const dy = y2 - y1, dx = x2 - x1, P = v => (v < 0 ? `(${nn(v)})` : v);
  return inp(`(${nn(x1)}, ${nn(y1)}) ${and} (${nn(x2)}, ${nn(y2)})`, 'm = {0}', [dy / dx], [twoH1, `(${nn(y2)} − ${P(y1)}) ÷ (${nn(x2)} − ${P(x1)}) = ${nn(dy)} ÷ ${nn(dx)}`]);
}
function ptSlope(n, d, px, py) {
  const prod = n * px / d, b = py - prod, m = F(n, d), head = `m = ${m} &nbsp; ` + L('through', 'pasa por') + ` (${nn(px)}, ${nn(py)})<br>`;
  return [
    inp(head + L('Put them into y = mx + b. Solve for b.', 'Ponlos en y = mx + b. Despeja b.'), 'b = {0}', [b],
      [L('The x of the point goes in for x. The y goes in for y: ', 'La x del punto va en lugar de x. La y va en lugar de y: ') + `${nn(py)} = ${m}(${nn(px)}) + b.`,
        `${m} · ${px < 0 ? '(' + nn(px) + ')' : px} = ${nn(prod)}. ` + L('So', 'Entonces') + ` ${nn(py)} = ${nn(prod)} + b. ` + (prod > 0 ? L(`Subtract ${prod} from both sides.`, `Resta ${prod} en los dos lados.`) : L(`Add ${-prod} to both sides.`, `Suma ${-prod} en los dos lados.`))]),
    mc(head + L('Now write the equation.', 'Ahora escribe la ecuación.'), eqChoices(n, d, b), 0,
      [L('Write y = mx + b with your m and your b.', 'Escribe y = mx + b con tu m y tu b.'), L('m goes in front of x. b goes on the end. The y of the point is NOT b.', 'm va delante de x. b va al final. La y del punto NO es b.')])
  ];
}
function twoPts(x1, y1, x2, y2) {
  const dy = y2 - y1, dx = x2 - x1, g = gcd(dy, dx), s = dx < 0 ? -1 : 1, n = s * dy / g, d = s * dx / g, b = y1 - n * x1 / d, P = v => (v < 0 ? `(${nn(v)})` : v);
  const pts = `(${nn(x1)}, ${nn(y1)}) ${and} (${nn(x2)}, ${nn(y2)})`;
  const hm = [L('m = (y₂ − y₁) ÷ (x₂ − x₁). Subtract the y’s on top and the x’s on the bottom.', 'm = (y₂ − y₁) ÷ (x₂ − x₁). Resta las y arriba y las x abajo.'), `(${nn(y2)} − ${P(y1)}) ÷ (${nn(x2)} − ${P(x1)}) = ${nn(dy)} ÷ ${nn(dx)}` + (d === 1 ? '' : L('. Simplify the fraction.', '. Simplifica la fracción.'))];
  const p1 = `${pts}<br>` + L('Step 1: find the slope.', 'Paso 1: encuentra la pendiente.');
  return [
    d === 1 ? inp(p1, 'm = {0}', [n], hm) : mc(p1, slopes(n, d), 0, hm),
    mc(`${pts}<br>` + L('Now find b and write the equation.', 'Ahora encuentra b y escribe la ecuación.'), eqChoices(n, d, b), 0,
      [L('Use the point', 'Usa el punto') + ` (${nn(x1)}, ${nn(y1)}): ${nn(y1)} = ${F(n, d)}(${nn(x1)}) + b. ` + L('Solve for b.', 'Despeja b.'), `${F(n, d)} · ${P(x1)} = ${nn(n * x1 / d)}. ` + L('So', 'Entonces') + ` b = ${nn(y1)} − ${P(n * x1 / d)}.`])
  ];
}
const RULES = ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (y, −x)', '(x, y) → (−y, x)'];
function move(img, what, rule, names, pre, post, h2) {
  const f = names.map((N, i) => `${N}′( {${2 * i}} , {${2 * i + 1}} )`).join(' &nbsp; ');
  return [
    mc(`${what}<br>` + L('Which rule do you use?', '¿Qué regla usas?'), RULES, rule, [L('Look at the rules box on your paper.', 'Mira el cuadro de reglas en tu hoja.'), h2], { keep: 1, img }),
    inp(`${what}<br>` + L('Write the new corners.', 'Escribe las nuevas esquinas.'), f, post,
      [names.map((N, i) => `${N} ` + L('is', 'es') + ` (${nn(pre[2 * i])}, ${nn(pre[2 * i + 1])})`).join('. ') + '.', L('Use the rule on each corner: ', 'Usa la regla en cada esquina: ') + RULES[rule] + '.'], { img })
  ];
}
const RS = ['0.95', '−0.85', '0.5', '−0.4', '0.1'];
const DS = [L('POSITIVE and STRONG', 'POSITIVA y FUERTE'), L('NEGATIVE and STRONG', 'NEGATIVA y FUERTE'), L('POSITIVE and MODERATE', 'POSITIVA y MODERADA'), L('NEGATIVE and MODERATE', 'NEGATIVA y MODERADA'), L('WEAK, almost no pattern', 'DÉBIL, casi sin patrón')];
const scat = (img, k) => [
  mc(L('Describe this scatterplot.', 'Describe este diagrama de dispersión.'), DS, k,
    [L('Dots going UP from left to right are positive. Dots going DOWN are negative.', 'Si los puntos SUBEN de izquierda a derecha, es positiva. Si BAJAN, es negativa.'), L('Dots that hug a line tightly are STRONG. A loose cloud is WEAK.', 'Si los puntos están muy pegados a una línea, es FUERTE. Una nube suelta es DÉBIL.')], { keep: 1, img }),
  mc(L('Pick its r from the box.', 'Escoge su r del cuadro.'), RS, k,
    [L('The SIGN of r matches the direction.', 'El SIGNO de r es igual a la dirección.'), L('0.7 to 1 is strong. 0.3 to 0.7 is moderate. 0 to 0.3 is weak.', 'De 0.7 a 1 es fuerte. De 0.3 a 0.7 es moderada. De 0 a 0.3 es débil.')], { keep: 1, img })
];
const REAL = L('ℝ (all real numbers)', 'ℝ (todos los números reales)');
const onPaper = L('Graph each line on your paper too.', 'Grafica cada recta en tu hoja también.');
const ABCD = ['A', 'B', 'C', 'D'];
const slopeFront = L('The slope is the number in FRONT of x.', 'La pendiente es el número que está DELANTE de x.');
const ymxb = L('y = mx + b with your m and your b.', 'y = mx + b con tu m y tu b.');
const iqrH = L('IQR = Q3 − Q1.', 'IQR = Q3 − Q1.');
const rangeH = L('Range = biggest − smallest.', 'Rango = el más grande − el más pequeño.');
const medH = L('The median is the MIDDLE number of the ordered list.', 'La mediana es el número de EN MEDIO de la lista ordenada.');
const anyOrder = L(' Any order.', ' En cualquier orden.');

return [
// ===================== ANCHOR TARGET 1 =====================
{ id: 'w1', name: 'ANCHOR TARGET 1', place: L('Equation Workshop', 'Taller de ecuaciones'), pages: L('pages 1–2', 'páginas 1–2'), boss: { name: L('SNOWMAN SENTRY', 'GUARDIA DE NIEVE'), art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w1a', tag: 'ANCHOR 1 · #1–2', title: L('UNDO IT', 'DESHAZLO'), qs: [
    solve('x + 8 = 3', -5, [L('Undo + 8. Subtract 8 from BOTH sides.', 'Deshaz el + 8. Resta 8 en los DOS lados.'), L('3 − 8 goes below zero.', '3 − 8 queda debajo de cero.')]),
    solve('4x − 7 = 21', 7, [L('Undo − 7 first. Add 7 to both sides: 4x = 28.', 'Primero deshaz el − 7. Suma 7 en los dos lados: 4x = 28.'), L('Now undo × 4. Divide 28 by 4.', 'Ahora deshaz el × 4. Divide 28 entre 4.')])] },
  { id: 'w1b', tag: 'ANCHOR 1 · #3–4', title: L('DISTRIBUTE FIRST', 'PRIMERO DISTRIBUYE'), qs: [
    next('3(x − 2) = 24', ['3x − 6 = 24', '3x − 2 = 24', '3x + 6 = 24', 'x − 6 = 24'], [L('The 3 multiplies EVERY term inside.', 'El 3 multiplica a CADA término de adentro.'), L('3 · x = 3x and 3 · (−2) = −6.', '3 · x = 3x y 3 · (−2) = −6.')]),
    solve('3(x − 2) = 24', 10, [L('You have 3x − 6 = 24. Add 6 to both sides: 3x = 30.', 'Tienes 3x − 6 = 24. Suma 6 en los dos lados: 3x = 30.'), L('Divide 30 by 3.', 'Divide 30 entre 3.')]),
    next('−2(x + 5) = 6', ['−2x − 10 = 6', '−2x + 10 = 6', '−2x + 5 = 6', '2x − 10 = 6'], [L('The −2 multiplies EVERY term inside.', 'El −2 multiplica a CADA término de adentro.'), L('−2 · x = −2x and −2 · 5 = −10.', '−2 · x = −2x y −2 · 5 = −10.')]),
    solve('−2(x + 5) = 6', -8, [L('You have −2x − 10 = 6. Add 10 to both sides: −2x = 16.', 'Tienes −2x − 10 = 6. Suma 10 en los dos lados: −2x = 16.'), L('Divide 16 by −2. Different signs make a negative.', 'Divide 16 entre −2. Signos diferentes dan negativo.')])] },
  { id: 'w1c', tag: 'ANCHOR 1 · #5–6', title: L('COMBINE FIRST', 'PRIMERO JUNTA'), qs: [
    next('2x − 5x + 9 = 18', ['−3x + 9 = 18', '7x + 9 = 18', '3x + 9 = 18', '−3x = 18'], [L('Put the like terms together: 2x and −5x.', 'Junta los términos semejantes: 2x y −5x.'), L('2 − 5 = −3. The 9 stays.', '2 − 5 = −3. El 9 se queda.')]),
    solve('2x − 5x + 9 = 18', -3, [L('You have −3x + 9 = 18. Subtract 9 from both sides: −3x = 9.', 'Tienes −3x + 9 = 18. Resta 9 en los dos lados: −3x = 9.'), L('Divide 9 by −3.', 'Divide 9 entre −3.')]),
    next('x − 4x − 6 = 9', ['−3x − 6 = 9', '−4x − 6 = 9', '5x − 6 = 9', '3x − 6 = 9'], [L('x means 1x. Combine 1x and −4x.', 'x quiere decir 1x. Junta 1x y −4x.'), '1 − 4 = −3.']),
    solve('x − 4x − 6 = 9', -5, [L('You have −3x − 6 = 9. Add 6 to both sides: −3x = 15.', 'Tienes −3x − 6 = 9. Suma 6 en los dos lados: −3x = 15.'), L('Divide 15 by −3.', 'Divide 15 entre −3.')])] },
  { id: 'w1d', tag: 'ANCHOR 1 · #7–8', title: L('x ON BOTH SIDES', 'x EN LOS DOS LADOS'), qs: [
    solve('4x + 2 = 6x − 8', 5, [L('Subtract the smaller x-term, 4x, from BOTH sides: 2 = 2x − 8.', 'Resta el término con x más pequeño, 4x, en los DOS lados: 2 = 2x − 8.'), L('Add 8 to both sides: 10 = 2x. Divide by 2.', 'Suma 8 en los dos lados: 10 = 2x. Divide entre 2.')]),
    solve('7x − 3 = 2x + 12', 3, [L('Subtract 2x from both sides: 5x − 3 = 12.', 'Resta 2x en los dos lados: 5x − 3 = 12.'), L('Add 3 to both sides: 5x = 15. Divide by 5.', 'Suma 3 en los dos lados: 5x = 15. Divide entre 5.')])] },
  { id: 'w1e', tag: 'ANCHOR 1 · #9–10', title: L('HOW MANY SOLUTIONS?', '¿CUÁNTAS SOLUCIONES?'), qs: [
    mc('2(x + 4) = 2x + 8<br>' + L('How many solutions?', '¿Cuántas soluciones?'), [L('ONE solution', 'UNA solución'), L('NO solution', 'NINGUNA solución'), L('INFINITE solutions', 'INFINITAS soluciones')], 2,
      [L('Distribute: 2x + 8 = 2x + 8. Subtract 2x from both sides.', 'Distribuye: 2x + 8 = 2x + 8. Resta 2x en los dos lados.'), L('You get 8 = 8. x is gone and both sides MATCH.', 'Queda 8 = 8. La x se fue y los dos lados son IGUALES.')], { keep: 1 }),
    mc('3(x + 2) = 3x + 10<br>' + L('How many solutions?', '¿Cuántas soluciones?'), [L('ONE solution', 'UNA solución'), L('NO solution', 'NINGUNA solución'), L('INFINITE solutions', 'INFINITAS soluciones')], 1,
      [L('Distribute: 3x + 6 = 3x + 10. Subtract 3x from both sides.', 'Distribuye: 3x + 6 = 3x + 10. Resta 3x en los dos lados.'), L('You get 6 = 10. x is gone and both sides FIGHT.', 'Queda 6 = 10. La x se fue y los dos lados NO son iguales.')], { keep: 1 })] },
  { id: 'w1f', tag: 'ANCHOR 1 · #11–12', title: L('ALL FOUR STEPS', 'LOS CUATRO PASOS'), qs: [
    solve('5(x − 1) = 2x + 7', 4, [L('Distribute: 5x − 5 = 2x + 7. Subtract 2x from both sides: 3x − 5 = 7.', 'Distribuye: 5x − 5 = 2x + 7. Resta 2x en los dos lados: 3x − 5 = 7.'), L('Add 5 to both sides: 3x = 12. Divide by 3.', 'Suma 5 en los dos lados: 3x = 12. Divide entre 3.')]),
    solve('6x − 2x + 5 = 2x + 11', 3, [L('Combine first: 4x + 5 = 2x + 11. Subtract 2x from both sides: 2x + 5 = 11.', 'Primero junta: 4x + 5 = 2x + 11. Resta 2x en los dos lados: 2x + 5 = 11.'), L('Subtract 5 from both sides: 2x = 6. Divide by 2.', 'Resta 5 en los dos lados: 2x = 6. Divide entre 2.')])] },
  ] },

// ===================== ANCHOR TARGET 2 =====================
{ id: 'w2', name: 'ANCHOR TARGET 2', place: L('Line Workshop', 'Taller de rectas'), pages: L('pages 3–4', 'páginas 3–4'), boss: { name: L('GUARD REINDEER', 'RENO GUARDIÁN'), art: 'reindeer', shot: 0 }, bonus: [],
  houses: [
  { id: 'w2a', tag: 'ANCHOR 2 · #1–2', title: L('START, RISE, RUN', 'EMPIEZA, SUBE, AVANZA'), intro: onPaper, qs: [...graphLine(2, 3, -1), ...graphLine(-3, 2, 2)] },
  { id: 'w2b', tag: 'ANCHOR 2 · #3 and #6', title: L('NEGATIVE SLOPES', 'PENDIENTES NEGATIVAS'), intro: onPaper, qs: [...graphLine(-2, 1, 3), ...graphLine(-1, 4, -2)] },
  { id: 'w2c', tag: 'ANCHOR 2 · #4–5', title: L('SPECIAL LINES', 'RECTAS ESPECIALES'), qs: [
    mc('x = −3<br>' + L('What does this line look like?', '¿Cómo se ve esta recta?'), [L('Straight UP AND DOWN through −3 on the x-axis', 'VERTICAL, pasa por −3 en el eje x'), L('FLAT through −3 on the y-axis', 'HORIZONTAL, pasa por −3 en el eje y'), L('Slanted, starting at −3', 'Inclinada, empieza en −3'), L('FLAT through −3 on the x-axis', 'HORIZONTAL, pasa por −3 en el eje x')], 0,
      [L('x = a number is NOT a slanted line.', 'x = un número NO es una recta inclinada.'), L('Every point on it has x = −3. Find −3 on the x-axis.', 'Todos sus puntos tienen x = −3. Busca −3 en el eje x.')]),
    mc('y = 4<br>' + L('What does this line look like?', '¿Cómo se ve esta recta?'), [L('FLAT through 4 on the y-axis', 'HORIZONTAL, pasa por 4 en el eje y'), L('Straight UP AND DOWN through 4 on the x-axis', 'VERTICAL, pasa por 4 en el eje x'), L('Slanted, with slope 4', 'Inclinada, con pendiente 4'), L('Straight UP AND DOWN through 4 on the y-axis', 'VERTICAL, pasa por 4 en el eje y')], 0,
      [L('y = a number is a FLAT line.', 'y = un número es una recta HORIZONTAL.'), L('Every point on it has y = 4. Find 4 on the y-axis.', 'Todos sus puntos tienen y = 4. Busca 4 en el eje y.')])] },
  { id: 'w2d', tag: 'ANCHOR 2 · #7–8', title: L('WRITE THE EQUATION', 'ESCRIBE LA ECUACIÓN'), qs: [...writeLine('at2_7', 2, 1, -3), ...writeLine('at2_8', -1, 2, 1)] },
  { id: 'w2e', tag: 'ANCHOR 2 · #9–10', title: L('WRITE THE EQUATION', 'ESCRIBE LA ECUACIÓN'), qs: [...writeLine('at2_9', 3, 4, 1), ...writeLine('at2_10', -3, 1, 4)] },
  { id: 'w2f', tag: 'ANCHOR 2 · #11–12', title: L('FLAT AND STRAIGHT UP', 'HORIZONTAL Y VERTICAL'), qs: [
    mc(L('Which equation is it?', '¿Cuál es la ecuación?'), ['y = −2', 'x = −2', 'y = −2x', 'y = x − 2'], 0, [L('A FLAT line is y = a number. Its slope is 0.', 'Una recta HORIZONTAL es y = un número. Su pendiente es 0.'), L('Which number does it cross on the y-axis?', '¿En qué número cruza el eje y?')], { img: 'at2_11' }),
    mc(L('Which equation is it?', '¿Cuál es la ecuación?'), ['x = 3', 'y = 3', 'y = 3x', 'y = x + 3'], 0, [L('A straight UP-AND-DOWN line is x = a number.', 'Una recta VERTICAL es x = un número.'), L('Which number does it cross on the x-axis?', '¿En qué número cruza el eje x?')], { img: 'at2_12' })] },
  ] },

// ===================== TARGET 1 =====================
{ id: 'w3', name: 'TARGET 1', place: L('Simplify Workshop', 'Taller de simplificar'), pages: L('pages 5–6', 'páginas 5–6'), boss: { name: L('ELF CAPTAIN', 'CAPITÁN DUENDE'), art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w3a', tag: 'TARGET 1 · #1–3', title: L('ORDER OF OPERATIONS', 'ORDEN DE LAS OPERACIONES'), qs: [
    ev('20 + 6 ÷ 2', 23, [L('Divide comes before add.', 'La división va antes que la suma.'), L('6 ÷ 2 = 3. Then 20 + 3.', '6 ÷ 2 = 3. Luego 20 + 3.')]),
    ev('3 · 4 − 8 ÷ 2', 8, [L('Multiply and divide first, left to right.', 'Primero multiplica y divide, de izquierda a derecha.'), L('3 · 4 = 12 and 8 ÷ 2 = 4. Then subtract.', '3 · 4 = 12 y 8 ÷ 2 = 4. Luego resta.')]),
    ev('(9 − 5)² + 1', 17, [L('Parentheses first: 9 − 5 = 4.', 'Primero los paréntesis: 9 − 5 = 4.'), L('Then the exponent: 4² = 16. Then add 1.', 'Luego el exponente: 4² = 16. Luego suma 1.')])] },
  { id: 'w3b', tag: 'TARGET 1 · #4–6', title: L('LIKE TERMS', 'TÉRMINOS SEMEJANTES'), qs: [
    mc('3x − 5x + 7', ['−2x + 7', '2x + 7', '−8x + 7', '5x'], 0, [L('Like terms have the same letter. Combine 3x and −5x.', 'Los términos semejantes tienen la misma letra. Junta 3x y −5x.'), L('3 − 5 = −2. The 7 has no x, so it stays by itself.', '3 − 5 = −2. El 7 no tiene x, así que se queda solo.')]),
    mc('4x − 7x + 9 − 2', ['−3x + 7', '3x + 7', '−3x + 11', '4x'], 0, [L('Combine the x terms. Then combine the plain numbers.', 'Junta los términos con x. Luego junta los números solos.'), L('4 − 7 = −3. And 9 − 2 = 7.', '4 − 7 = −3. Y 9 − 2 = 7.')]),
    mc('5x² − 2x² + x', ['3x² + x', '4x²', '3x⁴ + x', '7x² + x'], 0, [L('x² and x are NOT like terms. They have different powers.', 'x² y x NO son términos semejantes. Tienen exponentes diferentes.'), L('5 − 2 = 3. The x stays by itself.', '5 − 2 = 3. La x se queda sola.')])] },
  { id: 'w3c', tag: 'TARGET 1 · #7–9', title: L('DISTRIBUTE', 'DISTRIBUYE'), qs: [
    mc('4(x − 5)', ['4x − 20', '4x − 5', '4x + 20', 'x − 20'], 0, [L('The 4 multiplies EVERY term inside.', 'El 4 multiplica a CADA término de adentro.'), L('4 · x and 4 · (−5).', '4 · x y 4 · (−5).')]),
    mc('−3(x + 6)', ['−3x − 18', '−3x + 18', '−3x + 6', '3x − 18'], 0, [L('A negative outside flips every sign inside.', 'Un negativo afuera cambia todos los signos de adentro.'), L('−3 · x and −3 · 6.', '−3 · x y −3 · 6.')]),
    mc('2(3x − 4) + 5', ['6x − 3', '6x + 1', '6x − 13', '5x − 3'], 0, [L('Distribute first: 6x − 8. Then bring down the + 5.', 'Primero distribuye: 6x − 8. Luego baja el + 5.'), '−8 + 5 = ?'])] },
  { id: 'w3d', tag: 'TARGET 1 · #10–12', title: L('DISTRIBUTE TWICE', 'DISTRIBUYE DOS VECES'), qs: [
    mc('3(x + 4) − 2(x − 2)', ['x + 16', 'x + 8', '5x + 16', 'x + 10'], 0, [L('Distribute each one: 3x + 12 and −2x + 4.', 'Distribuye cada uno: 3x + 12 y −2x + 4.'), L('Watch the minus! −2 · (−2) = +4. Now combine.', '¡Cuidado con el menos! −2 · (−2) = +4. Ahora junta.')]),
    mc('5(x + 1) − 3(x − 3)', ['2x + 14', '2x − 4', '8x + 14', '2x + 8'], 0, [L('Distribute each one: 5x + 5 and −3x + 9.', 'Distribuye cada uno: 5x + 5 y −3x + 9.'), L('Combine the x terms. Then combine the numbers.', 'Junta los términos con x. Luego junta los números.')]),
    mc('2(x − 5) − 4(x + 1)', ['−2x − 14', '−2x − 6', '6x − 14', '−2x − 9'], 0, [L('Distribute each one: 2x − 10 and −4x − 4.', 'Distribuye cada uno: 2x − 10 y −4x − 4.'), L('Combine the x terms. Then combine the numbers.', 'Junta los términos con x. Luego junta los números.')])] },
  { id: 'w3e', tag: 'TARGET 1 · #13–14', title: L('AREA MODEL', 'MODELO DE ÁREA'), qs: [
    ...area('(x + 4)(x − 2)', 'x · x = x² &nbsp; x · (−2) = {0}x<br>4 · x = {1}x &nbsp; 4 · (−2) = {2}', [-2, 4, -8], ['x² + 2x − 8', 'x² − 2x − 8', 'x² + 6x − 8', 'x² + 2x + 8']),
    ...area('(x + 5)(x + 1)', 'x · x = x² &nbsp; x · 1 = {0}x<br>5 · x = {1}x &nbsp; 5 · 1 = {2}', [1, 5, 5], ['x² + 6x + 5', 'x² + 5x + 5', 'x² + 6x + 6', 'x² + 5'])] },
  { id: 'w3f', tag: 'TARGET 1 · #15–16', title: L('AREA MODEL', 'MODELO DE ÁREA'), qs: [
    ...area('(x − 3)(x − 2)', 'x · x = x² &nbsp; x · (−2) = {0}x<br>−3 · x = {1}x &nbsp; −3 · (−2) = {2}', [-2, -3, 6], ['x² − 5x + 6', 'x² − 5x − 6', 'x² + 5x + 6', 'x² − 6x + 6']),
    ...area('(2x + 1)(x + 3)', '2x · x = {0}x² &nbsp; 2x · 3 = {1}x<br>1 · x = {2}x &nbsp; 1 · 3 = {3}', [2, 6, 1, 3], ['2x² + 7x + 3', '2x² + 6x + 3', '2x² + 7x + 4', 'x² + 7x + 3'])] },
  ] },

// ===================== TARGET 2 =====================
{ id: 'w4', name: 'TARGET 2', place: L('Function Workshop', 'Taller de funciones'), pages: L('pages 7–8', 'páginas 7–8'), boss: { name: L('THE BIG GUY', 'EL GRANDOTE'), art: 'santa', shot: 3 }, bonus: [],
  houses: [
  { id: 'w4a', tag: 'TARGET 2 · #1–6', title: L('PLUG IT IN', 'SUSTITUYE'), intro: 'f(x) = 3x − 1<br>g(x) = −2x + 4<br>h(x) = x² − 5', qs: [
    ev('f(5)', 14, [L('f(5) means put 5 in for x in the f rule.', 'f(5) quiere decir: pon 5 en lugar de x en la regla f.'), '3(5) − 1 = 15 − 1.']),
    ev('f(−2)', -7, [L('Put −2 in for x. Use parentheses!', 'Pon −2 en lugar de x. ¡Usa paréntesis!'), '3(−2) − 1 = −6 − 1.']),
    ev('g(6)', -8, [L('Use the g rule this time. Put 6 in for x.', 'Ahora usa la regla g. Pon 6 en lugar de x.'), '−2(6) + 4 = −12 + 4.']),
    ev('g(−3)', 10, [L('Put −3 in for x in the g rule.', 'Pon −3 en lugar de x en la regla g.'), '−2(−3) + 4 = 6 + 4.']),
    ev('h(3)', 4, [L('Use the h rule. Put 3 in for x.', 'Usa la regla h. Pon 3 en lugar de x.'), '3² − 5 = 9 − 5.']),
    ev('h(−3)', 4, [L('(−3)² means (−3)(−3). Same signs make a positive.', '(−3)² quiere decir (−3)(−3). Signos iguales dan positivo.'), '9 − 5 = ?'])] },
  { id: 'w4b', tag: 'TARGET 2 · #7–9', title: L('BACKWARDS', 'AL REVÉS'), qs: [
    solve('r(x) = 4x + 9<br>r(x) = 41. ' + L('Find x.', 'Encuentra x.'), 8, [L('The OUTPUT is 41. Set the rule equal to 41: 4x + 9 = 41.', 'La SALIDA es 41. Iguala la regla a 41: 4x + 9 = 41.'), L('Subtract 9: 4x = 32. Divide by 4.', 'Resta 9: 4x = 32. Divide entre 4.')]),
    solve('q(x) = x ÷ 3 + 7<br>q(x) = 12. ' + L('Find x.', 'Encuentra x.'), 15, [L('x ÷ 3 + 7 = 12. Subtract 7 from both sides.', 'x ÷ 3 + 7 = 12. Resta 7 en los dos lados.'), L('x ÷ 3 = 5. Undo ÷ 3 by multiplying by 3.', 'x ÷ 3 = 5. Deshaz el ÷ 3 multiplicando por 3.')]),
    solve('f(x) = 3x − 1<br>f(x) = 20. ' + L('Find x.', 'Encuentra x.'), 7, [L('3x − 1 = 20. Add 1 to both sides.', '3x − 1 = 20. Suma 1 en los dos lados.'), L('3x = 21. Divide by 3.', '3x = 21. Divide entre 3.')])] },
  { id: 'w4c', tag: 'TARGET 2 · #10–13', title: L('READ THE GRAPH', 'LEE LA GRÁFICA'), img: 't2_h', qs: [
    ev('h(−3)', 2, [L('Go to x = −3 on the x-axis.', 'Ve a x = −3 en el eje x.'), L('Go up or down to the graph. Read the y.', 'Sube o baja hasta la gráfica. Lee la y.')]),
    ev('h(1)', -2, [L('Go to x = 1 on the x-axis.', 'Ve a x = 1 en el eje x.'), L('The graph is BELOW the x-axis there. Read the y.', 'Ahí la gráfica está DEBAJO del eje x. Lee la y.')]),
    ev('h(4)', 4, [L('Go to x = 4 on the x-axis.', 'Ve a x = 4 en el eje x.'), L('Go up to the graph. Read the y.', 'Sube hasta la gráfica. Lee la y.')]),
    ev('h(−5)', -2, [L('Go to x = −5 on the x-axis.', 'Ve a x = −5 en el eje x.'), L('The graph is BELOW the x-axis there. Read the y.', 'Ahí la gráfica está DEBAJO del eje x. Lee la y.')])] },
  { id: 'w4d', tag: 'TARGET 2 · #14–16', title: L('FIND EVERY x', 'ENCUENTRA CADA x'), img: 't2_h', qs: [
    inp(L('Every x where h(x) = 0.', 'Cada x donde h(x) = 0.') + anyOrder, 'x = {0} , {1} , {2}', [-4, 0, 2], [L('The output is 0. Find every place the graph touches the x-axis.', 'La salida es 0. Busca cada lugar donde la gráfica toca el eje x.'), L('There are three places. Read the x of each one.', 'Hay tres lugares. Lee la x de cada uno.')], { sets: 1 }),
    inp(L('h(x) = 4. Find every x.', 'h(x) = 4. Encuentra cada x.') + anyOrder, `x = {0} ${and} {1}`, [-2, 4], [L('Go to the height y = 4.', 'Ve a la altura y = 4.'), L('Find every point on the graph at that height. Read the x’s.', 'Busca cada punto de la gráfica a esa altura. Lee las x.')], { sets: 1 }),
    inp(L('h(x) = −2. Find every x.', 'h(x) = −2. Encuentra cada x.') + anyOrder, `x = {0} ${and} {1}`, [-5, 1], [L('Go to the height y = −2. That is below the x-axis.', 'Ve a la altura y = −2. Está debajo del eje x.'), L('Find every point on the graph at that height. Read the x’s.', 'Busca cada punto de la gráfica a esa altura. Lee las x.')], { sets: 1 })] },
  { id: 'w4e', tag: 'TARGET 2 · #17–19', title: L('READ THE TABLE', 'LEE LA TABLA'), intro: tbl([['x', -3, 0, 3, 6, 9], ['m(x)', 1, 2, 3, 4, 5]]), qs: [
    ev('m(9)', 5, [L('Find 9 in the x row.', 'Busca 9 en la fila de x.'), L('Read the number under it.', 'Lee el número que está debajo.')]),
    ev('m(−3)', 1, [L('Find −3 in the x row.', 'Busca −3 en la fila de x.'), L('Read the number under it.', 'Lee el número que está debajo.')]),
    solve('m(x) = 3', 3, [L('This time 3 is the OUTPUT. Find 3 in the m(x) row.', 'Esta vez 3 es la SALIDA. Busca 3 en la fila de m(x).'), L('Read the x above it.', 'Lee la x que está arriba.')])] },
  { id: 'w4f', tag: 'TARGET 2 · #20–22', title: L('FUNCTION MACHINES', 'MÁQUINAS DE FUNCIONES'), qs: [
    inp(L('input: 7<br>× 2, then − 5', 'entrada: 7<br>× 2, luego − 5'), L('output: {0}', 'salida: {0}'), [9], [L('Do the steps in order.', 'Haz los pasos en orden.'), L('7 × 2 = 14. Then 14 − 5.', '7 × 2 = 14. Luego 14 − 5.')]),
    inp(L('+ 3, then × 4<br>output: 32', '+ 3, luego × 4<br>salida: 32'), L('input: {0}', 'entrada: {0}'), [5], [L('Work BACKWARDS. Undo × 4 first: 32 ÷ 4 = 8.', 'Trabaja AL REVÉS. Primero deshaz el × 4: 32 ÷ 4 = 8.'), L('Now undo + 3.', 'Ahora deshaz el + 3.')]),
    inp(L('input: −4<br>square, then + 1', 'entrada: −4<br>eleva al cuadrado, luego + 1'), L('output: {0}', 'salida: {0}'), [17], [L('(−4)² means (−4)(−4). Same signs make a positive.', '(−4)² quiere decir (−4)(−4). Signos iguales dan positivo.'), '16 + 1 = ?'])] },
  { id: 'w4g', tag: 'TARGET 2 · #23', title: L('PHONE PLAN', 'PLAN DE TELÉFONO'), intro: 'C(m) = 0.5m + 20<br>' + L('The cost in dollars of a phone plan with m minutes.', 'El costo en dólares de un plan de teléfono con m minutos.'), qs: [
    inp(L('Find C(100).', 'Encuentra C(100).'), 'C(100) = {0}', [70], [L('Put 100 in for m.', 'Pon 100 en lugar de m.'), L('0.5(100) = 50. Then add 20.', '0.5(100) = 50. Luego suma 20.')]),
    mc(L('What does C(100) = 70 mean?', '¿Qué quiere decir C(100) = 70?'), [L('100 minutes cost $70', '100 minutos cuestan $70'), L('70 minutes cost $100', '70 minutos cuestan $100'), L('Each minute costs $70', 'Cada minuto cuesta $70'), L('The plan starts at $70', 'El plan empieza en $70')], 0,
      [L('The number inside the ( ) is the INPUT: minutes.', 'El número dentro de ( ) es la ENTRADA: minutos.'), L('The answer is the OUTPUT: dollars.', 'La respuesta es la SALIDA: dólares.')]),
    inp(L('The bill was $45. How many minutes?', 'La cuenta fue de $45. ¿Cuántos minutos?') + '<br>0.5m + 20 = 45', 'm = {0}', [50], [L('Subtract 20 from both sides: 0.5m = 25.', 'Resta 20 en los dos lados: 0.5m = 25.'), L('Divide 25 by 0.5. That is the same as doubling it.', 'Divide 25 entre 0.5. Es lo mismo que el doble.')])] },
  ] },

// ===================== TARGET 3 =====================
{ id: 'w5', name: 'TARGET 3', place: L('Domain and Range Workshop', 'Taller de dominio y rango'), pages: L('pages 9–10', 'páginas 9–10'), boss: { name: L('FROSTY FOREMAN', 'CAPATAZ HELADO'), art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w5a', tag: 'TARGET 3 · #1–3', title: L('IS IT A FUNCTION?', '¿ES UNA FUNCIÓN?'), qs: [
    mc(tbl([['x', 1, 2, 3, 4], ['y', 5, 5, 6, 7]]), [fnYes, NOTFN + L('. y = 5 shows up twice.', '. y = 5 sale dos veces.'), NOTFN + L('. x = 1 has two y’s.', '. x = 1 tiene dos y.')], 0, [fnH1, L('The x’s are 1, 2, 3, 4. None repeat. A repeated y is fine.', 'Las x son 1, 2, 3, 4. Ninguna se repite. Una y repetida está bien.')]),
    mc(tbl([['x', 2, 4, 2, 6], ['y', 1, 3, 8, 5]]), [NOTFN + L('. x = 2 has two y’s: 1 and 8.', '. x = 2 tiene dos y: 1 y 8.'), fnYes, FN + L('. The y’s are all different.', '. Todas las y son diferentes.')], 0, [fnH1, L('Look at the x row. Does any number show up twice?', 'Mira la fila de x. ¿Algún número sale dos veces?')]),
    mc(tbl([['x', -3, 0, 3, 6], ['y', 9, 0, 9, 36]]), [fnYes, NOTFN + L('. y = 9 shows up twice.', '. y = 9 sale dos veces.'), NOTFN + L('. x = 3 has two y’s.', '. x = 3 tiene dos y.')], 0, [fnH1, L('Two different x’s with the same y is fine.', 'Dos x diferentes con la misma y está bien.')])] },
  { id: 'w5b', tag: 'TARGET 3 · #4–5', title: L('LISTS OF POINTS', 'LISTAS DE PUNTOS'), qs: [
    mc('{(1, 2), (2, 4), (3, 6), (1, 8)}', [NOTFN + L('. x = 1 has two y’s: 2 and 8.', '. x = 1 tiene dos y: 2 y 8.'), fnYes, FN + L('. The y’s are all different.', '. Todas las y son diferentes.')], 0, [L('The x is the FIRST number in each point.', 'La x es el PRIMER número de cada punto.'), L('List the x’s: 1, 2, 3, 1. Does one repeat?', 'Escribe las x: 1, 2, 3, 1. ¿Se repite alguna?')]),
    mc('{(−1, 0), (0, 0), (1, 0), (2, 0)}', [fnYes, NOTFN + L('. y = 0 shows up four times.', '. y = 0 sale cuatro veces.'), NOTFN + L('. x = 0 has two y’s.', '. x = 0 tiene dos y.')], 0, [L('The x is the FIRST number in each point.', 'La x es el PRIMER número de cada punto.'), L('The x’s are −1, 0, 1, 2. None repeat. A repeated y is fine.', 'Las x son −1, 0, 1, 2. Ninguna se repite. Una y repetida está bien.')])] },
  { id: 'w5c', tag: 'TARGET 3 · #6–8', title: L('VERTICAL LINE TEST', 'PRUEBA DE LA LÍNEA VERTICAL'), qs: [vlt('t3_6', 1), vlt('t3_7', 1), vlt('t3_8', 1)] },
  { id: 'w5d', tag: 'TARGET 3 · #9–11', title: L('VERTICAL LINE TEST', 'PRUEBA DE LA LÍNEA VERTICAL'), qs: [vlt('t3_9', 0), vlt('t3_10', 0), vlt('t3_11', 0)] },
  { id: 'w5e', tag: 'TARGET 3 · #12–13', title: L('DOMAIN AND RANGE', 'DOMINIO Y RANGO'), qs: [
    ...dr('t3_12', ['−4 ≤ x ≤ 2', '−4 < x < 2', '1 ≤ x ≤ 4', '−2 ≤ x ≤ 4'], ['1 ≤ y ≤ 4', '1 < y < 4', '−4 ≤ y ≤ 2', 'y ≥ 1'],
      L('It starts at x = −4 and ends at x = 2. Closed dots count, so use ≤.', 'Empieza en x = −4 y termina en x = 2. Los puntos cerrados sí cuentan, así que usa ≤.'), L('The lowest point is at y = 1. The highest is at y = 4. Closed dots count.', 'El punto más bajo está en y = 1. El más alto está en y = 4. Los puntos cerrados sí cuentan.')),
    ...dr('t3_13', ['x ≥ −2', 'x > −2', 'x ≤ −2', 'x ≥ 3'], ['y ≤ 3', 'y < 3', 'y ≥ 3', 'y ≤ −2'],
      L('It starts at the closed dot at x = −2. The arrow keeps going right forever.', 'Empieza en el punto cerrado en x = −2. La flecha sigue a la derecha para siempre.'), L('The highest point is the closed dot at y = 3. The arrow keeps going down forever.', 'El punto más alto es el punto cerrado en y = 3. La flecha sigue hacia abajo para siempre.'))] },
  { id: 'w5f', tag: 'TARGET 3 · #14–15', title: L('DOMAIN AND RANGE', 'DOMINIO Y RANGO'), qs: [
    ...dr('t3_14', ['−5 < x < 1', '−5 ≤ x ≤ 1', '−4 < x < 2', 'x > −5'], ['−4 < y < 2', '−4 ≤ y ≤ 2', '−5 < y < 1', 'y < 2'],
      L('It goes from x = −5 to x = 1. Open circles do NOT count, so use <.', 'Va de x = −5 a x = 1. Los círculos abiertos NO cuentan, así que usa <.'), L('It goes from y = −4 up to y = 2. Open circles do NOT count.', 'Va de y = −4 hasta y = 2. Los círculos abiertos NO cuentan.')),
    ...dr('t3_15', [REAL, 'x ≥ −3', '−2 ≤ x ≤ 2', 'x ≥ 0'], ['y ≥ −3', 'y > −3', REAL, 'y ≤ −3'],
      L('Both arrows keep going, left AND right, forever.', 'Las dos flechas siguen, a la izquierda Y a la derecha, para siempre.'), L('The lowest point is at y = −3. The arrows keep going up forever.', 'El punto más bajo está en y = −3. Las flechas siguen hacia arriba para siempre.'))] },
  { id: 'w5g', tag: 'TARGET 3 · #16–17', title: L('DOMAIN AND RANGE', 'DOMINIO Y RANGO'), qs: [
    ...dr('t3_16', ['x > 1', 'x ≥ 1', 'x > −2', 'x < 1'], ['y > −2', 'y ≥ −2', 'y > 1', 'y < −2'],
      L('It starts at the OPEN circle at x = 1. The arrow keeps going right forever.', 'Empieza en el círculo ABIERTO en x = 1. La flecha sigue a la derecha para siempre.'), L('It starts at the OPEN circle at y = −2. The arrow keeps going up forever.', 'Empieza en el círculo ABIERTO en y = −2. La flecha sigue hacia arriba para siempre.')),
    ...dr('t3_17', ['−3 ≤ x ≤ 4', '−3 < x < 4', 'x = 2', REAL], ['y = 2', '−3 ≤ y ≤ 4', 'y ≥ 2', REAL],
      L('It starts at x = −3 and ends at x = 4. Closed dots count.', 'Empieza en x = −3 y termina en x = 4. Los puntos cerrados sí cuentan.'), L('It is FLAT. Every point has the same height.', 'Es HORIZONTAL. Todos los puntos tienen la misma altura.'))] },
  { id: 'w5h', tag: 'TARGET 3 · #18', title: L('BIKE RIDE', 'PASEO EN BICICLETA'), intro: L('Lena rides her bike for 6 hours at 10 miles per hour. The graph shows distance vs. time.', 'Lena anda en bicicleta 6 horas a 10 millas por hora. La gráfica muestra la distancia y el tiempo.'), qs: [
    inp(L('Domain (hours):', 'Dominio (horas):'), '{0} ≤ x ≤ {1}', [0, 6], [L('Domain is the x-values: the HOURS.', 'El dominio son los valores de x: las HORAS.'), L('She starts at 0 hours. When does she stop?', 'Empieza en 0 horas. ¿Cuándo termina?')]),
    inp(L('Range (miles):', 'Rango (millas):'), '{0} ≤ y ≤ {1}', [0, 60], [L('Range is the y-values: the MILES.', 'El rango son los valores de y: las MILLAS.'), L('She starts at 0 miles. How far is 6 hours at 10 miles per hour?', 'Empieza en 0 millas. ¿Qué tan lejos llega en 6 horas a 10 millas por hora?')])] },
  ] },

// ===================== TARGET 4 =====================
{ id: 'w6', name: 'TARGET 4', place: L('Slope Workshop', 'Taller de pendiente'), pages: L('pages 11–12', 'páginas 11–12'), boss: { name: L('RUNAWAY REINDEER', 'RENO FUGITIVO'), art: 'reindeer', shot: 0 }, bonus: [],
  houses: [
  { id: 'w6a', tag: 'TARGET 4 · #1', title: L('4 TYPES OF SLOPE', '4 TIPOS DE PENDIENTE'), img: 't4_1', qs: [
    mc(L('Which line has a NEGATIVE slope?', '¿Qué recta tiene pendiente NEGATIVA?'), ABCD, 0, [L('Read left to right, like a book.', 'Lee de izquierda a derecha, como un libro.'), L('Negative falls from left to right. Going down a hill.', 'La negativa baja de izquierda a derecha. Como bajar una loma.')], { keep: 1 }),
    mc(L('Which line has a POSITIVE slope?', '¿Qué recta tiene pendiente POSITIVA?'), ABCD, 3, [L('Read left to right, like a book.', 'Lee de izquierda a derecha, como un libro.'), L('Positive rises from left to right. Going up a hill.', 'La positiva sube de izquierda a derecha. Como subir una loma.')], { keep: 1 }),
    mc(L('Which line has a slope of ZERO?', '¿Qué recta tiene pendiente CERO?'), ABCD, 1, [L('Zero slope has no rise at all.', 'La pendiente cero no sube nada.'), L('Find the FLAT line.', 'Busca la recta HORIZONTAL.')], { keep: 1 }),
    mc(L('Which line has an UNDEFINED slope?', '¿Qué recta tiene pendiente INDEFINIDA?'), ABCD, 2, [L('Undefined has no run at all.', 'La indefinida no avanza nada.'), L('Find the line that goes straight up and down.', 'Busca la recta VERTICAL.')], { keep: 1 })] },
  { id: 'w6b', tag: 'TARGET 4 · #2–4', title: L('SLOPE FROM AN EQUATION', 'PENDIENTE DE UNA ECUACIÓN'), qs: [
    mc(`y = ${fr(3, 4)}x + 3<br>m = ?`, [fr(3, 4), fr(4, 3), '3', '−' + fr(3, 4)], 0, [slopeFront, L('Not the 3 on the end. That one is b.', 'No es el 3 del final. Ese es b.')]),
    inp('y = −5x + 2', 'm = {0}', [-5], [slopeFront, L('Keep its sign.', 'Conserva su signo.')]),
    inp('y = 7', 'm = {0}', [0], [L('y = 7 is a FLAT line. There is no x in it.', 'y = 7 es una recta HORIZONTAL. No tiene x.'), L('A flat line has no rise. 0 ÷ anything = ?', 'Una recta horizontal no sube. 0 ÷ cualquier número = ?')])] },
  { id: 'w6c', tag: 'TARGET 4 · #5–6', title: L('SLOPE TRIANGLES', 'TRIÁNGULOS DE PENDIENTE'), qs: [slopeG('t4_5', 2, 3), slopeG('t4_6', -3, 1)] },
  { id: 'w6d', tag: 'TARGET 4 · #7–8', title: L('SLOPE TRIANGLES', 'TRIÁNGULOS DE PENDIENTE'), qs: [slopeG('t4_7', 1, 4), slopeG('t4_8', -5, 2)] },
  { id: 'w6e', tag: 'TARGET 4 · #9–11', title: L('SLOPE FROM TWO POINTS', 'PENDIENTE CON DOS PUNTOS'), qs: [two(1, 2, 4, 11), two(-2, 5, 2, -3),
    mc(`(0, −4) ${and} (6, 0)<br>m = ?`, [fr(2, 3), '−' + fr(2, 3), fr(3, 2), '−4'], 0, [twoH1, '(0 − (−4)) ÷ (6 − 0) = 4 ÷ 6' + L('. Simplify the fraction.', '. Simplifica la fracción.')])] },
  { id: 'w6f', tag: 'TARGET 4 · #12–14', title: L('ZERO OR UNDEFINED?', '¿CERO O INDEFINIDA?'), qs: [
    mc(`(3, 7) ${and} (−5, 7)<br>m = ?`, ['0', L('UNDEFINED', 'INDEFINIDA'), '−8', '7'], 0, [L('(7 − 7) ÷ (−5 − 3). What is the top?', '(7 − 7) ÷ (−5 − 3). ¿Cuánto da arriba?'), L('The top is 0. 0 ÷ −8 = ?', 'Arriba da 0. 0 ÷ −8 = ?')], { keep: 1 }),
    two(-3, -8, 1, 4),
    mc(`(2, 5) ${and} (2, −6)<br>m = ?`, ['0', L('UNDEFINED', 'INDEFINIDA'), '−11', '11'], 1, [L('(−6 − 5) ÷ (2 − 2). What is the bottom?', '(−6 − 5) ÷ (2 − 2). ¿Cuánto da abajo?'), L('The bottom is 0. You can’t divide by 0.', 'Abajo da 0. No se puede dividir entre 0.')], { keep: 1 })] },
  { id: 'w6g', tag: 'TARGET 4 · #15–16', title: L('TABLE AND TUTOR', 'TABLA Y TUTOR'), intro: '#15 ' + tbl([['x', 0, 3, 6, 9], ['y', 8, 6, 4, 2]]) + L('#16 A tutor charges y = 25x + 15.<br>x = hours. y = total cost in dollars.', '#16 Un tutor cobra y = 25x + 15.<br>x = horas. y = costo total en dólares.'), qs: [
    mc(L('#15 Find the slope from the table.', '#15 Encuentra la pendiente con la tabla.'), ['−' + fr(2, 3), fr(2, 3), '−' + fr(3, 2), '−2'], 0, [L('Pick two rows. Change in y over change in x.', 'Escoge dos columnas. Cambio en y entre cambio en x.'), L('y goes DOWN 2 each time x goes UP 3.', 'y BAJA 2 cada vez que x SUBE 3.')]),
    inp(L('#16 The tutor.', '#16 El tutor.'), L('slope = {0}', 'pendiente = {0}'), [25], [slopeFront, 'y = 25x + 15.']),
    mc(L('#16 What does the slope mean?', '#16 ¿Qué quiere decir la pendiente?'), [L('$25 for every 1 hour', '$25 por cada hora'), L('$25 to start', '$25 para empezar'), L('25 hours of tutoring', '25 horas de tutoría'), L('$15 for every 1 hour', '$15 por cada hora')], 0,
      [L('The slope is the RATE OF CHANGE.', 'La pendiente es la TASA DE CAMBIO.'), L('How much y changes for every ONE more x.', 'Cuánto cambia y por cada x de más.')]),
    inp(L('#16 The tutor.', '#16 El tutor.'), L('y-intercept = {0}', 'intersección en y = {0}'), [15], [L('The y-intercept is b, the number on the end.', 'La intersección en y es b, el número del final.'), 'y = 25x + 15.']),
    mc(L('#16 What does the y-intercept mean?', '#16 ¿Qué quiere decir la intersección en y?'), [L('A $15 starting fee at 0 hours', 'Una cuota inicial de $15 en 0 horas'), L('$15 for every 1 hour', '$15 por cada hora'), L('15 hours of tutoring', '15 horas de tutoría'), L('A $25 starting fee', 'Una cuota inicial de $25')], 0,
      [L('The y-intercept is the y when x = 0.', 'La intersección en y es la y cuando x = 0.'), L('It is the cost before any hours start.', 'Es el costo antes de empezar las horas.')])] },
  { id: 'w6h', tag: 'TARGET 4 · #17', title: L('TRICYCLE RACE', 'CARRERA DE TRICICLOS'), intro: L('Hannah’s tricycle race.', 'La carrera de triciclos de Hannah.') + tbl([[L('Time (sec)', 'Tiempo (seg)'), 5, 10, 15], [L('Distance (m)', 'Distancia (m)'), 12, 20, 28]]), qs: [
    inp(L('Find the slope. Type it as a decimal.', 'Encuentra la pendiente. Escríbela como decimal.'), L('{0} meters per second', '{0} metros por segundo'), [1.6], [L('Change in distance ÷ change in time.', 'Cambio en distancia ÷ cambio en tiempo.'), '(20 − 12) ÷ (10 − 5) = 8 ÷ 5.']),
    inp(L('Did she get a head start? How far?', '¿Empezó con ventaja? ¿De cuánto?'), L('yes, {0} meters', 'sí, {0} metros'), [4], [L('Go back to 0 seconds. In 5 seconds she rides 1.6 · 5 = 8 meters.', 'Regresa a 0 segundos. En 5 segundos avanza 1.6 · 5 = 8 metros.'), L('She was at 12 meters after 5 seconds. 12 − 8 = ?', 'Estaba en 12 metros a los 5 segundos. 12 − 8 = ?')]),
    mc(L('Which equation is it?', '¿Cuál es la ecuación?'), ['y = 1.6x + 4', 'y = 4x + 1.6', 'y = 1.6x + 12', 'y = 8x + 5'], 0, [L('y = mx + b. The slope is m.', 'y = mx + b. La pendiente es m.'), L('The head start is b.', 'La ventaja es b.')])] },
  ] },

// ===================== TARGET 5 =====================
{ id: 'w7', name: 'TARGET 5', place: L('Equation Builder Workshop', 'Taller de armar ecuaciones'), pages: L('pages 13–14', 'páginas 13–14'), boss: { name: L('ELF INSPECTOR', 'DUENDE INSPECTOR'), art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w7a', tag: 'TARGET 5 · #1–2', title: L('SLOPE AND A POINT', 'PENDIENTE Y UN PUNTO'), qs: [...ptSlope(2, 1, -4, 1), ...ptSlope(-3, 1, 2, 1)] },
  { id: 'w7b', tag: 'TARGET 5 · #3–4', title: L('FRACTION SLOPES', 'PENDIENTES CON FRACCIÓN'), qs: [...ptSlope(1, 2, 6, -1), ...ptSlope(-2, 3, 3, 2)] },
  { id: 'w7c', tag: 'TARGET 5 · #5–6', title: L('FRACTION SLOPES', 'PENDIENTES CON FRACCIÓN'), qs: [...ptSlope(3, 4, -4, -2), ...ptSlope(-1, 5, 10, 3)] },
  { id: 'w7d', tag: 'TARGET 5 · #7–8', title: L('TWO POINTS', 'DOS PUNTOS'), qs: [...twoPts(3, 7, 8, 17), ...twoPts(1, -3, 4, 6)] },
  { id: 'w7e', tag: 'TARGET 5 · #9–10', title: L('TWO POINTS', 'DOS PUNTOS'), qs: [...twoPts(-2, 9, 2, 1), ...twoPts(0, -5, 4, -3)] },
  { id: 'w7f', tag: 'TARGET 5 · #11–12', title: L('TWO POINTS', 'DOS PUNTOS'), qs: [...twoPts(-3, 4, 3, 0), ...twoPts(5, 1, -5, -5)] },
  { id: 'w7g', tag: 'TARGET 5 · #13', title: L('ERROR ANALYSIS', 'ANÁLISIS DE ERRORES'), intro: L('Jordan says the line with slope 3 through (2, 5) is y = 3x + 5.', 'Jordan dice que la recta con pendiente 3 que pasa por (2, 5) es y = 3x + 5.'), qs: [
    mc(L('What mistake did Jordan make?', '¿Qué error cometió Jordan?'), [L('He used the y of the point as b.', 'Usó la y del punto como b.'), L('He used the wrong slope.', 'Usó la pendiente equivocada.'), L('He forgot to write the x.', 'Se le olvidó escribir la x.'), L('He mixed up m and b.', 'Confundió m con b.')], 0,
      [L('Look at the 5 in his equation. Where did it come from?', 'Mira el 5 en su ecuación. ¿De dónde salió?'), L('The y of the point is NOT b, unless the point is on the y-axis.', 'La y del punto NO es b, a menos que el punto esté en el eje y.')]),
    inp(L('Fix it.', 'Corrígelo.') + ' 5 = 3(2) + b', 'b = {0}', [-1], [L('3(2) = 6. So 5 = 6 + b.', '3(2) = 6. Entonces 5 = 6 + b.'), L('Subtract 6 from both sides.', 'Resta 6 en los dos lados.')]),
    mc(L('Write the correct equation.', 'Escribe la ecuación correcta.'), ['y = 3x − 1', 'y = 3x + 5', 'y = 3x + 1', 'y = −x + 3'], 0, [L('y = mx + b with m = 3.', 'y = mx + b con m = 3.'), L('Use the b you just found.', 'Usa la b que acabas de encontrar.')])] },
  ] },

// ===================== TARGET 6 =====================
{ id: 'w8', name: 'TARGET 6', place: L('Transformation Workshop', 'Taller de transformaciones'), pages: L('pages 15–16', 'páginas 15–16'), boss: { name: L('THE BIG BOSS', 'EL GRAN JEFE'), art: 'santa', shot: 3 }, bonus: [],
  houses: [
  { id: 'w8a', tag: 'TARGET 6 · #1', title: L('REFLECT ACROSS THE y-AXIS', 'REFLEJA SOBRE EL EJE y'), qs: move('t6_1', L('Reflect across the y-axis.', 'Refleja sobre el eje y.'), 0, ['P', 'Q', 'R'], [1, 1, 5, 1, 1, 4], [-1, 1, -5, 1, -1, 4], L('A flip left to right changes the sign of x. The y stays.', 'Voltear de izquierda a derecha cambia el signo de x. La y se queda igual.')) },
  { id: 'w8b', tag: 'TARGET 6 · #2', title: L('REFLECT ACROSS THE x-AXIS', 'REFLEJA SOBRE EL EJE x'), qs: move('t6_2', L('Reflect across the x-axis.', 'Refleja sobre el eje x.'), 1, ['J', 'K', 'L'], [-3, 2, -1, 5, 2, 2], [-3, -2, -1, -5, 2, -2], L('A flip up and down changes the sign of y. The x stays.', 'Voltear de arriba a abajo cambia el signo de y. La x se queda igual.')) },
  { id: 'w8c', tag: 'TARGET 6 · #3', title: L('ROTATE 90° CLOCKWISE', 'ROTA 90° EN SENTIDO DEL RELOJ'), qs: move('t6_3', L('Rotate 90° clockwise ↻ about the origin.', 'Rota 90° en el sentido del reloj ↻ alrededor del origen.'), 2, ['A', 'B', 'C'], [1, 1, 4, 1, 1, 3], [1, -1, 1, -4, 3, -1], L('Clockwise: swap the numbers, then make the NEW y negative.', 'En el sentido del reloj: cambia de lugar los números y luego haz negativa la y NUEVA.')) },
  { id: 'w8d', tag: 'TARGET 6 · #4', title: L('ROTATE 90° COUNTER-CLOCKWISE', 'ROTA 90° CONTRA EL RELOJ'), qs: move('t6_4', L('Rotate 90° counter-clockwise ↺ about the origin.', 'Rota 90° en contra del reloj ↺ alrededor del origen.'), 3, ['D', 'E', 'F'], [2, 1, 5, 1, 5, 3], [-1, 2, -1, 5, -3, 5], L('Counter-clockwise: swap the numbers, then make the NEW x negative.', 'En contra del reloj: cambia de lugar los números y luego haz negativa la x NUEVA.')) },
  { id: 'w8e', tag: 'TARGET 6 · #5–6', title: L('FIND THE RULE', 'ENCUENTRA LA REGLA'), qs: [
    inp('#5 &nbsp; A(1, 2) → A′(4, −1)<br>B(3, 2) → B′(6, −1) &nbsp; C(3, 5) → C′(6, 2)', '(x, y) → ( x + {0} , y − {1} )', [3, 3], [L('Compare A to A′. x went from 1 to 4. How much was added?', 'Compara A con A′. x pasó de 1 a 4. ¿Cuánto se sumó?'), L('y went from 2 down to −1. How far down is that?', 'y bajó de 2 a −1. ¿Cuánto bajó?')]),
    mc(L('#5 Name the transformation.', '#5 Nombra la transformación.'), [L('TRANSLATION (slide)', 'TRASLACIÓN (deslizar)'), L('REFLECTION (flip)', 'REFLEXIÓN (voltear)'), L('ROTATION (turn)', 'ROTACIÓN (girar)')], 0, [L('Every point moved the same way: right, then down.', 'Todos los puntos se movieron igual: a la derecha y luego hacia abajo.'), L('Nothing flipped and nothing turned.', 'Nada se volteó y nada giró.')], { keep: 1 }),
    mc('#6 &nbsp; A(2, 1) → A′(−2, 1)<br>B(5, 1) → B′(−5, 1) &nbsp; C(2, 4) → C′(−2, 4)', ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (x − 4, y)', '(x, y) → (−x, −y)'], 0, [L('Every x changed its sign. Every y stayed the same.', 'Todas las x cambiaron de signo. Todas las y se quedaron igual.'), L('Check B too: 5 became −5. That is not “subtract 4”.', 'Revisa B también: 5 se volvió −5. Eso no es “restar 4”.')]),
    mc(L('#6 Name the transformation.', '#6 Nombra la transformación.'), [L('REFLECTION across the y-axis', 'REFLEXIÓN sobre el eje y'), L('REFLECTION across the x-axis', 'REFLEXIÓN sobre el eje x'), L('TRANSLATION (slide)', 'TRASLACIÓN (deslizar)'), L('ROTATION 180°', 'ROTACIÓN de 180°')], 0, [L('Every x changed sign. That is a flip left to right.', 'Todas las x cambiaron de signo. Eso es voltear de izquierda a derecha.'), L('A left-to-right flip goes across the up-and-down axis.', 'Voltear de izquierda a derecha es sobre el eje vertical.')])] },
  { id: 'w8f', tag: 'TARGET 6 · #7–8', title: L('PARALLEL LINES', 'RECTAS PARALELAS'), qs: [
    inp(L('#7 PARALLEL to y = 3x − 4', '#7 PARALELA a y = 3x − 4'), 'm = {0}', [3], [L('PARALLEL lines have the SAME slope.', 'Las rectas PARALELAS tienen la MISMA pendiente.'), L('The slope of y = 3x − 4 is the number in front of x.', 'La pendiente de y = 3x − 4 es el número delante de x.')]),
    mc(L('#7 PARALLEL to y = 3x − 4 through (0, 7)', '#7 PARALELA a y = 3x − 4, pasa por (0, 7)'), eqChoices(3, 1, 7), 0, [L('The point (0, 7) is ON the y-axis. So b = 7.', 'El punto (0, 7) está EN el eje y. Entonces b = 7.'), L('y = mx + b with m = 3.', 'y = mx + b con m = 3.')]),
    inp(L('#8 PARALLEL to y = −2x + 1', '#8 PARALELA a y = −2x + 1'), 'm = {0}', [-2], [L('PARALLEL lines have the SAME slope.', 'Las rectas PARALELAS tienen la MISMA pendiente.'), L('The slope of y = −2x + 1 is the number in front of x.', 'La pendiente de y = −2x + 1 es el número delante de x.')]),
    inp(L('#8 through (3, 4):', '#8 pasa por (3, 4):') + ' &nbsp; 4 = −2(3) + b', 'b = {0}', [10], [L('−2(3) = −6. So 4 = −6 + b.', '−2(3) = −6. Entonces 4 = −6 + b.'), L('Add 6 to both sides.', 'Suma 6 en los dos lados.')]),
    mc(L('#8 Write the equation.', '#8 Escribe la ecuación.'), eqChoices(-2, 1, 10), 0, [ymxb, L('m = −2 and b = 10.', 'm = −2 y b = 10.')])] },
  { id: 'w8g', tag: 'TARGET 6 · #9–10', title: L('PERPENDICULAR LINES', 'RECTAS PERPENDICULARES'), qs: [
    mc(L('#9 PERPENDICULAR to', '#9 PERPENDICULAR a') + ` y = ${fr(2, 3)}x − 4<br>m = ?`, slopes(-3, 2), 0, [L('PERPENDICULAR: flip the fraction AND change the sign.', 'PERPENDICULAR: voltea la fracción Y cambia el signo.'), L('Two-thirds flipped is three-halves. Now make it negative.', 'Dos tercios volteado es tres medios. Ahora hazlo negativo.')]),
    inp(L('#9 through (4, 6):', '#9 pasa por (4, 6):') + ` &nbsp; 6 = −${fr(3, 2)}(4) + b`, 'b = {0}', [12], [L('Three-halves of 4 is 6. With the minus sign it is −6.', 'Tres medios de 4 es 6. Con el signo menos es −6.'), L('6 = −6 + b. Add 6 to both sides.', '6 = −6 + b. Suma 6 en los dos lados.')]),
    mc(L('#9 Write the equation.', '#9 Escribe la ecuación.'), eqChoices(-3, 2, 12), 0, [ymxb, L('The slope is negative three-halves. b = 12.', 'La pendiente es menos tres medios. b = 12.')]),
    inp(L('#10 PERPENDICULAR to', '#10 PERPENDICULAR a') + ` y = ${fr(1, 2)}x + 3`, 'm = {0}', [-2], [L('Flip the fraction AND change the sign.', 'Voltea la fracción Y cambia el signo.'), L('One-half flipped is 2. Now make it negative.', 'Un medio volteado es 2. Ahora hazlo negativo.')]),
    inp(L('#10 through (2, −1):', '#10 pasa por (2, −1):') + ' &nbsp; −1 = −2(2) + b', 'b = {0}', [3], [L('−2(2) = −4. So −1 = −4 + b.', '−2(2) = −4. Entonces −1 = −4 + b.'), L('Add 4 to both sides.', 'Suma 4 en los dos lados.')]),
    mc(L('#10 Write the equation.', '#10 Escribe la ecuación.'), eqChoices(-2, 1, 3), 0, [ymxb, L('m = −2 and b = 3.', 'm = −2 y b = 3.')])] },
  ] },

// ===================== TARGET 7 =====================
{ id: 'w9', name: 'TARGET 7', place: L('Scatterplot Workshop', 'Taller de diagramas de dispersión'), pages: L('pages 17–18', 'páginas 17–18'), boss: { name: L('BLIZZARD BOUNCER', 'GUARDIA VENTISCA'), art: 'snowman', shot: 6 }, bonus: [],
  houses: [
  { id: 'w9a', tag: 'TARGET 7 · #1–2', title: L('PICK THE r', 'ESCOGE LA r'), qs: [...scat('t7_1', 1), ...scat('t7_2', 4)] },
  { id: 'w9b', tag: 'TARGET 7 · #3–5', title: L('PICK THE r', 'ESCOGE LA r'), qs: [...scat('t7_3', 3), ...scat('t7_4', 2), ...scat('t7_5', 0)] },
  { id: 'w9c', tag: 'TARGET 7 · #6', title: L('JUST THE NUMBER', 'SOLO EL NÚMERO'), qs: [
    mc(L('A scatterplot has r = −0.92.', 'Un diagrama de dispersión tiene r = −0.92.'), [L('STRONG and NEGATIVE', 'FUERTE y NEGATIVA'), L('STRONG and POSITIVE', 'FUERTE y POSITIVA'), L('WEAK and NEGATIVE', 'DÉBIL y NEGATIVA'), L('MODERATE and NEGATIVE', 'MODERADA y NEGATIVA')], 0, [L('The sign of r is the direction.', 'El signo de r es la dirección.'), L('0.92 is between 0.7 and 1.', '0.92 está entre 0.7 y 1.')]),
    mc(L('Another one has r = 0.2.', 'Otro tiene r = 0.2.'), [L('WEAK and POSITIVE', 'DÉBIL y POSITIVA'), L('WEAK and NEGATIVE', 'DÉBIL y NEGATIVA'), L('STRONG and POSITIVE', 'FUERTE y POSITIVA'), L('MODERATE and POSITIVE', 'MODERADA y POSITIVA')], 0, [L('The sign of r is the direction. No minus sign means positive.', 'El signo de r es la dirección. Sin signo menos es positiva.'), L('0.2 is between 0 and 0.3.', '0.2 está entre 0 y 0.3.')])] },
  { id: 'w9d', tag: 'TARGET 7 · #7', title: L('CALORIES', 'CALORÍAS'), intro: L('Hours exercised vs. calories burned.', 'Horas de ejercicio y calorías quemadas.') + '<br>LSRL: y = 82x + 178' + tbl([[L('Hours', 'Horas'), 1, 2, 3, 4, 6, 7, 8, 9], [L('Calories', 'Calorías'), 260, 350, 420, 520, 650, 760, 820, 920]]), wide: 1, qs: [
    inp(L('a) Predict the calories burned for 5 hours.', 'a) Predice las calorías quemadas en 5 horas.'), '82(5) + 178 = {0}', [588], [L('Put 5 in for x. 82 · 5 = 410.', 'Pon 5 en lugar de x. 82 · 5 = 410.'), '410 + 178 = ?']),
    inp(L('b) Predict the calories for 4 hours.', 'b) Predice las calorías para 4 horas.'), L('predicted = {0}', 'predicción = {0}'), [506], [L('Put 4 in for x. 82 · 4 = 328.', 'Pon 4 en lugar de x. 82 · 4 = 328.'), '328 + 178 = ?']),
    inp(L('b) Now find the residual for 4 hours.', 'b) Ahora encuentra el residuo para 4 horas.'), L('actual − predicted = {0}', 'real − predicción = {0}'), [14], [L('The table says the ACTUAL for 4 hours is 520.', 'La tabla dice que el valor REAL para 4 horas es 520.'), '520 − 506 = ?']),
    mc(L('c) Is the 4-hour dot above or below the line?', 'c) ¿El punto de 4 horas está arriba o abajo de la recta?'), [L('ABOVE the line', 'ARRIBA de la recta'), L('BELOW the line', 'ABAJO de la recta'), L('ON the line', 'SOBRE la recta')], 0, [L('Look at the sign of the residual.', 'Mira el signo del residuo.'), L('A positive residual means the real dot is higher than predicted.', 'Un residuo positivo quiere decir que el punto real está más alto que la predicción.')], { keep: 1 }),
    mc(L('d) What does the slope 82 mean?<br>For every 1 more hour, we predict...', 'd) ¿Qué quiere decir la pendiente 82?<br>Por cada hora más, predecimos...'), [L('82 more calories burned', '82 calorías más quemadas'), L('178 more calories burned', '178 calorías más quemadas'), L('82 more hours', '82 horas más'), L('1 more calorie burned', '1 caloría más quemada')], 0, [L('The slope is how much y changes for ONE more x.', 'La pendiente es cuánto cambia y por cada x de más.'), L('y is calories. x is hours.', 'y son las calorías. x son las horas.')])] },
  { id: 'w9e', tag: 'TARGET 7 · #8–9', title: L('STUDY TIME', 'TIEMPO DE ESTUDIO'), intro: L('Hours studied vs. final grade.', 'Horas de estudio y calificación final.') + '<br>LSRL: y = 4.5x + 55', qs: [
    inp(L('a) Predict the grade for 4 hours of studying.', 'a) Predice la calificación con 4 horas de estudio.'), L('predicted grade = {0}', 'calificación predicha = {0}'), [73], [L('Put 4 in for x. 4.5 · 4 = 18.', 'Pon 4 en lugar de x. 4.5 · 4 = 18.'), '18 + 55 = ?']),
    inp(L('b) A student studied 5 hours. Predict the grade.', 'b) Un estudiante estudió 5 horas. Predice la calificación.'), L('predicted = {0}', 'predicción = {0}'), [77.5], [L('Put 5 in for x. 4.5 · 5 = 22.5.', 'Pon 5 en lugar de x. 4.5 · 5 = 22.5.'), '22.5 + 55 = ?']),
    inp(L('b) That student got an 82. Find the residual.', 'b) Ese estudiante sacó 82. Encuentra el residuo.'), L('residual = {0}', 'residuo = {0}'), [4.5], [L('Residual = actual − predicted.', 'Residuo = real − predicción.'), '82 − 77.5 = ?']),
    mc(L('c) What does the y-intercept 55 mean?', 'c) ¿Qué quiere decir la intersección en y, 55?'), [L('A student who studies 0 hours is predicted to get a 55', 'Se predice que un estudiante que estudia 0 horas saca 55'), L('Each hour of studying adds 55 points', 'Cada hora de estudio suma 55 puntos'), L('A student who studies 55 hours gets a 0', 'Un estudiante que estudia 55 horas saca 0'), L('The highest grade is 55', 'La calificación más alta es 55')], 0, [L('The y-intercept is the predicted y when x = 0.', 'La intersección en y es la y predicha cuando x = 0.'), L('x is hours studied. y is the grade.', 'x son las horas de estudio. y es la calificación.')]),
    mc(L('d) Would you trust this line for 30 hours of studying?', 'd) ¿Confiarías en esta recta para 30 horas de estudio?'), [L('NO. 30 hours is far outside the data.', 'NO. 30 horas está muy lejos de los datos.'), L('YES. The line works for any number.', 'SÍ. La recta sirve para cualquier número.'), L('YES. It predicts a grade of 100.', 'SÍ. Predice una calificación de 100.'), L('NO. The slope is too small.', 'NO. La pendiente es muy pequeña.')], 0, [L('Put 30 in: 4.5(30) + 55 = 190.', 'Pon 30: 4.5(30) + 55 = 190.'), L('Can a grade be 190?', '¿Una calificación puede ser 190?')]),
    inp(L('#9 &nbsp; r = 0.6, so r² = 0.36.', '#9 &nbsp; r = 0.6, entonces r² = 0.36.'), L('{0} % of the change in grades comes from study time', '{0} % del cambio en las calificaciones viene del tiempo de estudio'), [36], [L('r² tells you the percent.', 'r² te dice el porcentaje.'), L('Write 0.36 as a percent. Move the decimal 2 places.', 'Escribe 0.36 como porcentaje. Mueve el punto decimal 2 lugares.')])] },
  ] },

// ===================== TARGET 8 =====================
{ id: 'w10', name: 'TARGET 8', place: L('Data Workshop', 'Taller de datos'), pages: L('pages 19–20', 'páginas 19–20'), boss: { name: L('CAPTAIN JINGLE', 'CAPITÁN CASCABEL'), art: 'elf', shot: 2 }, bonus: [],
  houses: [
  { id: 'w10a', tag: 'TARGET 8 · #1', title: L('CENTER AND SPREAD', 'CENTRO Y DISPERSIÓN'), intro: L('Data set:', 'Datos:') + '<br>9, 22, 7, 15, 26, 12, 19, 5, 17, 23, 11', qs: [
    inp(L('Find the range.', 'Encuentra el rango.'), L('range = {0}', 'rango = {0}'), [21], [L('Put them in order first: ', 'Primero ponlos en orden: ') + '5, 7, 9, 11, 12, 15, 17, 19, 22, 23, 26.', rangeH]),
    mc(L('Find the mean.', 'Encuentra la media (el promedio).'), [L('about 15.1', 'cerca de 15.1'), L('about 16.6', 'cerca de 16.6'), '15', L('about 13.8', 'cerca de 13.8')], 0, [L('Add them all up: 166. Count them: 11 numbers.', 'Súmalos todos: 166. Cuéntalos: 11 números.'), '166 ÷ 11 ≈ ?']),
    inp(L('Find the median.', 'Encuentra la mediana.'), L('median = {0}', 'mediana = {0}'), [15], [medH, L('There are 11 numbers, so it is the 6th one: ', 'Hay 11 números, así que es el número 6: ') + '5, 7, 9, 11, 12, __']),
    inp(L('Find the quartiles.', 'Encuentra los cuartiles.'), 'Q1 = {0} &nbsp; Q3 = {1}', [9, 22], [L('Leave the median out. Lower half: 5, 7, 9, 11, 12. Upper half: 17, 19, 22, 23, 26.', 'No incluyas la mediana. Mitad de abajo: 5, 7, 9, 11, 12. Mitad de arriba: 17, 19, 22, 23, 26.'), L('Q1 is the middle of the lower half. Q3 is the middle of the upper half.', 'Q1 es el número de en medio de la mitad de abajo. Q3 es el de en medio de la mitad de arriba.')]),
    inp(L('Find the IQR.', 'Encuentra el IQR.'), 'IQR = {0}', [13], [iqrH, '22 − 9 = ?'])] },
  { id: 'w10b', tag: 'TARGET 8 · #2', title: L('CENTER AND SPREAD', 'CENTRO Y DISPERSIÓN'), intro: L('Data set:', 'Datos:') + '<br>14, 8, 20, 11, 8, 17, 23, 11, 8', qs: [
    inp(L('Find the range.', 'Encuentra el rango.'), L('range = {0}', 'rango = {0}'), [15], [L('Put them in order first: ', 'Primero ponlos en orden: ') + '8, 8, 8, 11, 11, 14, 17, 20, 23.', rangeH]),
    mc(L('Find the mean.', 'Encuentra la media (el promedio).'), [L('about 13.3', 'cerca de 13.3'), L('about 15', 'cerca de 15'), '11', L('about 12', 'cerca de 12')], 0, [L('Add them all up: 120. Count them: 9 numbers.', 'Súmalos todos: 120. Cuéntalos: 9 números.'), '120 ÷ 9 ≈ ?']),
    inp(L('Find the mode.', 'Encuentra la moda.'), L('mode = {0}', 'moda = {0}'), [8], [L('The mode is the number that shows up the MOST.', 'La moda es el número que sale MÁS veces.'), L('Which number is in the list three times?', '¿Qué número está tres veces en la lista?')]),
    inp(L('Find the median.', 'Encuentra la mediana.'), L('median = {0}', 'mediana = {0}'), [11], [medH, L('There are 9 numbers, so it is the 5th one: ', 'Hay 9 números, así que es el número 5: ') + '8, 8, 8, 11, __']),
    inp(L('Find the quartiles.', 'Encuentra los cuartiles.'), 'Q1 = {0} &nbsp; Q3 = {1}', [8, 18.5], [L('Leave the median out. Lower half: 8, 8, 8, 11. Upper half: 14, 17, 20, 23.', 'No incluyas la mediana. Mitad de abajo: 8, 8, 8, 11. Mitad de arriba: 14, 17, 20, 23.'), L('Each half has TWO middle numbers. Add them and divide by 2.', 'Cada mitad tiene DOS números de en medio. Súmalos y divide entre 2.')]),
    inp(L('Find the IQR.', 'Encuentra el IQR.'), 'IQR = {0}', [10.5], [iqrH, '18.5 − 8 = ?'])] },
  { id: 'w10c', tag: 'TARGET 8 · #3', title: L('HISTOGRAM', 'HISTOGRAMA'), intro: L('Books read by 25 students:', 'Libros leídos por 25 estudiantes:') + '<br>12, 25, 8, 31, 19, 22, 14, 27, 35, 9, 17, 23, 29, 11, 20, 33, 16, 24, 6, 28, 21, 15, 38, 26, 18', wide: 1, qs: [
    inp(L('Find the minimum and the maximum.', 'Encuentra el mínimo y el máximo.'), 'Min: {0} &nbsp; Max: {1}', [6, 38], [L('The minimum is the smallest number.', 'El mínimo es el número más pequeño.'), L('The maximum is the biggest number.', 'El máximo es el número más grande.')]),
    inp(L('Tally each number. Type each frequency.', 'Cuenta cada número con marcas. Escribe cada frecuencia.'), '0–9: {0} &nbsp; 10–19: {1}<br>20–29: {2} &nbsp; 30–39: {3}', [3, 8, 10, 4], [L('Tally each number into its interval. Cross them off as you go.', 'Pon cada número en su intervalo. Táchalos uno por uno.'), L('The four counts must add up to 25.', 'Las cuatro cuentas deben sumar 25.')]),
    mc(L('How do you draw the bars?', '¿Cómo dibujas las barras?'), [L('The bars TOUCH. The height is the frequency.', 'Las barras SE TOCAN. La altura es la frecuencia.'), L('Leave a gap between the bars.', 'Deja un espacio entre las barras.'), L('Every bar is the same height.', 'Todas las barras tienen la misma altura.')], 0, [L('Look at step 4 on your paper.', 'Mira el paso 4 en tu hoja.'), L('A histogram is not a bar graph. No gaps.', 'Un histograma no es una gráfica de barras. Sin espacios.')])] },
  { id: 'w10d', tag: 'TARGET 8 · #4', title: L('TWO BOX PLOTS', 'DOS DIAGRAMAS DE CAJA'), img: 't8_4', wide: 1, intro: L('Two classes recorded minutes of reading per night.', 'Dos clases anotaron los minutos de lectura por noche.'), qs: [
    inp(L('a) Find each median.', 'a) Encuentra cada mediana.'), 'A = {0} &nbsp; B = {1}', [30, 30], [L('The median is the line INSIDE the box.', 'La mediana es la línea DENTRO de la caja.'), L('Read the number under each line.', 'Lee el número debajo de cada línea.')]),
    inp(L('b) Find each IQR.', 'b) Encuentra cada IQR.'), 'A = {0} &nbsp; B = {1}', [20, 10], [L('IQR is the width of the box: Q3 − Q1.', 'El IQR es el ancho de la caja: Q3 − Q1.'), L('Read the left edge and the right edge of each box. Subtract.', 'Lee el lado izquierdo y el lado derecho de cada caja. Resta.')]),
    inp(L('c) Find each range.', 'c) Encuentra cada rango.'), 'A = {0} &nbsp; B = {1}', [45, 35], [L('Range = max − min.', 'Rango = máximo − mínimo.'), L('Read the two ends of the whiskers. Subtract.', 'Lee las dos puntas de los bigotes. Resta.')]),
    mc(L('d) Which class is more consistent?', 'd) ¿Qué clase es más constante?'), [L('CLASS A', 'CLASE A'), L('CLASS B', 'CLASE B')], 1, [L('Consistent means the data is close together.', 'Constante quiere decir que los datos están cerca unos de otros.'), L('A small box and a small range means close together.', 'Una caja pequeña y un rango pequeño quieren decir datos cercanos.')], { keep: 1 }),
    inp(L('e) What percent of Class A read over 40 minutes?', 'e) ¿Qué porcentaje de la Clase A leyó más de 40 minutos?'), '{0} %', [25], [L('40 is the right edge of the Class A box. That is Q3.', '40 es el lado derecho de la caja de la Clase A. Eso es Q3.'), L('Each part of a box plot holds 25% of the data. Only the right whisker is over 40.', 'Cada parte del diagrama de caja tiene 25% de los datos. Solo el bigote derecho pasa de 40.')])] },
  ] },
];
}
let STOPS = buildStops(false);
if (typeof module !== 'undefined') module.exports = { STOPS, buildStops };
