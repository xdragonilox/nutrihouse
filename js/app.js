const $ = (s) => document.querySelector(s),
  E = (t, c, h) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    return e;
  };
const S = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(t._t);
  t._t = setTimeout(() => (t.style.display = 'none'), 4000);
}
function tabs(box, items, cb, first = 0) {
  box.innerHTML = '';
  items.forEach((x, i) => {
    const b = E('button', 'tab', x);
    b.setAttribute('aria-pressed', i === first);
    b.onclick = () => {
      [...box.children].forEach((c) => c.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      cb(x, i);
    };
    box.appendChild(b);
  });
}

/* Información nutricional */
const N = [
  [
    [
      'Carbohidratos',
      'Son la principal fuente de energía. Prefiere los integrales: quinua, avena, camote, menestras.',
    ],
    [
      'Proteínas',
      'Construyen y reparan tejidos. Pescado, huevo, pollo, lentejas, frejoles y lácteos.',
    ],
    [
      'Grasas',
      'Necesarias para hormonas y vitaminas. Elige palta, frutos secos, aceite de oliva y pescado azul.',
    ],
  ],
  [
    ['Vitamina C', 'Defensas y absorción de hierro. Naranja, camu camu, kiwi, ají.'],
    ['Vitamina A', 'Vista y piel. Zanahoria, zapallo, camote, hígado.'],
    [
      'Hierro y calcio',
      'Hierro: sangrecita, lentejas, carnes. Calcio: lácteos, ajonjolí, hojas verdes.',
    ],
  ],
  [
    ['Frutas', 'Aportan fibra, vitaminas y antioxidantes. Come variedad de colores cada día.'],
    ['Verduras', 'Saciedad con pocas calorías. Apunta a que ocupen la mitad de tu plato.'],
    ['Consejo', 'Mejor la fruta entera que en jugo: conserva la fibra.'],
  ],
  [
    ['Granos andinos', 'Quinua, kiwicha y cañihua: proteína y fibra.'],
    ['Menestras', 'Lentejas, pallares, frejoles: económicas y saciantes.'],
    ['Pescados', 'Bonito, jurel y caballa aportan omega 3.'],
  ],
];
function showN(i) {
  const b = $('#ninfo');
  if (!b) return;
  b.innerHTML = '';
  N[i].forEach(([t, d]) => {
    const c = E('div', 'card', '<h3></h3><p style="margin:0"></p>');
    c.children[0].textContent = t;
    c.children[1].textContent = d;
    b.appendChild(c);
  });
}
document.querySelectorAll('[data-t]').forEach(
  (b, i) =>
    (b.onclick = () => {
      document.querySelectorAll('[data-t]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      showN(i);
    }),
);
showN(0);

/* Alimentos */
const F = [
  ['Quinua cocida', 120, 4.4, 21, 1.9],
  ['Arroz blanco cocido', 130, 2.7, 28, 0.3],
  ['Camote cocido', 86, 1.6, 20, 0.1],
  ['Papa cocida', 87, 1.9, 20, 0.1],
  ['Lentejas cocidas', 116, 9, 20, 0.4],
  ['Frejol canario cocido', 120, 8, 21, 0.5],
  ['Pechuga de pollo cocida', 165, 31, 0, 3.6],
  ['Pescado blanco cocido', 120, 22, 0, 3],
  ['Huevo', 143, 13, 1.1, 9.5],
  ['Palta', 160, 2, 9, 15],
  ['Brócoli', 34, 2.8, 7, 0.4],
  ['Zanahoria', 41, 0.9, 10, 0.2],
  ['Plátano', 89, 1.1, 23, 0.3],
  ['Manzana', 52, 0.3, 14, 0.2],
  ['Naranja', 47, 0.9, 12, 0.1],
  ['Leche descremada', 35, 3.4, 5, 0.1],
  ['Maní', 567, 26, 16, 49],
];
function foods() {
  const q = $('#fq').value.toLowerCase().trim(),
    g = (+$('#fg').value || 100) / 100,
    tb = $('#ft');
  tb.innerHTML = '';
  const r = F.filter((f) => f[0].toLowerCase().includes(q));
  if (!r.length) {
    tb.innerHTML =
      '<tr><td colspan="5">No encontramos ese alimento. Prueba con otra palabra.</td></tr>';
    return;
  }
  r.forEach((f) => {
    const tr = E('tr');
    [
      f[0],
      Math.round(f[1] * g),
      (f[2] * g).toFixed(1) + ' g',
      (f[3] * g).toFixed(1) + ' g',
      (f[4] * g).toFixed(1) + ' g',
    ].forEach((v) => {
      const td = E('td');
      td.textContent = v;
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
}
$('#fq').oninput = foods;
$('#fg').oninput = foods;
foods();

/* Recetas */
const R = [
  [
    'Quinua con verduras salteadas',
    'Almuerzo',
    ['quinua', 'zanahoria', 'brócoli', 'cebolla', 'ajo'],
    'Cocina 1 taza de quinua. Saltea en poco aceite cebolla, ajo, zanahoria y brócoli por 5 minutos. Mezcla y sazona con sal, pimienta y limón.',
  ],
  [
    'Ceviche de pescado con camote',
    'Almuerzo',
    ['pescado', 'limón', 'cebolla', 'camote', 'ají'],
    'Corta 200 g de pescado en cubos, mezcla con jugo de 5 limones, cebolla en pluma, ají y sal. Sirve al momento con camote sancochado.',
  ],
  [
    'Tortilla de claras y espinaca',
    'Desayuno',
    ['huevo', 'espinaca', 'tomate', 'pan integral'],
    'Bate 2 huevos y 2 claras con espinaca picada. Cocina en sartén antiadherente por ambos lados. Acompaña con tomate y pan integral.',
  ],
  [
    'Avena con manzana y canela',
    'Desayuno',
    ['avena', 'manzana', 'canela', 'leche'],
    'Hierve 4 cucharadas de avena con leche y canela por 8 minutos. Agrega manzana en cubos al servir.',
  ],
  [
    'Sopa de lentejas y verduras',
    'Cena',
    ['lentejas', 'zapallo', 'zanahoria', 'cebolla', 'apio'],
    'Sofríe cebolla, ajo y apio. Añade lentejas remojadas, zapallo, zanahoria y agua. Cocina 35 minutos.',
  ],
  [
    'Pollo al horno con ensalada',
    'Cena',
    ['pollo', 'limón', 'ajo', 'lechuga', 'tomate', 'pepino'],
    'Marina la pechuga con limón, ajo y orégano. Hornea 25 minutos a 180 °C. Sirve con lechuga, tomate y pepino.',
  ],
  [
    'Batido de plátano y avena',
    'Snack',
    ['plátano', 'avena', 'leche', 'canela'],
    'Licúa 1 plátano, 2 cucharadas de avena, 1 taza de leche y canela.',
  ],
  [
    'Palta rellena de atún',
    'Snack',
    ['palta', 'atún', 'limón', 'tomate'],
    'Mezcla atún con limón y tomate picado. Rellena media palta y sirve.',
  ],
];
let rt = 'Todas';
function recipes() {
  const q = $('#ri').value.toLowerCase().trim(),
    b = $('#rl');
  b.innerHTML = '';
  const r = R.filter(
    (x) => (rt === 'Todas' || x[1] === rt) && (!q || x[2].some((i) => i.includes(q))),
  );
  if (!r.length) {
    b.innerHTML = '<p>No hay recetas con ese filtro. Prueba otro ingrediente o tipo de comida.</p>';
    return;
  }
  r.forEach((x) => {
    const d = E(
      'details',
      '',
      `<summary></summary><p style="margin:10px 0 4px"><span class="tag"></span></p><strong>Ingredientes</strong><ul class="l"></ul><strong>Preparación</strong><p></p>`,
    );
    d.querySelector('summary').textContent = x[0];
    d.querySelector('.tag').textContent = x[1];
    x[2].forEach((i) => {
      const li = E('li');
      li.textContent = i;
      d.querySelector('ul').appendChild(li);
    });
    d.querySelector('p:last-child').textContent = x[3];
    b.appendChild(d);
  });
}
tabs($('#rt'), ['Todas', 'Desayuno', 'Almuerzo', 'Cena', 'Snack'], (x) => {
  rt = x;
  recipes();
});
$('#ri').oninput = recipes;
recipes();

/* Calculadoras */
function imc() {
  const p = +$('#p1').value,
    a = +$('#a1').value / 100,
    r = $('#r1');
  if (!(p > 0 && a > 0)) {
    r.textContent = 'Ingresa tu peso y talla.';
    return;
  }
  const v = p / (a * a),
    c = v < 18.5 ? 'Bajo peso' : v < 25 ? 'Peso normal' : v < 30 ? 'Sobrepeso' : 'Obesidad';
  r.innerHTML = `<div class="big">${v.toFixed(1)}</div><strong>${c}</strong><br><span style="font-size:.85rem;color:var(--mu)">Peso saludable para tu talla: ${(18.5 * a * a).toFixed(0)} a ${(24.9 * a * a).toFixed(0)} kg</span>`;
}
function cal() {
  const p = +$('#p2').value,
    a = +$('#a2').value,
    e = +$('#ed').value,
    r = $('#r2');
  if (!(p > 0 && a > 0 && e > 0)) {
    r.textContent = 'Completa todos los datos.';
    return;
  }
  const tmb = 10 * p + 6.25 * a - 5 * e + ($('#sx').value === 'h' ? 5 : -161),
    k = Math.round(tmb * $('#ac').value * (1 + +$('#ob').value)),
    pr = Math.round(p * (+$('#ob').value > 0 ? 1.8 : 1.5)),
    gr = Math.round((k * 0.27) / 9),
    ch = Math.max(0, Math.round((k - pr * 4 - gr * 9) / 4));
  const t = pr * 4 + gr * 9 + ch * 4;
  r.innerHTML = `<div class="big">${k} kcal/día</div><div class="bar" aria-hidden="true"><span style="width:${((pr * 4) / t) * 100}%;background:#DC0B54"></span><span style="width:${((ch * 4) / t) * 100}%;background:#82B72F"></span><span style="width:${((gr * 9) / t) * 100}%;background:#F2B233"></span></div>Proteínas <strong>${pr} g</strong> · Carbohidratos <strong>${ch} g</strong> · Grasas <strong>${gr} g</strong><br><span style="font-size:.8rem;color:var(--mu)">Fórmula de Mifflin-St Jeor. Es una estimación.</span>`;
}
['p1', 'a1'].forEach((i) => ($('#' + i).oninput = imc));
['sx', 'ed', 'p2', 'a2', 'ac', 'ob'].forEach((i) => ($('#' + i).oninput = cal));

/* Plan */
const G = {
  'Bajar peso':
    'Porciones moderadas de carbohidratos, mitad del plato de verduras, proteína magra en cada comida y cenas ligeras.',
  Mantener:
    'Plato equilibrado: mitad verduras, un cuarto proteína y un cuarto carbohidrato. Mantén horarios regulares.',
  'Ganar masa':
    'Suma una colación de proteína y carbohidrato, aumenta porciones de granos y menestras y reparte la proteína en 4 comidas.',
};
const D = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  B = [
    'Avena con manzana y canela',
    'Tortilla de espinaca con pan integral',
    'Quinua con leche y plátano',
    'Pan integral con palta y huevo',
    'Yogur natural con papaya y linaza',
    'Batido de plátano y avena + huevo',
    'Tamal ligero con ensalada de fruta',
  ],
  L = [
    'Quinua con verduras salteadas y pollo',
    'Ceviche de pescado con camote y choclo',
    'Lentejas con arroz integral y ensalada',
    'Pescado al horno con papa y ensalada',
    'Saltado de pollo con verduras y poco arroz',
    'Estofado de pollo con quinua y ensalada',
    'Sopa de verduras con pescado y camote',
  ],
  C = [
    'Sopa de lentejas con verduras',
    'Pollo al horno con ensalada',
    'Tortilla de verduras con tomate',
    'Crema de zapallo con huevo',
    'Pescado a la plancha con brócoli',
    'Ensalada de atún y palta',
    'Caldo de gallina ligero con verduras',
  ];
function plan(g) {
  $('#gnote').textContent = G[g];
  const tb = $('#pt');
  tb.innerHTML = '';
  D.forEach((d, i) => {
    const tr = E('tr');
    [d, B[i], L[i], C[i]].forEach((v, j) => {
      const td = E(j ? 'td' : 'th');
      td.textContent = v;
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
}
tabs($('#gt'), Object.keys(G), plan);
plan('Bajar peso');

/* Seguimiento */
let W = S.get('nh_w', []);
const P = S.get('nh_p', {});
$('#pn').value = P.n || '';
$('#pm').value = P.m || '';
function pg() {
  const b = $('#pg');
  if (!W.length) {
    b.innerHTML =
      '<p style="color:var(--mu);margin-top:12px">Aún no hay registros. Guarda tu primer peso.</p>';
    return;
  }
  const w = W.map((x) => x.v),
    mn = Math.min(...w) - 1,
    mx = Math.max(...w) + 1,
    pts = W.map(
      (x, i) =>
        `${W.length > 1 ? (i / (W.length - 1)) * 280 + 10 : 150},${70 - ((x.v - mn) / (mx - mn)) * 60}`,
    ).join(' ');
  const first = W[0].v,
    last = W[W.length - 1].v,
    d = (last - first).toFixed(1);
  b.innerHTML = `<svg viewBox="0 0 300 80" style="width:100%;margin-top:12px" role="img" aria-label="Evolución del peso"><polyline points="${pts}" fill="none" stroke="#DC0B54" stroke-width="2.5"/></svg><p style="margin:0;font-size:.9rem"></p>`;
  b.querySelector('p').textContent =
    `Último: ${last} kg · Cambio: ${d > 0 ? '+' : ''}${d} kg` + (P.m ? ` · Meta: ${P.m} kg` : '');
}
$('#pb').onclick = () => {
  const v = parseFloat($('#pw').value);
  if (!(v > 0)) {
    toast('Ingresa un peso válido');
    return;
  }
  W.push({ v, d: new Date().toISOString().slice(0, 10) });
  W = W.slice(-30);
  P.n = $('#pn').value;
  P.m = $('#pm').value;
  S.set('nh_w', W);
  S.set('nh_p', P);
  pg();
  toast(P.n ? `Guardado, ${P.n}` : 'Peso guardado');
};
pg();
let wc = S.get('nh_wc', { d: '', n: 0 });
const td = new Date().toDateString();
if (wc.d !== td) wc = { d: td, n: 0 };
function wr() {
  $('#wc').textContent = wc.n + ' / 8';
  S.set('nh_wc', wc);
}
$('#wa').onclick = () => {
  wc.n++;
  wr();
};
$('#wr').onclick = () => {
  wc.n = 0;
  wr();
};
wr();
let wt;
$('#wi').onchange = (e) => {
  clearInterval(wt);
  const m = +e.target.value;
  if (m) wt = setInterval(() => toast('Hora de tomar un vaso de agua'), m * 60000);
};
let L2 = S.get('nh_s', []);
function sl() {
  const b = $('#sl');
  b.innerHTML = '';
  L2.forEach((x, i) => {
    const r = E(
      'div',
      'ck' + (x.d ? ' d' : ''),
      '<input type="checkbox"><span></span><button aria-label="Quitar">×</button>',
    );
    r.querySelector('input').checked = x.d;
    r.querySelector('span').textContent = x.t;
    r.querySelector('input').onchange = (e) => {
      x.d = e.target.checked;
      S.set('nh_s', L2);
      sl();
    };
    r.querySelector('button').onclick = () => {
      L2.splice(i, 1);
      S.set('nh_s', L2);
      sl();
    };
    b.appendChild(r);
  });
  if (!L2.length)
    b.innerHTML =
      '<p style="color:var(--mu);margin-top:10px">Tu lista está vacía. Agrega un producto.</p>';
}
function sa() {
  const v = $('#si').value.trim();
  if (!v) return;
  L2.push({ t: v, d: false });
  $('#si').value = '';
  S.set('nh_s', L2);
  sl();
}
$('#sb').onclick = sa;
$('#si').onkeydown = (e) => {
  if (e.key === 'Enter') sa();
};
$('#sd').onclick = () => {
  [
    'Quinua',
    'Lentejas',
    'Pescado fresco',
    'Huevos',
    'Brócoli',
    'Zanahoria',
    'Frutas de estación',
    'Avena',
    'Palta',
    'Yogur natural',
  ].forEach((t) => {
    if (!L2.some((x) => x.t === t)) L2.push({ t, d: false });
  });
  S.set('nh_s', L2);
  sl();
};
sl();

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches && t.matches('img[data-z]')) {
    $('#zi').src = t.src;
    $('#zi').alt = t.alt;
    $('#zd').showModal();
  }
});
$('#zc').onclick = () => $('#zd').close();
(() => {
  const h = $('#hs');
  $('#hp').onclick = () => h.scrollBy({ left: -h.clientWidth, behavior: 'smooth' });
  $('#hx').onclick = () => h.scrollBy({ left: h.clientWidth, behavior: 'smooth' });
  h.addEventListener('scroll', () => {
    $('#hl').textContent = Math.round(h.scrollLeft / h.clientWidth) + 1 + ' / 2';
  });
  const AUTO_MS = 8 * 1000;
  let at;
  const go = () => {
    const n = Math.round(h.scrollLeft / h.clientWidth);
    h.scrollTo({ left: n >= 1 ? 0 : h.clientWidth, behavior: 'smooth' });
  };
  const st = () => {
    clearInterval(at);
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) at = setInterval(go, AUTO_MS);
  };
  ['pointerdown', 'keydown'].forEach((e) => h.addEventListener(e, st));
  $('#hp').addEventListener('click', st);
  $('#hx').addEventListener('click', st);
  st();
})();
(() => {
  const b = $('#mb'),
    n = $('#nl');
  const c = () => {
    n.classList.remove('open');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', 'Abrir menú');
  };
  b.onclick = () => {
    const o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
    b.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú');
  };
  n.addEventListener('click', (e) => {
    if (e.target.closest('a')) c();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') c();
  });
  matchMedia('(min-width:981px)').addEventListener('change', c);
})();
$('#dl').onclick = async () => {
  const nm = $('#pn').value.trim() || P.n || '',
    mt = $('#pm').value || P.m || '';
  const c = DL;
  if (!c) {
    toast('La descarga no está disponible en esta vista');
    return;
  }

  if (!(window.jspdf && window.jspdf.jsPDF)) {
    toast('No se pudo cargar el generador de PDF. Revisa tu conexión');
    return;
  }
  try {
    const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }),
      M = 18,
      WD = 174;
    let y = 40;
    d.setFillColor(220, 11, 84);
    d.rect(0, 0, 210, 26, 'F');
    d.setTextColor(255, 255, 255);
    d.setFont('helvetica', 'bold');
    d.setFontSize(18);
    d.text('Nutrihouse · Mi seguimiento', M, 16);
    const L = (t, sz, col, b) => {
      d.setFontSize(sz);
      d.setFont('helvetica', b ? 'bold' : 'normal');
      d.setTextColor(col[0], col[1], col[2]);
      d.splitTextToSize(t, WD).forEach((l) => {
        if (y > 278) {
          d.addPage();
          y = 20;
        }
        d.text(l, M, y);
        y += sz * 0.45 + 1.8;
      });
    };
    const H = (t) => {
        y += 4;
        L(t, 13, [220, 11, 84], true);
        y += 1;
      },
      T = [40, 30, 36];
    L('Fecha: ' + new Date().toLocaleDateString('es-PE'), 10, [107, 87, 96]);
    H('Perfil y peso');
    L('Nombre: ' + (nm || '-'), 11, T);
    L('Meta: ' + (mt ? mt + ' kg' : '-'), 11, T);
    if (W.length) W.forEach((x) => L(x.d + ':  ' + x.v + ' kg', 11, T));
    else L('Sin registros de peso', 11, T);
    H('Agua');
    L('Vasos de hoy: ' + wc.n + ' de 8', 11, T);
    H('Lista de compras saludables');
    if (L2.length) L2.forEach((x) => L((x.d ? '[X] ' : '[  ] ') + x.t, 11, T));
    else L('Lista vacía', 11, T);
    y = 288;
    d.setFontSize(9);
    d.setTextColor(107, 87, 96);
    d.text(
      'Nutrihouse · WhatsApp 964 856 778 · Información educativa, no reemplaza tu consulta.',
      M,
      y,
    );
    await c.save({ filename: 'nutrihouse-mi-seguimiento.pdf', data: d.output('blob') });
    toast('Archivo listo');
  } catch (e) {
    if (!e || e.code !== 'declined') toast('No se pudo descargar el archivo');
  }
};
$('#pr').onclick = () => {
  const b = $('#pr');
  if (b.dataset.c !== '1') {
    b.dataset.c = '1';
    b.textContent = '¿Seguro? Toca otra vez';
    clearTimeout(b._t);
    b._t = setTimeout(() => {
      b.dataset.c = '';
      b.textContent = 'Reiniciar';
    }, 4000);
    return;
  }
  clearTimeout(b._t);
  b.dataset.c = '';
  b.textContent = 'Reiniciar';
  W = [];
  delete P.n;
  delete P.m;
  S.set('nh_w', W);
  S.set('nh_p', P);
  ['pn', 'pw', 'pm'].forEach((i) => ($('#' + i).value = ''));
  pg();
  toast('Perfil y peso reiniciados');
};
$('#sr').onclick = () => {
  const b = $('#sr');
  if (b.dataset.c !== '1') {
    b.dataset.c = '1';
    b.textContent = '¿Seguro? Toca otra vez';
    clearTimeout(b._t);
    b._t = setTimeout(() => {
      b.dataset.c = '';
      b.textContent = 'Reiniciar';
    }, 4000);
    return;
  }
  clearTimeout(b._t);
  b.dataset.c = '';
  b.textContent = 'Reiniciar';
  L2 = [];
  S.set('nh_s', L2);
  sl();
  toast('Lista de compras reiniciada');
};
$('#cdl').onclick = async () => {
  const c = DL;
  if (!c) {
    toast('La descarga no está disponible en esta vista');
    return;
  }

  if (!(window.jspdf && window.jspdf.jsPDF)) {
    toast('No se pudo cargar el generador de PDF. Revisa tu conexión');
    return;
  }
  const r1 = $('#r1').innerText.trim(),
    r2 = $('#r2').innerText.trim();
  if (!r1 || !r2) {
    toast('Primero calcula tu IMC y tus calorías');
    return;
  }
  try {
    const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }),
      M = 18,
      WD = 174;
    let y = 40;
    d.setFillColor(220, 11, 84);
    d.rect(0, 0, 210, 26, 'F');
    d.setTextColor(255, 255, 255);
    d.setFont('helvetica', 'bold');
    d.setFontSize(18);
    d.text('Nutrihouse · Resultados', M, 16);
    const L = (t, sz, b, col) => {
      d.setFontSize(sz);
      d.setFont('helvetica', b ? 'bold' : 'normal');
      d.setTextColor(...(col || [40, 30, 36]));
      d.splitTextToSize(t, WD).forEach((l) => {
        if (y > 278) {
          d.addPage();
          y = 20;
        }
        d.text(l, M, y);
        y += sz * 0.45 + 1.8;
      });
    };
    L('Fecha: ' + new Date().toLocaleDateString('es-PE'), 10, false, [107, 87, 96]);
    y += 4;
    L('IMC', 13, true, [220, 11, 84]);
    r1.split('\n').forEach((t) => t.trim() && L(t.trim(), 11));
    y += 4;
    L('Calorías y macronutrientes diarios', 13, true, [220, 11, 84]);
    r2.split('\n').forEach((t) => t.trim() && L(t.trim(), 11));
    y = 288;
    d.setFontSize(9);
    d.setFont('helvetica', 'normal');
    d.setTextColor(107, 87, 96);
    d.text(
      'Nutrihouse · WhatsApp 964 856 778 · Estimación orientativa, no reemplaza tu consulta.',
      M,
      y,
    );
    await c.save({ filename: 'nutrihouse-resultados.pdf', data: d.output('blob') });
    toast('Archivo listo');
  } catch (e) {
    if (!e || e.code !== 'declined') toast('No se pudo descargar el archivo');
  }
};
if ($('#crs'))
  $('#crs').onclick = () => {
    const b = $('#crs');
    if (b.dataset.c !== '1') {
      b.dataset.c = '1';
      b.textContent = '¿Seguro? Toca otra vez';
      clearTimeout(b._t);
      b._t = setTimeout(() => {
        b.dataset.c = '';
        b.textContent = 'Reiniciar';
      }, 4000);
      return;
    }
    clearTimeout(b._t);
    b.dataset.c = '';
    b.textContent = 'Reiniciar';
    ['p1', 'a1', 'p2', 'a2', 'ed'].forEach((i) => ($('#' + i).value = ''));
    $('#r1').textContent = '';
    $('#r2').textContent = '';
    toast('Calculadoras reiniciadas');
  };
/* Descarga de archivos en el navegador */
const DL = {
  async save({ filename, data }) {
    const u = URL.createObjectURL(data),
      a = document.createElement('a');
    a.href = u;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  },
};
/* Contacto */
$('#cs').onclick = () => {
  const n = $('#cn').value.trim(),
    e = $('#ce');
  if (!n) {
    e.textContent = 'Escribe tu nombre para continuar.';
    $('#cn').focus();
    return;
  }
  e.textContent = '';
  const m = `Hola Nutrihouse, soy ${n}. Quiero una consulta ${$('#cm').value.toLowerCase()}. Teléfono: ${$('#ct').value || '-'}. Objetivo: ${$('#co').value || '-'}`;
  window.open('https://wa.me/51964856778?text=' + encodeURIComponent(m), '_blank', 'noopener');
};
