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
      var pn = nahlady[i] && nahlady[i].parentNode, t = nahlady[i];
      if (pn && (t.offsetLeft < pn.scrollLeft || t.offsetLeft + t.offsetWidth > pn.scrollLeft + pn.clientWidth)) pn.scrollTo({ left: t.offsetLeft - 4, behavior: 'smooth' });
      if (cislo) cislo.textContent = (i + 1) + ' / ' + snimky.length;
    };
    pas.addEventListener('scroll', function () { window.requestAnimationFrame(aktivna); }, { passive: true });
    document.querySelectorAll('[data-pas]').forEach(function (b) {
      b.addEventListener('click', function () { pas.scrollBy({ left: +b.dataset.pas * pas.clientWidth, behavior: 'smooth' }); });
    });
    aktivna();

    // Lightbox: fotky na celú obrazovku, swipe (scroll-snap), šípky na klávesnici, Esc zatvorí
    var lb = document.querySelector('[data-lb]');
    if (lb) {
      var lbPas = lb.querySelector('[data-lb-pas]'), lbFig = lbPas.children, lbBody = lb.querySelectorAll('[data-lb-bod]');
      var lbCislo = lb.querySelector('[data-lb-cislo]'), lbZavri = lb.querySelector('[data-lb-zavri]'), lbSpat = null;
      var lbIdx = function () { return Math.round(lbPas.scrollLeft / lbPas.clientWidth); };
      var lbChod = function (i, hladko) {
        i = Math.max(0, Math.min(lbFig.length - 1, i));
        lbPas.scrollTo({ left: i * lbPas.clientWidth, behavior: hladko ? 'smooth' : 'auto' });
      };
      var lbStav = function () {
        var i = lbIdx();
        lbBody.forEach(function (b, j) { b.setAttribute('aria-current', j === i ? 'true' : 'false'); });
        if (lbCislo) lbCislo.textContent = (i + 1) + ' / ' + lbFig.length;
      };
      var lbOtvor = function (i) {
        Array.prototype.forEach.call(lbPas.querySelectorAll('img[data-src]'), function (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); });
        lbSpat = document.activeElement;
        lb.classList.add('je-otvoreny'); document.documentElement.classList.add('lb-otvoreny');
        lbChod(i, false); lbStav(); lbZavri.focus({ preventScroll: true });
      };
      var lbZatvor = function () {
        var i = lbIdx();
        lb.classList.remove('je-otvoreny'); document.documentElement.classList.remove('lb-otvoreny');
        pas.scrollTo({ left: snimky[i].offsetLeft - pas.offsetLeft, behavior: 'auto' });
        if (lbSpat) lbSpat.focus({ preventScroll: true });
      };
      Array.prototype.forEach.call(snimky, function (f, i) { f.addEventListener('click', function () { lbOtvor(i); }); });
      document.querySelectorAll('[data-lb-otvor]').forEach(function (b) { b.addEventListener('click', function () { lbOtvor(Math.round(pas.scrollLeft / pas.clientWidth)); }); });
      lbZavri.addEventListener('click', lbZatvor);
      lb.querySelectorAll('[data-lb-krok]').forEach(function (b) { b.addEventListener('click', function () { lbChod(lbIdx() + +b.dataset.lbKrok, true); }); });
      lbBody.forEach(function (b) { b.addEventListener('click', function () { lbChod(+b.dataset.lbBod, true); }); });
      lbPas.addEventListener('scroll', function () { window.requestAnimationFrame(lbStav); }, { passive: true });
      lbPas.addEventListener('click', function (e) { if (e.target === e.currentTarget || e.target.tagName === 'FIGURE') lbZatvor(); });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('je-otvoreny')) {
          if (document.activeElement === pas && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); pas.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * pas.clientWidth, behavior: 'smooth' }); }
          return;
        }
        if (e.key === 'Escape') lbZatvor();
        else if (e.key === 'ArrowRight') { e.preventDefault(); lbChod(lbIdx() + 1, true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); lbChod(lbIdx() - 1, true); }
        else if (e.key === 'Tab') { e.preventDefault(); lbZavri.focus(); }
      });
      window.addEventListener('resize', function () { if (lb.classList.contains('je-otvoreny')) lbChod(lbIdx(), false); });
    }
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

  var tvar = function (n, a, b, c) { return n === 1 ? a : (n >= 2 && n <= 4 ? b : c); };
  var vsetky = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  // Výška hlavičky pre sticky prvky
  var hl = document.querySelector('.hlavicka');
  if (hl) {
    var nastavHl = function () { document.documentElement.style.setProperty('--hl', Math.max(0, hl.getBoundingClientRect().bottom) + 'px'); };
    nastavHl(); window.addEventListener('resize', nastavHl, { passive: true });
  }

  // Úvod: záložky najnovších áut podľa účelu
  var tabKarty = document.querySelector('[data-tab-karty]');
  if (tabKarty) {
    var tabs = vsetky('[data-tab]'), tk = vsetky('.karta-li', tabKarty);
    var tOdkaz = document.querySelector('[data-tab-odkaz]'), tPocet = document.querySelector('[data-tab-pocet]');
    var zakladOdkaz = tOdkaz ? tOdkaz.getAttribute('href') : '';
    var ukaz = function (k) {
      var n = 0, zobr = 0, max = window.matchMedia('(max-width: 760px)').matches ? 4 : 8;
      tk.forEach(function (c) {
        var ok = k === 'vsetky' || (' ' + c.dataset.kat + ' ').indexOf(' ' + k + ' ') > -1;
        if (ok) n++;
        c.hidden = !(ok && zobr < max); if (ok && zobr < max) zobr++;
      });
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.tab === k ? 'true' : 'false'); });
      if (tOdkaz) tOdkaz.setAttribute('href', zakladOdkaz + (k === 'vsetky' ? '' : '?kat=' + k));
      if (tPocet) tPocet.textContent = '(' + n + ' ' + tvar(n, 'vozidlo', 'vozidlá', 'vozidiel') + ')';
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { ukaz(t.dataset.tab); }); });
    ukaz((tabs[0] && tabs[0].dataset.tab) || 'vsetky');
  }

  // Ponuka: filter vľavo + radenie
  var plocha = document.querySelector('[data-plocha]');
  if (plocha) {
    var karty = vsetky('.karta-li', plocha);
    var f = document.querySelector('[data-filter]');
    var rad = document.querySelector('[data-radenie]');
    var pocet = document.querySelector('[data-pocet]'), slovo = document.querySelector('[data-pocet-slovo]'), prazdne = document.querySelector('[data-prazdne]');
    var selecty = ['znacka', 'typ', 'kat', 'cena_do', 'rok_od'];
    var q = new URLSearchParams(location.search);
    selecty.forEach(function (n) {
      var el = f.elements[n], v = q.get(n);
      if (el && v && el.querySelector('option[value="' + v.replace(/"/g, '') + '"]')) el.value = v;
    });
    ['palivo', 'prevodovka'].forEach(function (n) {
      var hod = q.getAll(n);
      vsetky('[name=' + n + ']', f).forEach(function (x) { x.checked = hod.indexOf(x.value) > -1; });
    });
    if (rad && q.get('radenie') && rad.querySelector('option[value="' + q.get('radenie') + '"]')) rad.value = q.get('radenie');

    var vyber = function (n) { return vsetky('[name=' + n + ']:checked', f).map(function (x) { return x.value; }); };
    var kluce = {
      nove: function (c) { return +c.dataset.poradie; },
      cena: function (c) { return +c.dataset.cena || 1e9; },
      cenad: function (c) { return -(+c.dataset.cena); },
      km: function (c) { return c.dataset.km ? +c.dataset.km : 1e9; },
      rok: function (c) { return -(+c.dataset.rok); }
    };
    var spusti = function () {
      var v = {}; selecty.forEach(function (n) { v[n] = f.elements[n] ? f.elements[n].value : ''; });
      var pal = vyber('palivo'), pr = vyber('prevodovka');
      var cd = +v.cena_do || 0, ro = +v.rok_od || 0, n = 0;
      karty.forEach(function (c) {
        var cena = +c.dataset.cena, rok = +c.dataset.rok;
        var ok = (!v.znacka || c.dataset.znacka === v.znacka) &&
          (!v.typ || c.dataset.typ === v.typ) &&
          (!v.kat || (' ' + c.dataset.kat + ' ').indexOf(' ' + v.kat + ' ') > -1) &&
          (!cd || (cena > 0 && cena <= cd)) &&
          (!ro || rok >= ro) &&
          (!pal.length || pal.indexOf(c.dataset.palivo) > -1) &&
          (!pr.length || pr.indexOf(c.dataset.prevodovka) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      var r = rad ? rad.value : 'nove', kl = kluce[r] || kluce.nove;
      karty.slice().sort(function (x, y) { return kl(x) - kl(y) || kluce.nove(x) - kluce.nove(y); }).forEach(function (c) { plocha.appendChild(c); });
      pocet.textContent = n; if (slovo) slovo.textContent = tvar(n, 'vozidlo', 'vozidlá', 'vozidiel');
      if (prazdne) prazdne.hidden = n > 0;
      var p = new URLSearchParams();
      selecty.forEach(function (k) { if (v[k]) p.set(k, v[k]); });
      pal.forEach(function (x) { p.append('palivo', x); }); pr.forEach(function (x) { p.append('prevodovka', x); });
      if (r !== 'nove') p.set('radenie', r);
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
    };
    f.addEventListener('change', spusti);
    if (rad) rad.addEventListener('change', spusti);
    f.addEventListener('reset', function () { setTimeout(function () { if (rad) rad.value = 'nove'; spusti(); }, 0); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); spusti();
      var fl = document.querySelector('[data-filtre]');
      if (fl && fl.classList.contains('je-otvorene')) { fl.querySelector('[data-filtre-btn]').click(); plocha.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    spusti();
  }

  // Mobil: rozbalenie filtra
  var fBtn = document.querySelector('[data-filtre-btn]');
  if (fBtn) {
    fBtn.addEventListener('click', function () {
      var o = fBtn.closest('[data-filtre]').classList.toggle('je-otvorene');
      fBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }

  // Detail: tlačidlá predvyplnia správu vo formulári
  vsetky('[data-sprava]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var box = document.getElementById('zaujem'), ta = box && box.querySelector('textarea[name=sprava]');
      if (!ta) return;
      e.preventDefault();
      ta.value = b.dataset.sprava;
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); }, 450);
    });
  });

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
