/* Hoofdstuk 12: de opbouw van een website. Laden in index.html VOOR script.js.
   Eenvoudig JavaScript (geen pijlfuncties, let of const) voor oudere laptops. */
(function () {
  'use strict';

  function alle(sel, w) { return Array.prototype.slice.call((w || document).querySelectorAll(sel)); }
  function een(sel, w) { return (w || document).querySelector(sel); }
  function heeft(e, k) { return (' ' + e.className + ' ').indexOf(' ' + k + ' ') !== -1; }
  function zet(e, k) { if (!heeft(e, k)) { e.className = (e.className ? e.className + ' ' : '') + k; } }
  function haal(e, k) { e.className = (' ' + e.className + ' ').replace(' ' + k + ' ', ' ').replace(/^\s+|\s+$/g, ''); }
  function aan(e, ev, fn) { e.addEventListener(ev, fn, false); }
  function hoogOp(e, sel, stop) { while (e && e !== stop) { if (e.getAttribute && e.getAttribute(sel) !== null) { return e; } e = e.parentNode; } return null; }

  /* ---------- Opmaak ---------- */
  (function () {
    var css = '' +
      '.ws { max-width: none; min-height: 480px; margin: 10px 0; border: 3px solid #8a95a3; border-radius: 8px; background: #fff; overflow: hidden; position: relative; font-size: 18px; }' +
      '.ws.ws-smal { max-width: 400px; }' +
      '.ws-balk { background: #e3e8ef; border-bottom: 2px solid #b9c2cd; padding: 7px 14px; font-size: 15px; color: #333; }' +
      '.ws-slot { color: #2e7d32; font-weight: bold; margin-right: 8px; }' +
      '.ws-kop { display: flex; align-items: center; padding: 10px 16px; background: #fff; border-bottom: 1px solid #dde3ea; }' +
      '.ws-logo { font-weight: bold; font-size: 20px; color: #12355b; cursor: pointer; margin-right: 20px; white-space: nowrap; }' +
      '.ws-logo:before { content: ""; display: inline-block; width: 22px; height: 22px; background: #f2b705; border-radius: 4px; vertical-align: -4px; margin-right: 8px; }' +
      '.ws-zoek { flex: 1; display: flex; max-width: 440px; }' +
      '.ws-zoek input { flex: 1; min-width: 0; font-size: 16px; font-family: inherit; padding: 6px 10px; border: 2px solid #8a95a3; border-right: none; border-radius: 4px 0 0 4px; }' +
      '.ws-zoek button { font-size: 16px; font-family: inherit; background: #12355b; color: #fff; border: 2px solid #12355b; border-radius: 0 4px 4px 0; padding: 6px 14px; cursor: pointer; }' +
      '.ws-acc { margin-left: auto; padding-left: 16px; color: #1565c0; text-decoration: underline; cursor: pointer; }' +
      '.ws-nav { background: #12355b; color: #fff; display: flex; }' +
      '.ws-nav span, .ws-nav button { padding: 13px 22px; font-size: 18px; cursor: pointer; background: none; color: #fff; border: none; font: inherit; }' +
      '.ws-nav span:hover, .ws-nav button:hover { background: #1f4d85; }' +
      '.ws-midden { display: flex; }' +
      '.ws-hoofd { flex: 1; padding: 14px 20px; min-width: 0; }' +
      '.ws-banner { background: #f2b705; color: #12355b; font-weight: bold; padding: 24px 18px; font-size: 20px; border-radius: 4px; }' +
      '.ws-tekst h5 { font-size: 20px; margin: 12px 0 4px; }' +
      '.ws-tekst p { margin: 4px 0; }' +
      '.ws-zij { width: 240px; background: #eef4fb; padding: 12px 14px; font-size: 15px; border-left: 1px solid #dde3ea; }' +
      '.ws-voet { background: #333; color: #ddd; padding: 12px 16px; font-size: 15px; }' +
      '.ws-link { color: #1565c0; text-decoration: underline; cursor: pointer; background: none; border: none; font: inherit; padding: 0; }' +
      '.ws-toon [data-o] { outline: 3px dashed #e65100; outline-offset: -3px; position: relative; }' +
      '.ws-toon [data-o]:before { content: attr(data-naam); position: absolute; top: 0; left: 0; background: #e65100; color: #fff; font-size: 13px; line-height: 17px; padding: 0 6px; z-index: 3; font-weight: bold; white-space: nowrap; }' +
      '.ws-toon .ws-logo:before { content: attr(data-naam); position: absolute; width: auto; height: auto; background: #e65100; border-radius: 0; vertical-align: baseline; margin: 0; }' +
      '.ws-melding { min-height: 1.6em; font-weight: bold; margin: 6px 0; }' +
      '.ws-melding.fout { color: #8a1c1c; }' +
      '.ws-melding.goed { color: #14531a; }' +
      '.ws-bedien { margin: 6px 0; }' +
      '.ws-bedien button { font-size: 17px; font-family: inherit; background: #fff; color: #12355b; border: 2px solid #12355b; border-radius: 6px; padding: 6px 14px; margin: 0 8px 6px 0; cursor: pointer; }' +
      '.ws-bedien button.actief { background: #12355b; color: #fff; }' +
      '.criteria li.huidig { background: #fff3cd; border-color: #f2b705; font-weight: bold; }' +
      '.ws-burger { margin-left: auto; width: 40px; height: 36px; background: #fff; border: 2px solid #12355b; border-radius: 4px; cursor: pointer; padding: 6px 7px; }' +
      '.ws-burger span { display: block; height: 4px; background: #12355b; margin: 4px 0; border-radius: 2px; }' +
      '.ws-menu-lijst { background: #12355b; color: #fff; }' +
      '.ws-menu-lijst div { padding: 11px 18px; border-top: 1px solid #1f4d85; cursor: pointer; }' +
      '.ws-menu-lijst div:hover { background: #1f4d85; }' +
      '.ws-menu-lijst .ws-sub { padding-left: 38px; background: #0b2440; }' +
      '.ws-drop { position: relative; display: inline-block; }' +
      '.ws-dropdown { position: absolute; top: 100%; left: 0; background: #fff; color: #12355b; border: 2px solid #12355b; min-width: 170px; z-index: 5; }' +
      '.ws-dropdown div { padding: 9px 14px; cursor: pointer; }' +
      '.ws-dropdown div:hover { background: #eef4fb; }' +
      '.ws-kruimel { padding: 8px 16px; font-size: 15px; background: #f7f9fb; border-bottom: 1px solid #dde3ea; color: #555; }' +
      '.ws-kruimel .ws-link { font-size: 15px; }' +
      '.ws-res-rij { display: flex; justify-content: space-between; padding: 8px 4px; border-bottom: 1px solid #e3e7ec; }' +
      '.ws-filters { background: #eef4fb; padding: 10px 14px; display: flex; flex-wrap: wrap; align-items: center; }' +
      '.ws-filters label { margin-right: 18px; font-size: 16px; }' +
      '.ws-filters input[type=checkbox] { width: 20px; height: 20px; vertical-align: middle; margin-right: 6px; }' +
      '.ws-filters select { font-size: 16px; padding: 4px; font-family: inherit; }' +
      '.ws-pag { padding: 10px 4px; }' +
      '.ws-pag button { font-size: 16px; font-family: inherit; background: #fff; border: 2px solid #12355b; color: #12355b; border-radius: 4px; padding: 3px 11px; margin-right: 6px; cursor: pointer; }' +
      '.ws-pag button.actief { background: #12355b; color: #fff; }' +
      '.ws-pos { position: relative; }' +
      '.ws-slides { background: #eef4fb; border: 2px solid #cfd8e3; border-radius: 6px; padding: 16px 52px; text-align: center; position: relative; margin: 8px 0; }' +
      '.ws-slides button.ws-pijl { position: absolute; top: 50%; margin-top: -18px; width: 36px; height: 36px; border-radius: 18px; border: 2px solid #12355b; background: #fff; color: #12355b; font-size: 18px; cursor: pointer; }' +
      '.ws-pijl-l { left: 8px; } .ws-pijl-r { right: 8px; }' +
      '.ws-stippen { margin-top: 6px; color: #8a95a3; font-size: 22px; }' +
      '.ws-stippen b { color: #12355b; }' +
      '.ws-vraagknop { display: block; width: 100%; text-align: left; font: inherit; background: #fff; border: 2px solid #cfd8e3; border-radius: 4px; padding: 9px 12px; margin: 4px 0 0; cursor: pointer; color: #12355b; font-weight: bold; }' +
      '.ws-antw { display: none; padding: 8px 14px; background: #f7f9fb; border: 2px solid #cfd8e3; border-top: none; }' +
      '.ws-chat { position: absolute; right: 14px; bottom: 70px; background: #1565c0; color: #fff; border-radius: 22px; padding: 10px 16px; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,.3); cursor: pointer; z-index: 2; }' +
      '.ws-popup { position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: rgba(0,0,0,.55); z-index: 4; }' +
      '.ws-popup-doos { position: absolute; left: 50%; top: 50%; width: 300px; margin: -90px 0 0 -150px; background: #fff; border-radius: 8px; padding: 22px 20px 18px; text-align: center; }' +
      '.ws-sluit { position: absolute; right: 6px; top: 4px; width: 30px; height: 30px; border: none; background: none; font-size: 24px; line-height: 24px; color: #555; cursor: pointer; }' +
      '.ws-actie { background: #e65100; color: #fff; border: none; font: inherit; font-weight: bold; padding: 10px 18px; border-radius: 6px; cursor: pointer; margin-top: 8px; }' +
      '.ws-cookie { position: absolute; left: 0; right: 0; bottom: 0; background: #263238; color: #fff; padding: 10px 16px; z-index: 5; font-size: 15px; }' +
      '.ws-cookie button { font: inherit; font-size: 15px; margin: 6px 8px 2px 0; padding: 6px 12px; border-radius: 4px; border: 2px solid #fff; background: #fff; color: #263238; cursor: pointer; }' +
      '.ws-cookie .ws-instel { display: none; background: #37474f; padding: 8px 10px; margin-top: 6px; }' +
      '.ws-cookie .ws-instel label { display: block; margin: 3px 0; }' +
      '.ws-cookie .ws-instel input { width: 20px; height: 20px; vertical-align: middle; margin-right: 8px; }';
    var st = document.createElement('style');
    st.type = 'text/css';
    if (st.styleSheet) { st.styleSheet.cssText = css; } else { st.appendChild(document.createTextNode(css)); }
    document.getElementsByTagName('head')[0].appendChild(st);
  })();

  /* ---------- Hulp: lijst met opdrachten, eventueel op volgorde ---------- */
  function lijst(oef) {
    var lis = alle('li[data-c]', oef), gedaan = 0, gemeld = false;
    function teken() {
      var i;
      for (i = 0; i < lis.length; i++) {
        if (i < gedaan) { zet(lis[i], 'ok'); haal(lis[i], 'huidig'); }
        else if (i === gedaan) { haal(lis[i], 'ok'); zet(lis[i], 'huidig'); }
        else { haal(lis[i], 'ok'); haal(lis[i], 'huidig'); }
      }
      if (gedaan >= lis.length && !gemeld) { gemeld = true; if (window.oefeningKlaar) { window.oefeningKlaar(oef); } }
    }
    teken();
    return {
      totaal: lis.length,
      stand: function () { return gedaan; },
      volgende: function () { if (gedaan < lis.length) { gedaan += 1; teken(); } },
      tot: function (n) { while (gedaan < n && gedaan < lis.length) { gedaan += 1; } teken(); },
      reset: function () { gedaan = 0; gemeld = false; haal(oef, 'klaar'); var m = een('.melding.goed', oef); if (m) { haal(m, 'toon'); } teken(); }
    };
  }
  function melding(oef) {
    var m = een('.ws-melding', oef);
    return function (tekst, soort) { if (m) { m.textContent = tekst || ''; m.className = 'ws-melding' + (soort ? ' ' + soort : ''); } };
  }

  /* ---------- 12.1: onderdelen aanwijzen ---------- */
  var DOELEN_ONDERDELEN = ['logo', 'zoek', 'menu', 'banner', 'zijbalk', 'footer'];
  var NAMEN = { logo: 'het logo', zoek: 'de zoekbalk', menu: 'de navigatiebalk', banner: 'de banner', zijbalk: 'de zijbalk', footer: 'de footer (voettekst)', account: 'de inlogknop', inhoud: 'de hoofdinhoud' };

  function onderdelen(oef) {
    var ws = een('.ws', oef), l = lijst(oef), zeg = melding(oef), toon = een('.ws-toon-knop', oef);
    aan(toon, 'click', function () {
      if (heeft(ws, 'ws-toon')) { haal(ws, 'ws-toon'); haal(toon, 'actief'); toon.textContent = 'Toon de namen van de onderdelen'; }
      else { zet(ws, 'ws-toon'); zet(toon, 'actief'); toon.textContent = 'Verberg de namen'; }
    });
    aan(ws, 'click', function (e) {
      if (l.stand() >= l.totaal) { return; }
      var o = hoogOp(e.target, 'data-o', ws);
      if (!o) { zeg('Daar zit geen apart onderdeel. Probeer het opnieuw.', 'fout'); return; }
      var soort = o.getAttribute('data-o');
      if (soort === DOELEN_ONDERDELEN[l.stand()]) { zeg('Juist: dat is ' + NAMEN[soort] + '.', 'goed'); l.volgende(); }
      else { zeg('U klikte op ' + NAMEN[soort] + '. Zoek ' + NAMEN[DOELEN_ONDERDELEN[l.stand()]] + '.', 'fout'); }
    });
    aan(een('.wf-reset', oef), 'click', function () { l.reset(); zeg(''); haal(ws, 'ws-toon'); haal(toon, 'actief'); toon.textContent = 'Toon de namen van de onderdelen'; });
  }

  /* ---------- 12.2: menu's en navigeren ---------- */
  var PAGINA = {
    home: { t: 'Welkom bij de bibliotheek', k: [] , x: 'Dit is de startpagina. Hier staat nieuws en een overzicht van wat er te vinden is.' },
    boeken: { t: 'Boeken', k: [['home', 'Home']], x: 'Alle boeken in de collectie. Kies een categorie in het menu.' },
    kookboeken: { t: 'Kookboeken', k: [['home', 'Home'], ['boeken', 'Boeken']], x: 'Alle kookboeken, van simpele doordeweekse gerechten tot uitgebreide diners.' },
    romans: { t: 'Romans', k: [['home', 'Home'], ['boeken', 'Boeken']], x: 'Spannende, ontroerende en grappige romans.' },
    contact: { t: 'Contact', k: [['home', 'Home']], x: 'Neem contact met ons op via het formulier of kom langs aan de balie.' }
  };

  function menus(oef) {
    var ws = een('.ws', oef), l = lijst(oef), zeg = melding(oef);
    var st = { w: 'pc', p: 'home', menu: false, sub: false };
    var volgorde = ['w-tel', 'menu-open', 'p-kookboeken', 'k-boeken', 'logo-home', 'w-pc', 'p-romans'];
    function gebeurd(naam) { if (volgorde[l.stand()] === naam) { l.volgende(); } }
    function pas(naam) { st.p = naam; st.menu = false; st.sub = false; }
    function el(tag, klas, tekst, fn) { var e = document.createElement(tag); if (klas) { e.className = klas; } if (tekst) { e.textContent = tekst; } if (fn) { aan(e, 'click', fn); } return e; }
    function teken() {
      ws.innerHTML = '';
      if (st.w === 'tel') { zet(ws, 'ws-smal'); } else { haal(ws, 'ws-smal'); }
      var balk = el('div', 'ws-balk'); balk.innerHTML = '<span class="ws-slot">&#128274; Veilig</span> www.bibliotheek-voorbeeld.nl'; ws.appendChild(balk);
      var kop = el('div', 'ws-kop');
      kop.appendChild(el('div', 'ws-logo', 'Bibliotheek', function () { pas('home'); gebeurd('logo-home'); teken(); }));
      if (st.w === 'tel') {
        var b = el('div', 'ws-burger', '', function () { st.menu = !st.menu; if (st.menu) { gebeurd('menu-open'); } teken(); });
        b.title = 'Menu'; b.innerHTML = '<span></span><span></span><span></span>';
        kop.appendChild(b);
      }
      ws.appendChild(kop);
      if (st.w === 'tel') {
        if (st.menu) {
          var ml = el('div', 'ws-menu-lijst');
          ml.appendChild(el('div', '', 'Home', function () { pas('home'); teken(); }));
          ml.appendChild(el('div', '', st.sub ? 'Boeken ▴' : 'Boeken ▾', function () { st.sub = !st.sub; teken(); }));
          if (st.sub) {
            ml.appendChild(el('div', 'ws-sub', 'Kookboeken', function () { pas('kookboeken'); gebeurd('p-kookboeken'); teken(); }));
            ml.appendChild(el('div', 'ws-sub', 'Romans', function () { pas('romans'); gebeurd('p-romans'); teken(); }));
          }
          ml.appendChild(el('div', '', 'Contact', function () { pas('contact'); teken(); }));
          ws.appendChild(ml);
        }
      } else {
        var nav = el('div', 'ws-nav');
        nav.appendChild(el('span', '', 'Home', function () { pas('home'); teken(); }));
        var dr = el('div', 'ws-drop');
        dr.appendChild(el('button', '', st.sub ? 'Boeken ▴' : 'Boeken ▾', function () { st.sub = !st.sub; teken(); }));
        if (st.sub) {
          var dd = el('div', 'ws-dropdown');
          dd.appendChild(el('div', '', 'Kookboeken', function () { pas('kookboeken'); gebeurd('p-kookboeken'); teken(); }));
          dd.appendChild(el('div', '', 'Romans', function () { pas('romans'); gebeurd('p-romans'); teken(); }));
          dr.appendChild(dd);
        }
        nav.appendChild(dr);
        nav.appendChild(el('span', '', 'Contact', function () { pas('contact'); teken(); }));
        ws.appendChild(nav);
      }
      var pg = PAGINA[st.p], kr = el('div', 'ws-kruimel'), i;
      for (i = 0; i < pg.k.length; i++) {
        (function (k) {
          kr.appendChild(el('button', 'ws-link', k[1], function () { pas(k[0]); if (k[0] === 'boeken') { gebeurd('k-boeken'); } teken(); }));
          kr.appendChild(document.createTextNode(' › '));
        })(pg.k[i]);
      }
      kr.appendChild(document.createTextNode(pg.t));
      ws.appendChild(kr);
      var inh = el('div', 'ws-hoofd'); inh.innerHTML = '<div class="ws-tekst"><h5></h5><p></p></div>';
      een('h5', inh).textContent = pg.t; een('p', inh).textContent = pg.x;
      ws.appendChild(inh);
    }
    aan(een('.ws-w-pc', oef), 'click', function () { st.w = 'pc'; st.menu = false; st.sub = false; haal(een('.ws-w-tel', oef), 'actief'); zet(een('.ws-w-pc', oef), 'actief'); gebeurd('w-pc'); teken(); });
    aan(een('.ws-w-tel', oef), 'click', function () { st.w = 'tel'; st.menu = false; st.sub = false; haal(een('.ws-w-pc', oef), 'actief'); zet(een('.ws-w-tel', oef), 'actief'); gebeurd('w-tel'); teken(); });
    aan(een('.wf-reset', oef), 'click', function () {
      st.w = 'pc'; st.p = 'home'; st.menu = false; st.sub = false; l.reset(); zeg('');
      zet(een('.ws-w-pc', oef), 'actief'); haal(een('.ws-w-tel', oef), 'actief'); teken();
    });
    teken();
  }

  /* ---------- 12.3: zoeken, filteren en sorteren ---------- */
  var BOEKEN = [
    ['Koken met seizoensgroenten', 19.95], ['Koken voor beginners', 14.50], ['Het grote kookboek', 34.95], ['Koken in één pan', 17.95],
    ['Snel koken door de week', 15.95], ['Koken zonder vlees', 21.50], ['Bakken en koken met kinderen', 12.95], ['Kookboek voor twee', 18.50],
    ['Italiaans koken', 24.95], ['Soepen om van te koken', 16.50], ['Reizen door Friesland', 22.50], ['De rivier (roman)', 15.00],
    ['Wandelen in de Alpen', 27.50], ['Een zomer in Zeeland (roman)', 13.50]
  ];
  function prijsTekst(p) { return '€ ' + p.toFixed(2).replace('.', ','); }

  function zoeken(oef) {
    var ws = een('.ws', oef), l = lijst(oef), zeg = melding(oef);
    var st = { q: '', prijs: false, sort: 'rel', pagina: 1 }, PER = 4;
    ws.innerHTML = '<div class="ws-balk"><span class="ws-slot">&#128274; Veilig</span> www.boekenwinkel-voorbeeld.nl</div>' +
      '<div class="ws-kop"><div class="ws-logo">Boekenwinkel</div><form class="ws-zoek"><input type="text" placeholder="Zoek een boek" autocomplete="off"><button type="submit">Zoek</button></form></div>' +
      '<div class="ws-filters"><label><input type="checkbox" class="ws-f-prijs"> Tot € 20</label><label>Sorteren: <select class="ws-f-sort"><option value="rel">Meest relevant</option><option value="laag">Prijs: laag naar hoog</option><option value="hoog">Prijs: hoog naar laag</option></select></label></div>' +
      '<div class="ws-hoofd"><p class="ws-aantal"></p><div class="ws-res"></div><div class="ws-pag"></div></div>';
    var invoer = een('input[type=text]', ws), res = een('.ws-res', ws), pag = een('.ws-pag', ws), aantal = een('.ws-aantal', ws);
    function voorwaarden() {
      return [function () { return st.q.toLowerCase().indexOf('kok') !== -1; }, function () { return st.prijs; }, function () { return st.sort === 'laag'; }, function () { return st.pagina === 2; }];
    }
    function teken() {
      var lijstB = [], i, q = st.q.toLowerCase();
      for (i = 0; i < BOEKEN.length; i++) {
        if (q && BOEKEN[i][0].toLowerCase().indexOf(q) === -1) { continue; }
        if (st.prijs && BOEKEN[i][1] > 20) { continue; }
        lijstB.push(BOEKEN[i]);
      }
      if (st.sort === 'laag') { lijstB.sort(function (a, b) { return a[1] - b[1]; }); }
      if (st.sort === 'hoog') { lijstB.sort(function (a, b) { return b[1] - a[1]; }); }
      var paginas = Math.max(1, Math.ceil(lijstB.length / PER));
      if (st.pagina > paginas) { st.pagina = paginas; }
      aantal.textContent = lijstB.length + (lijstB.length === 1 ? ' resultaat' : ' resultaten') + (st.q ? ' voor ‘' + st.q + '’' : '');
      res.innerHTML = '';
      var van = (st.pagina - 1) * PER;
      for (i = van; i < Math.min(lijstB.length, van + PER); i++) {
        var r = document.createElement('div'); r.className = 'ws-res-rij';
        var a = document.createElement('span'); a.textContent = lijstB[i][0];
        var b = document.createElement('strong'); b.textContent = prijsTekst(lijstB[i][1]);
        r.appendChild(a); r.appendChild(b); res.appendChild(r);
      }
      if (!lijstB.length) { res.textContent = 'Geen resultaten gevonden. Probeer een ander woord of haal een filter weg.'; }
      pag.innerHTML = '';
      if (paginas > 1) {
        pag.appendChild(document.createTextNode('Pagina: '));
        for (i = 1; i <= paginas; i++) {
          (function (n) {
            var k = document.createElement('button'); k.type = 'button'; k.textContent = n; if (n === st.pagina) { k.className = 'actief'; }
            aan(k, 'click', function () { st.pagina = n; teken(); controleer(); });
            pag.appendChild(k);
          })(i);
        }
        if (st.pagina < paginas) {
          var vlg = document.createElement('button'); vlg.type = 'button'; vlg.textContent = 'Volgende ›';
          aan(vlg, 'click', function () { st.pagina += 1; teken(); controleer(); });
          pag.appendChild(vlg);
        }
      }
    }
    function controleer() {
      var v = voorwaarden();
      while (l.stand() < l.totaal && v[l.stand()]()) { l.volgende(); }
    }
    aan(een('form', ws), 'submit', function (e) { e.preventDefault(); st.q = invoer.value.replace(/^\s+|\s+$/g, ''); st.pagina = 1; teken(); controleer(); });
    aan(een('.ws-f-prijs', ws), 'change', function () { st.prijs = this.checked; st.pagina = 1; teken(); controleer(); });
    aan(een('.ws-f-sort', ws), 'change', function () { st.sort = this.value; st.pagina = 1; teken(); controleer(); });
    aan(een('.wf-reset', oef), 'click', function () {
      st.q = ''; st.prijs = false; st.sort = 'rel'; st.pagina = 1; invoer.value = '';
      een('.ws-f-prijs', ws).checked = false; een('.ws-f-sort', ws).value = 'rel'; l.reset(); zeg(''); teken();
    });
    teken();
  }

  /* ---------- 12.4: cookies, pop-ups, carrousel en veelgestelde vragen ---------- */
  function extra(oef) {
    var ws = een('.ws', oef), l = lijst(oef), zeg = melding(oef);
    var flags = { popup: false, cookie: false, slide: false, faq: false };
    var popup = een('.ws-popup', ws), cookie = een('.ws-cookie', ws), slides = alle('.ws-slide', ws), stippen = een('.ws-stippen', ws), huidig = 0;
    function meld() {
      var n = 0, k;
      for (k in flags) { if (flags.hasOwnProperty(k) && flags[k]) { n += 1; } }
      var lis = alle('li[data-c]', oef), i;
      for (i = 0; i < lis.length; i++) { haal(lis[i], 'huidig'); }
      for (i = 0; i < lis.length; i++) { if (flags[lis[i].getAttribute('data-c')]) { zet(lis[i], 'ok'); } else { haal(lis[i], 'ok'); } }
      if (n === 4) { l.tot(4); }
    }
    function slideTeken() {
      var i, s = '';
      for (i = 0; i < slides.length; i++) { slides[i].style.display = i === huidig ? 'block' : 'none'; s += (i === huidig ? '<b>●</b> ' : '○ '); }
      stippen.innerHTML = s;
    }
    aan(een('.ws-sluit', ws), 'click', function () { popup.style.display = 'none'; flags.popup = true; zeg('Het pop-upvenster is gesloten met het kruisje.', 'goed'); meld(); });
    aan(een('.ws-actie', ws), 'click', function () { zeg('Dat is de knop van de adverteerder. Het kruisje om te sluiten zit meestal rechtsboven in het pop-upvenster.', 'fout'); });
    function kiesCookie(alleenNodig, tekst) {
      cookie.style.display = 'none';
      flags.cookie = alleenNodig;
      zeg(tekst, alleenNodig ? 'goed' : 'fout');
      meld();
    }
    aan(een('.ws-c-alles', ws), 'click', function () { kiesCookie(false, 'U heeft alle cookies geaccepteerd, ook de cookies die uw gedrag volgen. Kies Opnieuw beginnen om het nog eens te proberen.'); });
    aan(een('.ws-c-nodig', ws), 'click', function () { kiesCookie(true, 'U heeft alleen de noodzakelijke cookies gekozen. De website werkt dan gewoon, zonder volgen en reclamecookies.'); });
    aan(een('.ws-c-instel', ws), 'click', function () { var p = een('.ws-instel', ws); p.style.display = p.style.display === 'block' ? 'none' : 'block'; });
    aan(een('.ws-c-opslaan', ws), 'click', function () {
      var a = een('.ws-i-analyse', ws).checked, r = een('.ws-i-reclame', ws).checked;
      if (!a && !r) { kiesCookie(true, 'U heeft in de instellingen alle extra cookies uitgezet. Dat is hetzelfde als alleen noodzakelijke cookies.'); }
      else { kiesCookie(false, 'U heeft nog cookies aan laten staan. Zet voor Alleen noodzakelijke cookies beide schakelaars uit. Kies Opnieuw beginnen om het nog eens te proberen.'); }
    });
    aan(een('.ws-pijl-l', ws), 'click', function () { huidig = (huidig + slides.length - 1) % slides.length; slideTeken(); });
    aan(een('.ws-pijl-r', ws), 'click', function () { huidig = (huidig + 1) % slides.length; slideTeken(); if (huidig === 2) { flags.slide = true; meld(); } });
    alle('.ws-vraagknop', ws).forEach(function (k) {
      aan(k, 'click', function () {
        var antw = k.nextSibling; while (antw && antw.nodeType !== 1) { antw = antw.nextSibling; }
        var open = antw.style.display === 'block';
        antw.style.display = open ? 'none' : 'block';
        if (!open) { flags.faq = true; meld(); }
      });
    });
    aan(een('.ws-chat', ws), 'click', function () { zeg('Dit is een chatknop: hiermee kunt u met de klantenservice van de website praten.', ''); });
    aan(een('.wf-reset', oef), 'click', function () {
      flags.popup = flags.cookie = flags.slide = flags.faq = false; popup.style.display = 'block'; cookie.style.display = 'block';
      een('.ws-instel', ws).style.display = 'none'; een('.ws-i-analyse', ws).checked = true; een('.ws-i-reclame', ws).checked = true;
      alle('.ws-antw', ws).forEach(function (a) { a.style.display = 'none'; }); huidig = 0; slideTeken(); l.reset(); zeg(''); meld();
    });
    slideTeken(); meld();
  }

  function start() {
    alle('.oefening[data-type="website"]').forEach(function (oef) {
      var s = oef.getAttribute('data-website');
      if (s === 'onderdelen') { onderdelen(oef); }
      else if (s === 'menus') { menus(oef); }
      else if (s === 'zoeken') { zoeken(oef); }
      else if (s === 'extra') { extra(oef); }
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start, false); } else { start(); }
})();
