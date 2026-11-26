/* Hoofdstuk 11: formulieren invullen. Laden in index.html VOOR script.js.
   Eenvoudig JavaScript (geen pijlfuncties, let of const) voor oudere laptops. */
(function () {
  'use strict';

  function alle(sel, wortel) { return Array.prototype.slice.call((wortel || document).querySelectorAll(sel)); }
  function een(sel, wortel) { return (wortel || document).querySelector(sel); }
  function heeft(e, k) { return (' ' + e.className + ' ').indexOf(' ' + k + ' ') !== -1; }
  function zet(e, k) { if (!heeft(e, k)) { e.className = (e.className ? e.className + ' ' : '') + k; } }
  function haal(e, k) { e.className = (' ' + e.className + ' ').replace(' ' + k + ' ', ' ').replace(/^\s+|\s+$/g, ''); }
  function waarde(f, naam) { var e = f.elements[naam]; return e ? (e.value || '') : ''; }
  function trim(s) { return (s || '').replace(/^\s+|\s+$/g, ''); }
  function aan(e, ev, fn) { e.addEventListener(ev, fn, false); }

  /* ---------- Opmaak ---------- */
  (function () {
    var css = '' +
      '.webform { max-width: 720px; margin: 12px 0; border: 3px solid #8a95a3; border-radius: 8px; background: #fff; overflow: hidden; }' +
      '.wf-balk { background: #e3e8ef; border-bottom: 2px solid #b9c2cd; padding: 8px 14px; font-size: 16px; color: #333; }' +
      '.wf-slot { color: #2e7d32; font-weight: bold; margin-right: 8px; }' +
      '.wf-body { padding: 8px 22px 18px; }' +
      '.wf-body h4 { font-size: 22px; margin: 14px 0 4px; }' +
      '.wf-rij { margin: 14px 0; }' +
      '.wf-rij > label, .wf-rij > .wf-label { display: block; font-weight: bold; margin-bottom: 4px; font-size: 18px; }' +
      '.wf-body input[type=text], .wf-body input[type=password], .wf-body select, .wf-body textarea { display: block; width: 100%; max-width: 520px; font-size: 18px; font-family: inherit; padding: 8px 10px; border: 2px solid #8a95a3; border-radius: 4px; background: #fff; box-sizing: border-box; }' +
      '.wf-body textarea { height: 100px; resize: vertical; }' +
      '.wf-body input:focus, .wf-body select:focus, .wf-body textarea:focus { border-color: #1565c0; outline: 3px solid #bcd7f7; }' +
      '.wf-ster { color: #c62828; font-weight: bold; }' +
      '.wf-hint { color: #555; font-size: 15px; margin: 3px 0 0; }' +
      '.wf-keuze { display: block; margin: 6px 0; font-size: 18px; cursor: pointer; }' +
      '.wf-keuze input { width: 24px; height: 24px; margin: 0 10px 0 0; vertical-align: middle; cursor: pointer; }' +
      '.wf-fout { display: none; color: #b00020; font-weight: bold; font-size: 16px; margin: 4px 0 0; }' +
      '.wf-rij.ongeldig .wf-fout { display: block; }' +
      '.wf-rij.ongeldig input[type=text], .wf-rij.ongeldig input[type=password], .wf-rij.ongeldig select, .wf-rij.ongeldig textarea { border-color: #b00020; background: #fff5f5; }' +
      '.wf-samenvatting { display: none; background: #fde0dc; border: 2px solid #b00020; color: #7a0014; font-weight: bold; padding: 8px 12px; border-radius: 6px; margin: 12px 0; }' +
      '.wf-knop { font-size: 18px; font-family: inherit; background: #1565c0; color: #fff; border: 2px solid #0d47a1; border-radius: 6px; padding: 9px 22px; cursor: pointer; }' +
      '.wf-knop:hover { background: #0d47a1; }' +
      '.wf-knop-licht { background: #fff; color: #1565c0; }' +
      '.wf-knop-licht:hover { background: #eef4fb; }' +
      '.wf-bevestiging { display: none; background: #d9f2d9; border: 2px solid #2e7d32; color: #14531a; padding: 12px 16px; border-radius: 6px; margin: 14px 0; }' +
      '.wf-link { color: #1565c0; text-decoration: underline; cursor: pointer; background: none; border: none; font: inherit; padding: 0; }' +
      '.wf-voorwaarden { display: none; max-height: 130px; overflow-y: scroll; border: 2px solid #b9c2cd; background: #f7f9fb; padding: 6px 14px; margin: 8px 0; font-size: 15px; }' +
      '.wf-robot { display: inline-block; border: 2px solid #b9c2cd; background: #f9f9f9; border-radius: 4px; padding: 10px 16px; font-size: 18px; cursor: pointer; user-select: none; }' +
      '.wf-robot .wf-rvak { display: inline-block; width: 26px; height: 26px; border: 2px solid #777; background: #fff; border-radius: 3px; vertical-align: middle; margin-right: 10px; text-align: center; line-height: 24px; font-weight: bold; color: #2e7d32; }' +
      '.wf-voorbeeld { background: #fff; border: 2px solid #cfd8e3; border-radius: 6px; padding: 8px 16px; margin: 10px 0; }' +
      '.wf-voorbeeld label { display: block; margin: 4px 0; }' +
      '.wf-voorbeeld input { width: 22px; height: 22px; vertical-align: middle; margin-right: 8px; }' +
      '.zijbalk-kop { margin: 18px 18px 2px; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #9fb6d3; }';
    var st = document.createElement('style');
    st.type = 'text/css';
    if (st.styleSheet) { st.styleSheet.cssText = css; } else { st.appendChild(document.createTextNode(css)); }
    document.getElementsByTagName('head')[0].appendChild(st);
  })();

  /* ---------- Gemeenschappelijke hulp ---------- */
  function maakHulp(oef) {
    var form = een('form', oef);
    var klaarGemeld = false;
    return {
      form: form,
      ok: function (naam, goed) {
        var li = een('li[data-c="' + naam + '"]', oef);
        if (li) { if (goed) { zet(li, 'ok'); } else { haal(li, 'ok'); } }
      },
      isOk: function (naam) { var li = een('li[data-c="' + naam + '"]', oef); return !!li && heeft(li, 'ok'); },
      allesOk: function () {
        var lis = alle('li[data-c]', oef), i;
        for (i = 0; i < lis.length; i++) { if (!heeft(lis[i], 'ok')) { return false; } }
        return lis.length > 0;
      },
      controleerKlaar: function () {
        if (!klaarGemeld && this.allesOk()) {
          klaarGemeld = true;
          if (window.oefeningKlaar) { window.oefeningKlaar(oef); }
        }
      },
      reset: function () {
        klaarGemeld = false;
        alle('li[data-c]', oef).forEach(function (l) { haal(l, 'ok'); });
        haal(oef, 'klaar');
        var m = een('.melding.goed', oef); if (m) { haal(m, 'toon'); }
      },
      fout: function (naam, tekst) {
        var rij = een('[data-veld="' + naam + '"]', oef);
        if (!rij) { return; }
        if (tekst) { zet(rij, 'ongeldig'); var f = een('.wf-fout', rij); if (f) { f.textContent = tekst; } }
        else { haal(rij, 'ongeldig'); }
      },
      wisFouten: function () { alle('.wf-rij', oef).forEach(function (r) { haal(r, 'ongeldig'); }); }
    };
  }

  function emailGeldig(s) { return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(s); }

  /* ---------- 11.1: velden en keuzes ---------- */
  function formulierLid(oef) {
    var h = maakHulp(oef), f = h.form;
    function check() {
      var i, n = 0, ints = f.elements['int'];
      h.ok('naam', trim(waarde(f, 'voornaam')).length >= 2 && trim(waarde(f, 'achternaam')).length >= 2);
      h.ok('abo', waarde(f, 'abo') === 'volwassene' && !!een('input[name="abo"]:checked', f));
      for (i = 0; i < ints.length; i++) { if (ints[i].checked) { n += 1; } }
      h.ok('int', n >= 2);
      h.ok('plaats', waarde(f, 'plaats') === 'utrecht');
      h.ok('datum', /^\d{2}-\d{2}-\d{4}$/.test(trim(waarde(f, 'datum'))));
      h.controleerKlaar();
    }
    aan(f, 'input', check); aan(f, 'change', check); aan(f, 'click', check);
    aan(f, 'submit', function (e) { e.preventDefault(); check(); });
    var wis = een('.wf-reset', oef);
    if (wis) { aan(wis, 'click', function () { f.reset(); h.reset(); }); }
  }

  /* ---------- 11.2: verplichte velden en foutmeldingen ---------- */
  function formulierContact(oef) {
    var h = maakHulp(oef), f = h.form, sam = een('.wf-samenvatting', oef), bev = een('.wf-bevestiging', oef), body = een('.wf-invul', oef);
    function fouten() {
      var n = 0, tel = trim(waarde(f, 'telefoon'));
      var m = {};
      if (trim(waarde(f, 'naam')).length < 2) { m.naam = 'Vul uw naam in.'; }
      if (!trim(waarde(f, 'email'))) { m.email = 'Vul uw e-mailadres in.'; }
      else if (!emailGeldig(trim(waarde(f, 'email')))) { m.email = 'Dit is geen geldig e-mailadres. Een e-mailadres bevat een apenstaartje (@) en een punt, bijvoorbeeld naam@voorbeeld.nl.'; }
      if (tel && !/^[0-9 +\-]{8,15}$/.test(tel)) { m.telefoon = 'Gebruik alleen cijfers, spaties, een plusteken of een streepje, bijvoorbeeld 06 12345678.'; }
      if (!waarde(f, 'onderwerp')) { m.onderwerp = 'Kies een onderwerp uit de lijst.'; }
      if (trim(waarde(f, 'bericht')).length < 10) { m.bericht = 'Schrijf een bericht van minimaal 10 tekens.'; }
      return m;
    }
    function leeg() { return !trim(waarde(f, 'naam')) && !trim(waarde(f, 'email')) && !waarde(f, 'onderwerp') && !trim(waarde(f, 'bericht')); }
    function live() { h.ok('vul', Object.keys(fouten()).length === 0); h.controleerKlaar(); }
    aan(f, 'input', live); aan(f, 'change', live);
    aan(f, 'submit', function (e) {
      e.preventDefault();
      var m = fouten(), k, n = 0, wasLeeg = leeg();
      h.wisFouten();
      for (k in m) { if (m.hasOwnProperty(k)) { h.fout(k, m[k]); n += 1; } }
      if (n) {
        sam.style.display = 'block';
        sam.textContent = n === 1 ? 'Het formulier is niet verzonden: 1 veld is niet goed ingevuld. Kijk naar de rode meldingen.' : 'Het formulier is niet verzonden: ' + n + ' velden zijn niet goed ingevuld. Kijk naar de rode meldingen.';
        if (wasLeeg) { h.ok('leeg', true); }
        live();
        return;
      }
      sam.style.display = 'none';
      body.style.display = 'none';
      bev.style.display = 'block';
      h.ok('verzend', true);
      live();
      h.controleerKlaar();
    });
    var terug = een('.wf-reset', oef);
    if (terug) { aan(terug, 'click', function () { f.reset(); h.reset(); h.wisFouten(); sam.style.display = 'none'; bev.style.display = 'none'; body.style.display = 'block'; }); }
  }

  /* ---------- 11.3: voorwaarden en nieuwsbrief ---------- */
  function formulierBestel(oef) {
    var h = maakHulp(oef), f = h.form, bev = een('.wf-bevestiging', oef), body = een('.wf-invul', oef), paneel = een('.wf-voorwaarden', oef), sam = een('.wf-samenvatting', oef);
    var link = een('.wf-link', oef), gelezen = false, nawoord = een('.wf-nawoord', oef);
    aan(link, 'click', function () { paneel.style.display = paneel.style.display === 'block' ? 'none' : 'block'; gelezen = true; h.ok('lees', true); h.controleerKlaar(); });
    function check() {
      h.ok('akkoord', !!f.elements['akkoord'].checked);
      h.ok('reclame', !f.elements['nieuws'].checked && !f.elements['partners'].checked);
      h.ok('lees', gelezen);
    }
    aan(f, 'change', check); aan(f, 'click', check);
    aan(f, 'submit', function (e) {
      e.preventDefault();
      var n = 0;
      h.wisFouten();
      if (trim(waarde(f, 'naam')).length < 2) { h.fout('naam', 'Vul uw naam in.'); n += 1; }
      if (!emailGeldig(trim(waarde(f, 'email')))) { h.fout('email', 'Vul een geldig e-mailadres in.'); n += 1; }
      if (!f.elements['akkoord'].checked) { h.fout('akkoord', 'U moet akkoord gaan met de algemene voorwaarden om te kunnen bestellen.'); n += 1; }
      if (n) { sam.style.display = 'block'; sam.textContent = 'De bestelling is niet geplaatst. Kijk naar de rode meldingen.'; return; }
      sam.style.display = 'none';
      body.style.display = 'none';
      bev.style.display = 'block';
      var extra = [];
      if (f.elements['nieuws'].checked) { extra.push('de nieuwsbrief'); }
      if (f.elements['partners'].checked) { extra.push('het delen van uw gegevens met partners'); }
      nawoord.textContent = extra.length ? 'Let op: u heeft ingestemd met ' + extra.join(' en ') + '. Die vakjes stonden al aangevinkt. U kunt dit later weer intrekken, maar het is makkelijker om het vinkje meteen weg te halen.' : 'U heeft geen nieuwsbrief en geen reclame gekozen. Dat is uw eigen keuze: het bestellen kon ook zonder.';
      h.ok('verzend', true);
      check();
      h.controleerKlaar();
    });
    aan(een('.wf-reset', oef), 'click', function () {
      f.reset(); h.reset(); h.wisFouten(); gelezen = false; paneel.style.display = 'none'; sam.style.display = 'none';
      bev.style.display = 'none'; body.style.display = 'block';
    });
  }

  /* ---------- 11.4: account maken, wachtwoord en "ik ben geen robot" ---------- */
  function formulierAccount(oef) {
    var h = maakHulp(oef), f = h.form, bev = een('.wf-bevestiging', oef), body = een('.wf-invul', oef), sam = een('.wf-samenvatting', oef);
    var toon = een('.wf-toon', oef), robot = een('.wf-robot', oef), rvak = een('.wf-rvak', oef), robotOk = false, bezig = false, pw = f.elements['wachtwoord'], pw2 = f.elements['wachtwoord2'];
    aan(toon, 'click', function () {
      var zichtbaar = pw.type === 'text';
      pw.type = zichtbaar ? 'password' : 'text';
      pw2.type = zichtbaar ? 'password' : 'text';
      toon.textContent = zichtbaar ? 'Toon wachtwoord' : 'Verberg wachtwoord';
      if (!zichtbaar) { h.ok('toon', true); h.controleerKlaar(); }
    });
    aan(robot, 'click', function () {
      if (bezig || robotOk) { return; }
      bezig = true; rvak.textContent = '...';
      setTimeout(function () { robotOk = true; bezig = false; rvak.textContent = '✓'; h.ok('robot', true); h.controleerKlaar(); }, 700);
    });
    function check() {
      var a = pw.value, b = pw2.value, g = trim(waarde(f, 'gebruiker'));
      h.ok('sterk', a.length >= 10 && (!g || a.toLowerCase().indexOf(g.toLowerCase()) === -1));
      h.ok('gelijk', a.length > 0 && a === b);
      h.controleerKlaar();
    }
    aan(f, 'input', check);
    aan(f, 'submit', function (e) {
      e.preventDefault();
      var n = 0;
      h.wisFouten();
      if (trim(waarde(f, 'gebruiker')).length < 3) { h.fout('gebruiker', 'Kies een gebruikersnaam van minimaal 3 tekens.'); n += 1; }
      if (pw.value.length < 8) { h.fout('wachtwoord', 'Het wachtwoord moet minimaal 8 tekens bevatten.'); n += 1; }
      if (pw2.value !== pw.value) { h.fout('wachtwoord2', 'De twee wachtwoorden zijn niet hetzelfde.'); n += 1; }
      if (!robotOk) { h.fout('robot', 'Bevestig dat u geen robot bent.'); n += 1; }
      if (n) { sam.style.display = 'block'; sam.textContent = 'Het account is niet aangemaakt. Kijk naar de rode meldingen.'; return; }
      sam.style.display = 'none'; body.style.display = 'none'; bev.style.display = 'block';
      h.ok('verzend', true); check(); h.controleerKlaar();
    });
    aan(een('.wf-reset', oef), 'click', function () {
      f.reset(); h.reset(); h.wisFouten(); pw.type = 'password'; pw2.type = 'password'; toon.textContent = 'Toon wachtwoord';
      robotOk = false; bezig = false; rvak.textContent = ''; sam.style.display = 'none'; bev.style.display = 'none'; body.style.display = 'block';
    });
  }

  function start() {
    alle('.oefening[data-type="formulier"]').forEach(function (oef) {
      var soort = oef.getAttribute('data-formulier');
      if (soort === 'lid') { formulierLid(oef); }
      else if (soort === 'contact') { formulierContact(oef); }
      else if (soort === 'bestel') { formulierBestel(oef); }
      else if (soort === 'account') { formulierAccount(oef); }
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start, false); } else { start(); }
})();
