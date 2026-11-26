/* ==========================================================================
   bureaublad.js - een kleine nagebootste computer voor de oefeningen.
   Eenvoudig JavaScript (ES5), geen externe bestanden, werkt offline.
   ========================================================================== */
(function () {
  'use strict';

  /* ===================== Hulpfuncties ===================== */
  function el(tag, klasse, tekst) {
    var e = document.createElement(tag);
    if (klasse) { e.className = klasse; }
    if (tekst !== undefined && tekst !== null) { e.textContent = tekst; }
    return e;
  }
  function wis(e) { while (e.firstChild) { e.removeChild(e.firstChild); } }
  function heeft(e, k) { return (' ' + e.className + ' ').indexOf(' ' + k + ' ') !== -1; }
  function zet(e, k) { if (!heeft(e, k)) { e.className = e.className ? e.className + ' ' + k : k; } }
  function haal(e, k) {
    e.className = (' ' + e.className + ' ').split(' ' + k + ' ').join(' ').replace(/^\s+|\s+$/g, '');
  }
  function schakel(e, k, aan) { if (aan) { zet(e, k); } else { haal(e, k); } }
  function alle(sel, wortel) {
    return Array.prototype.slice.call((wortel || document).querySelectorAll(sel));
  }
  function omhoog(e, klasse, grens) {
    while (e && e !== grens && e.nodeType === 1) {
      if (heeft(e, klasse)) { return e; }
      e = e.parentNode;
    }
    return null;
  }
  function trim(s) { return String(s).replace(/^\s+|\s+$/g, ''); }
  function knopEl(klasse, tekst, f) {
    var b = el('button', klasse, tekst);
    b.type = 'button';
    if (f) { b.onclick = f; }
    return b;
  }
  function icw(maat, klasse) {
    var w = el('span', 'icw icw-' + maat);
    w.appendChild(el('span', 'ic ' + klasse));
    return w;
  }
  function deelIs(x) { return function (d) { return d.deel === x; }; }
  function appIs(x) { return function (d) { return d.app === x; }; }
  function naamIs(x) { return function (d) { return d.naam === x; }; }
  function idIs(x) { return function (d) { return d.id === x; }; }

  /* ===================== Programma's ===================== */
  var APPS = {
    verkenner: { naam: 'Verkenner', ic: 'ic-map', w: 540, h: 320 },
    kladblok: { naam: 'Kladblok', ic: 'ic-kb', w: 420, h: 300 },
    browser: { naam: 'Internet', ic: 'ic-web', w: 700, h: 400 },
    mail: { naam: 'E-mail', ic: 'ic-mail', w: 700, h: 400 },
    vast: { naam: 'Rekenblad', ic: 'ic-rek', w: 420, h: 260 }
  };

  /* ===================== Voorbeeldgegevens ===================== */
  function standaardFs() {
    return {
      bureaublad: [],
      documenten: [
        { n: 'Brieven', k: [
          { n: 'Brief aan de gemeente.txt', i: 'Geachte heer, mevrouw,\n\nHierbij meld ik mij aan voor de informatieavond over de afvalinzameling.\n\nMet vriendelijke groet,\nA. de Vries' },
          { n: 'Brief aan de bibliotheek.txt', i: 'Geachte medewerker,\n\nGraag verleng ik mijn boeken met drie weken.\n\nMet vriendelijke groet,\nA. de Vries' }
        ] },
        { n: 'Recepten', k: [
          { n: 'Pannenkoeken.txt', i: 'Pannenkoeken\n\n250 gram bloem\n2 eieren\n500 ml melk\nEen snufje zout' }
        ] },
        { n: 'Belasting', k: [
          { n: 'Aanslag 2025.txt', i: 'Aanslag inkomstenbelasting 2025\nBewaren tot en met 2030.' }
        ] },
        { n: 'Adreslijst.txt', i: 'Lisa de Vries - lisa.devries@voorbeeld.nl\nBibliotheek - 0123 456 789' }
      ],
      fotos: [
        { n: 'Vakantie', k: [{ n: 'Strand.jpg', i: '' }, { n: 'Zonsondergang.jpg', i: '' }] },
        { n: 'Familie', k: [{ n: 'Verjaardag.jpg', i: '' }] }
      ],
      usb: [],
      prullenbak: []
    };
  }

  function standaardMails() {
    return [
      { id: 'm1', van: 'Gemeente Voorbeeldstad', adres: 'info@voorbeeldstad.nl', onderwerp: 'Uitnodiging informatieavond afvalinzameling', datum: 'ma 10:15', gelezen: false,
        tekst: 'Geachte inwoner,\n\nGraag nodigen wij u uit voor de informatieavond over de nieuwe afvalinzameling. De avond vindt plaats op donderdag 12 december om 19.30 uur in het gemeentehuis.\n\nMeer informatie vindt u op www.voorbeeldstad.nl.\n\nMet vriendelijke groet,\nGemeente Voorbeeldstad' },
      { id: 'm2', van: 'Lisa de Vries', adres: 'lisa.devries@voorbeeld.nl', onderwerp: 'Foto\'s van zaterdag', datum: 'zo 18:42', gelezen: false,
        tekst: 'Hoi,\n\nHierbij de foto\'s van zaterdag. Het was erg gezellig. Laat je weten of je ze ook afgedrukt wilt hebben?\n\nGroet,\nLisa' },
      { id: 'm3', van: 'Bibliotheek Voorbeeldstad', adres: 'service@bibliotheek-voorbeeld.nl', onderwerp: 'Uw boeken moeten binnenkort terug', datum: 'vr 09:03', gelezen: true,
        tekst: 'Beste lezer,\n\nUw geleende boeken moeten uiterlijk volgende week vrijdag worden teruggebracht. Verlengen kan via de website of aan de balie.\n\nBibliotheek Voorbeeldstad' }
    ];
  }

  function standaardWifi() {
    return [
      { naam: 'Thuisnetwerk-7F3A', ww: 'ZonnigeDag42', beveiligd: true },
      { naam: 'Buren-WiFi', ww: 'geheim-van-de-buren', beveiligd: true },
      { naam: 'Gastnetwerk-Bibliotheek', ww: '', beveiligd: false }
    ];
  }

  /* ---------- Nagebootst internet ---------- */
  var WEB = {
    'www.weerbericht.nl': { titel: 'Weerbericht', https: true, blokken: [
      ['h', 'Weerbericht'],
      ['p', 'Vandaag: wisselend bewolkt met af en toe een bui. De temperatuur loopt op tot 11 graden.'],
      ['link', 'Verwachting voor morgen', 'www.weerbericht.nl/morgen'],
      ['link', 'Naar het nieuws', 'www.nieuws-voorbeeld.nl']
    ] },
    'www.weerbericht.nl/morgen': { titel: 'Weer morgen', https: true, blokken: [
      ['h', 'Verwachting voor morgen'],
      ['p', 'Morgen overwegend droog en zonnig. De temperatuur loopt op tot 13 graden. Matige wind uit het westen.'],
      ['link', 'Terug naar het weer van vandaag', 'www.weerbericht.nl']
    ] },
    'www.nieuws-voorbeeld.nl': { titel: 'Nieuws', https: true, blokken: [
      ['h', 'Nieuws van de dag'],
      ['link', 'Nieuwe fietsroute geopend in het centrum', 'www.nieuws-voorbeeld.nl/fietsroute'],
      ['link', 'Weekmarkt verhuist tijdelijk naar het stationsplein', 'www.nieuws-voorbeeld.nl/markt'],
      ['link', 'Naar het weerbericht', 'www.weerbericht.nl']
    ] },
    'www.nieuws-voorbeeld.nl/fietsroute': { titel: 'Nieuwe fietsroute', https: true, blokken: [
      ['h', 'Nieuwe fietsroute geopend in het centrum'],
      ['p', 'Gisteren is de nieuwe fietsroute door het centrum officieel geopend. De route verbindt het station met de wijken in het noorden.'],
      ['link', 'Terug naar het nieuws', 'www.nieuws-voorbeeld.nl']
    ] },
    'www.nieuws-voorbeeld.nl/markt': { titel: 'Weekmarkt verhuist', https: true, blokken: [
      ['h', 'Weekmarkt verhuist tijdelijk naar het stationsplein'],
      ['p', 'Vanwege werkzaamheden aan het marktplein verhuist de weekmarkt de komende maanden naar het stationsplein.'],
      ['link', 'Terug naar het nieuws', 'www.nieuws-voorbeeld.nl']
    ] },
    'www.bibliotheek-voorbeeld.nl': { titel: 'Bibliotheek Voorbeeldstad', https: true, blokken: [
      ['h', 'Bibliotheek Voorbeeldstad'],
      ['p', 'Openingstijden van de hoofdvestiging:'],
      ['tabel', [['Maandag', '13.00 - 17.30'], ['Dinsdag t/m vrijdag', '10.00 - 17.30'], ['Zaterdag', '10.00 - 16.00'], ['Zondag', 'gesloten']]],
      ['link', 'Lid worden van de bibliotheek', 'www.bibliotheek-voorbeeld.nl/lid']
    ] },
    'www.bibliotheek-voorbeeld.nl/lid': { titel: 'Lid worden', https: true, blokken: [
      ['h', 'Lid worden van de bibliotheek'],
      ['p', 'Een lidmaatschap kan aan de balie worden afgesloten. Neem een geldig identiteitsbewijs mee.'],
      ['link', 'Naar de openingstijden', 'www.bibliotheek-voorbeeld.nl']
    ] },
    'www.boeken-aanbieding.info': { titel: 'Boeken aanbieding', https: false, blokken: [
      ['h', 'NU BESTELLEN: 70% KORTING!'],
      ['p', 'Alleen vandaag. Vul direct uw gegevens in om te profiteren van deze unieke aanbieding.']
    ] },
    'www.voorbeeldstad.nl': { titel: 'Gemeente Voorbeeldstad', https: true, blokken: [
      ['h', 'Gemeente Voorbeeldstad'],
      ['p', 'Welkom op de website van de gemeente. Hier vindt u informatie over afval, vergunningen en evenementen.']
    ] },
    'www.voorbeeldbank.nl': { titel: 'Voorbeeldbank', https: true, blokken: [
      ['h', 'Voorbeeldbank'],
      ['p', 'Welkom bij Voorbeeldbank. Dit is een fictieve website voor de oefeningen.']
    ] }
  };

  function zoekResultaten(q) {
    var l = q.toLowerCase(), r = [];
    if (l.indexOf('bibliotheek') !== -1 || l.indexOf('boek') !== -1) {
      r.push({ titel: 'Boeken en e-readers: nu 70% korting', url: 'www.boeken-aanbieding.info', tekst: 'Alleen vandaag: bestel nu en profiteer van de laagste prijzen.', ad: true });
      r.push({ titel: 'Bibliotheek Voorbeeldstad - openingstijden', url: 'www.bibliotheek-voorbeeld.nl', tekst: 'Bekijk de openingstijden van de bibliotheek in Voorbeeldstad.' });
      r.push({ titel: 'Lid worden van de bibliotheek', url: 'www.bibliotheek-voorbeeld.nl/lid', tekst: 'Meld u aan als lid en leen boeken, tijdschriften en luisterboeken.' });
    } else if (l.indexOf('weer') !== -1) {
      r.push({ titel: 'Weerbericht - de verwachting voor vandaag', url: 'www.weerbericht.nl', tekst: 'Het actuele weer en de verwachting voor de komende dagen.' });
      r.push({ titel: 'Weer morgen', url: 'www.weerbericht.nl/morgen', tekst: 'Overwegend droog en zonnig, maximaal 13 graden.' });
    } else if (l.indexOf('nieuws') !== -1) {
      r.push({ titel: 'Nieuws van de dag', url: 'www.nieuws-voorbeeld.nl', tekst: 'Het laatste nieuws uit uw regio.' });
    } else if (l.indexOf('gemeente') !== -1) {
      r.push({ titel: 'Gemeente Voorbeeldstad', url: 'www.voorbeeldstad.nl', tekst: 'Informatie over afval, vergunningen en evenementen.' });
    }
    return r;
  }

  var ZOEKPREFIX = 'www.zoeken.nl/?q=';

  /* ===================== De simulatie ===================== */
  function maakSim(oefening, houder, sc) {
    var sim = {};
    var knopen, teller, hernoemId, klem, dragId;
    var vensters, zTop, wTeller, actief;
    var stapNr, klaar, opstart;
    var bureauSel, mailData, tijdIds, menuEl;
    var wifiNaam, wifiGekozen, volume, helder;
    var scherm, bureau, iconenEl, taakEl, tak, startKnop, startMenu, aanuitMenu;
    var snelKnop, snelPaneel, snelStatus, snelNetten, snelWwBlok, snelWwNaam, snelWwInvoer, snelWwFout;
    var volInvoer, volTekst, helderInvoer, helderTekst, wifiIc, dimmer, klokEl;
    var stappenEl, foutEl, klaarEl;
    tijdIds = [];
    sim.laatsteId = null;

    /* ---------- Stappen en gebeurtenissen ---------- */
    function emit(naam, data) {
      if (klaar || opstart) { return; }
      var s = sc.stappen[stapNr];
      if (!s || s.wacht !== naam) { return; }
      data = data || {};
      var ok = s.als ? s.als(data, sim) : true;
      if (ok) {
        foutEl.textContent = '';
        stapKlaar();
      } else if (s.fout && (!s.foutAls || s.foutAls(data))) {
        foutEl.textContent = s.fout;
      }
    }
    function stapKlaar() {
      var items = stappenEl.childNodes;
      haal(items[stapNr], 'huidig');
      zet(items[stapNr], 'klaar');
      stapNr += 1;
      if (stapNr >= sc.stappen.length) {
        klaar = true;
        zet(klaarEl, 'toon');
        zet(oefening, 'klaar');
        markeer();
        if (window.oefeningKlaar) { window.oefeningKlaar(oefening); }
      } else {
        zet(items[stapNr], 'huidig');
        markeer();
      }
    }
    function markeer() {
      if (!scherm) { return; }
      var oud = alle('.markering', scherm), i;
      for (i = 0; i < oud.length; i++) { haal(oud[i], 'markering'); }
      var s = sc.stappen[stapNr];
      if (klaar || !s || !s.markeer) { return; }
      var sel = typeof s.markeer === 'function' ? s.markeer(sim) : s.markeer;
      if (!sel) { return; }
      var doel = alle(sel, scherm);
      for (i = 0; i < doel.length; i++) { zet(doel[i], 'markering'); }
    }
    function bijwerken() { markeer(); }
    sim.startOpen = function () { return !!startMenu && startMenu.style.display !== 'none'; };
    sim.heeft = function (sel) { return !!scherm && !!scherm.querySelector(sel); };
    sim.knoop = function (id) { return knopen[id]; };
          sim.overslaan = function () {
            if (klaar || opstart) { return; }
            zet(stappenEl.childNodes[stapNr], 'overgeslagen');
            foutEl.textContent = '';
            stapKlaar();
          };

    /* ---------- Bestandssysteem ---------- */
    function nieuwId() { teller += 1; return 'n' + teller; }
    function voegToe(ouderId, def) {
      var id = nieuwId(), j;
      var k = { id: id, naam: def.n, map: !!def.k, ouder: ouderId, kids: [], inhoud: def.i || '', oud: null };
      knopen[id] = k;
      if (ouderId) { knopen[ouderId].kids.push(id); }
      if (def.k) { for (j = 0; j < def.k.length; j++) { voegToe(id, def.k[j]); } }
      return k;
    }
    function bouwFs() {
      knopen = {};
      teller = 0;
      var def = standaardFs();
      if (sc.fs) { def = sc.fs(def); }
      var namen = { bureaublad: 'Bureaublad', documenten: 'Documenten', fotos: 'Foto\'s', usb: 'USB-stick (E:)', prullenbak: 'Prullenbak' };
      var r, j;
      for (r in namen) {
        if (namen.hasOwnProperty(r)) {
          knopen[r] = { id: r, naam: namen[r], map: true, ouder: null, kids: [], inhoud: '', oud: null };
        }
      }
      for (r in namen) {
        if (namen.hasOwnProperty(r)) {
          var lijst = def[r] || [];
          for (j = 0; j < lijst.length; j++) { voegToe(r, lijst[j]); }
        }
      }
    }
    function zoekNaam(naam) {
      var id;
      for (id in knopen) {
        if (knopen.hasOwnProperty(id) && knopen[id].ouder && knopen[id].naam === naam) { return id; }
      }
      return null;
    }
    function wortelVan(id) { while (knopen[id].ouder) { id = knopen[id].ouder; } return id; }
    function isBinnen(id, voorouder) {
      while (id) { if (id === voorouder) { return true; } id = knopen[id].ouder; }
      return false;
    }
    function padTekst(id) {
      var d = [];
      while (id) { d.unshift(knopen[id].naam); id = knopen[id].ouder; }
      return d.join(' › ');
    }
    function bestaatNaam(ouderId, naam, eigenId) {
      var kids = knopen[ouderId].kids, j;
      for (j = 0; j < kids.length; j++) {
        if (kids[j] !== eigenId && knopen[kids[j]].naam.toLowerCase() === naam.toLowerCase()) { return true; }
      }
      return false;
    }
    function uniekeNaam(ouderId, naam, eigenId) {
      var basis = naam, ext = '', p = naam.lastIndexOf('.');
      var eigen = eigenId ? knopen[eigenId] : null;
      if (p > 0 && !(eigen && eigen.map)) { basis = naam.substring(0, p); ext = naam.substring(p); }
      var kandidaat = naam, n = 1;
      while (bestaatNaam(ouderId, kandidaat, eigenId)) { n += 1; kandidaat = basis + ' (' + n + ')' + ext; }
      return kandidaat;
    }
    function haalLos(id) {
      var o = knopen[knopen[id].ouder], i = o.kids.indexOf(id);
      if (i !== -1) { o.kids.splice(i, 1); }
    }
    function verplaatsKnoop(id, naarId) {
      var k = knopen[id];
      haalLos(id);
      k.ouder = naarId;
      k.naam = uniekeNaam(naarId, k.naam, id);
      knopen[naarId].kids.push(id);
    }
    function kopieKnoop(id, naarId) {
      function maakDef(kid) {
        var n = knopen[kid], d = { n: n.naam, i: n.inhoud }, j;
        if (n.map) { d.k = []; for (j = 0; j < n.kids.length; j++) { d.k.push(maakDef(n.kids[j])); } }
        return d;
      }
      var d = maakDef(id);
      d.n = uniekeNaam(naarId, d.n);
      return voegToe(naarId, d);
    }
    function verwijderKnoop(id) {
      var k = knopen[id];
      k.oud = k.ouder;
      verplaatsKnoop(id, 'prullenbak');
      ververs();
      emit('verwijderd', { id: id, naam: k.naam });
    }
    function zetTerug(id) {
      var k = knopen[id], o = k.oud;
      if (!o || !knopen[o]) { o = 'documenten'; }
      k.oud = null;
      verplaatsKnoop(id, o);
      ververs();
      emit('teruggezet', { id: id, naam: k.naam });
    }
    function mappenLijst() {
      var res = [];
      function loop(id) {
        var k = knopen[id], j;
        for (j = 0; j < k.kids.length; j++) {
          if (knopen[k.kids[j]].map) { res.push(k.kids[j]); loop(k.kids[j]); }
        }
      }
      var roots = ['documenten', 'fotos', 'bureaublad', 'usb'], j;
      for (j = 0; j < roots.length; j++) { res.push(roots[j]); loop(roots[j]); }
      return res;
    }
    function bestandenLijst() {
      var res = [], id;
      for (id in knopen) {
        if (knopen.hasOwnProperty(id) && knopen[id].ouder && !knopen[id].map && wortelVan(id) !== 'prullenbak') { res.push(id); }
      }
      return res;
    }
    function icoonKlasse(k) {
      if (k.map) { return 'ic-map'; }
      var e = k.naam.substring(k.naam.lastIndexOf('.')).toLowerCase();
      if (e === '.jpg' || e === '.png') { return 'ic-foto'; }
      return 'ic-doc';
    }
    function nieuweMap(ouderId) {
      var k = voegToe(ouderId, { n: uniekeNaam(ouderId, 'Nieuwe map'), k: [] });
      hernoemId = k.id;
      if (ouderId === 'bureaublad') { bureauSel = k.id; }
      ververs();
      emit('nieuw', { id: k.id });
    }
    function plak(naarId) {
      if (!klem || !knopen[klem.id]) { return; }
      var id = klem.id;
      if (klem.modus === 'knip') {
        if (!isBinnen(naarId, id)) {
          verplaatsKnoop(id, naarId);
          klem = null;
          ververs();
          emit('verplaatst', { id: id, naar: naarId });
        }
      } else {
        var k = kopieKnoop(id, naarId);
        ververs();
        emit('gekopieerd', { id: k.id, naar: naarId });
      }
    }
    function stuurNaar(id, doelId) {
      if (!knopen[id] || !knopen[doelId] || !knopen[doelId].map) { return; }
      if (id === doelId || isBinnen(doelId, id) || knopen[id].ouder === doelId) { return; }
      if (doelId === 'prullenbak') { verwijderKnoop(id); return; }
      var r1 = wortelVan(id), r2 = wortelVan(doelId);
      if (r1 !== r2 && (r1 === 'usb' || r2 === 'usb')) {
        var k = kopieKnoop(id, doelId);
        ververs();
        emit('gekopieerd', { id: k.id, naar: doelId });
      } else {
        verplaatsKnoop(id, doelId);
        ververs();
        emit('verplaatst', { id: id, naar: doelId });
      }
    }
    function naamInvoer(k) {
      var inp = el('input', 'naam-invoer');
      inp.type = 'text';
      inp.value = k.naam;
      var gedaan = false;
      function afronden(ok) {
        if (gedaan) { return; }
        gedaan = true;
        var w = trim(inp.value);
        if (ok && w && w !== k.naam) {
          if (!k.map && w.indexOf('.') === -1 && k.naam.indexOf('.') !== -1) { w += k.naam.substring(k.naam.lastIndexOf('.')); }
          k.naam = uniekeNaam(k.ouder, w, k.id);
        }
        hernoemId = null;
        ververs();
        emit('hernoemd', { id: k.id, naam: k.naam });
      }
      inp.onkeydown = function (e) {
        e.stopPropagation();
        if (e.keyCode === 13) { afronden(true); } else if (e.keyCode === 27) { afronden(false); }
      };
      inp.onblur = function () { afronden(true); };
      inp.onclick = inp.ondblclick = inp.onmousedown = function (e) { e.stopPropagation(); };
      tijdIds.push(setTimeout(function () {
        try {
          inp.focus();
          var p = (!k.map && k.naam.lastIndexOf('.') > 0) ? k.naam.lastIndexOf('.') : k.naam.length;
          inp.setSelectionRange(0, p);
        } catch (x) { /* niets */ }
      }, 0));
      return inp;
    }

    /* ---------- Meldingen, menu's ---------- */
    function toast(tekst) {
      var t = el('div', 'sim-toast', tekst);
      scherm.appendChild(t);
      tijdIds.push(setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 5000));
    }
    function verbergMenu() {
      if (menuEl) {
        if (menuEl.parentNode) { menuEl.parentNode.removeChild(menuEl); }
        menuEl = null;
        return true;
      }
      return false;
    }
    function toonMenu(e, items, soort) {
      verbergMenu();
      var r = scherm.getBoundingClientRect(), j;
      menuEl = el('div', 'sim-menu');
      for (j = 0; j < items.length; j++) {
        if (items[j] === '-') {
          menuEl.appendChild(el('div', 'menu-lijn'));
        } else {
          var b = el('button', 'menu-item' + (items[j].uit ? ' uit' : ''), items[j].t);
          b.type = 'button';
          if (!items[j].uit) {
            b.onclick = (function (f) { return function () { verbergMenu(); f(); }; })(items[j].f);
          }
          menuEl.appendChild(b);
        }
      }
      scherm.appendChild(menuEl);
      var x = e.clientX - r.left, y = e.clientY - r.top;
      x = Math.min(x, scherm.clientWidth - menuEl.offsetWidth - 4);
      y = Math.min(y, scherm.clientHeight - menuEl.offsetHeight - 4);
      menuEl.style.left = Math.max(2, x) + 'px';
      menuEl.style.top = Math.max(2, y) + 'px';
      emit('menu-open', { soort: soort });
      bijwerken();
    }
    function popupsSluiten(doel) {
      if (menuEl && !omhoog(doel, 'sim-menu', scherm)) { verbergMenu(); emit('menu-dicht'); }
      if (startMenu.style.display !== 'none' && !omhoog(doel, 'sim-start', scherm) && !omhoog(doel, 'sim-startknop', scherm)) { verbergStart(); }
      if (snelPaneel.style.display !== 'none' && !omhoog(doel, 'sim-snel', scherm) && !omhoog(doel, 'sim-snelknop', scherm)) { verbergSnel(); }
      var dr = alle('.kb-drop.open', scherm), j;
      for (j = 0; j < dr.length; j++) {
        if (!omhoog(doel, 'kb-drop', scherm) && !omhoog(doel, 'kb-menu', scherm)) { haal(dr[j], 'open'); }
      }
    }

    /* ---------- Bureaublad ---------- */
    function kiesIcoon(id) {
      bureauSel = id;
      var n = alle('.icoon', iconenEl), j;
      for (j = 0; j < n.length; j++) { schakel(n[j], 'gekozen', n[j].getAttribute('data-icoon') === id); }
      if (id) { emit('icoon-select', { id: id }); }
    }
    function openBestand(id) {
      var k = knopen[id], j;
      var e = k.naam.substring(k.naam.lastIndexOf('.')).toLowerCase();
      if (e === '.txt') {
        for (j = 0; j < vensters.length; j++) {
          if (vensters[j].app === 'kladblok' && vensters[j].bestandId === id) { toonVenster(vensters[j]); return; }
        }
        openApp('kladblok', { bestand: id });
      } else {
        toast('Dit bestandstype wordt in de oefening niet geopend. Op een echte computer opent een foto in een fotoprogramma.');
      }
    }
    function openIcoon(item) {
      var d = item.d, k;
      if (item.type === 'sk') {
        emit('icoon-open', { id: d.id });
        if (d.soort === 'app') { openApp(d.app); } else { openApp('verkenner', { map: d.doel }); }
      } else {
        k = knopen[item.id];
        emit('icoon-open', { id: k.id, naam: k.naam });
        if (k.map) { openApp('verkenner', { map: k.id }); } else { emit('bestand-open', { id: k.id, naam: k.naam }); openBestand(k.id); }
      }
    }
    function plakMenuItem(naarId) { return { t: 'Plakken', uit: !klem, f: function () { plak(naarId); } }; }
    function itemMenuItems(id, open) {
      return [
        { t: 'Openen', f: open },
        '-',
        { t: 'Knippen', f: function () { klem = { id: id, modus: 'knip' }; emit('knip', { id: id }); } },
        { t: 'Kopiëren', f: function () { klem = { id: id, modus: 'kopie' }; emit('kopieer', { id: id, naam: knopen[id].naam }); } },
        '-',
        { t: 'Naam wijzigen', f: function () { hernoemId = id; ververs(); } },
        { t: 'Verwijderen', f: function () { verwijderKnoop(id); } }
      ];
    }
    function maakIcoon(item) {
      var d = item.d, k = null, id, naam, icK, doelId;
      if (item.type === 'sk') {
        id = d.id; naam = d.label;
        icK = d.soort === 'prullenbak' ? 'ic-bin' : (d.soort === 'app' ? APPS[d.app].ic : 'ic-map');
      } else {
        k = knopen[item.id]; id = k.id; naam = k.naam; icK = icoonKlasse(k);
      }
      var e = el('div', 'icoon' + (bureauSel === id ? ' gekozen' : '') + (hernoemId === id ? ' hernoemen' : ''));
      e.setAttribute('data-icoon', id);
      e.setAttribute('data-deel', 'icoon');
      e.setAttribute('data-naam', naam);
      e.appendChild(el('span', 'ic ' + icK));
      if (item.type === 'fs' && hernoemId === id) {
        var nb = el('span', 'icoon-naam');
        nb.appendChild(naamInvoer(k));
        e.appendChild(nb);
      } else {
        e.appendChild(el('span', 'icoon-naam', naam));
      }
      e.onclick = function () { kiesIcoon(id); };
      e.ondblclick = function () { openIcoon(item); };
      e.oncontextmenu = function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        kiesIcoon(id);
        if (item.type === 'sk') {
          toonMenu(ev, [{ t: 'Openen', f: function () { openIcoon(item); } }], 'icoon');
        } else {
          toonMenu(ev, itemMenuItems(id, function () { openIcoon(item); }), 'icoon');
        }
      };
      if (item.type === 'fs') {
        e.draggable = true;
        e.ondragstart = function (ev) { dragId = id; try { ev.dataTransfer.setData('text', id); } catch (x) { /* niets */ } };
        e.ondragend = function () { dragId = null; };
      }
      doelId = null;
      if (item.type === 'sk') { if (d.soort !== 'app') { doelId = d.doel; } } else if (k.map) { doelId = k.id; }
      if (doelId) {
        e.ondragover = function (ev) { if (dragId && dragId !== doelId) { ev.preventDefault(); } };
        e.ondrop = function (ev) {
          ev.preventDefault();
          var x = dragId;
          dragId = null;
          if (x) { stuurNaar(x, doelId); }
        };
      }
      return e;
    }
    function tekenBureau() {
      wis(iconenEl);
      var j, lijst = [], ic = sc.icons || [], kids = knopen.bureaublad.kids;
      for (j = 0; j < ic.length; j++) { lijst.push({ type: 'sk', d: ic[j] }); }
      for (j = 0; j < kids.length; j++) { lijst.push({ type: 'fs', id: kids[j] }); }
      for (j = 0; j < lijst.length; j++) { iconenEl.appendChild(maakIcoon(lijst[j])); }
    }
    function ververs() {
      tekenBureau();
      var j;
      for (j = 0; j < vensters.length; j++) { if (vensters[j].api.teken) { vensters[j].api.teken(); } }
      bijwerken();
    }

    /* ---------- Vensters ---------- */
    function bureauMaat() { return { b: bureau.clientWidth || 780, h: bureau.clientHeight || 440 }; }
    function plaats(v) {
      v.el.style.left = v.x + 'px';
      v.el.style.top = v.y + 'px';
      v.el.style.width = v.w + 'px';
      v.el.style.height = v.h + 'px';
    }
    function bovensteZichtbaar() {
      var b = null, j;
      for (j = 0; j < vensters.length; j++) {
        if (vensters[j].min) { continue; }
        if (!b || Number(vensters[j].el.style.zIndex) > Number(b.el.style.zIndex)) { b = vensters[j]; }
      }
      return b;
    }
    function stijlActief() {
      var j;
      for (j = 0; j < vensters.length; j++) {
        schakel(vensters[j].el, 'actief', vensters[j] === actief);
        schakel(vensters[j].taakEl, 'actief', vensters[j] === actief && !vensters[j].min);
        schakel(vensters[j].taakEl, 'gemin', vensters[j].min);
      }
    }
    function focus(v) {
      if (!v) { return; }
      var wijzig = actief !== v;
      zTop += 1;
      v.el.style.zIndex = zTop;
      actief = v;
      stijlActief();
      if (wijzig) { emit('venster-actief', { app: v.app }); }
    }
    function toonVenster(v) {
      if (v.min) { v.min = false; v.el.style.display = ''; }
      focus(v);
      stijlActief();
    }
    function minimaliseer(v) {
      v.min = true;
      v.el.style.display = 'none';
      var volgend = bovensteZichtbaar();
      if (volgend) { focus(volgend); } else { actief = null; }
      stijlActief();
      emit('venster-min', { app: v.app });
      bijwerken();
    }
    function maxToggle(v) {
      var m = bureauMaat();
      if (!v.max) {
        v.vorig = { x: v.x, y: v.y, w: v.w, h: v.h };
        v.x = 0; v.y = 0; v.w = m.b; v.h = m.h; v.max = true;
        zet(v.el, 'gemax');
        plaats(v);
        emit('venster-max', { app: v.app });
      } else {
        var o = v.vorig;
        v.x = o.x; v.y = o.y; v.w = o.w; v.h = o.h; v.max = false;
        haal(v.el, 'gemax');
        plaats(v);
        emit('venster-normaal', { app: v.app });
      }
      bijwerken();
    }
    function sluit(v, geforceerd, stil) {
      if (!geforceerd && v.api.sluitVraag && v.api.sluitVraag()) {
        emit('venster-sluit-poging', { app: v.app });
        return;
      }
      if (v.api.opruim) { v.api.opruim(); }
      if (v.el.parentNode) { v.el.parentNode.removeChild(v.el); }
      if (v.taakEl.parentNode) { v.taakEl.parentNode.removeChild(v.taakEl); }
      vensters.splice(vensters.indexOf(v), 1);
      if (actief === v) {
        actief = null;
        var volgend = bovensteZichtbaar();
        if (volgend) { focus(volgend); }
      }
      stijlActief();
      if (!stil) {
        emit('venster-sluit', { app: v.app });
        if (!vensters.length) { emit('alle-gesloten'); }
      }
      bijwerken();
    }
    function sleepVenster(v, e0) {
      if (v.max) { return; }
      var sx = e0.clientX, sy = e0.clientY, ox = v.x, oy = v.y, bewogen = false;
      function beweeg(e) {
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (!bewogen && Math.abs(dx) + Math.abs(dy) < 4) { return; }
        bewogen = true;
        var m = bureauMaat();
        v.x = Math.max(-v.w + 90, Math.min(ox + dx, m.b - 90));
        v.y = Math.max(0, Math.min(oy + dy, m.h - 30));
        plaats(v);
      }
      function los() {
        document.removeEventListener('mousemove', beweeg);
        document.removeEventListener('mouseup', los);
        if (bewogen) { emit('venster-verplaats', { app: v.app }); }
      }
      document.addEventListener('mousemove', beweeg);
      document.addEventListener('mouseup', los);
    }
    function formaatVenster(v, e0) {
      if (v.max) { return; }
      var sx = e0.clientX, sy = e0.clientY, ow = v.w, oh = v.h, veranderd = false;
      function beweeg(e) {
        var m = bureauMaat();
        var w = Math.max(240, Math.min(ow + e.clientX - sx, m.b - v.x));
        var h = Math.max(150, Math.min(oh + e.clientY - sy, m.h - v.y));
        if (Math.abs(w - ow) + Math.abs(h - oh) > 3) { veranderd = true; }
        v.w = w; v.h = h;
        plaats(v);
      }
      function los() {
        document.removeEventListener('mousemove', beweeg);
        document.removeEventListener('mouseup', los);
        if (veranderd) { emit('venster-grootte', { app: v.app }); }
      }
      document.addEventListener('mousemove', beweeg);
      document.addEventListener('mouseup', los);
    }
    function maakTaakknop(v) {
      var b = el('button', 'taak');
      b.type = 'button';
      v.taakTekst = el('span', 'taak-tekst');
      b.appendChild(v.taakTekst);
      b.onclick = function () {
        emit('venster-klik', { app: v.app });
        if (v.min) {
          v.min = false;
          v.el.style.display = '';
          focus(v);
          stijlActief();
          emit('venster-terug', { app: v.app });
        } else if (actief === v) {
          minimaliseer(v);
        } else {
          focus(v);
        }
        bijwerken();
      };
      tak.appendChild(b);
      v.taakEl = b;
    }
    function dialoogVenster(v, titel, vul) {
      if (v.dlg && v.dlg.parentNode) { v.dlg.parentNode.removeChild(v.dlg); }
      var laag = el('div', 'dlg-laag'), p = el('div', 'dlg');
      p.appendChild(el('h4', 'dlg-titel', titel));
      laag.appendChild(p);
      v.inhoudEl.appendChild(laag);
      v.dlg = laag;
      vul(p, function () {
        if (laag.parentNode) { laag.parentNode.removeChild(laag); }
        v.dlg = null;
        bijwerken();
      });
      bijwerken();
    }
    function openVenster(app, opts) {
      opts = opts || {};
      var def = APPS[app], m = bureauMaat();
      var v = { app: app, min: false, max: false, api: {}, dlg: null };
      var w = Math.min(opts.w || def.w, m.b - 12), h = Math.min(opts.h || def.h, m.h - 12);
      var x = opts.x !== undefined ? opts.x : 20 + (wTeller % 6) * 30;
      var y = opts.y !== undefined ? opts.y : 10 + (wTeller % 6) * 26;
      wTeller += 1;
      v.w = w; v.h = h;
      v.x = Math.max(0, Math.min(x, m.b - w));
      v.y = Math.max(0, Math.min(y, m.h - h));
      v.el = el('div', 'venster');
      v.el.setAttribute('data-app', app);
      v.el.setAttribute('data-deel', 'venster');
      v.titelEl = el('div', 'vtitel');
      v.tt = el('span', 'vtekst');
      v.titelEl.appendChild(v.tt);
      var kn = el('span', 'vknoppen');
      var bMin = knopEl('vknop vmin', '', function () { minimaliseer(v); });
      bMin.title = 'Minimaliseren';
      var bMax = knopEl('vknop vmax', '', function () { maxToggle(v); });
      bMax.title = 'Maximaliseren';
      var bSl = knopEl('vknop vsluit', '', function () { sluit(v); });
      bSl.title = 'Sluiten';
      kn.appendChild(bMin); kn.appendChild(bMax); kn.appendChild(bSl);
      v.titelEl.appendChild(kn);
      v.inhoudEl = el('div', 'vinhoud');
      v.greep = el('div', 'vgreep');
      v.el.appendChild(v.titelEl);
      v.el.appendChild(v.inhoudEl);
      v.el.appendChild(v.greep);
      maakTaakknop(v);
      v.zetTitel = function (t) { v.titel = t; v.tt.textContent = t; v.taakTekst.textContent = t; };
      v.zetTitel(def.naam);

      v.el.addEventListener('mousedown', function () {
        focus(v);
        emit('venster-klik', { app: v.app });
      }, true);
      v.titelEl.addEventListener('mousedown', function (e) {
        if (omhoog(e.target, 'vknoppen', v.titelEl) || e.button !== 0) { return; }
        e.preventDefault();
        sleepVenster(v, e);
      });
      v.titelEl.ondblclick = function (e) {
        if (omhoog(e.target, 'vknoppen', v.titelEl)) { return; }
        maxToggle(v);
      };
      v.greep.addEventListener('mousedown', function (e) {
        if (e.button !== 0) { return; }
        e.preventDefault();
        formaatVenster(v, e);
      });

      BOUW[app](v, opts);
      bureau.appendChild(v.el);
      vensters.push(v);
      plaats(v);
      focus(v);
      emit('venster-open', { app: app });
      bijwerken();
      return v;
    }
    function openApp(app, opts) {
      var j;
      if (app === 'browser' || app === 'mail') {
        for (j = 0; j < vensters.length; j++) {
          if (vensters[j].app === app) { toonVenster(vensters[j]); return vensters[j]; }
        }
      }
      return openVenster(app, opts || {});
    }

    /* ---------- Programma: Verkenner ---------- */
    function bouwVerkenner(v, opts) {
      var st = { huidig: opts.map || 'documenten', hist: [], pos: 0, sel: null, zoek: null };
      st.hist = [st.huidig];
      var root = el('div', 'vk');
      var wb = el('div', 'vk-werkbalk');
      var bTerug = knopEl('vk-terug', '←'); bTerug.title = 'Terug';
      var bVoor = knopEl('vk-vooruit', '→'); bVoor.title = 'Vooruit';
      var bOmhoog = knopEl('vk-omhoog', '↑'); bOmhoog.title = 'Omhoog (bovenliggende map)';
      var pad = el('div', 'vk-pad');
      var zoekInp = el('input', 'vk-zoek');
      zoekInp.type = 'text';
      zoekInp.placeholder = 'Zoeken';
      wb.appendChild(bTerug); wb.appendChild(bVoor); wb.appendChild(bOmhoog); wb.appendChild(pad); wb.appendChild(zoekInp);
      var midden = el('div', 'vk-midden');
      var links = el('div', 'vk-links');
      var lijst = el('div', 'vk-lijst');
      var status = el('div', 'vk-status');
      var navs = {};
      var navLijst = ['documenten', 'fotos', 'bureaublad', 'usb', 'prullenbak'];

      function kies(id) {
        st.sel = id;
        var n = alle('.vk-item', lijst), j;
        for (j = 0; j < n.length; j++) { schakel(n[j], 'gekozen', n[j].getAttribute('data-id') === id); }
      }
      function ga(id) {
        st.hist = st.hist.slice(0, st.pos + 1);
        st.hist.push(id);
        st.pos = st.hist.length - 1;
        st.huidig = id; st.sel = null; st.zoek = null; zoekInp.value = '';
        teken();
      }
      function open(id) {
        var k = knopen[id];
        if (st.huidig === 'prullenbak') { return; }
        if (k.map) {
          emit('map-open', { id: id, naam: k.naam });
          ga(id);
        } else {
          emit('bestand-open', { id: id, naam: k.naam });
          openBestand(id);
        }
      }
      function zoekBestanden(q) {
        var res = [], id, l = q.toLowerCase();
        for (id in knopen) {
          if (knopen.hasOwnProperty(id) && knopen[id].ouder && wortelVan(id) !== 'prullenbak' && knopen[id].naam.toLowerCase().indexOf(l) !== -1) { res.push(id); }
        }
        return res;
      }
      function itemMenu(e, id) {
        if (st.huidig === 'prullenbak') {
          toonMenu(e, [{ t: 'Terugzetten', f: function () { zetTerug(id); } }], 'item');
        } else {
          toonMenu(e, itemMenuItems(id, function () { open(id); }), 'item');
        }
      }
      function maakItem(id, inZoek) {
        var k = knopen[id];
        var it = el('div', 'vk-item' + (inZoek ? ' vk-rij' : '') + (st.sel === id ? ' gekozen' : '') + (hernoemId === id ? ' hernoemen' : ''));
        it.setAttribute('data-id', id);
        it.setAttribute('data-naam', k.naam);
        it.appendChild(icw('m', icoonKlasse(k)));
        var nb = el('div', 'vk-naam');
        if (hernoemId === id) { nb.appendChild(naamInvoer(k)); } else { nb.appendChild(el('span', '', k.naam)); }
        if (inZoek) { nb.appendChild(el('span', 'vk-loc', 'Locatie: ' + padTekst(k.ouder))); }
        it.appendChild(nb);
        it.onclick = function () { kies(id); };
        it.ondblclick = function () { open(id); };
        it.oncontextmenu = function (e) { e.preventDefault(); e.stopPropagation(); kies(id); itemMenu(e, id); };
        if (st.huidig !== 'prullenbak') {
          it.draggable = true;
          it.ondragstart = function (e) { dragId = id; try { e.dataTransfer.setData('text', id); } catch (x) { /* niets */ } };
          it.ondragend = function () { dragId = null; };
        }
        if (k.map && !inZoek) {
          it.ondragover = function (e) { if (dragId && dragId !== id) { e.preventDefault(); } };
          it.ondrop = function (e) {
            e.preventDefault();
            var x = dragId;
            dragId = null;
            if (x) { stuurNaar(x, id); }
          };
        }
        return it;
      }
      function teken() {
        bTerug.disabled = st.pos <= 0;
        bVoor.disabled = st.pos >= st.hist.length - 1;
        bOmhoog.disabled = !!st.zoek || !knopen[st.huidig].ouder;
        pad.textContent = st.zoek ? 'Zoekresultaten voor “' + st.zoek + '”' : 'Deze computer › ' + padTekst(st.huidig);
        var n, j;
        for (n in navs) { if (navs.hasOwnProperty(n)) { schakel(navs[n], 'actief', n === st.huidig && !st.zoek); } }
        v.zetTitel(st.zoek ? 'Zoekresultaten' : knopen[st.huidig].naam);
        wis(lijst);
        var items = st.zoek ? zoekBestanden(st.zoek) : knopen[st.huidig].kids.slice();
        items.sort(function (a, b) {
          var A = knopen[a], B = knopen[b];
          if (A.map !== B.map) { return A.map ? -1 : 1; }
          return A.naam.toLowerCase() < B.naam.toLowerCase() ? -1 : 1;
        });
        for (j = 0; j < items.length; j++) { lijst.appendChild(maakItem(items[j], !!st.zoek)); }
        if (!items.length) {
          lijst.appendChild(el('p', 'vk-leeg', st.zoek ? 'Er zijn geen bestanden gevonden.' : 'Deze map is leeg.'));
        }
        status.textContent = items.length + (items.length === 1 ? ' item' : ' items');
        bijwerken();
      }
      bTerug.onclick = function () {
        if (st.pos > 0) {
          st.pos -= 1; st.huidig = st.hist[st.pos]; st.sel = null; st.zoek = null; zoekInp.value = '';
          teken();
          emit('verkenner-terug');
        }
      };
      bVoor.onclick = function () {
        if (st.pos < st.hist.length - 1) {
          st.pos += 1; st.huidig = st.hist[st.pos]; st.sel = null; st.zoek = null; zoekInp.value = '';
          teken();
        }
      };
      bOmhoog.onclick = function () { var o = knopen[st.huidig].ouder; if (o) { ga(o); } };
      zoekInp.onkeydown = function (e) {
        e.stopPropagation();
        if (e.keyCode === 13) {
          var q = trim(zoekInp.value);
          st.zoek = q || null;
          st.sel = null;
          teken();
          if (q) { emit('zoek-bestand', { q: q }); }
        }
      };
      lijst.onclick = function (e) { if (e.target === lijst) { kies(null); } };
      lijst.oncontextmenu = function (e) {
        e.preventDefault();
        if (st.zoek || st.huidig === 'prullenbak') { return; }
        kies(null);
        toonMenu(e, [{ t: 'Nieuwe map', f: function () { nieuweMap(st.huidig); } }, plakMenuItem(st.huidig)], 'leeg');
      };
      lijst.ondragover = function (e) { if (dragId && !st.zoek) { e.preventDefault(); } };
      lijst.ondrop = function (e) {
        e.preventDefault();
        var x = dragId;
        dragId = null;
        if (x && !st.zoek) { stuurNaar(x, st.huidig); }
      };

      var j;
      for (j = 0; j < navLijst.length; j++) {
        (function (nid) {
          var n = el('div', 'vk-nav');
          n.setAttribute('data-nav', nid);
          n.appendChild(icw('s', nid === 'usb' ? 'ic-usb' : (nid === 'prullenbak' ? 'ic-bin' : 'ic-map')));
          n.appendChild(el('span', '', knopen[nid].naam));
          n.onclick = function () { ga(nid); emit('verkenner-nav', { id: nid }); };
          n.ondragover = function (e) { if (dragId) { e.preventDefault(); } };
          n.ondrop = function (e) {
            e.preventDefault();
            var x = dragId;
            dragId = null;
            if (x) { stuurNaar(x, nid); }
          };
          if (nid === 'usb') {
            n.oncontextmenu = function (e) {
              e.preventDefault();
              toonMenu(e, [{ t: 'Uitwerpen', f: function () {
                toast('De USB-stick kan nu veilig uit de computer worden gehaald.');
                emit('uitgeworpen');
              } }], 'usb');
            };
          }
          navs[nid] = n;
          links.appendChild(n);
        })(navLijst[j]);
      }
      midden.appendChild(links);
      midden.appendChild(lijst);
      root.appendChild(wb);
      root.appendChild(midden);
      root.appendChild(status);
      v.inhoudEl.appendChild(root);
      v.api.teken = teken;
      teken();
    }

    /* ---------- Programma: Kladblok ---------- */
    function bouwKladblok(v, opts) {
      var fid = opts.bestand || null;
      var opgeslagen = fid ? knopen[fid].inhoud : '';
      v.bestandId = fid;
      var root = el('div', 'kb');
      var mb = el('div', 'kb-menubalk');
      var mBestand = knopEl('kb-menu', 'Bestand');
      var drop = el('div', 'kb-drop');
      var ta = el('textarea', 'kb-tekst');
      ta.value = opgeslagen;
      var status = el('div', 'kb-status');

      function gewijzigd() { return ta.value !== opgeslagen; }
      function naamTekst() { return fid ? knopen[fid].naam : 'Naamloos'; }
      function titel() {
        v.zetTitel((gewijzigd() ? '*' : '') + naamTekst() + ' - Kladblok');
        status.textContent = gewijzigd() ? 'Niet opgeslagen wijzigingen' : (fid ? 'Opgeslagen' : 'Nog niet opgeslagen');
      }
      function bewaar() {
        knopen[fid].inhoud = ta.value;
        opgeslagen = ta.value;
        titel();
        sim.laatsteId = fid;
        ververs();
        emit('opgeslagen', { id: fid, map: knopen[fid].ouder, naam: knopen[fid].naam });
      }
      function opslaanAls(naKlaar) {
        emit('opslaan-dialoog');
        dialoogVenster(v, 'Opslaan als', function (p, sluitDlg) {
          p.appendChild(el('label', '', 'Locatie'));
          var sel = el('select', 'dlg-select');
          var ml = mappenLijst(), j;
          for (j = 0; j < ml.length; j++) {
            var o = el('option', '', padTekst(ml[j]));
            o.value = ml[j];
            sel.appendChild(o);
          }
          sel.value = fid ? knopen[fid].ouder : 'bureaublad';
          p.appendChild(sel);
          p.appendChild(el('label', '', 'Bestandsnaam'));
          var inp = el('input', 'dlg-naam');
          inp.type = 'text';
          inp.value = fid ? knopen[fid].naam : '';
          p.appendChild(inp);
          var fout = el('p', 'dlg-fout');
          p.appendChild(fout);
          var rij = el('div', 'dlg-knoppen');
          rij.appendChild(knopEl('dlg-primair', 'Opslaan', function () {
            var naam = trim(inp.value), mapId = sel.value;
            if (!naam) { fout.textContent = 'Typ een naam voor het bestand.'; return; }
            if (sc.eisMap && mapId !== sc.eisMap) { fout.textContent = sc.eisMapTekst; return; }
            if (naam.indexOf('.') === -1) { naam += '.txt'; }
            if (bestaatNaam(mapId, naam, null)) { fout.textContent = 'In deze map staat al een bestand met deze naam.'; return; }
            var k = voegToe(mapId, { n: naam, i: ta.value });
            fid = k.id;
            v.bestandId = fid;
            opgeslagen = ta.value;
            sim.laatsteId = k.id;
            sluitDlg();
            titel();
            ververs();
            emit('opgeslagen', { id: k.id, map: mapId, naam: naam });
            if (naKlaar) { naKlaar(); }
          }));
          rij.appendChild(knopEl('', 'Annuleren', function () { sluitDlg(); }));
          p.appendChild(rij);
          tijdIds.push(setTimeout(function () { try { inp.focus(); } catch (x) { /* niets */ } }, 0));
        });
      }
      function opslaan() { if (fid) { bewaar(); } else { opslaanAls(null); } }

      var items = [
        { t: 'Opslaan (Ctrl+S)', a: 'opslaan', f: opslaan },
        { t: 'Opslaan als…', a: 'opslaan-als', f: function () { opslaanAls(null); } },
        { t: 'Sluiten', a: 'sluiten', f: function () { sluit(v); } }
      ];
      var j;
      for (j = 0; j < items.length; j++) {
        (function (it) {
          var b = knopEl('', it.t, function () { haal(drop, 'open'); it.f(); });
          b.setAttribute('data-actie', it.a);
          drop.appendChild(b);
        })(items[j]);
      }
      mBestand.onclick = function () { schakel(drop, 'open', !heeft(drop, 'open')); bijwerken(); };
      mb.appendChild(mBestand);
      mb.appendChild(drop);
      ta.oninput = function () {
        titel();
        emit('tekst-getypt', { lengte: ta.value.length, gewijzigd: gewijzigd() });
      };
      ta.onkeydown = function (e) {
        if ((e.ctrlKey || e.metaKey) && (e.keyCode === 83)) { e.preventDefault(); opslaan(); }
      };
      root.appendChild(mb);
      root.appendChild(ta);
      root.appendChild(status);
      v.inhoudEl.appendChild(root);
      titel();
      v.api.sluitVraag = function () {
        if (!gewijzigd()) { return false; }
        dialoogVenster(v, 'Kladblok', function (p, sluitDlg) {
          p.appendChild(el('p', '', 'Wilt u de wijzigingen in ' + naamTekst() + ' opslaan?'));
          var rij = el('div', 'dlg-knoppen');
          rij.appendChild(knopEl('dlg-primair', 'Opslaan', function () {
            sluitDlg();
            if (fid) { bewaar(); sluit(v, true); } else { opslaanAls(function () { sluit(v, true); }); }
          }));
          rij.appendChild(knopEl('', 'Niet opslaan', function () { sluitDlg(); sluit(v, true); }));
          rij.appendChild(knopEl('', 'Annuleren', function () { sluitDlg(); }));
          p.appendChild(rij);
        });
        emit('sluit-vraag');
        return true;
      };
    }

    /* ---------- Programma: Internet (browser) ---------- */
    function interpreteer(invoer) {
      var raw = trim(invoer);
      if (!raw) { return null; }
      var s = raw.toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
      if (s.indexOf(' ') === -1 && s.indexOf('.') !== -1) {
        if (s.indexOf('www.') !== 0 && WEB['www.' + s]) { s = 'www.' + s; }
        return { url: s, zoek: false };
      }
      return { url: ZOEKPREFIX + raw, zoek: true, q: raw };
    }
    function paginaTitel(url) {
      if (url === 'about:leeg') { return 'Nieuw tabblad'; }
      if (url === 'www.zoeken.nl') { return 'Zoeken'; }
      if (url.indexOf(ZOEKPREFIX) === 0) { return 'Zoeken: ' + url.substring(ZOEKPREFIX.length); }
      if (WEB[url]) { return WEB[url].titel; }
      return 'Pagina niet gevonden';
    }
    function urlTekst(url) {
      if (url === 'about:leeg') { return ''; }
      if (url.indexOf(ZOEKPREFIX) === 0) { return ZOEKPREFIX + url.substring(ZOEKPREFIX.length).replace(/ /g, '+'); }
      return url;
    }
    function bouwBrowser(v, opts) {
      var st = { tabs: [{ hist: [opts.url || 'about:leeg'], pos: 0 }], act: 0, favs: [] };
      var root = el('div', 'br');
      var tabbalk = el('div', 'br-tabs');
      var werk = el('div', 'br-werkbalk');
      var bTerug = knopEl('br-nav br-terug', '←'); bTerug.title = 'Terug';
      var bVoor = knopEl('br-nav br-vooruit', '→'); bVoor.title = 'Vooruit';
      var wrap = el('div', 'br-adreswrap');
      var slot = el('span', 'br-slot', 'Veilig');
      var adres = el('input', 'br-adres');
      adres.type = 'text';
      adres.placeholder = 'Typ een webadres of zoekterm';
      var ster = knopEl('br-ster', ''); ster.title = 'Favoriet maken';
      ster.appendChild(el('span', 'ster-vorm'));
      wrap.appendChild(slot); wrap.appendChild(adres); wrap.appendChild(ster);
      werk.appendChild(bTerug); werk.appendChild(bVoor); werk.appendChild(wrap);
      var favbalk = el('div', 'br-fav');
      var pagina = el('div', 'br-pagina');
      root.appendChild(tabbalk); root.appendChild(werk); root.appendChild(favbalk); root.appendChild(pagina);
      v.inhoudEl.appendChild(root);

      function tab() { return st.tabs[st.act]; }
      function urlVan(t) { return t.hist[t.pos]; }
      function ga(invoer) {
        var r = interpreteer(invoer);
        if (!r) { return; }
        var t = tab();
        t.hist = t.hist.slice(0, t.pos + 1);
        t.hist.push(r.url);
        t.pos = t.hist.length - 1;
        teken();
        if (r.zoek) { emit('zoek', { q: r.q }); }
        emit('pagina', { url: r.url });
      }
      function nieuwTab() {
        st.tabs.push({ hist: ['about:leeg'], pos: 0 });
        st.act = st.tabs.length - 1;
        teken();
        emit('tab-nieuw');
      }
      function sluitTab(i) {
        st.tabs.splice(i, 1);
        if (st.act >= st.tabs.length) { st.act = st.tabs.length - 1; } else if (st.act > i) { st.act -= 1; }
        teken();
        emit('tab-sluit');
      }
      function link(tekst, url) {
        var a = el('a', 'br-link', tekst);
        a.href = '#';
        a.setAttribute('data-url', url);
        a.onclick = function (e) { e.preventDefault(); ga(url); };
        return a;
      }
      function zoekVak(q, groot) {
        var f = el('div', groot ? 'br-zoekgroot' : 'br-zoekklein');
        var inp = el('input', 'br-zoekinvoer');
        inp.type = 'text';
        inp.value = q || '';
        inp.placeholder = 'Typ hier uw zoekterm';
        var kn = knopEl('br-zoekknop', 'Zoeken', function () { ga(inp.value); });
        inp.onkeydown = function (e) { e.stopPropagation(); if (e.keyCode === 13) { ga(inp.value); } };
        f.appendChild(inp); f.appendChild(kn);
        return f;
      }
      function tekenPagina(url) {
        wis(pagina);
        var j, b;
        if (url === 'about:leeg') {
          pagina.appendChild(el('h2', '', 'Nieuw tabblad'));
          pagina.appendChild(el('p', '', 'Typ bovenin de adresbalk een webadres of een zoekterm en druk op Enter.'));
        } else if (url === 'www.zoeken.nl') {
          pagina.appendChild(el('h1', 'br-logo', 'Zoeken'));
          pagina.appendChild(zoekVak('', true));
          pagina.appendChild(el('p', 'br-hint', 'Typ een of meer zoekwoorden en druk op Enter.'));
        } else if (url.indexOf(ZOEKPREFIX) === 0) {
          var q = url.substring(ZOEKPREFIX.length);
          pagina.appendChild(zoekVak(q, false));
          var res = zoekResultaten(q);
          if (!res.length) {
            pagina.appendChild(el('p', '', 'Er zijn geen resultaten gevonden voor “' + q + '”.'));
            pagina.appendChild(el('p', 'br-hint', 'Probeer andere zoekwoorden, bijvoorbeeld: openingstijden bibliotheek, weer morgen of nieuws.'));
          }
          for (j = 0; j < res.length; j++) {
            (function (r) {
              var d = el('div', 'br-res');
              d.setAttribute('data-url', r.url);
              var adresRegel = el('div', 'br-res-adres');
              if (r.ad) { adresRegel.appendChild(el('span', 'br-ad', 'Advertentie')); }
              adresRegel.appendChild(el('span', '', r.url));
              d.appendChild(adresRegel);
              var t = el('a', 'br-res-titel', r.titel);
              t.href = '#';
              t.onclick = function (e) { e.preventDefault(); ga(r.url); };
              d.appendChild(t);
              d.appendChild(el('p', 'br-res-tekst', r.tekst));
              pagina.appendChild(d);
            })(res[j]);
          }
        } else if (WEB[url]) {
          var bl = WEB[url].blokken;
          for (j = 0; j < bl.length; j++) {
            b = bl[j];
            if (b[0] === 'h') {
              pagina.appendChild(el('h2', '', b[1]));
            } else if (b[0] === 'p') {
              pagina.appendChild(el('p', '', b[1]));
            } else if (b[0] === 'link') {
              var pp = el('p', 'br-linkregel');
              pp.appendChild(link(b[1], b[2]));
              pagina.appendChild(pp);
            } else if (b[0] === 'tabel') {
              var tb = el('table', 'br-tabel'), r2, c;
              for (r2 = 0; r2 < b[1].length; r2++) {
                var tr = el('tr');
                for (c = 0; c < b[1][r2].length; c++) { tr.appendChild(el('td', '', b[1][r2][c])); }
                tb.appendChild(tr);
              }
              pagina.appendChild(tb);
            }
          }
        } else {
          pagina.appendChild(el('h2', '', 'Deze pagina kan niet worden gevonden'));
          pagina.appendChild(el('p', '', 'Het adres “' + url + '” bestaat niet of is verkeerd getypt. Controleer of het adres juist is gespeld.'));
          pagina.appendChild(link('Naar de zoekpagina', 'www.zoeken.nl'));
        }
      }
      function teken() {
        wis(tabbalk);
        var j;
        for (j = 0; j < st.tabs.length; j++) {
          (function (i) {
            var tb = el('div', 'br-tab' + (i === st.act ? ' actief' : ''));
            tb.setAttribute('data-i', i);
            tb.appendChild(el('span', 'br-tabtitel', paginaTitel(urlVan(st.tabs[i]))));
            if (st.tabs.length > 1) {
              var x = knopEl('br-tabsluit', '×', function (e) { e.stopPropagation(); sluitTab(i); });
              x.title = 'Tabblad sluiten';
              tb.appendChild(x);
            }
            tb.onclick = function () {
              if (st.act !== i) { st.act = i; teken(); emit('tab-wissel', { i: i }); }
            };
            tabbalk.appendChild(tb);
          })(j);
        }
        var plus = knopEl('br-tabplus', '+', nieuwTab);
        plus.title = 'Nieuw tabblad';
        tabbalk.appendChild(plus);

        var t = tab(), url = urlVan(t);
        bTerug.disabled = t.pos <= 0;
        bVoor.disabled = t.pos >= t.hist.length - 1;
        adres.value = urlTekst(url);
        var veilig = !WEB[url] || WEB[url].https;
        slot.textContent = veilig ? 'Veilig' : 'Niet veilig';
        slot.className = 'br-slot ' + (veilig ? 'veilig' : 'onveilig');
        slot.style.display = url === 'about:leeg' ? 'none' : '';
        var isFav = st.favs.indexOf(url) !== -1;
        schakel(ster, 'aan', isFav);
        ster.title = isFav ? 'Favoriet verwijderen' : 'Favoriet maken';
        wis(favbalk);
        if (!st.favs.length) { favbalk.appendChild(el('span', 'br-fav-leeg', 'Favorieten verschijnen hier.')); }
        for (j = 0; j < st.favs.length; j++) {
          (function (f) {
            var fb = knopEl('br-favknop', paginaTitel(f), function () { ga(f); });
            fb.setAttribute('data-url', f);
            favbalk.appendChild(fb);
          })(st.favs[j]);
        }
        tekenPagina(url);
        bijwerken();
      }
      bTerug.onclick = function () {
        var t = tab();
        if (t.pos > 0) { t.pos -= 1; teken(); emit('browser-terug'); }
      };
      bVoor.onclick = function () {
        var t = tab();
        if (t.pos < t.hist.length - 1) { t.pos += 1; teken(); }
      };
      ster.onclick = function () {
        var url = urlVan(tab());
        if (url === 'about:leeg') { return; }
        var i = st.favs.indexOf(url);
        if (i === -1) { st.favs.push(url); } else { st.favs.splice(i, 1); }
        teken();
        emit('favoriet', { url: url, aan: i === -1 });
      };
      adres.onkeydown = function (e) {
        e.stopPropagation();
        if (e.keyCode === 13) { ga(adres.value); }
      };
      var eersteKlik = true;
      adres.onclick = function () { if (eersteKlik) { adres.select(); eersteKlik = false; } };
      adres.onblur = function () { eersteKlik = true; };
      v.zetTitel('Internet');
      teken();
    }

    /* ---------- Programma: E-mail ---------- */
    function bouwMail(v) {
      var st = { map: 'inbox', sel: null, schrijf: null, verzonden: false };
      var root = el('div', 'ml');
      var links = el('div', 'ml-links');
      var midden = el('div', 'ml-midden');
      var lees = el('div', 'ml-lees');
      root.appendChild(links); root.appendChild(midden); root.appendChild(lees);
      v.inhoudEl.appendChild(root);
      v.zetTitel('E-mail');

      function ongelezen() {
        var n = 0, j;
        for (j = 0; j < mailData.inbox.length; j++) { if (!mailData.inbox[j].gelezen) { n += 1; } }
        return n;
      }
      function vind(id) {
        var l = mailData[st.map], j;
        for (j = 0; j < l.length; j++) { if (l[j].id === id) { return l[j]; } }
        return null;
      }
      function tekenLinks() {
        wis(links);
        links.appendChild(knopEl('ml-nieuw', 'Nieuw bericht', function () { schrijf(null); }));
        var m1 = el('div', 'ml-map' + (st.map === 'inbox' ? ' actief' : ''), 'Postvak IN' + (ongelezen() ? ' (' + ongelezen() + ')' : ''));
        m1.setAttribute('data-map', 'inbox');
        m1.onclick = function () { kiesMap('inbox'); };
        var m2 = el('div', 'ml-map' + (st.map === 'verzonden' ? ' actief' : ''), 'Verzonden');
        m2.setAttribute('data-map', 'verzonden');
        m2.onclick = function () { kiesMap('verzonden'); };
        links.appendChild(m1); links.appendChild(m2);
        bijwerken();
      }
      function tekenLijst() {
        wis(midden);
        var l = mailData[st.map], j;
        if (!l.length) { midden.appendChild(el('p', 'ml-leeg', 'Geen berichten.')); }
        for (j = 0; j < l.length; j++) {
          (function (m) {
            var it = el('div', 'ml-item' + (m.gelezen ? '' : ' ongelezen') + (st.sel === m.id ? ' gekozen' : ''));
            it.setAttribute('data-id', m.id);
            it.appendChild(el('div', 'ml-van', st.map === 'verzonden' ? 'Aan: ' + m.adres : m.van));
            it.appendChild(el('div', 'ml-ond', m.onderwerp));
            it.appendChild(el('div', 'ml-datum', m.datum));
            it.onclick = function () {
              st.sel = m.id; st.schrijf = null; st.verzonden = false; m.gelezen = true;
              tekenLinks(); tekenLijst(); tekenLees();
              emit('mail-open', { id: m.id });
            };
            midden.appendChild(it);
          })(l[j]);
        }
        bijwerken();
      }
      function kiesMap(m) {
        st.map = m; st.sel = null; st.schrijf = null; st.verzonden = false;
        tekenLinks(); tekenLijst(); tekenLees();
        emit('mail-map', { map: m });
      }
      function tekenLees() {
        wis(lees);
        if (st.schrijf) { bouwSchrijf(); bijwerken(); return; }
        var m = st.sel ? vind(st.sel) : null;
        if (!m) {
          lees.appendChild(el('p', 'ml-leeg', st.verzonden ? 'Het bericht is verzonden. Het staat nu in de map Verzonden.' : 'Selecteer een bericht om het te lezen.'));
          bijwerken();
          return;
        }
        lees.appendChild(el('h3', 'ml-onderwerp', m.onderwerp));
        lees.appendChild(el('p', 'ml-meta', (st.map === 'verzonden' ? 'Aan: ' : 'Van: ') + (st.map === 'verzonden' ? m.adres : m.van + ' (' + m.adres + ')')));
        lees.appendChild(el('p', 'ml-meta', 'Datum: ' + m.datum));
        if (st.map === 'inbox') {
          lees.appendChild(knopEl('ml-beantwoord', 'Beantwoorden', function () {
            schrijf({ aan: m.adres, onderwerp: 'Re: ' + m.onderwerp, tekst: '\n\n--- Oorspronkelijk bericht ---\n' + m.tekst });
          }));
        }
        if (m.uitschrijf && m.uitStap === 1) {
          lees.appendChild(el('div', 'ml-tekst', 'Uitschrijven van de nieuwsbrief\n\nWeet u zeker dat u zich wilt uitschrijven? U ontvangt de nieuwsbrief van ' + m.van + ' daarna niet meer.'));
          lees.appendChild(knopEl('ml-uitschrijf-bevestig', 'Ja, uitschrijven', function () {
            m.uitStap = 2; tekenLees(); emit('mail-uitgeschreven', { id: m.id });
          }));
        } else if (m.uitschrijf && m.uitStap === 2) {
          lees.appendChild(el('div', 'ml-tekst', 'U bent uitgeschreven.\n\nU ontvangt geen nieuwsbrieven meer van ' + m.van + '. Het kan een paar dagen duren voordat de laatste berichten ophouden.'));
        } else {
          lees.appendChild(el('div', 'ml-tekst', m.tekst));
          if (m.uitschrijf) {
            var vt = el('div', 'ml-voet');
            vt.appendChild(document.createTextNode('U ontvangt deze e-mail omdat u zich heeft aangemeld voor onze nieuwsbrief. Geen berichten meer ontvangen? '));
            vt.appendChild(knopEl('ml-uitschrijf', 'Uitschrijven', function () {
              m.uitStap = 1; tekenLees(); emit('mail-uitschrijflink', { id: m.id });
            }));
            lees.appendChild(vt);
          }
        }
        bijwerken();
      }
      function schrijf(vb) {
        st.schrijf = { bijlage: null, vb: vb };
        st.sel = null; st.verzonden = false;
        tekenLijst(); tekenLees();
        emit('mail-compose', { antwoord: !!vb });
      }
      function bouwSchrijf() {
        var s = st.schrijf, vb = s.vb;
        var f = el('div', 'ml-schrijf');
        var r1 = el('div', 'ml-rij'); r1.appendChild(el('label', '', 'Aan'));
        var aan = el('input', 'ml-aan'); aan.type = 'text'; aan.value = vb ? vb.aan : '';
        aan.onkeydown = function (e) { e.stopPropagation(); };
        r1.appendChild(aan);
        var r2 = el('div', 'ml-rij'); r2.appendChild(el('label', '', 'Onderwerp'));
        var ond = el('input', 'ml-ond-in'); ond.type = 'text'; ond.value = vb ? vb.onderwerp : '';
        ond.onkeydown = function (e) { e.stopPropagation(); };
        r2.appendChild(ond);
        var tekst = el('textarea', 'ml-bericht'); tekst.value = vb ? vb.tekst : '';
        tekst.onkeydown = function (e) { e.stopPropagation(); };
        var bijl = el('div', 'ml-bijlage');
        var bijlTekst = el('span', 'ml-bijlage-tekst', 'Geen bijlage');
        var picker = el('div', 'ml-picker');
        picker.style.display = 'none';
        var bijlKnop = knopEl('ml-bijlage-knop', 'Bijlage toevoegen', function () {
          picker.style.display = picker.style.display === 'none' ? 'block' : 'none';
          bijwerken();
        });
        var bl = bestandenLijst(), j;
        for (j = 0; j < bl.length; j++) {
          (function (id) {
            var b = knopEl('ml-bijlage-item', knopen[id].naam, function () {
              s.bijlage = id;
              bijlTekst.textContent = 'Bijlage: ' + knopen[id].naam;
              picker.style.display = 'none';
              bijwerken();
              emit('mail-bijlage', { id: id, naam: knopen[id].naam });
            });
            b.setAttribute('data-naam', knopen[id].naam);
            picker.appendChild(b);
          })(bl[j]);
        }
        bijl.appendChild(bijlKnop); bijl.appendChild(bijlTekst);
        var fout = el('p', 'ml-fout');
        var rij = el('div', 'ml-acties');
        rij.appendChild(knopEl('ml-verzend', 'Verzenden', function () {
          var adr = trim(aan.value);
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adr)) { fout.textContent = 'Het e-mailadres bij Aan is niet geldig. Een e-mailadres heeft de vorm naam@voorbeeld.nl.'; return; }
          if (!trim(tekst.value)) { fout.textContent = 'Het bericht is leeg. Typ eerst een tekst.'; return; }
          var body = tekst.value + (s.bijlage ? '\n\n[Bijlage: ' + knopen[s.bijlage].naam + ']' : '');
          mailData.verzonden.unshift({ id: 's' + (mailData.verzonden.length + 1), van: 'Ik', adres: adr, onderwerp: trim(ond.value) || '(geen onderwerp)', datum: 'zojuist', gelezen: true, tekst: body });
          st.schrijf = null; st.verzonden = true;
          tekenLinks(); tekenLijst(); tekenLees();
          toast('Het bericht is verzonden.');
          emit('mail-verzonden', { aan: adr, bijlage: !!s.bijlage });
        }));
        rij.appendChild(knopEl('ml-annuleer', 'Annuleren', function () {
          st.schrijf = null; tekenLijst(); tekenLees();
        }));
        f.appendChild(r1); f.appendChild(r2); f.appendChild(tekst); f.appendChild(bijl); f.appendChild(picker); f.appendChild(fout); f.appendChild(rij);
        lees.appendChild(f);
      }
      tekenLinks(); tekenLijst(); tekenLees();
    }

    /* ---------- Programma: vastgelopen programma ---------- */
    function bouwVast(v) {
      var root = el('div', 'vast');
      root.appendChild(el('p', 'vast-regel', 'Kolom A    Kolom B    Kolom C'));
      root.appendChild(el('p', 'vast-regel', '1250       340        1590'));
      root.appendChild(el('p', 'vast-regel', '980        215        1195'));
      root.appendChild(el('p', 'vast-melding', 'Dit venster reageert niet.'));
      v.inhoudEl.appendChild(root);
      v.zetTitel('Rekenblad (reageert niet)');
      v.api.sluitVraag = function () {
        dialoogVenster(v, 'Rekenblad reageert niet', function (p, sluitDlg) {
          p.appendChild(el('p', '', 'Het programma reageert niet. Wilt u het programma sluiten? Niet-opgeslagen werk gaat dan verloren.'));
          var rij = el('div', 'dlg-knoppen');
          rij.appendChild(knopEl('dlg-primair', 'Programma sluiten', function () { sluitDlg(); sluit(v, true); }));
          rij.appendChild(knopEl('', 'Wachten', function () { sluitDlg(); }));
          p.appendChild(rij);
        });
        return true;
      };
    }

    var BOUW = { verkenner: bouwVerkenner, kladblok: bouwKladblok, browser: bouwBrowser, mail: bouwMail, vast: bouwVast };

    /* ---------- Taakbalk, startmenu, snelle instellingen ---------- */
    function klokTekst() {
      var d = new Date(), u = d.getHours(), m = d.getMinutes();
      return (u < 10 ? '0' : '') + u + ':' + (m < 10 ? '0' : '') + m;
    }
    function datumTekst() {
      var d = new Date();
      return d.getDate() + '-' + (d.getMonth() + 1) + '-' + d.getFullYear();
    }
    function klokTik() {
      klokEl.firstChild.textContent = klokTekst();
      klokEl.lastChild.textContent = datumTekst();
    }
    function verbergStart() {
      startMenu.style.display = 'none';
      aanuitMenu.style.display = 'none';
      haal(startKnop, 'open');
      bijwerken();
    }
    function toggleStart() {
      if (startMenu.style.display === 'none') {
        verbergSnel();
        startMenu.style.display = 'block';
        zet(startKnop, 'open');
        emit('start-open');
        bijwerken();
      } else {
        verbergStart();
      }
    }
    function verbergSnel() {
      snelPaneel.style.display = 'none';
      bijwerken();
    }
    function toggleSnel() {
      if (snelPaneel.style.display === 'none') {
        verbergStart();
        snelPaneel.style.display = 'block';
        emit('tray-open');
        bijwerken();
      } else {
        verbergSnel();
      }
    }
    function bouwStart() {
      startMenu = el('div', 'sim-start');
      startMenu.style.display = 'none';
      startMenu.setAttribute('data-deel', 'startmenu');
      var ul = el('ul'), apps = sc.apps || ['verkenner', 'kladblok'], j;
      for (j = 0; j < apps.length; j++) {
        (function (a) {
          var li = el('li');
          var b = knopEl('sim-start-item', '', function () {
            verbergStart();
            emit('start-app', { app: a });
            openApp(a);
          });
          b.setAttribute('data-app', a);
          b.appendChild(icw('s', APPS[a].ic));
          b.appendChild(el('span', '', APPS[a].naam));
          li.appendChild(b);
          ul.appendChild(li);
        })(apps[j]);
      }
      startMenu.appendChild(ul);
      var onder = el('div', 'sim-start-onder');
      var aanuit = knopEl('sim-aanuit', 'Aan/uit', function () {
        var open = aanuitMenu.style.display !== 'none';
        aanuitMenu.style.display = open ? 'none' : 'block';
        if (!open) { emit('aanuit-open'); }
        bijwerken();
      });
      onder.appendChild(aanuit);
      aanuitMenu = el('div', 'sim-aanuit-menu');
      aanuitMenu.style.display = 'none';
      aanuitMenu.appendChild(knopEl('sim-afsluiten', 'Afsluiten', function () { afsluiten(false); }));
      aanuitMenu.appendChild(knopEl('sim-herstart', 'Opnieuw opstarten', function () { afsluiten(true); }));
      onder.appendChild(aanuitMenu);
      startMenu.appendChild(onder);
    }
    function kiesNet(net) {
      wifiGekozen = net;
      var n = alle('.snel-net', snelNetten), j;
      for (j = 0; j < n.length; j++) { schakel(n[j], 'gekozen', n[j].getAttribute('data-net') === net.naam); }
      snelWwFout.textContent = '';
      if (!net.beveiligd) {
        snelWwBlok.style.display = 'none';
        verbind(net);
      } else {
        snelWwNaam.textContent = 'Wachtwoord voor ' + net.naam;
        snelWwInvoer.value = '';
        snelWwBlok.style.display = 'block';
        try { snelWwInvoer.focus(); } catch (x) { /* niets */ }
      }
      bijwerken();
    }
    function verbind(net) {
      wifiNaam = net.naam;
      snelStatus.textContent = 'Verbonden met ' + net.naam;
      snelWwBlok.style.display = 'none';
      schakel(wifiIc, 'verbonden', true);
      var n = alle('.snel-net', snelNetten), j;
      for (j = 0; j < n.length; j++) {
        schakel(n[j], 'verbonden', n[j].getAttribute('data-net') === net.naam);
        n[j].lastChild.textContent = n[j].getAttribute('data-net') === net.naam ? 'Verbonden' : (n[j].getAttribute('data-bev') === '1' ? 'Beveiligd' : 'Open');
      }
      emit('wifi-verbonden', { net: net.naam });
    }
    function bouwSnel() {
      snelPaneel = el('div', 'sim-snel');
      snelPaneel.style.display = 'none';
      snelPaneel.setAttribute('data-deel', 'snelmenu');
      var b1 = el('div', 'snel-blok');
      b1.appendChild(el('h4', '', 'Wifi'));
      snelStatus = el('p', 'snel-status', 'Niet verbonden');
      b1.appendChild(snelStatus);
      snelNetten = el('div', 'snel-netten');
      var netten = sc.wifi || standaardWifi(), j;
      for (j = 0; j < netten.length; j++) {
        (function (net) {
          var b = knopEl('snel-net', '', function () { kiesNet(net); });
          b.setAttribute('data-net', net.naam);
          b.setAttribute('data-bev', net.beveiligd ? '1' : '0');
          b.appendChild(el('span', '', net.naam));
          b.appendChild(el('span', 'snel-tag', net.beveiligd ? 'Beveiligd' : 'Open'));
          snelNetten.appendChild(b);
        })(netten[j]);
      }
      b1.appendChild(snelNetten);
      snelWwBlok = el('div', 'snel-ww');
      snelWwBlok.style.display = 'none';
      snelWwNaam = el('p', 'snel-wwnaam');
      snelWwInvoer = el('input', 'snel-wwinvoer');
      snelWwInvoer.type = 'password';
      snelWwInvoer.onkeydown = function (e) { e.stopPropagation(); if (e.keyCode === 13) { probeerWw(); } };
      var toon = el('label', 'snel-toon');
      var chk = el('input');
      chk.type = 'checkbox';
      chk.onclick = function () { snelWwInvoer.type = chk.checked ? 'text' : 'password'; };
      toon.appendChild(chk);
      toon.appendChild(document.createTextNode(' Wachtwoord tonen'));
      snelWwFout = el('p', 'snel-fout');
      function probeerWw() {
        if (wifiGekozen && snelWwInvoer.value === wifiGekozen.ww) {
          snelWwFout.textContent = '';
          verbind(wifiGekozen);
        } else {
          snelWwFout.textContent = 'Het wachtwoord is onjuist. Controleer het wachtwoord en probeer het opnieuw.';
          emit('wifi-fout');
        }
      }
      snelWwBlok.appendChild(snelWwNaam);
      snelWwBlok.appendChild(snelWwInvoer);
      snelWwBlok.appendChild(toon);
      snelWwBlok.appendChild(knopEl('snel-verbind', 'Verbinden', probeerWw));
      snelWwBlok.appendChild(snelWwFout);
      b1.appendChild(snelWwBlok);

      var b2 = el('div', 'snel-blok');
      b2.appendChild(el('h4', '', 'Geluid'));
      volInvoer = el('input', 'snel-volume');
      volInvoer.type = 'range'; volInvoer.min = 0; volInvoer.max = 100; volInvoer.value = volume;
      volTekst = el('span', 'snel-waarde', String(volume));
      volInvoer.oninput = volInvoer.onchange = function () {
        volume = Number(volInvoer.value);
        volTekst.textContent = String(volume);
        emit('volume', { waarde: volume });
      };
      b2.appendChild(volInvoer); b2.appendChild(volTekst);

      var b3 = el('div', 'snel-blok');
      b3.appendChild(el('h4', '', 'Helderheid'));
      helderInvoer = el('input', 'snel-helder');
      helderInvoer.type = 'range'; helderInvoer.min = 20; helderInvoer.max = 100; helderInvoer.value = helder;
      helderTekst = el('span', 'snel-waarde', String(helder));
      helderInvoer.oninput = helderInvoer.onchange = function () {
        helder = Number(helderInvoer.value);
        helderTekst.textContent = String(helder);
        dimmer.style.opacity = String((100 - helder) / 100 * 0.8);
        emit('helderheid', { waarde: helder });
      };
      b3.appendChild(helderInvoer); b3.appendChild(helderTekst);
      snelPaneel.appendChild(b1); snelPaneel.appendChild(b2); snelPaneel.appendChild(b3);
    }

    /* ---------- Inloggen en afsluiten ---------- */
    function toonInlog() {
      var o = el('div', 'sim-inlog');
      o.setAttribute('data-deel', 'inlog');
      o.appendChild(el('div', 'inlog-klok', klokTekst()));
      o.appendChild(el('div', 'inlog-avatar'));
      o.appendChild(el('div', 'inlog-naam', 'Gebruiker'));
      var inp = el('input', 'inlog-ww');
      inp.type = 'password';
      inp.placeholder = 'Wachtwoord';
      var fout = el('p', 'inlog-fout');
      function probeer() {
        if (inp.value === (sc.wachtwoord || 'welkom')) {
          if (o.parentNode) { o.parentNode.removeChild(o); }
          emit('ingelogd');
          bijwerken();
        } else {
          fout.textContent = 'Het wachtwoord is onjuist. Probeer het opnieuw.';
          inp.value = '';
          try { inp.focus(); } catch (x) { /* niets */ }
        }
      }
      inp.onkeydown = function (e) { e.stopPropagation(); if (e.keyCode === 13) { probeer(); } };
      o.appendChild(inp);
      o.appendChild(knopEl('inlog-knop', 'Aanmelden', probeer));
      o.appendChild(fout);
      scherm.appendChild(o);
      tijdIds.push(setTimeout(function () { try { inp.focus(); } catch (x) { /* niets */ } }, 0));
      bijwerken();
    }
    function opstarten(o) {
      wis(o);
      o.appendChild(el('p', 'uit-tekst', 'Bezig met opstarten…'));
      tijdIds.push(setTimeout(function () {
        if (o.parentNode) { o.parentNode.removeChild(o); }
        if (sc.inlog) { toonInlog(); }
        bijwerken();
      }, 1200));
    }
    function afsluiten(herstart) {
      verbergMenu(); verbergStart(); verbergSnel();
      var l = vensters.slice(), j;
      for (j = 0; j < l.length; j++) { sluit(l[j], true, true); }
      var o = el('div', 'sim-uit');
      if (herstart) {
        o.appendChild(el('p', 'uit-tekst', 'Opnieuw opstarten…'));
        scherm.appendChild(o);
        emit('herstart');
        tijdIds.push(setTimeout(function () { opstarten(o); }, 1500));
      } else {
        o.appendChild(el('p', 'uit-tekst', 'De computer is uitgeschakeld.'));
        var k = knopEl('uit-knop', '', function () { emit('opgestart'); opstarten(o); });
        k.title = 'Aan/uit-knop';
        o.appendChild(k);
        o.appendChild(el('p', 'uit-sub', 'Druk op de aan/uit-knop om de computer weer aan te zetten.'));
        scherm.appendChild(o);
        emit('afgesloten');
      }
      bijwerken();
    }

    /* ---------- Opbouw van het scherm ---------- */
    function bouwScherm() {
      scherm = el('div', 'sim-scherm');
      bureau = el('div', 'sim-bureau');
      bureau.setAttribute('data-deel', 'bureaublad');
      iconenEl = el('div', 'sim-iconen');
      bureau.appendChild(iconenEl);
      bureau.onclick = function (e) { if (e.target === bureau || e.target === iconenEl) { kiesIcoon(null); } };
      bureau.oncontextmenu = function (e) {
        e.preventDefault();
        if (e.target !== bureau && e.target !== iconenEl) { return; }
        kiesIcoon(null);
        toonMenu(e, [{ t: 'Nieuwe map', f: function () { nieuweMap('bureaublad'); } }, plakMenuItem('bureaublad')], 'bureaublad');
      };
      scherm.appendChild(bureau);

      taakEl = el('div', 'sim-taakbalk');
      taakEl.setAttribute('data-deel', 'taakbalk');
      startKnop = knopEl('sim-startknop', '', toggleStart);
      startKnop.setAttribute('data-deel', 'start');
      startKnop.title = 'Start';
      var q;
      for (q = 0; q < 4; q++) { startKnop.appendChild(el('span', 'sq')); }
      tak = el('div', 'sim-taken');
      var tray = el('div', 'sim-tray');
      snelKnop = knopEl('sim-snelknop', '', toggleSnel);
      snelKnop.setAttribute('data-deel', 'snel');
      snelKnop.title = 'Wifi, geluid en helderheid';
      wifiIc = el('span', 'tr-wifi');
      for (q = 0; q < 4; q++) { wifiIc.appendChild(el('i', 'b' + q)); }
      snelKnop.appendChild(wifiIc);
      snelKnop.appendChild(el('span', 'tr-vol'));
      klokEl = el('span', 'sim-klok');
      klokEl.setAttribute('data-deel', 'klok');
      klokEl.onclick = function () { toast('Het is ' + klokTekst() + ' op ' + datumTekst() + '.'); };
      klokEl.appendChild(el('span', 'klok-tijd'));
      klokEl.appendChild(el('span', 'klok-datum'));
      tray.appendChild(snelKnop);
      tray.appendChild(klokEl);
      taakEl.appendChild(startKnop);
      taakEl.appendChild(tak);
      taakEl.appendChild(tray);
      scherm.appendChild(taakEl);

      bouwStart();
      bouwSnel();
      scherm.appendChild(startMenu);
      scherm.appendChild(snelPaneel);
      dimmer = el('div', 'sim-dimmer');
      scherm.appendChild(dimmer);

      scherm.addEventListener('mousedown', function (e) { popupsSluiten(e.target); }, true);
      scherm.addEventListener('click', function (e) {
        var d = e.target;
        while (d && d !== scherm) {
          var deel = d.getAttribute ? d.getAttribute('data-deel') : null;
          if (deel) { emit('deel', { deel: deel }); break; }
          d = d.parentNode;
        }
      });
      scherm.oncontextmenu = function (e) {
        var t = e.target.tagName;
        if (t === 'TEXTAREA' || t === 'INPUT') { return; }
        e.preventDefault();
      };
    }

    function bouw() {
      var i;
      for (i = 0; i < tijdIds.length; i++) { clearTimeout(tijdIds[i]); clearInterval(tijdIds[i]); }
      tijdIds = [];
      wis(houder);
      haal(oefening, 'klaar');
      opstart = true; stapNr = 0; klaar = false;
      vensters = []; zTop = 10; wTeller = 0; actief = null;
      hernoemId = null; klem = null; dragId = null; bureauSel = null; menuEl = null;
      wifiNaam = null; wifiGekozen = null; volume = 40; helder = 100;
      mailData = { inbox: sc.mails ? sc.mails() : standaardMails(), verzonden: [] };
      sim.laatsteId = null;
      bouwFs();

      stappenEl = el('ol', 'sim-stappen');
      for (i = 0; i < sc.stappen.length; i++) {
        stappenEl.appendChild(el('li', i === 0 ? 'huidig' : '', sc.stappen[i].tekst));
      }
      foutEl = el('p', 'sim-fout');
      houder.appendChild(stappenEl);
      houder.appendChild(foutEl);
      bouwScherm();
      houder.appendChild(scherm);
      klaarEl = el('p', 'melding goed', sc.klaar || 'Oefening voltooid.');
      houder.appendChild(klaarEl);
      houder.appendChild(knopEl('knop-klein sim-opnieuw', 'Opnieuw beginnen', bouw));

      tekenBureau();
      klokTik();
      tijdIds.push(setInterval(klokTik, 20000));
      if (sc.vensters) {
        for (i = 0; i < sc.vensters.length; i++) {
          var d = sc.vensters[i], o = {}, k;
          for (k in d) { if (d.hasOwnProperty(k)) { o[k] = d[k]; } }
          if (d.bestandNaam) { o.bestand = zoekNaam(d.bestandNaam); }
          openVenster(d.app, o);
        }
      }
      if (sc.inlog) { toonInlog(); }
      opstart = false;
      markeer();
    }

    bouw();
    sim.reset = bouw;
    return sim;
  }

  /* ===================== Oefeningen ===================== */
  var SCENARIOS = {

    /* ---- Hoofdstuk 1: de muis ---- */
    dubbelklik: {
      apps: ['verkenner'],
      icons: [
        { id: 'documenten', label: 'Documenten', soort: 'map', doel: 'documenten' },
        { id: 'fotos', label: 'Foto\'s', soort: 'map', doel: 'fotos' }
      ],
      stappen: [
        { tekst: 'Klik één keer met de linkermuisknop op de map Documenten. De map wordt gemarkeerd; dit heet selecteren.', wacht: 'icoon-select', als: idIs('documenten'), markeer: '[data-icoon="documenten"]' },
        { tekst: 'Dubbelklik op de map: klik twee keer snel achter elkaar, zonder de muis te bewegen. De map opent in een venster.', wacht: 'icoon-open', als: idIs('documenten'), markeer: '[data-icoon="documenten"]' },
        { tekst: 'Sluit het venster met de rode knop met het kruisje rechtsboven.', wacht: 'venster-sluit', markeer: '.venster .vsluit' }
      ]
    },
    slepen: {
      apps: [],
      icons: [
        { id: 'documenten', label: 'Documenten', soort: 'map', doel: 'documenten' },
        { id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }
      ],
      fs: function (f) { f.bureaublad.push({ n: 'Boodschappenlijst.txt', i: 'melk\nbrood\nkaas' }); return f; },
      stappen: [
        { tekst: 'Sleep het bestand Boodschappenlijst.txt naar de map Documenten. Houd de linkermuisknop ingedrukt op het bestand, beweeg de muis naar de map en laat de knop dan los.', wacht: 'verplaatst', als: function (d) { return d.naar === 'documenten'; }, markeer: '[data-naam="Boodschappenlijst.txt"]' },
        { tekst: 'Klik met de rechtermuisknop op een leeg stuk van het bureaublad. Er verschijnt een menu met keuzes.', wacht: 'menu-open', als: function (d) { return d.soort === 'bureaublad'; } },
        { tekst: 'Klik met de linkermuisknop op een leeg stuk van het bureaublad om het menu te sluiten zonder iets te kiezen.', wacht: 'menu-dicht' }
      ]
    },

    /* ---- Hoofdstuk 3: bureaublad en vensters ---- */
    start: {
      apps: ['kladblok'],
      icons: [
        { id: 'documenten', label: 'Documenten', soort: 'map', doel: 'documenten' },
        { id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }
      ],
      stappen: [
        { tekst: 'Het scherm hierboven is een bureaublad. Op het bureaublad staan pictogrammen. Klik één keer op het pictogram Documenten. Het pictogram wordt gemarkeerd.', wacht: 'deel', als: deelIs('icoon'), markeer: '[data-icoon="documenten"]' },
        { tekst: 'Rechtsonder op de taakbalk staat de klok. Klik op de klok om de tijd en datum te zien.', wacht: 'deel', als: deelIs('klok'), markeer: '.sim-klok' },
        { tekst: 'Klik linksonder op de Startknop. Het startmenu opent.', wacht: 'start-open', markeer: '.sim-startknop' },
        { tekst: 'Kies in het startmenu het programma Kladblok. Het programma opent in een venster en krijgt een knop op de taakbalk.', wacht: 'venster-open', als: appIs('kladblok'), markeer: '.sim-start-item[data-app="kladblok"]' },
        { tekst: 'Sluit het venster met de rode knop met het kruisje rechtsboven.', wacht: 'venster-sluit', markeer: '.venster .vsluit' }
      ]
    },
    vensters: {
      apps: ['verkenner', 'kladblok'],
      icons: [{ id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }],
      vensters: [
        { app: 'verkenner', map: 'documenten', x: 30, y: 20, w: 380, h: 250 },
        { app: 'kladblok', x: 190, y: 90, w: 360, h: 250 }
      ],
      stappen: [
        { tekst: 'Verplaats het venster Documenten. Klik op de gekleurde titelbalk bovenin het venster, houd de muisknop ingedrukt, beweeg de muis en laat los.', wacht: 'venster-verplaats', als: appIs('verkenner'), markeer: '.venster[data-app="verkenner"] .vtitel' },
        { tekst: 'Minimaliseer het venster Documenten met de knop met het streepje. Het venster verdwijnt van het bureaublad.', wacht: 'venster-min', als: appIs('verkenner'), markeer: '.venster[data-app="verkenner"] .vmin' },
        { tekst: 'Het programma draait nog en staat op de taakbalk. Klik op de knop Documenten in de taakbalk om het venster terug te halen.', wacht: 'venster-terug', als: appIs('verkenner'), markeer: '.sim-taken .taak' },
        { tekst: 'Maximaliseer het venster Documenten met de knop met het vierkantje. Het venster vult het hele scherm.', wacht: 'venster-max', als: appIs('verkenner'), markeer: '.venster[data-app="verkenner"] .vmax' },
        { tekst: 'Zet het venster terug in de oorspronkelijke grootte met dezelfde knop.', wacht: 'venster-normaal', als: appIs('verkenner'), markeer: '.venster[data-app="verkenner"] .vmax' },
        { tekst: 'Klik op het venster Kladblok om dit voor de andere vensters te halen.', wacht: 'venster-klik', als: appIs('kladblok'), markeer: '.venster[data-app="kladblok"]' },
        { tekst: 'Sluit beide vensters met de rode knop met het kruisje.', wacht: 'alle-gesloten', markeer: '.venster .vsluit' }
      ]
    },
    venstergrootte: {
      apps: ['verkenner'],
      icons: [],
      vensters: [{ app: 'verkenner', map: 'documenten', x: 40, y: 30, w: 360, h: 230 }],
      stappen: [
        { tekst: 'Maak het venster groter. Plaats de aanwijzer op de rechteronderhoek van het venster, houd de linkermuisknop ingedrukt en sleep schuin naar rechtsonder.', wacht: 'venster-grootte', markeer: '.vgreep' },
        { tekst: 'Dubbelklik op de titelbalk van het venster. Het venster vult nu het hele scherm.', wacht: 'venster-max', markeer: '.vtitel' },
        { tekst: 'Dubbelklik opnieuw op de titelbalk om het venster weer kleiner te maken.', wacht: 'venster-normaal', markeer: '.vtitel' }
      ]
    },

    /* ---- Hoofdstuk 4: bestanden en mappen ---- */
    verkenner: {
      apps: ['verkenner', 'kladblok'],
      icons: [],
      vensters: [{ app: 'verkenner', map: 'documenten', x: 20, y: 14, w: 540, h: 330 }],
      stappen: [
        { tekst: 'Dubbelklik op de map Brieven om deze te openen.', wacht: 'map-open', als: naamIs('Brieven'), markeer: '.vk-item[data-naam="Brieven"]' },
        { tekst: 'Dubbelklik op het bestand Brief aan de gemeente.txt om het te openen.', wacht: 'bestand-open', als: naamIs('Brief aan de gemeente.txt'), markeer: '.vk-item[data-naam="Brief aan de gemeente.txt"]' },
        { tekst: 'Het bestand opent in het programma Kladblok. Sluit dit venster met de rode knop met het kruisje.', wacht: 'venster-sluit', als: appIs('kladblok'), markeer: '.venster[data-app="kladblok"] .vsluit' },
        { tekst: 'Ga terug naar de vorige map met de pijl naar links linksboven in het venster Brieven.', wacht: 'verkenner-terug', markeer: '.vk-terug' },
        { tekst: 'Klik in de lijst links op Foto\'s om naar de map Foto\'s te gaan.', wacht: 'verkenner-nav', als: idIs('fotos'), markeer: '.vk-nav[data-nav="fotos"]' }
      ]
    },
    mappen: {
      apps: ['verkenner'],
      icons: [],
      fs: function (f) { f.documenten.push({ n: 'Oud lijstje.txt', i: 'Een lijstje dat niet meer nodig is.' }); return f; },
      vensters: [{ app: 'verkenner', map: 'documenten', x: 20, y: 14, w: 540, h: 330 }],
      stappen: [
        { tekst: 'Klik met de rechtermuisknop op een leeg stuk in het venster en kies Nieuwe map.', wacht: 'nieuw', markeer: '.vk-lijst' },
        { tekst: 'De naam van de nieuwe map is geselecteerd. Typ de naam Reizen en druk op Enter.', wacht: 'hernoemd' },
        { tekst: 'Klik met de rechtermuisknop op het bestand Oud lijstje.txt en kies Verwijderen.', wacht: 'verwijderd', markeer: '.vk-item[data-naam="Oud lijstje.txt"]' },
        { tekst: 'Het bestand is niet definitief weg, maar naar de Prullenbak verplaatst. Klik in de lijst links op Prullenbak.', wacht: 'verkenner-nav', als: idIs('prullenbak'), markeer: '.vk-nav[data-nav="prullenbak"]' },
        { tekst: 'Klik met de rechtermuisknop op het bestand en kies Terugzetten.', wacht: 'teruggezet', markeer: '.vk-item[data-naam="Oud lijstje.txt"]' }
      ]
    },
    kopieren: {
      apps: ['verkenner'],
      icons: [],
      fs: function (f) { f.documenten.push({ n: 'Belangrijke gegevens.txt', i: 'Gegevens die ook op de USB-stick moeten staan.' }); return f; },
      vensters: [{ app: 'verkenner', map: 'documenten', x: 20, y: 14, w: 540, h: 330 }],
      stappen: [
        { tekst: 'Klik met de rechtermuisknop op het bestand Belangrijke gegevens.txt en kies Kopiëren.', wacht: 'kopieer', markeer: '.vk-item[data-naam="Belangrijke gegevens.txt"]' },
        { tekst: 'Open de USB-stick: klik in de lijst links op USB-stick (E:).', wacht: 'verkenner-nav', als: idIs('usb'), markeer: '.vk-nav[data-nav="usb"]' },
        { tekst: 'Klik met de rechtermuisknop op een leeg stuk van de map en kies Plakken.', wacht: 'gekopieerd', als: function (d) { return d.naar === 'usb'; }, markeer: '.vk-lijst' },
        { tekst: 'Het bestand staat nu op de USB-stick én nog in Documenten. Klik met de rechtermuisknop op USB-stick (E:) in de lijst links en kies Uitwerpen. Doe dit altijd voordat de stick uit de computer wordt gehaald.', wacht: 'uitgeworpen', markeer: '.vk-nav[data-nav="usb"]' }
      ]
    },

    /* ---- Hoofdstuk 5: documenten ---- */
    opslaan: {
      apps: ['kladblok', 'verkenner'],
      icons: [{ id: 'documenten', label: 'Documenten', soort: 'map', doel: 'documenten' }],
      eisMap: 'documenten',
      eisMapTekst: 'Kies voor deze oefening bij Locatie de map Documenten.',
      stappen: [
        { tekst: 'Open Kladblok via de Startknop.', wacht: 'venster-open', als: appIs('kladblok'),
          markeer: function (s) { return s.startOpen() ? '.sim-start-item[data-app="kladblok"]' : '.sim-startknop'; } },
        { tekst: 'Klik in het witte vlak en typ een korte tekst, bijvoorbeeld: Boodschappen: melk, brood en kaas.', wacht: 'tekst-getypt', als: function (d) { return d.lengte >= 10; }, markeer: '.kb-tekst' },
        { tekst: 'Kies bovenin het menu Bestand en daarna Opslaan. (Dit kan ook met de sneltoets Ctrl+S.)', wacht: 'opslaan-dialoog',
          markeer: function (s) { return s.heeft('.kb-drop.open') ? '.kb-drop [data-actie="opslaan"]' : '.kb-menu'; } },
        { tekst: 'Kies bij Locatie de map Documenten, typ bij Bestandsnaam Boodschappenlijst en klik op Opslaan.', wacht: 'opgeslagen', markeer: '.dlg-select' },
        { tekst: 'De bestandsnaam staat nu in de titelbalk. Sluit Kladblok met de rode knop met het kruisje.', wacht: 'venster-sluit', als: appIs('kladblok'), markeer: '.venster[data-app="kladblok"] .vsluit' },
        { tekst: 'Het bestand terugvinden: dubbelklik op het pictogram Documenten op het bureaublad.', wacht: 'icoon-open', als: idIs('documenten'), markeer: '[data-icoon="documenten"]' },
        { tekst: 'Dubbelklik op het bestand dat u zojuist hebt opgeslagen om het opnieuw te openen.', wacht: 'bestand-open',
          markeer: function (s) { return s.laatsteId ? '.vk-item[data-id="' + s.laatsteId + '"]' : '.vk-item'; } }
      ]
    },
    wijzigen: {
      apps: ['kladblok'],
      icons: [],
      vensters: [{ app: 'kladblok', bestandNaam: 'Brief aan de gemeente.txt', x: 60, y: 20, w: 420, h: 300 }],
      stappen: [
        { tekst: 'Klik in de tekst, onder de laatste regel, en typ een extra zin, bijvoorbeeld: Ik ontvang graag een bevestiging.', wacht: 'tekst-getypt', als: function (d) { return d.gewijzigd; }, markeer: '.kb-tekst' },
        { tekst: 'In de titelbalk staat nu een sterretje: de wijziging is nog niet opgeslagen. Sluit het venster met het kruisje zonder eerst op te slaan.', wacht: 'sluit-vraag', markeer: '.venster .vtekst, .venster .vsluit' },
        { tekst: 'Kladblok vraagt of de wijzigingen moeten worden opgeslagen. Kies Opslaan.', wacht: 'opgeslagen', markeer: '.dlg .dlg-primair' }
      ]
    },
    bestandzoeken: {
      apps: ['verkenner', 'kladblok'],
      icons: [],
      vensters: [{ app: 'verkenner', map: 'documenten', x: 20, y: 14, w: 560, h: 330 }],
      stappen: [
        { tekst: 'Typ in het zoekvak rechtsboven het woord pannenkoeken en druk op Enter.', wacht: 'zoek-bestand', als: function (d) { return d.q.toLowerCase().indexOf('pannenkoek') !== -1; }, fout: 'Typ het zoekwoord pannenkoeken en druk op Enter.', markeer: '.vk-zoek' },
        { tekst: 'Onder het resultaat staat in welke map het bestand staat. Dubbelklik op het resultaat om het bestand te openen.', wacht: 'bestand-open', markeer: '.vk-item' },
        { tekst: 'Sluit het venster van het bestand met de rode knop met het kruisje.', wacht: 'venster-sluit', als: appIs('kladblok'), markeer: '.venster[data-app="kladblok"] .vsluit' }
      ]
    },

    /* ---- Hoofdstuk 6: internet ---- */
    browser: {
      apps: ['browser'],
      icons: [{ id: 'internet', label: 'Internet', soort: 'app', app: 'browser' }],
      stappen: [
        { tekst: 'Dubbelklik op het pictogram Internet om de webbrowser te openen.', wacht: 'venster-open', als: appIs('browser'), markeer: '[data-icoon="internet"]' },
        { tekst: 'Klik in de adresbalk bovenin, typ www.weerbericht.nl en druk op Enter.', wacht: 'pagina', als: function (d) { return d.url === 'www.weerbericht.nl'; }, fout: 'Controleer het adres: het moet www.weerbericht.nl zijn.', markeer: '.br-adres' },
        { tekst: 'Klik op de link Verwachting voor morgen. Een link is herkenbaar aan de onderstreepte, gekleurde tekst.', wacht: 'pagina', als: function (d) { return d.url === 'www.weerbericht.nl/morgen'; }, markeer: '.br-link[data-url="www.weerbericht.nl/morgen"]' },
        { tekst: 'Ga terug naar de vorige pagina met de pijl naar links linksboven in de browser.', wacht: 'browser-terug', markeer: '.br-terug' }
      ]
    },
    zoeken: {
      apps: ['browser'],
      icons: [],
      vensters: [{ app: 'browser', url: 'www.zoeken.nl', x: 20, y: 10, w: 720, h: 410 }],
      stappen: [
        { tekst: 'Klik in het zoekvak, typ openingstijden bibliotheek en druk op Enter (of klik op Zoeken).', wacht: 'zoek', als: function (d) { return d.q.toLowerCase().indexOf('bibliotheek') !== -1; }, fout: 'Typ de zoektermen: openingstijden bibliotheek.', markeer: '.br-zoekinvoer' },
        { tekst: 'Het eerste resultaat heeft het label Advertentie. Open het resultaat van de bibliotheek zelf, zonder dat label.', wacht: 'pagina', als: function (d) { return d.url === 'www.bibliotheek-voorbeeld.nl'; }, foutAls: function (d) { return d.url === 'www.boeken-aanbieding.info'; }, fout: 'Dit is een advertentie. Ga terug met de pijl naar links en kies het resultaat zonder het label Advertentie.', markeer: '.br-res[data-url="www.bibliotheek-voorbeeld.nl"] .br-res-titel' },
        { tekst: 'Lees de openingstijden op de pagina. Ga daarna terug naar de zoekresultaten met de pijl naar links.', wacht: 'browser-terug', markeer: '.br-terug' }
      ]
    },
    tabbladen: {
      apps: ['browser'],
      icons: [],
      vensters: [{ app: 'browser', url: 'www.weerbericht.nl', x: 20, y: 10, w: 720, h: 410 }],
      stappen: [
        { tekst: 'Maak van deze pagina een favoriet: klik op de ster rechts in de adresbalk.', wacht: 'favoriet', als: function (d) { return d.aan; }, markeer: '.br-ster' },
        { tekst: 'Open een nieuw tabblad met de plusknop naast het tabblad.', wacht: 'tab-nieuw', markeer: '.br-tabplus' },
        { tekst: 'Ga in het nieuwe tabblad naar www.nieuws-voorbeeld.nl.', wacht: 'pagina', als: function (d) { return d.url === 'www.nieuws-voorbeeld.nl'; }, fout: 'Controleer het adres: het moet www.nieuws-voorbeeld.nl zijn.', markeer: '.br-adres' },
        { tekst: 'Klik op het eerste tabblad om terug te gaan naar het weerbericht.', wacht: 'tab-wissel', als: function (d) { return d.i === 0; }, markeer: '.br-tab[data-i="0"]' },
        { tekst: 'Sluit het tweede tabblad met het kruisje in dat tabblad.', wacht: 'tab-sluit', markeer: '.br-tab[data-i="1"] .br-tabsluit' }
      ]
    },

    /* ---- Hoofdstuk 7: e-mail ---- */
    maillezen: {
      apps: ['mail'],
      icons: [{ id: 'email', label: 'E-mail', soort: 'app', app: 'mail' }],
      stappen: [
        { tekst: 'Dubbelklik op het pictogram E-mail om het e-mailprogramma te openen.', wacht: 'venster-open', als: appIs('mail'), markeer: '[data-icoon="email"]' },
        { tekst: 'Ongelezen berichten staan vet gedrukt. Klik op het bericht van Gemeente Voorbeeldstad om het te lezen.', wacht: 'mail-open', als: idIs('m1'), markeer: '.ml-item[data-id="m1"]' },
        { tekst: 'Klik op het bericht van Lisa de Vries. Het bericht verschijnt rechts.', wacht: 'mail-open', als: idIs('m2'), markeer: '.ml-item[data-id="m2"]' }
      ]
    },
    mailschrijven: {
      apps: ['mail'],
      icons: [],
      vensters: [{ app: 'mail', x: 20, y: 10, w: 720, h: 420 }],
      stappen: [
        { tekst: 'Klik op Nieuw bericht.', wacht: 'mail-compose', markeer: '.ml-nieuw' },
        { tekst: 'Typ bij Aan het adres lisa.devries@voorbeeld.nl, vul een onderwerp in en schrijf een korte tekst. Klik daarna op Verzenden.', wacht: 'mail-verzonden', markeer: '.ml-verzend' },
        { tekst: 'Klik links op Verzonden om te controleren dat het bericht is verstuurd.', wacht: 'mail-map', als: function (d) { return d.map === 'verzonden'; }, markeer: '.ml-map[data-map="verzonden"]' }
      ]
    },
    mailbijlage: {
      apps: ['mail'],
      icons: [],
      vensters: [{ app: 'mail', x: 20, y: 10, w: 720, h: 420 }],
      stappen: [
        { tekst: 'Klik op het bericht van Lisa de Vries (Foto\'s van zaterdag).', wacht: 'mail-open', als: idIs('m2') },
        { tekst: 'Klik op Beantwoorden. Het adres en het onderwerp worden automatisch ingevuld.', wacht: 'mail-compose', als: function (d) { return d.antwoord; }, markeer: '.ml-beantwoord' },
        { tekst: 'Klik op Bijlage toevoegen en kies het bestand Adreslijst.txt.', wacht: 'mail-bijlage', als: function (d) { return d.naam === 'Adreslijst.txt'; },
          markeer: function (s) { return s.heeft('.ml-bijlage-item') && s.heeft('.ml-picker[style*="block"]') ? '.ml-bijlage-item[data-naam="Adreslijst.txt"]' : '.ml-bijlage-knop'; } },
        { tekst: 'Typ een korte tekst boven het oorspronkelijke bericht en klik op Verzenden.', wacht: 'mail-verzonden', als: function (d) { return d.bijlage; }, markeer: '.ml-verzend' }
      ]
    },

    mailafmelden: {
      apps: ['mail'],
      icons: [],
      vensters: [{ app: 'mail', x: 20, y: 10, w: 720, h: 420 }],
      mails: function () {
        var l = standaardMails();
        l.unshift({ id: 'm4', van: 'Nieuwsbrief Webwinkel Voorbeeld', adres: 'nieuwsbrief@webwinkel-voorbeeld.nl', onderwerp: 'Deze week: tuinaanbiedingen', datum: 'di 07:30', gelezen: false, uitschrijf: true,
          tekst: 'Beste klant,\n\nDeze week hebben wij mooie aanbiedingen voor in de tuin.\n\n- Plantenbakken: 2 voor de prijs van 1\n- Tuinhandschoenen: nu 3,95\n- Bloembollen voor de herfst: 25% korting\n\nDe aanbiedingen gelden zolang de voorraad strekt. Bestel eenvoudig op onze website en uw pakket wordt binnen twee werkdagen thuisbezorgd.\n\nTot ziens in de winkel of op de website.\n\nWebwinkel Voorbeeld\n\n\n\n' });
        return l;
      },
      stappen: [
        { tekst: 'Klik op het bericht van Nieuwsbrief Webwinkel Voorbeeld.', wacht: 'mail-open', als: idIs('m4'), markeer: '.ml-item[data-id="m4"]' },
        { tekst: 'Scroll in het bericht naar beneden. Onderaan staat in kleine letters een regel met de keuze Uitschrijven. Klik daarop.', wacht: 'mail-uitschrijflink', markeer: '.ml-uitschrijf' },
        { tekst: 'Er verschijnt een bevestiging. Klik op Ja, uitschrijven.', wacht: 'mail-uitgeschreven', markeer: '.ml-uitschrijf-bevestig' }
      ]
    },

    /* ---- Hoofdstuk 9: instellingen en afsluiten ---- */
    inloggen: {
      apps: [],
      icons: [{ id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }],
      inlog: true,
      wachtwoord: 'welkom',
      stappen: [
        { tekst: 'Typ in het vak Wachtwoord het wachtwoord welkom en klik op Aanmelden (of druk op Enter).', wacht: 'ingelogd', markeer: '.inlog-ww' },
        { tekst: 'Klik linksonder op de Startknop.', wacht: 'start-open', markeer: '.sim-startknop' },
        { tekst: 'Klik in het startmenu op Aan/uit.', wacht: 'aanuit-open', markeer: '.sim-aanuit' },
        { tekst: 'Kies Afsluiten.', wacht: 'afgesloten', markeer: '.sim-afsluiten' },
        { tekst: 'Het scherm is zwart: de computer is uitgeschakeld. Klik op de aan/uit-knop in het midden om de computer weer aan te zetten.', wacht: 'opgestart', markeer: '.uit-knop' }
      ]
    },
    wifi: {
      apps: [],
      icons: [{ id: 'prullenbak', label: 'Prullenbak', soort: 'prullenbak', doel: 'prullenbak' }],
      stappen: [
        { tekst: 'Klik rechtsonder op de taakbalk op de pictogrammen voor wifi en geluid.', wacht: 'tray-open', markeer: '.sim-snelknop' },
        { tekst: 'Klik op het netwerk Thuisnetwerk-7F3A, typ het wachtwoord ZonnigeDag42 en klik op Verbinden.', wacht: 'wifi-verbonden', als: function (d) { return d.net === 'Thuisnetwerk-7F3A'; }, fout: 'Kies het netwerk Thuisnetwerk-7F3A.', markeer: '.snel-net[data-net="Thuisnetwerk-7F3A"]' },
        { tekst: 'Zet het volume op ongeveer de helft met de schuif bij Geluid.', wacht: 'volume', als: function (d) { return d.waarde >= 35 && d.waarde <= 65; }, markeer: '.snel-volume' },
        { tekst: 'Verlaag de helderheid van het scherm met de schuif bij Helderheid.', wacht: 'helderheid', als: function (d) { return d.waarde <= 70; }, markeer: '.snel-helder' }
      ]
    },
    vastgelopen: {
      apps: [],
      icons: [],
      vensters: [{ app: 'vast', x: 60, y: 30, w: 420, h: 260 }],
      stappen: [
        { tekst: 'Het programma Rekenblad reageert niet meer; dat staat in de titelbalk. Wacht even en klik daarna op het kruisje om het venster te sluiten.', wacht: 'venster-sluit-poging', markeer: '.venster[data-app="vast"] .vsluit' },
        { tekst: 'De computer meldt dat het programma niet reageert. Kies Programma sluiten.', wacht: 'venster-sluit', markeer: '.dlg .dlg-primair' }
      ]
    }
  };

  /* ===================== Publieke functie ===================== */
  window.Bureaublad = {
    voegScenarioToe: function (naam, sc) { SCENARIOS[naam] = sc; },
    start: function (houder) {
      var naam = houder.getAttribute('data-scenario');
      var sc = SCENARIOS[naam];
      if (!sc) { houder.textContent = 'Deze oefening is niet beschikbaar: ' + naam; return; }
      var oef = omhoog(houder, 'oefening') || houder;
      houder.bureaubladSim = maakSim(oef, houder, sc);
    }
  };
})();
