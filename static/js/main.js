(function () {
  // Mobilné menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var o = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!o));
      document.body.classList.toggle('menu-otvorene', !o);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-otvorene')) { btn.click(); btn.focus(); }
    });
  }

  // Formuláre: demo režim nič neodosiela, ostrý posiela na endpoint zo site.json
  document.querySelectorAll('form.formular').forEach(function (f) {
    var stav = f.querySelector('.formular-stav');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = f.getAttribute('data-endpoint');
      var demo = f.getAttribute('data-demo') === '1';
      if (f.querySelector('.past input').value) return;
      if (demo || !endpoint) {
        stav.textContent = 'Ukážka formulára: nič sa neodosiela. Po spustení webu príde správa na e-mail firmy.';
        return;
      }
      stav.textContent = 'Odosielam…';
      fetch(endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); stav.textContent = 'Ďakujeme, správa bola odoslaná.'; })
        .catch(function () { stav.textContent = 'Odoslanie sa nepodarilo. Napíšte nám prosím e-mail.'; });
    });
  });

  // Galéria na detaile auta: pás fotiek so scroll-snap, náhľady posúvajú pás
  var pas = document.querySelector('.galeria__pas');
  if (pas) {
    var snimky = pas.children, nahlady = document.querySelectorAll('.galeria__nahlad'), cislo = document.querySelector('[data-snimka]');
    nahlady.forEach(function (b, i) {
      b.addEventListener('click', function () { pas.scrollTo({ left: snimky[i].offsetLeft - pas.offsetLeft, behavior: 'smooth' }); });
    });
    var aktivna = function () {
      var i = Math.round(pas.scrollLeft / pas.clientWidth);
      nahlady.forEach(function (x, j) { x.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      if (cislo) cislo.textContent = (i + 1) + ' / ' + snimky.length;
    };
    pas.addEventListener('scroll', function () { window.requestAnimationFrame(aktivna); }, { passive: true });
    document.querySelectorAll('[data-pas]').forEach(function (b) {
      b.addEventListener('click', function () { pas.scrollBy({ left: +b.dataset.pas * pas.clientWidth, behavior: 'smooth' }); });
    });
    aktivna();
  }

  // Živá cenovka vo formulári výkupu
  var vk = document.querySelector(".formular--vykup");
  if (vk) {
    var c = document.querySelector('[data-cenovka]');
    var put = function (k, v, prazdne) { var el = c.querySelector('[data-k="' + k + '"]'); if (el) { el.textContent = v || prazdne; el.classList.toggle('je', !!v); } };
    var cislo = function (v) { v = (v || '').replace(/\D/g, ''); return v ? v.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : ''; };
    var obnov = function () {
      var d = new FormData(vk);
      var nazov = [d.get('znacka'), d.get('model')].filter(Boolean).join(' ');
      put('nazov', nazov, 'Značka a model');
      put('motor', d.get('motor'), 'Motor');
      put('rok', d.get('rok'), 'Rok');
      put('km', cislo(d.get('km')) ? cislo(d.get('km')) + ' km' : '', 'Km');
      put('prevodovka', d.get('prevodovka'), 'Prevodovka');
      put('pohon', d.get('pohon'), 'Pohon');
      put('cena', cislo(d.get('cena')) ? cislo(d.get('cena')) + ' €' : '', '? €');
      var fotky = vk.querySelector('input[type=file]');
      put('fotky', fotky && fotky.files.length ? 'Fotky: ' + fotky.files.length : '', 'Bez fotiek');
    };
    vk.addEventListener('input', obnov); vk.addEventListener('change', obnov); obnov();
  }

  // Ponuka: filter podľa ceny, kategórie, paliva, prevodovky + radenie
  var plocha = document.querySelector('[data-plocha]');
  if (plocha) {
    var karty = Array.prototype.slice.call(plocha.querySelectorAll('.karta-obal'));
    var f = document.querySelector('[data-filter]');
    var od = f.querySelector('[name=od]'), dO = f.querySelector('[name=do]');
    var odV = f.querySelector('[data-od]'), doV = f.querySelector('[data-do]');
    var stopa = f.querySelector('.rozsah__stopa i');
    var pocet = document.querySelector('[data-pocet]'), prazdne = document.querySelector('[data-prazdne]');
    var min = +od.min, max = +od.max;
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €'; };
    var tvar = function (n) { return n === 1 ? 'auto' : (n >= 2 && n <= 4 ? 'autá' : 'áut'); };
    var q = new URLSearchParams(location.search);
    if (q.get('od')) od.value = Math.max(min, +q.get('od'));
    if (q.get('do')) dO.value = Math.min(max, +q.get('do'));
    if (q.get('kat')) { var k = f.querySelector('[name=kat][value="' + q.get('kat') + '"]'); if (k) k.checked = true; }

    var vyber = function (n) { return Array.prototype.map.call(f.querySelectorAll('[name=' + n + ']:checked'), function (x) { return x.value; }); };
    var spusti = function (e) {
      var a = +od.value, b = +dO.value;
      if (a > b) { if (e && e.target === od) od.value = a = b; else dO.value = b = a; }
      odV.textContent = fmt(a); doV.textContent = b >= max ? fmt(max) : fmt(b);
      stopa.style.left = ((a - min) / (max - min) * 100) + '%';
      stopa.style.right = (100 - (b - min) / (max - min) * 100) + '%';
      var kat = vyber('kat')[0] || '', pal = vyber('palivo'), pr = vyber('prevodovka');
      var n = 0;
      karty.forEach(function (c) {
        var cena = +c.dataset.cena;
        var ok = cena >= a && cena <= b &&
          (!kat || (' ' + c.dataset.kat + ' ').indexOf(' ' + kat + ' ') > -1) &&
          (!pal.length || pal.indexOf(c.dataset.palivo) > -1) &&
          (!pr.length || pr.indexOf(c.dataset.prevodovka) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      var r = f.querySelector('[name=radenie]').value;
      var kluc = { cena: function (c) { return +c.dataset.cena; }, cenad: function (c) { return -c.dataset.cena; }, km: function (c) { return c.dataset.km ? +c.dataset.km : 1e9; }, nove: function (c) { return +c.dataset.poradie; } }[r];
      karty.slice().sort(function (x, y) { return kluc(x) - kluc(y); }).forEach(function (c) { plocha.appendChild(c); });
      pocet.textContent = n + ' ' + tvar(n);
      prazdne.hidden = n > 0;
      var p = new URLSearchParams();
      if (a > min) p.set('od', a); if (b < max) p.set('do', b); if (kat) p.set('kat', kat);
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
    };
    f.addEventListener('input', spusti); f.addEventListener('change', spusti);
    f.addEventListener('reset', function () { setTimeout(spusti, 0); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    spusti();
  }

  // Výber fotiek: počet súborov po slovensky
  document.querySelectorAll('[data-subor]').forEach(function (i) {
    var st = i.parentNode.querySelector('.subor__stav');
    i.addEventListener('change', function () {
      var n = i.files.length;
      st.textContent = n === 0 ? 'Zatiaľ žiadne fotky' : n === 1 ? '1 fotka' : n < 5 ? n + ' fotky' : n + ' fotiek';
    });
  });
  var viacBtn = document.querySelector('[data-viac-btn]');
  var viac = document.querySelector('[data-viac]');
  if (viacBtn && viac) {
    viacBtn.addEventListener('click', function () {
      var o = viac.classList.toggle('je-otvorene');
      viacBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }
})();
