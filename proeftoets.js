/* Hoofdstuk 10: proeftoets (kennisvragen, praktijkopdrachten en uitslag).
   Laden in index.html NA bureaublad.js en VOOR script.js. Geschreven in eenvoudig JavaScript voor oudere laptops. */
(function () {
  'use strict';

  var HOOFDSTUKKEN = { 1: 'De muis', 2: 'Het toetsenbord', 3: 'Bureaublad en vensters', 4: 'Bestanden en mappen', 5: 'Tekst opslaan', 6: 'Internet', 7: 'E-mail', 8: 'Veilig online', 9: 'Instellingen en afsluiten' };
  var SLEUTEL = 'leer-computer-toets-v1';
  var geheugen = {};

  /* ---------- kleine hulpfuncties ---------- */
  function alle(sel, wortel) { return Array.prototype.slice.call((wortel || document).querySelectorAll(sel)); }
  function een(sel, wortel) { return (wortel || document).querySelector(sel); }
  function heeft(e, k) { return (' ' + e.className + ' ').indexOf(' ' + k + ' ') !== -1; }
  function zet(e, k) { if (!heeft(e, k)) { e.className = (e.className ? e.className + ' ' : '') + k; } }
  function haal(e, k) { e.className = (' ' + e.className + ' ').replace(' ' + k + ' ', ' ').replace(/^\s+|\s+$/g, ''); }
  function maak(tag, klasse, tekst) { var e = document.createElement(tag); if (klasse) { e.className = klasse; } if (tekst) { e.textContent = tekst; } return e; }
  function wis(e) { while (e.firstChild) { e.removeChild(e.firstChild); } }

  function leesUitslag() {
    try { var t = window.localStorage.getItem(SLEUTEL); if (t) { return JSON.parse(t); } } catch (e) { /* niets */ }
    return geheugen;
  }
  function bewaarUitslag(deel, waarde) {
    var u = leesUitslag();
    u[deel] = waarde;
    geheugen = u;
    try { window.localStorage.setItem(SLEUTEL, JSON.stringify(u)); } catch (e) { /* niets */ }
    toonUitslag();
  }

  /* ---------- Opmaak (hier ingevoegd, zodat stijl.css niet hoeft te veranderen) ---------- */
  (function () {
    var css = '' +
      '.sim[data-scenario="toets-praktijk"] .sim-stappen li { display: none; }' +
      '.sim[data-scenario="toets-praktijk"] .sim-stappen li.huidig { display: block; padding-left: 14px; font-size: 20px; }' +
      '.sim[data-scenario="toets-praktijk"] .sim-stappen li::before { display: none; }' +
      '.toets-skip { margin: 0 0 8px; }' +
      '.tv-uitleg { font-weight: normal; margin: 6px 0 0; }' +
      '.tv > button:disabled { color: #1a1a1a; opacity: 1; }' +
      '.uitslag-blok { border: 3px solid #12355b; border-radius: 10px; padding: 12px 22px; margin-bottom: 18px; }' +
      '.uitslag-groot { font-size: 30px; font-weight: bold; color: #12355b; margin: 4px 0; }' +
      '.uitslag-lijst a { color: #12355b; font-weight: bold; }';
    var st = document.createElement('style');
    st.type = 'text/css';
    if (st.styleSheet) { st.styleSheet.cssText = css; } else { st.appendChild(document.createTextNode(css)); }
    document.getElementsByTagName('head')[0].appendChild(st);
  })();

  /* ---------- Kennisvragen: elk antwoord telt, uitslag pas aan het eind ---------- */
  function toetsvragen(oef) {
    var vragen = alle('.tv', oef), status = een('.vragen-status', oef), opnieuw = een('.tv-opnieuw', oef);
    var gegeven = 0;
    function beoordeel(v) {
      var juist = v.getAttribute('data-goed'), kies = v.getAttribute('data-gekozen'), j;
      var knoppen = alle('button', v);
      for (j = 0; j < knoppen.length; j++) {
        if (knoppen[j].getAttribute('data-k') === juist) { zet(knoppen[j], 'goed'); }
        else if (knoppen[j].getAttribute('data-k') === kies) { zet(knoppen[j], 'fout'); }
      }
      var uit = een('.uitleg-antwoord', v);
      uit.textContent = (kies === juist ? 'Juist. ' : 'Niet juist. ') + v.getAttribute('data-uitleg');
    }
    function eindstand() {
      var goed = 0, gemist = [], i, v;
      for (i = 0; i < vragen.length; i++) {
        v = vragen[i];
        if (v.getAttribute('data-gekozen') === v.getAttribute('data-goed')) { goed += 1; }
        else { gemist.push(parseInt(v.getAttribute('data-h'), 10)); }
      }
      status.textContent = 'Uitslag kennisvragen: ' + goed + ' van ' + vragen.length + ' goed.';
      bewaarUitslag('kennis', { goed: goed, totaal: vragen.length, gemist: gemist });
      if (window.oefeningKlaar) { window.oefeningKlaar(oef); }
    }
    function tel() { status.textContent = 'Beantwoord: ' + gegeven + ' van ' + vragen.length; }
    alle('.tv', oef).forEach(function (v) {
      alle('button', v).forEach(function (b) {
        b.addEventListener('click', function () {
          if (v.getAttribute('data-gekozen')) { return; }
          v.setAttribute('data-gekozen', b.getAttribute('data-k'));
          zet(b, 'gekozen');
          alle('button', v).forEach(function (x) { x.disabled = true; });
          gegeven += 1;
          beoordeel(v);
          if (gegeven === vragen.length) { eindstand(); } else { tel(); }
        });
      });
    });
    if (opnieuw) {
      opnieuw.addEventListener('click', function () {
        gegeven = 0;
        vragen.forEach(function (v) {
          v.removeAttribute('data-gekozen');
          alle('button', v).forEach(function (x) { x.disabled = false; haal(x, 'goed'); haal(x, 'fout'); haal(x, 'gekozen'); });
          een('.uitleg-antwoord', v).textContent = '';
        });
        haal(oef, 'klaar');
        var m = een('.melding.goed', oef); if (m) { haal(m, 'toon'); }
        tel();
      });
    }
    tel();
  }

  /* ---------- Uitslagpagina ---------- */
  function toonUitslag() {
    var vak = een('#toets-uitslag');
    if (!vak) { return; }
    var u = leesUitslag(), k = u.kennis, p = u.praktijk;
    wis(vak);
    if (!k && !p) {
      vak.appendChild(maak('p', '', 'Er zijn nog geen resultaten. Maak eerst de kennisvragen (10.1) en de praktijkopdrachten (10.2).'));
      return;
    }
    var goed = 0, totaal = 0, gemist = [], i, regel;
    function blok(titel, d) {
      var b = maak('div', 'uitslag-blok');
      b.appendChild(maak('h3', '', titel));
      if (d) { b.appendChild(maak('p', 'uitslag-groot', d.goed + ' van ' + d.totaal)); goed += d.goed; totaal += d.totaal; gemist = gemist.concat(d.gemist); }
      else { b.appendChild(maak('p', '', 'Nog niet gemaakt.')); }
      vak.appendChild(b);
    }
    blok('Kennisvragen (10.1)', k);
    blok('Praktijkopdrachten (10.2)', p);
    if (!totaal) { return; }
    var perc = Math.round(100 * goed / totaal);
    var oordeel = perc >= 80 ? 'U beheerst de basis van het werken met de computer.' : (perc >= 50 ? 'U heeft al veel in de vingers. Een paar onderdelen verdienen nog wat oefening.' : 'Oefen eerst nog met de onderstaande hoofdstukken en doe daarna de proeftoets opnieuw.');
    var b2 = maak('div', 'uitslag-blok');
    b2.appendChild(maak('h3', '', 'Totaal'));
    b2.appendChild(maak('p', 'uitslag-groot', goed + ' van ' + totaal + ' (' + perc + '%)'));
    b2.appendChild(maak('p', '', oordeel));
    vak.appendChild(b2);
    var uniek = [], j;
    for (i = 0; i < gemist.length; i++) { if (uniek.indexOf(gemist[i]) === -1) { uniek.push(gemist[i]); } }
    uniek.sort(function (a, b) { return a - b; });
    if (uniek.length && (k && p)) {
      var b3 = maak('div', 'uitslag-blok');
      b3.appendChild(maak('h3', '', 'Hier kunt u nog oefenen'));
      b3.appendChild(maak('p', '', 'Bij deze hoofdstukken ging een vraag of opdracht niet goed:'));
      var ul = maak('ul', 'uitslag-lijst');
      for (j = 0; j < uniek.length; j++) {
        var li = maak('li');
        var a = maak('a', '', 'Hoofdstuk ' + uniek[j] + ': ' + HOOFDSTUKKEN[uniek[j]]);
        a.href = '#h' + uniek[j] + '-p1';
        li.appendChild(a); ul.appendChild(li);
      }
      b3.appendChild(ul);
      vak.appendChild(b3);
    } else if (!uniek.length && k && p) {
      vak.appendChild(maak('p', '', 'Alles is goed gegaan. Er zijn geen hoofdstukken om te herhalen.'));
    }
    if (!(k && p)) { vak.appendChild(maak('p', '', 'Maak ook het andere onderdeel van de proeftoets voor een volledige uitslag.')); }
  }

  /* ---------- Praktijkopdrachten: overslaan en uitslag bijhouden ---------- */
  var OPDRACHT_H = [3, 5, 3, 4, 4, 4, 6, 7, 7, 9, 9];

  function praktijkBijwerken() {
    alle('.sim[data-scenario="toets-praktijk"]').forEach(function (h) {
      var lijst = een('.sim-stappen', h);
      if (!lijst) { return; }
      var items = alle('li', lijst), i, klaar = 0, over = [], gemist = [];
      for (i = 0; i < items.length; i++) {
        if (heeft(items[i], 'klaar')) { klaar += 1; if (heeft(items[i], 'overgeslagen')) { over.push(i); } }
      }
      var knop = een('.toets-skip', h);
      var klaarAlles = items.length > 0 && klaar === items.length;
      if (!knop && h.bureaubladSim && !klaarAlles) {
        knop = maak('button', 'knop-klein knop-licht toets-skip', 'Opdracht overslaan');
        knop.type = 'button';
        knop.onclick = function () { if (h.bureaubladSim && h.bureaubladSim.overslaan) { h.bureaubladSim.overslaan(); } };
        lijst.parentNode.insertBefore(knop, lijst.nextSibling);
      }
      if (knop && klaarAlles) { knop.parentNode.removeChild(knop); }
      if (klaarAlles) {
        if (!h.getAttribute('data-opgeslagen')) {
          h.setAttribute('data-opgeslagen', '1');
          for (i = 0; i < over.length; i++) { gemist.push(OPDRACHT_H[over[i]]); }
          bewaarUitslag('praktijk', { goed: items.length - over.length, totaal: items.length, gemist: gemist });
        }
      } else if (klaar < items.length) {
        h.removeAttribute('data-opgeslagen');
      }
    });
  }

  /* ---------- Scenario voor de praktijkopdrachten ---------- */
  function appIs(x) { return function (d) { return d.app === x; }; }
  function naamIs(x) { return function (d) { return d.naam === x; }; }
  function bevat(x) { return function (d) { return (d.naam || '').toLowerCase().indexOf(x) !== -1; }; }
  function ouderIs(sim, id, ouder) { return !sim || !sim.knoop || (sim.knoop(id) && sim.knoop(id).ouder === ouder); }

  var SCENARIO = {
    apps: ['verkenner', 'kladblok', 'browser', 'mail'],
    icons: [
      { id: 'documenten', label: 'Documenten', soort: 'map', doel: 'documenten' },
      { id: 'internet', label: 'Internet', soort: 'app', app: 'browser' },
      { id: 'email', label: 'E-mail', soort: 'app', app: 'mail' },
      { id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }
    ],
    fs: function (f) { f.documenten.push({ n: 'Oud lijstje.txt', i: 'Een lijstje dat niet meer nodig is.' }); return f; },
    mails: function () {
      return [
        { id: 'm4', van: 'Nieuwsbrief Webwinkel Voorbeeld', adres: 'nieuwsbrief@webwinkel-voorbeeld.nl', onderwerp: 'Deze week: tuinaanbiedingen', datum: 'di 07:30', gelezen: false, uitschrijf: true,
          tekst: 'Beste klant,\n\nDeze week hebben wij mooie aanbiedingen voor in de tuin.\n\n- Plantenbakken: 2 voor de prijs van 1\n- Tuinhandschoenen: nu 3,95\n- Bloembollen voor de herfst: 25% korting\n\nDe aanbiedingen gelden zolang de voorraad strekt.\n\nWebwinkel Voorbeeld\n\n\n\n' },
        { id: 'm1', van: 'Gemeente Voorbeeldstad', adres: 'info@voorbeeldstad.nl', onderwerp: 'Uitnodiging informatieavond afvalinzameling', datum: 'ma 10:15', gelezen: true,
          tekst: 'Geachte inwoner,\n\nGraag nodigen wij u uit voor de informatieavond over de nieuwe afvalinzameling.\n\nGemeente Voorbeeldstad' }
      ];
    },
    stappen: [
      { tekst: 'Opdracht 1 van 11. Open het programma Kladblok.', wacht: 'venster-open', als: appIs('kladblok') },
      { tekst: 'Opdracht 2 van 11. Schrijf een korte tekst en bewaar die in de map Documenten onder de naam Boodschappen.', wacht: 'opgeslagen', als: function (d) { return d.map === 'documenten' && (d.naam || '').toLowerCase().indexOf('boodschappen') !== -1; } },
      { tekst: 'Opdracht 3 van 11. Sluit Kladblok.', wacht: 'venster-sluit', als: appIs('kladblok') },
      { tekst: 'Opdracht 4 van 11. Maak in de map Documenten een nieuwe map met de naam Vakantie.', wacht: 'hernoemd', als: function (d, sim) { return d.naam === 'Vakantie' && ouderIs(sim, d.id, 'documenten'); } },
      { tekst: 'Opdracht 5 van 11. Kopieer het bestand Adreslijst.txt naar de USB-stick.', wacht: 'gekopieerd', als: function (d, sim) { var k = sim && sim.knoop ? sim.knoop(d.id) : null; return d.naar === 'usb' && (!k || k.naam.toLowerCase().indexOf('adreslijst') !== -1); } },
      { tekst: 'Opdracht 6 van 11. Verwijder het bestand Oud lijstje.txt.', wacht: 'verwijderd', als: naamIs('Oud lijstje.txt') },
      { tekst: 'Opdracht 7 van 11. Zoek op internet de openingstijden van de bibliotheek en open de website van de bibliotheek zelf. Gebruik de zoekmachine www.zoeken.nl.', wacht: 'pagina', als: function (d) { return d.url === 'www.bibliotheek-voorbeeld.nl'; } },
      { tekst: 'Opdracht 8 van 11. Stuur een nieuw e-mailbericht met een korte tekst naar lisa.devries@voorbeeld.nl.', wacht: 'mail-verzonden', als: function (d) { return (d.aan || '').toLowerCase() === 'lisa.devries@voorbeeld.nl'; } },
      { tekst: 'Opdracht 9 van 11. Schrijf u uit voor de nieuwsbrief van Webwinkel Voorbeeld.', wacht: 'mail-uitgeschreven' },
      { tekst: 'Opdracht 10 van 11. Maak verbinding met het wifi-netwerk Thuisnetwerk-7F3A. Het wachtwoord is ZonnigeDag42.', wacht: 'wifi-verbonden', als: function (d) { return d.net === 'Thuisnetwerk-7F3A'; } },
      { tekst: 'Opdracht 11 van 11. Zet het geluid van de computer op ongeveer de helft.', wacht: 'volume', als: function (d) { return d.waarde >= 35 && d.waarde <= 65; } }
    ],
    klaar: 'Alle opdrachten zijn afgerond. Bekijk de uitslag op de volgende pagina.'
  };

  if (window.Bureaublad && window.Bureaublad.voegScenarioToe) { window.Bureaublad.voegScenarioToe('toets-praktijk', SCENARIO); }

  /* ---------- Opstarten ---------- */
  function start() {
    alle('.oefening[data-type="toetsvragen"]').forEach(toetsvragen);
    toonUitslag();
    window.addEventListener('hashchange', function () { setTimeout(toonUitslag, 50); }, false);
    setInterval(praktijkBijwerken, 400);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start, false); } else { start(); }
})();
