/* Texto literal de las normas (leyes.json, cotejado con el BOE).
   Cualquier elemento con data-ley="norma/artículo" abre esa norma en una ventana; data-ley="" abre la lista. */
(function () {
  'use strict';
  var L = null, carga = null, d = null;
  var BOE = 'https://www.boe.es/buscar/act.php?id=', DIA = 'https://www.boe.es/diario_boe/txt.php?id=';
  var CSS = '#ajn{position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:#111827;color:#f9fafb;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:1rem;line-height:1.5}'
    + '#ajn[open]{display:flex;flex-direction:column}#ajn *{box-sizing:border-box}'
    + '#ajn .nh{display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,#7e22ce,#c2410c);padding:calc(env(safe-area-inset-top) + 8px) 10px 8px}'
    + '#ajn .nh h2{flex:1;margin:0;font-size:1.05rem;font-weight:800;color:#fff;line-height:1.25}'
    + '#ajn .nh button{min-width:44px;min-height:44px;border:0;border-radius:10px;background:rgba(0,0,0,.25);color:#fff;font:inherit;font-size:1.2rem;font-weight:800;cursor:pointer}'
    + '#ajn .nc{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px 14px calc(env(safe-area-inset-bottom) + 40px)}#ajn .nc>div{max-width:640px;margin:0 auto}'
    + '#ajn input{width:100%;min-height:48px;padding:10px 14px;font:inherit;border:1px solid #4b5563;border-radius:10px;background:#2d3748;color:#f9fafb;margin:0 0 12px}'
    + '#ajn a{color:#fb923c;text-decoration:underline}#ajn .nn{color:#cbd5e1;font-size:.9rem;margin:8px 0 14px}'
    + '#ajn h3{color:#c4b5fd;font-size:.95rem;font-weight:800;margin:20px 0 8px}'
    + '#ajn .nt{display:block;width:100%;text-align:left;font:inherit;color:#f9fafb;background:#1f2937;border:0;border-left:4px solid #f97316;border-radius:10px;padding:12px;margin:0 0 8px;cursor:pointer}#ajn .nt b{display:block}#ajn .nt small{display:block;color:#cbd5e1;font-size:.86rem;margin-top:2px}'
    + '#ajn details{background:#1f2937;border-radius:10px;margin:0 0 8px}#ajn summary{cursor:pointer;padding:12px;font-weight:700;color:#c4b5fd;min-height:44px}#ajn .lart{padding:0 12px 12px;overflow-wrap:break-word}#ajn .lart p{margin:0 0 10px}'
    + '#ajn table{display:block;overflow-x:auto;border-collapse:collapse;margin:8px 0;font-size:.92rem}#ajn td,#ajn th{border-top:1px solid #374151;padding:7px 8px 7px 0;vertical-align:top;text-align:left}'
    + '#ajn :focus-visible{outline:3px solid #f97316;outline-offset:2px}#ajn mark{background:#f97316;color:#111827}'
    + '[data-ley]{cursor:pointer}a[data-ley]{color:#fb923c;text-decoration:underline}';
  function nz(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function leer() {
    return carga || (carga = fetch('leyes.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      j.forEach(function (n) { n.a.forEach(function (a) { a[4] = nz(a[1] + ' ' + a[2].replace(/<[^>]+>/g, ' ')); }); }); L = j;
    }).catch(function (e) { carga = null; throw e; }));
  }
  function crea() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    d = document.createElement('dialog'); d.id = 'ajn'; d.setAttribute('aria-labelledby', 'ajnt');
    d.innerHTML = '<div class="nh"><button type="button" class="nl" aria-label="Ver todas las normas">☰</button><h2 id="ajnt"></h2><button type="button" class="nx" aria-label="Cerrar" data-cerrar>✕</button></div><div class="nc"><div></div></div>';
    document.body.appendChild(d);
    d.querySelector('.nx').onclick = function () { d.close(); };
    d.querySelector('.nl').onclick = function () { pinta(''); };
  }
  function fila(n) { return '<button type="button" class="nt" data-ley="' + n.id + '"><b>' + n.t + '</b><small>' + n.s + '</small></button>'; }
  function pon(t, h) { d.querySelector('h2').textContent = t; var c = d.querySelector('.nc'); c.firstChild.innerHTML = h; c.scrollTop = 0; return c.firstChild; }
  function busca(caja, ns, resto) {
    var i = caja.querySelector('input'), r = caja.querySelector('.nr'), o = caja.querySelector('.lnor');
    i.oninput = function () {
      var p = nz(i.value).split(/\s+/).filter(function (x) { return x.length > 2; });
      o.hidden = !!p.length; if (!p.length) { r.innerHTML = ''; return; }
      var h = '', k = 0;
      ns.forEach(function (n) { n.a.forEach(function (a) { if (k < 40 && p.every(function (x) { return a[4].indexOf(x) >= 0; })) { k++; h += '<button type="button" class="nt" data-ley="' + n.id + '/' + a[0] + '"><b>' + a[1] + '</b><small>' + n.t + '</small></button>'; } }); });
      r.innerHTML = h || '<p>No aparece en estas normas. Prueba con otra palabra.</p>';
    };
  }
  function pinta(ref) {
    var q = (ref || '').split('/'), n = q[0] && L.filter(function (x) { return x.id === q[0]; })[0], c;
    d.querySelector('.nl').hidden = !n;
    var caj = function (t) { return '<input type="search" autocomplete="off" aria-label="' + t + '" placeholder="🔍 ' + t + '"><div class="nr"></div><div class="lnor">'; };
    if (!n) {
      var g = '';
      c = pon('Texto de las normas', '<p class="nn">El texto literal, artículo por artículo. Funciona sin conexión.</p>' + caj('Busca en todas las normas') + L.map(function (x) { var t = x.g !== g ? '<h3>' + x.g + '</h3>' : ''; g = x.g; return t + fila(x); }).join('') + '</div>');
      busca(c, L); return;
    }
    var cap = '', dia = n.v.indexOf('Texto') === 0, url = (dia ? DIA : BOE) + n.f;
    c = pon(n.t.split(',')[0], '<p style="margin:0"><b>' + n.t + '</b></p><p class="nn">Texto literal. ' + n.v + '. ' + (n.todo ? 'Está la norma completa.' : 'Aquí están solo los artículos que tienen que ver con esta app.') + ' No es una versión oficial: vale la del <a href="' + url + '" target="_blank" rel="noopener noreferrer">BOE</a>.</p>' + (n.n ? '<p class="nn">' + n.n + '</p>' : '')
      + (n.a.length > 5 ? caj('Busca en esta norma') : '<div class="lnor">')
      + n.a.map(function (a) { var t = a[3] && a[3] !== cap ? '<h3>' + a[3] + '</h3>' : ''; cap = a[3]; return t + '<details id="ajn-' + a[0] + '"' + (a[0] === q[1] || n.a.length === 1 ? ' open' : '') + '><summary>' + a[1] + '</summary><div class="lart">' + a[2] + '</div></details>'; }).join('') + '</div>');
    if (n.a.length > 5) busca(c, [n]);
    var el = q[1] && document.getElementById('ajn-' + q[1]);
    if (el) { el.scrollIntoView(); el.querySelector('summary').focus({ preventScroll: true }); }
  }
  function ver(ref, texto) {
    var fin = function () { pinta(ref); if (texto) { var i = d.querySelector('input'); i.value = texto; i.oninput(); } };
    if (!d) crea();
    if (!d.open) d.showModal();
    if (L) { fin(); return Promise.resolve(); }
    pon('Texto de las normas', '<p>Abriendo la norma…</p>');
    return leer().then(fin, function () { pon('Texto de las normas', '<p>No se ha podido abrir. Comprueba la conexión y vuelve a intentarlo.</p>'); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ley]'); if (!a) return;
    e.preventDefault(); e.stopPropagation(); ver(a.getAttribute('data-ley'));
  });
  window.verNorma = ver; window.leyesNormas = function () { return leer().then(function () { return L; }); };
})();
