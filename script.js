/* script.js - navigatie en de kleine oefeningen (ES5, werkt offline) */
(function () {
  'use strict';
  document.documentElement.className += ' js';

  /* ---------- Hulpfuncties ---------- */
  function alle(sel, wortel) { return Array.prototype.slice.call((wortel || document).querySelectorAll(sel)); }
  function een(sel, wortel) { return (wortel || document).querySelector(sel); }
  function heeft(e, k) { return (' ' + e.className + ' ').indexOf(' ' + k + ' ') !== -1; }
  function zet(e, k) { if (!heeft(e, k)) { e.className = e.className ? e.className + ' ' + k : k; } }
  function haal(e, k) { e.className = (' ' + e.className + ' ').split(' ' + k + ' ').join(' ').replace(/^\s+|\s+$/g, ''); }
  function omhoog(e, k) { while (e && e.nodeType === 1) { if (heeft(e, k)) { return e; } e = e.parentNode; } return null; }

  /* ---------- Voortgang (blijft bewaard in de browser, indien mogelijk) ---------- */
  var SLEUTEL = 'leer-computer-voortgang-v2';
  function leesVoortgang() {
    try { var t = window.localStorage.getItem(SLEUTEL); return t ? JSON.parse(t) : {}; } catch (e) { return {}; }
  }
  function bewaarVoortgang(o) { try { window.localStorage.setItem(SLEUTEL, JSON.stringify(o)); } catch (e) { /* niets */ } }
  function markeerLink(id) {
    var a = een('#zijbalk a[data-pagina="' + id + '"]');
    if (a) { zet(a, 'klaar'); }
  }

  /* Wordt ook door bureaublad.js aangeroepen */
  function oefeningKlaar(oef) {
    zet(oef, 'klaar');
    var melding = een('.melding.goed', oef);
    if (melding) { zet(melding, 'toon'); }
    var pagina = omhoog(oef, 'pagina');
    if (!pagina) { return; }
    var oefs = alle('.oefening', pagina), i, allemaal = true;
    for (i = 0; i < oefs.length; i++) { if (!heeft(oefs[i], 'klaar')) { allemaal = false; } }
    if (allemaal) {
      var v = leesVoortgang();
      v[pagina.id] = 1;
      bewaarVoortgang(v);
      markeerLink(pagina.id);
    }
  }
  window.oefeningKlaar = oefeningKlaar;

  /* ---------- Navigatie ---------- */
  var links = alle('#zijbalk a[data-pagina]');

  function bouwVolgendeKnoppen() {
    var i, ids = [];
    for (i = 0; i < links.length; i++) { ids.push(links[i].getAttribute('data-pagina')); }
    for (i = 0; i < ids.length; i++) {
      var pagina = document.getElementById(ids[i]);
      if (!pagina) { continue; }
      var blok = document.createElement('p');
      blok.className = 'volgende';
      if (i > 0) {
        var a1 = document.createElement('a');
        a1.className = 'knop knop-licht';
        a1.href = '#' + ids[i - 1];
        a1.textContent = '← Vorige: ' + links[i - 1].textContent.replace(/^\s+|\s+$/g, '');
        blok.appendChild(a1);
      }
      if (i < ids.length - 1) {
        var a2 = document.createElement('a');
        a2.className = 'knop';
        a2.href = '#' + ids[i + 1];
        a2.textContent = 'Volgende: ' + links[i + 1].textContent.replace(/^\s+|\s+$/g, '') + ' →';
        blok.appendChild(a2);
      }
      pagina.appendChild(blok);
    }
  }

  function toonPagina() {
    var id = window.location.hash.replace('#', '');
    var paginas = alle('.pagina'), i, gevonden = false;
    for (i = 0; i < paginas.length; i++) { if (paginas[i].id === id) { gevonden = true; } }
    if (!gevonden) { id = paginas[0].id; }

    for (i = 0; i < paginas.length; i++) {
      haal(paginas[i], 'zichtbaar');
      if (paginas[i].id === id) { zet(paginas[i], 'zichtbaar'); }
    }
    for (i = 0; i < links.length; i++) {
      haal(links[i], 'actief');
      if (links[i].getAttribute('data-pagina') === id) { zet(links[i], 'actief'); }
    }
    var hoofdstukken = alle('#zijbalk .hoofdstuk');
    for (i = 0; i < hoofdstukken.length; i++) {
      var open = !!een('a[data-pagina="' + id + '"]', hoofdstukken[i]);
      if (open) { zet(hoofdstukken[i], 'open'); } else { haal(hoofdstukken[i], 'open'); }
    }
    document.getElementById('inhoud').scrollTop = 0;

    /* oefeningen in de nagebootste computer starten pas als de pagina zichtbaar is */
    var sims = alle('.sim[data-scenario]', document.getElementById(id));
    for (i = 0; i < sims.length; i++) {
      if (!sims[i].getAttribute('data-gestart')) {
        sims[i].setAttribute('data-gestart', '1');
        if (window.Bureaublad) { window.Bureaublad.start(sims[i]); }
      }
    }
  }
  window.addEventListener('hashchange', toonPagina);

  /* ---------- Hoofdstuk 1: muisoefeningen ---------- */
  function meldingTonen(oef, soort, aan) {
    var m = een('.melding.' + soort, oef);
    if (m) { if (aan) { zet(m, 'toon'); } else { haal(m, 'toon'); } }
  }
  function opnieuwKnop(oef, reset) {
    var k = een('.opnieuw', oef);
    if (!k) { return; }
    k.addEventListener('click', function () {
      reset();
      meldingTonen(oef, 'goed', false);
      meldingTonen(oef, 'tip', false);
      haal(oef, 'klaar');
    });
  }
  function telGroen(lijst) {
    var n = 0, i;
    for (i = 0; i < lijst.length; i++) { if (heeft(lijst[i], 'groen')) { n += 1; } }
    return n;
  }

  var oefLinks = document.getElementById('oef-links');
  if (oefLinks) {
    var cirkels = alle('.cirkel', oefLinks);
    cirkels.forEach(function (c) {
      c.addEventListener('click', function () {
        zet(c, 'groen');
        if (telGroen(cirkels) === cirkels.length) { oefeningKlaar(oefLinks); }
      });
    });
    opnieuwKnop(oefLinks, function () { cirkels.forEach(function (c) { haal(c, 'groen'); }); });
  }

  var oefRechts = document.getElementById('oef-rechts');
  if (oefRechts) {
    var vierk = alle('.vierkant', oefRechts);
    vierk.forEach(function (v) {
      v.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        meldingTonen(oefRechts, 'tip', false);
        zet(v, 'groen');
        if (telGroen(vierk) === vierk.length) { oefeningKlaar(oefRechts); }
      });
      v.addEventListener('click', function () { if (!heeft(v, 'groen')) { meldingTonen(oefRechts, 'tip', true); } });
    });
    opnieuwKnop(oefRechts, function () { vierk.forEach(function (v) { haal(v, 'groen'); }); });
  }

  var oefScroll = document.getElementById('oef-scroll');
  if (oefScroll) {
    een('.scroll-knop', oefScroll).addEventListener('click', function () { oefeningKlaar(oefScroll); });
  }

  var voornaam = document.getElementById('voornaam');
  if (voornaam) {
    var oefTypen = document.getElementById('oef-typen');
    voornaam.addEventListener('input', function () {
      var t = voornaam.value.replace(/^\s+|\s+$/g, '');
      document.getElementById('naam-uit').textContent = t;
      if (t.length >= 2) { oefeningKlaar(oefTypen); } else { haal(oefTypen, 'klaar'); meldingTonen(oefTypen, 'goed', false); }
    });
  }

  /* ---------- Hoofdstuk 2: toetsenbord ---------- */
  function codeVan(e) {
    if (e.code) { return e.code; }
    var k = e.key || '';
    if (k.length === 1 && /[a-z]/i.test(k)) { return 'Key' + k.toUpperCase(); }
    if (k.length === 1 && /[0-9]/.test(k)) { return 'Digit' + k; }
    var m = { ' ': 'Space', 'Enter': 'Enter', 'Backspace': 'Backspace', 'Shift': 'ShiftLeft', 'Control': 'ControlLeft', 'Alt': 'AltLeft', 'CapsLock': 'CapsLock', ',': 'Comma', '.': 'Period', '-': 'Minus' };
    return m[k] || k;
  }
  function bouwToetsenbord(houder) {
    var rijen = [
      [['Digit1', '1'], ['Digit2', '2'], ['Digit3', '3'], ['Digit4', '4'], ['Digit5', '5'], ['Digit6', '6'], ['Digit7', '7'], ['Digit8', '8'], ['Digit9', '9'], ['Digit0', '0'], ['Minus', '-'], ['Backspace', 'Backspace', 90]],
      [['KeyQ', 'Q'], ['KeyW', 'W'], ['KeyE', 'E'], ['KeyR', 'R'], ['KeyT', 'T'], ['KeyY', 'Y'], ['KeyU', 'U'], ['KeyI', 'I'], ['KeyO', 'O'], ['KeyP', 'P']],
      [['CapsLock', 'Caps Lock', 70], ['KeyA', 'A'], ['KeyS', 'S'], ['KeyD', 'D'], ['KeyF', 'F'], ['KeyG', 'G'], ['KeyH', 'H'], ['KeyJ', 'J'], ['KeyK', 'K'], ['KeyL', 'L'], ['Enter', 'Enter', 78]],
      [['ShiftLeft', 'Shift', 86], ['KeyZ', 'Z'], ['KeyX', 'X'], ['KeyC', 'C'], ['KeyV', 'V'], ['KeyB', 'B'], ['KeyN', 'N'], ['KeyM', 'M'], ['Comma', ','], ['Period', '.'], ['ShiftRight', 'Shift', 86]],
      [['ControlLeft', 'Ctrl', 54], ['AltLeft', 'Alt', 46], ['Space', 'Spatiebalk', 250], ['AltRight', 'Alt Gr', 56], ['ControlRight', 'Ctrl', 54]]
    ];
    var r, k;
    for (r = 0; r < rijen.length; r++) {
      var rij = document.createElement('div');
      rij.className = 'tb-rij';
      for (k = 0; k < rijen[r].length; k++) {
        var t = document.createElement('div');
        t.className = 'tb-toets';
        t.setAttribute('data-code', rijen[r][k][0]);
        t.textContent = rijen[r][k][1];
        t.style.width = (rijen[r][k][2] || 40) + 'px';
        rij.appendChild(t);
      }
      houder.appendChild(rij);
    }
  }
  function toetsOefening(oef) {
    var vak = een('.toetsvak', oef), bord = een('.toetsenbord', oef);
    var vereist = oef.getAttribute('data-vereist').split(','), gedaan = {};
    bouwToetsenbord(bord);
    function lichtOp(code, aan) {
      var t = een('.tb-toets[data-code="' + code + '"]', bord);
      if (t) { if (aan) { zet(t, 'in'); } else { haal(t, 'in'); } }
    }
    vak.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') { return; }
      e.preventDefault();
      var code = codeVan(e);
      lichtOp(code, true);
      var i, alles = true;
      for (i = 0; i < vereist.length; i++) {
        if (vereist[i] === code) {
          gedaan[code] = true;
          var li = een('li[data-toets="' + code + '"]', oef);
          if (li) { zet(li, 'klaar'); }
        }
        if (!gedaan[vereist[i]]) { alles = false; }
      }
      if (alles) { oefeningKlaar(oef); }
    });
    vak.addEventListener('keyup', function (e) { lichtOp(codeVan(e), false); });
    vak.addEventListener('blur', function () {
      alle('.tb-toets.in', bord).forEach(function (t) { haal(t, 'in'); });
    });
  }
  function overtypOefening(oef) {
    var doel = oef.getAttribute('data-doel');
    var inp = een('.tekstvak', oef), status = een('.overtyp-status', oef), caps = een('.caps-status', oef);
    een('.doeltekst', oef).textContent = doel;
    inp.addEventListener('input', function () {
      var w = inp.value, i = 0;
      if (w === doel) { status.textContent = 'De tekst is gelijk aan de voorbeeldzin.'; oefeningKlaar(oef); return; }
      haal(oef, 'klaar');
      var m = een('.melding.goed', oef);
      if (m) { haal(m, 'toon'); }
      if (!w) { status.textContent = ''; return; }
      while (i < w.length && i < doel.length && w.charAt(i) === doel.charAt(i)) { i += 1; }
      if (i === w.length) { status.textContent = 'Ingevoerd: ' + w.length + ' van ' + doel.length + ' tekens.'; }
      else { status.textContent = 'Let op: het verschil begint bij teken ' + (i + 1) + '. Wis met Backspace en probeer opnieuw.'; }
    });
    if (caps) {
      var controle = function (e) {
        if (e.getModifierState) { caps.textContent = e.getModifierState('CapsLock') ? 'Caps Lock staat aan: er worden hoofdletters getypt.' : ''; }
      };
      inp.addEventListener('keydown', controle);
      inp.addEventListener('keyup', controle);
    }
  }
  function stapKlaar(oef, naam) {
    var li = een('li[data-stap="' + naam + '"]', oef);
    if (li) { zet(li, 'klaar'); }
    var alleLi = alle('li[data-stap]', oef), i, allemaal = true;
    for (i = 0; i < alleLi.length; i++) { if (!heeft(alleLi[i], 'klaar')) { allemaal = false; } }
    if (allemaal) { oefeningKlaar(oef); }
  }
  function sneltoetsOefening(oef) {
    var bron = een('.sn-bron', oef), doel = een('.sn-doel', oef);
    function alleGekozen() {
      if (bron.selectionStart === 0 && bron.selectionEnd === bron.value.length && bron.value.length > 0) { stapKlaar(oef, 'alles'); }
    }
    bron.addEventListener('select', alleGekozen);
    bron.addEventListener('keyup', alleGekozen);
    bron.addEventListener('mouseup', alleGekozen);
    bron.addEventListener('copy', function () { stapKlaar(oef, 'kopie'); });
    doel.addEventListener('paste', function () {
      setTimeout(function () { if (doel.value.indexOf(bron.value) !== -1) { stapKlaar(oef, 'plak'); } }, 0);
    });
    var voor = '';
    function terugGedaan() { if (voor.length > 0 && doel.value.length < voor.length) { stapKlaar(oef, 'terug'); } }
    doel.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.keyCode === 90 || e.key === 'z' || e.key === 'Z')) { voor = doel.value; }
    });
    doel.addEventListener('keyup', function (e) {
      if (e.keyCode === 90 || e.key === 'z' || e.key === 'Z') { terugGedaan(); }
    });
    doel.addEventListener('input', function (e) {
      if (e.inputType === 'historyUndo') { stapKlaar(oef, 'terug'); }
    });
  }

  /* ---------- Hoofdstuk 8: wachtwoordmeter en vragen ---------- */
  var VEELGEBRUIKT = ['wachtwoord', 'password', 'welkom', '123456', 'qwerty', 'geheim', 'abcdef', '111111', 'iloveyou', 'admin', 'letmein', 'amsterdam', 'voetbal'];
  function wachtwoordOefening(oef) {
    var inp = een('.tekstvak', oef), sterkte = een('.sterkte', oef);
    function ok(naam, waar) {
      var li = een('li[data-c="' + naam + '"]', oef);
      if (li) { if (waar) { zet(li, 'ok'); } else { haal(li, 'ok'); } }
    }
    inp.addEventListener('input', function () {
      var w = inp.value, l = w.toLowerCase(), i, algemeen = w.length > 0;
      for (i = 0; i < VEELGEBRUIKT.length; i++) { if (l.indexOf(VEELGEBRUIKT[i]) !== -1) { algemeen = false; } }
      if (/^(.)\1+$/.test(w) || /^[0-9]+$/.test(w)) { algemeen = false; }
      var soorten = 0;
      if (/[a-z]/.test(w)) { soorten += 1; }
      if (/[A-Z]/.test(w)) { soorten += 1; }
      if (/[0-9]/.test(w)) { soorten += 1; }
      if (/[^a-zA-Z0-9]/.test(w)) { soorten += 1; }
      var lang = w.length >= 12, mix = soorten >= 2;
      ok('lengte', lang); ok('algemeen', algemeen); ok('mix', mix);
      if (!w) { sterkte.textContent = ''; haal(oef, 'klaar'); meldingTonen(oef, 'goed', false); return; }
      if (lang && algemeen && mix) { sterkte.textContent = 'Beoordeling: sterk'; oefeningKlaar(oef); }
      else { sterkte.textContent = 'Beoordeling: nog niet sterk genoeg'; haal(oef, 'klaar'); meldingTonen(oef, 'goed', false); }
    });
  }
  function vragenOefening(oef) {
    var vragen = alle('.vraag', oef), status = een('.vragen-status', oef);
    function tel() {
      var n = 0, i;
      for (i = 0; i < vragen.length; i++) { if (heeft(vragen[i], 'beantwoord')) { n += 1; } }
      status.textContent = 'Juist beantwoord: ' + n + ' van ' + vragen.length;
      if (n === vragen.length) { oefeningKlaar(oef); }
    }
    vragen.forEach(function (v) {
      var knoppen = alle('button', v), uitleg = een('.uitleg-antwoord', v);
      knoppen.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('data-k') === v.getAttribute('data-goed')) {
            zet(b, 'goed'); zet(v, 'beantwoord');
            knoppen.forEach(function (x) { x.disabled = true; });
            uitleg.textContent = 'Juist. ' + v.getAttribute('data-uitleg');
            tel();
          } else {
            zet(b, 'fout');
            b.disabled = true;
            uitleg.textContent = 'Niet juist. Lees nog eens goed en kies een ander antwoord.';
          }
        });
      });
    });
    status.textContent = 'Juist beantwoord: 0 van ' + vragen.length;
  }

  /* ---------- Opstarten ---------- */
  alle('.oefening[data-type="toetsen"]').forEach(toetsOefening);
  alle('.oefening[data-type="overtypen"]').forEach(overtypOefening);
  alle('.oefening[data-type="sneltoetsen"]').forEach(sneltoetsOefening);
  alle('.oefening[data-type="wachtwoord"]').forEach(wachtwoordOefening);
  alle('.oefening[data-type="vragen"]').forEach(vragenOefening);

  var vg = leesVoortgang(), p;
  for (p in vg) { if (vg.hasOwnProperty(p)) { markeerLink(p); } }
  bouwVolgendeKnoppen();
  toonPagina();
})();

/* Aanwijzing "meer onderaan" voor als de scrollbalk niet goed zichtbaar is */
(function () {
  var inhoud = document.getElementById('inhoud');
  var hint = document.getElementById('scrollhint');
  if (!inhoud || !hint) { return; }
  function bijwerken() {
    var meer = inhoud.scrollHeight - inhoud.scrollTop - inhoud.clientHeight > 60;
    hint.style.display = meer ? 'block' : 'none';
  }
  hint.onclick = function () {
    var doel = inhoud.scrollTop + Math.round(inhoud.clientHeight * 0.8);
    inhoud.scrollTop = doel;
    bijwerken();
  };
  inhoud.onscroll = bijwerken;
  window.addEventListener('resize', bijwerken, false);
  window.addEventListener('hashchange', function () { setTimeout(bijwerken, 50); }, false);
  setInterval(bijwerken, 400);
  bijwerken();
})();

