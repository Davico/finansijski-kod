// Generiše statičke HTML stranice iz zajedničkog layout-a.  Pokretanje: node build.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const VER = createHash('sha1').update(readFileSync(new URL('assets/site.css', import.meta.url))).update(readFileSync(new URL('assets/app.js', import.meta.url))).digest('hex').slice(0, 8);
import { ILL, SCENE, PHOTO } from './illustrations.mjs';

const SRC = {
  bolovanje: 'https://biznis.rs/vesti/srbija/kako-preduzetnik-moze-da-otvori-bolovanje/',
  inflacija: 'https://biznis.rs/vesti/medjugodisnja-inflacija-u-srbiji-u-oktobru-povecana-na-44-odsto-mesecna-08-odsto/',
  rade: 'https://biznis.kurir.rs/novcanik/4376366/ne-radite-nista-a-novac-svakodnevno-kaplje-da-moguce-je-ovakav-nacin-zarade-praktikuje-cak-61-odsto-amerikanaca',
  fin101: 'https://finansije101.rs/blog',
  porezNovosti: 'https://www.novosti.rs/ekonomija/vesti/1568381/porez-prihode-inostranstva-evo-sta-gradjani-treba-znaju',
  porezBiznis: 'https://biznis.rs/vesti/srbija/investicije-do-200-000-evra-bez-poreza-u-hrvatskoj-dok-se-u-srbiji-porez-placa-10-godina/',
  kpmgPolugodiste: 'https://kpmg.com/rs/sr/analize-i-istrazivanja/poreske-vesti/2016/01/izmene-i-dopune-zakona-o-porezu-na-dohodak-gradjana.html',
  senzal: 'https://www.senzalcapital.com',
  kurs: 'https://www.novosti.rs/ekonomija/vesti/1678981/kursna-lista-9-decembar-ovo-danasnje-vrednosti-dinara-prema-evru-dolaru'
};

const NAV = [['provera.html', 'Provera'], ['plan.html', 'Moj plan'], ['alati.html', 'Alati'], ['edukacija.html', 'Edukacija'], ['o-meni.html', 'O meni']];


const layout = ({ file, title, search, body }) => `<!DOCTYPE html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${search}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css?v=${VER}">
</head>
<body>
<header class="top"><div class="wrap">
  <a class="logo" href="index.html" aria-label="Finansijski kod, početna"><svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#0a2540"/><path d="M8 20 L13 14 L17 17 L23 9" stroke="#8fd3ff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23" cy="9" r="2.4" fill="#ff5c8a"/></svg>Finansijski kod</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>Meni</button>
  <nav class="main" id="site-nav" aria-label="Glavna navigacija">${NAV.map(([h, l]) => `<a href="${h}"${h === file || (h === 'alati.html' && file.startsWith('alat-')) || (h === 'edukacija.html' && file.startsWith('clanak-')) ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  <a class="btn cta" href="kontakt.html">Zakaži razgovor</a>
</div></header>
<main>
${body}
</main>
<footer class="band"><div class="wrap">
  <div><b>Finansijski kod</b><p style="margin-top:8px">Sadržaj je edukativan i opšti. Ne predstavlja investicioni savet niti ponudu osiguranja. Alati koriste pretpostavke koje unosiš sam i ne garantuju rezultat; vrednost ulaganja može da padne. Autor je saradnik WVP-a.</p><p class="small" style="margin-top:8px">© 2026 David Cikoš. Sva prava zadržana. · <a href="zastita-podataka.html">Zaštita podataka</a></p></div>
  <div><b>Za koga</b><p style="margin-top:8px"><a href="za-zaposlene.html">Zaposleni</a><br><a href="za-pausalce.html">Paušalci i preduzetnici</a><br><a href="za-roditelje.html">Roditelji</a><br><a href="pred-penziju.html">Pred penziju</a></p></div>
  <div><b>Kontakt</b><p style="margin-top:8px">Novi Sad, uživo i online<br>kontakt@finansijskikod.rs<br><a href="kontakt.html">Zakaži razgovor</a></p></div>
</div></footer>
<script src="assets/app.js?v=${VER}"></script>
</body>
</html>
`;

const pages = {};

/* ================= POČETNA ================= */
const SEGCARDS = [
  ['za-zaposlene.html', 'zaposlen', 'Zaposlen sam', 'Plata je redovna, ali rezerva, dug i penzija se ne rešavaju sami.'],
  ['za-pausalce.html', 'pausalac', 'Paušalac ili preduzetnik', 'Ti si i firma i zaposleni. Bez poslodavca, sigurnost gradiš sam.'],
  ['za-roditelje.html', 'roditelj', 'Roditelj', 'Kada drugi zavise od tvog prihoda, zaštita porodice dolazi ranije.'],
  ['pred-penziju.html', 'penzija', 'Bliži mi se penzija', 'Kraći horizont: manje rizika, više reda i jasan mesečni dodatak.']
];
const ARTS = {
  bolovanje: ['clanak-bolovanje.html', 'Zaštita prihoda', 'Preduzetnik na bolovanju: ko plaća prvih 30 dana?', 'On sam, i doprinose takođe. Šta to znači za rezervu i zašto je ovo prvo pitanje svakog plana.', '5 min'],
  naknade: ['clanak-naknade.html', 'Ulaganje', 'ETF, domaći fond ili polisa: kada šta ima smisla', 'Pošteno poređenje troškova, likvidnosti i zaštite, bez navijanja za jednu stranu.', '7 min'],
  rezerva: ['clanak-rezerva.html', 'Osnove', 'Rezerva nije štednja. Rezerva je kiseonik.', 'Koliko, gde i zašto je rezerva prvi korak koji ne košta ništa osim discipline.', '4 min'],
  dugovi: ['clanak-dugovi.html', 'Osnove', 'Kojim redom vraćati dugove', 'Lavina ili grudva, šta je EKS i kada refinansiranje zaista pomaže.', '4 min', '11. decembar 2026'],
  inflacija: ['clanak-inflacija.html', 'Osnove', 'Inflacija: tihi trošak novca koji stoji', 'Koliko 100.000 dinara gubi za deset godina i zašto rezerva ima granicu.', '5 min', '11. decembar 2026'],
  rizici: ['clanak-rizici.html', 'Ulaganje', 'Osam rizika ulaganja i odbrana koja radi protiv većine', 'Tržište, inflacija, kamate, valuta, likvidnost. I najveći rizik od svih: tvoja reakcija na pad.', '7 min', '11. decembar 2026'],
  vrste: ['clanak-vrste-imovine.html', 'Ulaganje', 'Štednja, obveznice, nekretnine, zlato, akcije, kripto: pošteno poređenje', 'Rizik, likvidnost i trošak ulaska za svaku vrstu imovine, u jednoj tabeli.', '8 min', '11. decembar 2026'],
  porezi: ['clanak-etf-porezi.html', 'Ulaganje', 'ETF i porezi u Srbiji: šta da znaš pre prvog naloga', 'Akumulirajući ili distribuirajući, irski domicil, 15% na dobit i oslobođenje posle 10 godina.', '8 min', '11. decembar 2026'],
  dovoljno: ['clanak-25-puta.html', 'Penzija', 'Pravilo 25 puta: koliko je dovoljno za finansijsku slobodu', 'Odakle dolazi, gde ne važi za Srbiju i kako da ga računaš za sebe.', '5 min', '11. decembar 2026']
};
const CAT = { 'Osnove': ['#18804f', '#e4f4ea'], 'Ulaganje': ['#5b4bc4', '#eeebff'], 'Penzija': ['#176fa8', '#e3f2fd'], 'Zaštita prihoda': ['#d6336a', '#ffe9ef'] };
const artCards = keys => `<div class="arts">${keys.map(k => { const a = ARTS[k], c = CAT[a[1]] || ['#176fa8', '#e3f2fd']; return `<a class="art" href="${a[0]}" style="--tc:${c[0]};--tt:${c[1]}"><span class="tag">${a[1]}</span><h3>${a[2]}</h3><p>${a[3]}</p><span class="meta">${a[5] || '10. decembar 2026'} · ${a[4]}</span></a>`; }).join('')}</div>`;

const sampleReport = `<div class="report" aria-label="Primer finansijskog pregleda">
  <div class="rh"><b>Finansijski pregled</b><span class="tally">4 prolaze · 2 upozorenja · 1 za rešavanje</span></div>
  ${[['ok', 'Znam gde ide novac', 'Pregled troškova postoji'], ['ok', 'Startna rezerva', 'Jedan mesec troškova odvojen'], ['ok', 'Bez skupih dugova', 'Nema minusa ni kartica'], ['warn', 'Puna rezerva', '2,4 od 6 meseci troškova'], ['bad', 'Zaštićen prihod i porodica', 'Nema pokrića ako ne može da radi'], ['warn', 'Odvajam za penziju', '5% prihoda, cilj 10 do 15%'], ['ok', 'Ulažem za ostale ciljeve', 'Mesečno ulaganje u fond']].map(([s, b, t]) => `<div class="chk"><div class="s ${s}">${s === 'ok' ? '✓' : s === 'warn' ? '!' : '✕'}</div><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
  <div class="next"><b>Sledeći korak: zaštita prihoda.</b> Ulaganje postoji, ali jedan prekid u radu bi ga istopio. Redosled je pogrešan, ne proizvod.</div>
</div>
<p class="sample">Primer izveštaja za izmišljen profil. Tvoj nastaje posle provere.</p>`;

pages['index.html'] = {
  title: 'Finansijski kod',
  search: 'Edukativna platforma o ličnim finansijama u Srbiji sa besplatnim alatima, proverom finansijskog redosleda u 7 koraka i člancima. Za zaposlene, paušalce i preduzetnike, roditelje i one pred penziju. Svetao, topao dizajn sa primerom finansijskog izveštaja, ilustracijama i mestom za fotografiju savetnika.',
  body: `<section class="band"><div class="wrap hero">
  <div>
    <div class="kicker">Finansijsko planiranje, pošteno i sa brojevima</div>
    <h1>Tvoj novac, posložen pravim redom.</h1>
    <p class="lead">Za dva minuta vidiš gde si sa novcem i koja su tvoja sledeća tri koraka. Kalkulatori dodaju tvoje brojke, a kada ti zatreba, plan prolazimo zajedno, sa svim troškovima na stolu.</p>
    <div class="actions"><a class="btn" href="provera.html">Pokreni proveru, 2 minuta</a></div>
    <p class="small mute" style="margin:10px 0 0">Bez registracije. Ili <a href="alati.html">otvori jedan od 7 kalkulatora</a>.</p>
    <ul class="trust"><li>Bez prodaje na prvom razgovoru</li><li>Svaka naknada na stolu</li><li>Tvoji odgovori ostaju kod tebe</li></ul>
  </div>
  <div class="hero-art"><div class="blob"></div>${sampleReport}</div>
</div></section>

<section class="band" style="background:var(--panel)"><div class="wrap">
  <h2>Kako radi</h2>
  <ol class="how">
    <li><span class="hn">1</span><div><h3>Provera, 2 minuta</h3><p>Sedam pitanja sa odgovorom da, delimično ili ne. Vidiš šta već imaš i gde je rupa.</p><a href="provera.html">Pokreni proveru →</a></div></li>
    <li><span class="hn">2</span><div><h3>Tvoj plan</h3><p>Sledeća tri koraka, sa tvojim brojkama iz kalkulatora. Pošalješ ga sebi na mejl ili sačuvaš kao PDF.</p><a href="plan.html">Pogledaj kako izgleda →</a></div></li>
    <li><span class="hn">3</span><div><h3>Razgovor, kad ti zatreba</h3><p>45 minuta, besplatno. Krećemo od tvog plana, a na prvom razgovoru se ništa ne potpisuje.</p><a href="kontakt.html">Zakaži razgovor →</a></div></li>
  </ol>
</div></section>

<section class="band paper"><div class="wrap person">
  <div class="photo">${PHOTO}<span>Mesto za fotografiju</span></div>
  <div>
    <p class="quote">„Petnaest godina pravim softver. Naučio sam da visok prihod nije isto što i sigurnost. Sada pomažem ljudima da im novac radi kao dobro napravljen sistem.“</p>
    <p class="mute" style="margin:0">David, finansijski savetnik u pripremi, Novi Sad · <a href="o-meni.html">više o meni</a></p>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <h2>Šta te najbolje opisuje?</h2>
  <p class="mute">Put od 7 koraka je isti za sve. Menja se naglasak: šta je hitno, šta može da sačeka i koliki rizik ima smisla.</p>
  <div class="segs">${SEGCARDS.map(([h, k, t, d]) => `<a class="seg-card" href="${h}"><div class="ill">${ILL[k].replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="txt"><h3>${t}</h3><p>${d}</p><span class="go">Pogledaj plan →</span></div></a>`).join('')}</div>
</div></section>

<section class="band paper"><div class="wrap">
  <h2>Redosled je važniji od proizvoda</h2>
  <p class="mute">Najčešća finansijska greška nije loš izbor fonda, nego pogrešan redosled: ulaganje pre rezerve, štednja pre zaštite prihoda.</p>
  <div class="route" data-route=""></div>
  <div class="actions"><a class="btn" href="provera.html">Proveri gde si na putu</a></div>
</div></section>

<section class="band"><div class="wrap closing">
  <div class="scene">${SCENE}</div>
  <div>
    <h2>Kada poželiš, razgovaramo uz kafu</h2>
    <p class="mute">45 minuta, uživo u Novom Sadu ili online. Pogledamo gde si, šta je sledeći korak i šta te koliko košta. Na prvom razgovoru se ništa ne potpisuje.</p>
    <div class="actions"><a class="btn" href="kontakt.html">Zakaži besplatan pregled</a><a class="btn ghost" href="provera.html">Prvo ću sam da proverim</a></div>
  </div>
</div></section>`
};

/* ================= PROVERA ================= */
pages['provera.html'] = {
  title: 'Finansijska provera',
  search: 'Samoprocena ličnih finansija u 7 koraka: rezerva, dugovi, zaštita prihoda, penzija i ulaganje. Biraš svoju situaciju, odgovaraš sa da, delimično ili ne i dobijaš izveštaj sa sledećim korakom.',
  body: `<section class="band"><div class="wrap check">
  <div>
    <h1>Finansijska provera u 7 koraka</h1>
    <p class="mute">Dva minuta. Odgovori ostaju samo u tvom pretraživaču. Rezultat je opšti redosled koraka, a ne preporuka konkretnog proizvoda.</p>
    <div class="small mute" style="margin-top:14px">Šta te najbolje opisuje?</div>
    <div class="chips" id="chips"></div>
    <div id="qs"></div>
    <a class="pbar" id="pbar" href="#rep"><span id="pbar-t">0 od 7</span><i><b id="pbar-f"></b></i><em>Izveštaj ↓</em></a>
  </div>
  <aside class="sticky" id="rep">
    <div class="report" aria-live="polite">
      <div class="rh"><b>Tvoj finansijski pregled</b><span class="tally" id="rep-tally"></span></div>
      <div id="rep-list"></div>
      <div class="next" id="rep-next"></div>
    </div>
    <div class="actions"><a class="btn" href="plan.html">Otvori moj plan →</a><button class="btn ghost" type="button" id="rep-copy">Kopiraj</button><button class="btn ghost" type="button" id="rep-reset">Počni ispočetka</button></div>
    <p class="small mute" id="rep-msg"></p>
  </aside>
</div></section>`
};

/* ================= ALATI ================= */
const CURSW = '<div class="curs" role="group" aria-label="Valuta za iznose"><span>Iznosi u</span><button type="button" data-cur="RSD">RSD</button><button type="button" data-cur="EUR">EUR</button></div>';
const f = (id, label, val, unit, attrs = '') => `<div class="field"><label for="${id}">${label}</label>${unit ? `<div class="unit"><input id="${id}" type="number" inputmode="decimal" min="0" value="${val}" ${/^(RSD|EUR)$/.test(unit) ? `data-m="${unit}" ` : ''}${attrs}><span${/^(RSD|EUR)$/.test(unit) ? ' class="cu"' : ''}>${unit}</span></div>` : `<input id="${id}" type="number" inputmode="numeric" min="0" value="${val}" ${attrs}>`}</div>`;
const TOOLHTML = {
  'bez-prihoda': `<div class="tool" id="tool-bez-prihoda">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Za preduzetnike i paušalce: prvih 30 dana bolovanja su na tvoj teret, a doprinosi se i dalje plaćaju (<a href="${SRC.bolovanje}">Biznis.rs</a>). Od 31. dana stiže naknada od RFZO.</p>
      <div class="grid2">${f('g-exp', 'Mesečni troškovi života', 180000, 'RSD', 'step="5000" data-share="exp"')}${f('g-con', 'Doprinosi dok ne radiš', 25000, 'RSD', 'step="1000"')}${f('g-res', 'Dostupna ušteđevina', 400000, 'RSD', 'step="10000" data-share="sav"')}${f('g-st', 'RFZO naknada od 31. dana', 60000, 'RSD', 'step="5000"')}
        <div class="field"><label for="g-m">Koliko meseci ne radiš</label><select id="g-m"><option>3</option><option selected>6</option><option>9</option><option>12</option></select></div>${f('g-ins', 'Isplata iz pokrića prihoda', 0, 'RSD', 'step="5000"')}</div>
      <p class="note">Kod bolesti ili povrede van rada naknada je po pravilu 65% osnova, a osnov je prosek iz prethodnih 12 meseci (<a href="https://www.novosti.rs/ekonomija/vesti/1639522/plata-bolovanje-odlazak-bolovanje-znaci-automatski-zaposleni-primiti-punu-platu">Novosti</a>). Kod preduzetnika je to osnovica na koju plaća doprinose, ne stvarni prihod, a doprinosi za zdravstveno se plaćaju i iz naknade. Tačan iznos potvrdi sa knjigovođom; ovde unesi procenu.</p>
    </div>
    <div class="out darkout" aria-live="polite">
      <div class="mute small">Manjak novca za izabrani period</div><div class="big" id="g-gap">0</div>
      <div class="kpis"><div><span class="mute small">Rezerva traje</span><b id="g-last"></b></div><div><span class="mute small">Ukupno treba</span><b id="g-need"></b></div><div><span class="mute small">Od RFZO i pokrića</span><b id="g-state"></b></div></div>
      <div class="months" id="g-bars"></div><div class="mlab" id="g-lab"></div>
      <div class="key"><span><i style="background:#cfeeff"></i>RFZO i pokriće</span><span><i style="background:var(--sky)"></i>Tvoja rezerva</span><span><i style="background:var(--pink)"></i>Manjak</span></div>
      <div class="meaning"><span>Šta to znači</span><p id="g-txt"></p></div>
    </div>
  </div>`,
  'rezerva': `<div class="tool" id="tool-rezerva">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Računaj troškove, ne prihode. Što je prihod nestabilniji, to je cilj duži.</p>
      <div class="grid2">${f('r-exp', 'Mesečni troškovi', 150000, 'RSD', 'step="5000" data-share="exp"')}${f('r-have', 'Imaš sada', 350000, 'RSD', 'step="10000" data-share="sav"')}
        <div class="field"><label for="r-vol">Koliko je stabilan prihod</label><select id="r-vol"><option value="3">Stalna plata</option><option value="6" selected>Više klijenata ili porodica</option><option value="9">Jedan klijent ili sezonski posao</option></select></div>${f('r-save', 'Mesečno možeš da odvojiš', 30000, 'RSD', 'step="5000"')}</div>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Cilj rezerve</div><div class="big" id="r-target">0</div>
      <div class="rows"><div class="row"><span>Popunjeno</span><div class="bar"><i id="r-bar"></i></div><b id="r-pct">0%</b></div></div>
      <div class="meaning"><span>Šta to znači</span><p id="r-text"></p></div><div class="calc"><span>Računica</span><p id="r-sum"></p></div>
    </div>
  </div>`,
  'cekanje': `<div class="tool" id="tool-cekanje">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Isti mesečni iznos, isti prinos, samo kasniji početak.</p>
      <div class="grid2">${f('w-c', 'Mesečno ulaganje', 150, 'EUR', 'step="10" data-share="inv"')}${f('w-age', 'Tvoje godine', 32, '', 'min="18" max="64"')}${f('w-d', 'Odlažeš početak', 5, 'god.', 'max="20"')}${f('w-r', 'Realni prinos godišnje', 4, '%', 'step="0.5" max="10"')}</div>
      <p class="note">Ulaganje do 65. godine, iznosi u današnjem novcu. Prinos je pretpostavka za računicu, ne obećanje; u pojedinim godinama može biti i negativan. Naknade i porezi nisu uračunati.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Razlika na 65. godini</div><div class="big" id="w-diff">0</div>
      <div class="rows" id="w-rows"></div><div class="calc"><span>Računica</span><p id="w-sum"></p></div>
    </div>
  </div>`,
  'naknade': `<div class="tool" id="tool-naknade">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Uporedi bilo koje tri opcije po ukupnoj godišnjoj naknadi sa dokumenata proizvoda.</p>
      <div class="grid2">${f('f-c', 'Mesečno ulaganje', 150, 'EUR', 'step="10" data-share="inv"')}${f('f-y', 'Period', 20, 'god.', 'max="40"')}${f('f-r', 'Prinos pre naknada', 7, '%', 'step="0.5" max="12"')}${f('f-a', 'Naknada, opcija A', 0.25, '%', 'step="0.05" max="6"')}${f('f-b', 'Naknada, opcija B', 1.5, '%', 'step="0.05" max="6"')}${f('f-cc', 'Naknada, opcija C', 2.5, '%', 'step="0.05" max="6"')}</div>
      <p class="note">Iznosi su nominalni, pre poreza. Ulazne naknade i troškovi pribave kod polisa dodatno smanjuju rezultat u prvim godinama, a porezi se razlikuju po proizvodu; ovaj alat ih ne prikazuje.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Najviša naknada te košta u odnosu na najnižu</div><div class="big" id="f-loss">0</div>
      <div class="rows" id="f-rows"></div>
      <div class="meaning"><span>Na šta još da paziš</span><p>Niska naknada nije jedini kriterijum. Polisa uključuje i osiguranje za slučaj smrti, a fond je likvidniji. Poređenje ima smisla tek kada znaš šta ti od toga zaista treba.</p></div>
    </div>
  </div>`,
  'penzija': `<div class="tool" id="tool-penzija">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Sve u današnjem novcu: prinos je realan, već umanjen za inflaciju, koja je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS, preko Biznis.rs</a>).</p>
      <div class="grid2">${f('p-w', 'Dodatak penziji mesečno', 500, 'EUR', 'step="50"')}${f('p-n', 'Godina do penzije', 25, '', 'min="1" max="45"')}${f('p-t', 'Koliko godina isplate', 20, '', 'min="5" max="35"')}${f('p-r', 'Realni prinos godišnje', 3, '%', 'step="0.5" max="8"')}</div>
      <p class="note">Državna penzija nije uračunata; ovo je samo dodatak koji gradiš sam. Realni prinos unesi posle naknada: ako proizvod košta 1,5% godišnje, a očekuješ 4,5% iznad inflacije, upiši 3%.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Treba da odvajaš mesečno</div><div class="big" id="p-m">0</div>
      <div class="kpis"><div><span class="mute small">Potreban kapital</span><b id="p-cap"></b></div><div><span class="mute small">Ukupno uplatiš</span><b id="p-paid"></b></div></div>
      <div class="calc"><span>Računica</span><p id="p-sum"></p></div>
    </div>
  </div>`,
  'imovina': `<div class="tool" id="tool-imovina">
    <div>
      <div class="tdh"><h2 style="font-size:21px">Tvoji podaci</h2>${CURSW}</div>
      <p class="mute">Sve okvirno. Upiši koliko bi danas dobio da prodaš, ne koliko si platio: auto, nameštaj i elektronika vremenom gube vrednost.</p>
      <h3 class="fgroup">Imovina</h3>
      <div class="grid2">${f('n-cash', 'Gotovina i računi', 4000, 'EUR', 'step="500"')}${f('n-dep', 'Oročena štednja, novčani fondovi', 6000, 'EUR', 'step="500"')}${f('n-re', 'Nekretnine', 120000, 'EUR', 'step="5000"')}${f('n-mov', 'Vozila i druga pokretna imovina', 9000, 'EUR', 'step="1000"')}${f('n-biz', 'Biznis ili udeli u firmi', 0, 'EUR', 'step="1000"')}${f('n-inv', 'Fondovi, ETF, akcije, polise sa štednjom', 5000, 'EUR', 'step="500"')}${f('n-cry', 'Kriptovalute', 500, 'EUR', 'step="100"')}</div>
      <h3 class="fgroup">Dugovi</h3>
      <div class="grid2">${f('n-debt', 'Krediti, minus, kartice, ostali dugovi', 45000, 'EUR', 'step="1000"')}</div>
      <h3 class="fgroup">Mesečno</h3>
      <div class="grid2">${f('n-inc', 'Prihodi domaćinstva', 2200, 'EUR', 'step="100"')}${f('n-exp', 'Troškovi, sa ratama kredita', 1700, 'EUR', 'step="100" data-share="exp"')}</div>
      <p class="note">Podaci ostaju u tvom pretraživaču. Nekretnina u kojoj živiš ulazi u imovinu, ali ne donosi prihod i ne prodaje se za nedelju dana. Zato je odvojeno prikazano koliko je imovine likvidno.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Neto vrednost: imovina minus dugovi</div><div class="big" id="n-net">0</div>
      <div class="kpis"><div><span class="mute small">Imovina ukupno</span><b id="n-gross"></b></div><div><span class="mute small">Likvidna rezerva</span><b id="n-liq"></b></div><div><span class="mute small">Mesečni višak</span><b id="n-sur"></b></div></div>
      <div class="mute small" style="margin-top:6px">Od čega se sastoji imovina</div>
      <div class="rows mix" id="n-rows"></div>
      <div class="key"><span><i class="band-key"></i>Okvirni raspon za uravnoteženu imovinu</span></div>
      <div class="meaning"><span>Šta to znači</span><ul class="tips" id="n-tips"></ul></div>
      <div class="calc"><span>Računica</span><p id="n-sum"></p></div>
      <div class="snap">
        <div class="snap-h"><b>Prati napredak</b><button class="btn ghost sm" type="button" id="n-save">Sačuvaj današnji presek</button></div>
        <p class="small mute" style="margin:6px 0 0">Ponovi za šest meseci. Važan je pravac, ne savršena preciznost.</p>
        <div id="n-snaps"></div>
      </div>
    </div>
  </div>
  <p class="small mute" style="margin-top:18px">Okvirne raspone sam preuzeo kao orijentir sa kursa Radeta Rakočevića. Nisu pravilo: mladi bez stana normalno nemaju nekretnine, a preduzetniku je najveći deo imovine u firmi. Služe da uočiš krajnosti, ne da juriš procenat.</p>`,
  'profil': `<div class="tool" id="tool-profil">
    <div>
      <h2 style="font-size:21px">Šest pitanja</h2>
      <p class="mute">Odgovaraj iskreno, za novac koji bi uložio na duže. Nema tačnih odgovora; postoji samo profil kome ćeš ostati veran kada tržište padne.</p>
      <div id="q-list"></div>
      <p class="note">Ovo je edukativna samoprocena, ne zakonska procena primerenosti. Pre svakog ulaganja licencirani savetnik ili banka moraju da urade svoj upitnik. Rasponi su okvirni, prema istorijskim padovima kao 2008. godine, i ne predviđaju budućnost.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Tvoj profil</div><div class="big prof" id="q-name">…</div>
      <div class="scale" id="q-scale"></div>
      <div class="split" aria-hidden="true"><i id="q-eq"></i></div>
      <div class="key"><span><i style="background:var(--ink)"></i>Akcije i akcijski fondovi</span><span><i style="background:var(--sky)"></i>Obveznice, novčani fondovi, štednja</span></div>
      <div class="kpis"><div><span class="mute small">Akcije, okvirno</span><b id="q-eqp"></b></div><div><span class="mute small">Pad u lošoj godini</span><b id="q-dd"></b></div><div><span class="mute small">Horizont najmanje</span><b id="q-hz"></b></div></div>
      <div class="meaning"><span>Šta to znači</span><p id="q-txt"></p></div>
      <div class="calc"><span>Računica</span><p id="q-sum"></p></div>
    </div>
  </div>`
};

const TOOLS = [
  { id: 'bez-prihoda', name: 'Bez prihoda', col: '#d6336a', tint: '#ffe9ef', inp: 'troškove, doprinose, ušteđevinu, naknadu od RFZO', out: 'manjak u dinarima i mesec u kome rezerva nestaje', next: 'rezerva', g: 'zastita', q: 'Koliko dugo mogu bez prihoda?', d: 'Za preduzetnike i paušalce: rezerva, naknada od RFZO od 31. dana i doprinosi, mesec po mesec.', who: 'Preduzetnici i paušalci', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="22" width="10" height="30" rx="3" fill="#8fd3ff"/><rect x="20" y="22" width="10" height="30" rx="3" fill="#8fd3ff"/><rect x="34" y="22" width="10" height="30" rx="3" fill="#ff5c8a"/><rect x="48" y="22" width="10" height="30" rx="3" fill="#ff5c8a"/><rect x="6" y="40" width="52" height="12" rx="3" fill="#cfeeff" opacity=".9"/></svg>' },
  { id: 'rezerva', name: 'Rezerva', col: '#18804f', tint: '#e4f4ea', inp: 'troškove, ušteđevinu, stabilnost prihoda', out: 'cilj rezerve i za koliko meseci ga dostižeš', next: 'cekanje', g: 'zastita', q: 'Kolika mi rezerva treba?', d: 'Cilj rezerve prema stabilnosti prihoda, koliko ti nedostaje i za koliko meseci ga dostižeš.', who: 'Svi', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z" fill="#0a2540"/><path d="M32 14l14 5v11c0 9-6 16-14 19-8-3-14-10-14-19V19z" fill="#8fd3ff"/><path d="M25 31l5 5 9-10" stroke="#0a2540" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
  { id: 'cekanje', name: 'Cena čekanja', col: '#a86400', tint: '#fff1d9', inp: 'mesečni iznos, godine, koliko odlažeš', out: 'koliko te košta odlaganje, u današnjem novcu', next: 'profil', g: 'ulaganje', q: 'Koliko me košta ako odložim ulaganje?', d: 'Isti mesečni iznos, kasniji početak: razlika na 65. godini u današnjem novcu.', who: 'Svi do 55 godina', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 6h32M16 58h32" stroke="#0a2540" stroke-width="5" stroke-linecap="round"/><path d="M20 8c0 14 24 14 24 24S20 42 20 56h24c0-14-24-14-24-24s24-10 24-24z" fill="#cfeeff" stroke="#0a2540" stroke-width="3"/><path d="M24 52c4-6 12-6 16 0z" fill="#ff5c8a"/></svg>' },
  { id: 'naknade', name: 'Naknade', col: '#5b4bc4', tint: '#eeebff', inp: 'mesečni iznos, period, tri naknade', out: 'razliku u evrima između jeftine i skupe opcije', next: 'penzija', g: 'ulaganje', q: 'Koliko me koštaju naknade?', d: 'Uporedi tri opcije po godišnjoj naknadi i vidi razliku posle 10, 20 ili 30 godina.', who: 'Pre svakog ulaganja', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#0a2540"/><circle cx="23" cy="23" r="6" fill="#8fd3ff"/><circle cx="41" cy="41" r="6" fill="#8fd3ff"/><path d="M42 20L22 44" stroke="#ff5c8a" stroke-width="5" stroke-linecap="round"/></svg>' },
  { id: 'penzija', name: 'Penzija', col: '#176fa8', tint: '#e8f5fe', inp: 'željeni dodatak, godine do penzije i isplate', out: 'potreban kapital i mesečni iznos', next: 'imovina', g: 'ulaganje', q: 'Koliko da odvajam za penziju?', d: 'Koliki kapital ti treba za željeni dodatak penziji i koliko je to mesečno do penzije.', who: 'Svi, posebno 45+', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="24" fill="#cfeeff"/><circle cx="32" cy="34" r="24" fill="none" stroke="#0a2540" stroke-width="4"/><path d="M32 20v14l10 6" stroke="#0a2540" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="26" y="4" width="12" height="6" rx="2" fill="#0a2540"/></svg>' },
  { id: 'imovina', name: 'Neto vrednost', col: '#0c6b71', tint: '#e0f4f4', inp: 'imovinu po vrstama, dugove, mesečne prihode i troškove', out: 'neto vrednost, strukturu imovine i preseke kroz vreme', next: 'rezerva', g: 'pregled', q: 'Koliko zaista imam?', d: 'Imovina minus dugovi, od čega se sastoji i koliko je likvidno. Sačuvaj presek i uporedi za šest meseci.', who: 'Svi, jednom u šest meseci', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#cfeeff"/><path d="M32 32V6a26 26 0 0 1 24.7 18z" fill="#0a2540"/><path d="M32 32l24.7-8A26 26 0 0 1 44 55z" fill="#8fd3ff"/><circle cx="32" cy="32" r="26" fill="none" stroke="#0a2540" stroke-width="4"/></svg>' },
  { id: 'profil', name: 'Profil rizika', col: '#a8431b', tint: '#fde9e0', inp: 'šest odgovora o roku, iskustvu i reakciji na pad', out: 'jedan od pet profila, okvirni udeo akcija i mogući pad', next: 'naknade', g: 'ulaganje', q: 'Koliki rizik mi odgovara?', d: 'Horizont i tolerancija na rizik u šest pitanja. Profil biraš pre proizvoda, ne posle.', who: 'Pre prvog ulaganja', ic: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 44a24 24 0 0 1 48 0" fill="none" stroke="#cfeeff" stroke-width="10"/><path d="M8 44a24 24 0 0 1 24-24" fill="none" stroke="#8fd3ff" stroke-width="10"/><path d="M32 44L46 26" stroke="#0a2540" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="44" r="5" fill="#0a2540"/><path d="M6 56h52" stroke="#0a2540" stroke-width="4" stroke-linecap="round"/></svg>' },
];
const tcard = t => `<a class="tcard" href="alat-${t.id}.html" style="--tc:${t.col};--tt:${t.tint}"><div class="tic">${t.ic}</div><div><span class="tname">${t.name}</span><h3>${t.q}</h3><p>${t.d}</p><span class="tmeta">${t.who} · 1 minut</span></div></a>`;
const trow = t => `<article class="trow" style="--tc:${t.col};--tt:${t.tint}">
  <div class="tic big-ic">${t.ic}</div>
  <div class="tmain"><span class="tname">${t.name}</span><h3><a href="alat-${t.id}.html">${t.q}</a></h3><p>${t.d}</p></div>
  <dl class="tio"><div><dt>Unosiš</dt><dd>${t.inp}</dd></div><div><dt>Dobijaš</dt><dd>${t.out}</dd></div></dl>
  <a class="btn topen" href="alat-${t.id}.html">Otvori kalkulator</a>
</article>`;

pages['alati.html'] = {
  title: 'Finansijski alati',
  search: 'Pregled sedam zasebnih besplatnih finansijskih kalkulatora, grupisanih na polaznu tačku, zaštitu i ulaganje: neto vrednost, koliko dugo bez prihoda, kolika rezerva, profil rizika, trošak odlaganja ulaganja, naknade i penzija. Svaki alat ima svoju stranu.',
  body: `<section class="band"><div class="wrap">
  <h1>Alati</h1>
  <p class="lead">Sedam zasebnih kalkulatora. Svaki odgovara na jedno pitanje i otvara se na svojoj strani. Izaberi pitanje koje te trenutno muči.</p>
  <p class="small mute">Rezultati se skupljaju u <a href="plan.html">tvom planu</a>, a zajedničke brojke, kao mesečni troškovi, prenose se iz alata u alat. Iznose biraš u dinarima ili evrima; preračun je po srednjem kursu NBS od 117,65 dinara za evro, 9. decembra 2026 (<a href="${SRC.kurs}">Novosti</a>).</p>
  <h2 class="tgroup">Polazna tačka: gde sam danas</h2>
  <div class="trows">${TOOLS.filter(t => t.g === 'pregled').map(trow).join('')}</div>
  <h2 class="tgroup">Zaštita: šta ako nešto pođe naopako</h2>
  <div class="trows">${TOOLS.filter(t => t.g === 'zastita').map(trow).join('')}</div>
  <h2 class="tgroup">Ulaganje i penzija: kako novac raste</h2>
  <div class="trows">${TOOLS.filter(t => t.g === 'ulaganje').sort((a, b) => (b.id === 'profil') - (a.id === 'profil')).map(trow).join('')}</div>
  <p class="note" style="margin-top:28px">Ne znaš odakle da kreneš? <a href="provera.html">Provera u 7 koraka</a> ti kaže koji alat je sledeći.</p>
</div></section>`
};

for (const t of TOOLS) {
  pages[`alat-${t.id}.html`] = {
    title: t.q.replace('?', ''),
    search: `Besplatan finansijski kalkulator: ${t.q} ${t.d} Unosiš svoje brojke i rezultat se odmah menja, uz ispisane pretpostavke.`,
    body: `<section class="thead" style="--tc:${t.col};--tt:${t.tint}"><div class="wrap">
  <nav class="crumbs" aria-label="Putanja"><a href="alati.html">← Svi alati</a></nav>
  <div class="thead-in"><div class="tic big-ic">${t.ic}</div><div><span class="tname">Kalkulator · ${t.name}</span><h1>${t.q}</h1><p class="lead" style="margin:0">${t.d}</p></div></div>
</div></section>
<section class="band toolband" style="padding-top:clamp(24px,3vw,40px);--tc:${t.col};--tt:${t.tint}"><div class="wrap">
  ${TOOLHTML[t.id]}
</div></section>
<section class="band paper"><div class="wrap nextstep">
  <div><h2>Šta dalje?</h2><p class="mute">Kada promeniš brojke, rezultat se upisuje u tvoj plan, zajedno sa proverom i ostalim alatima. Plan ostaje samo u ovom pretraživaču.</p><div class="actions"><a class="btn" href="plan.html">Otvori moj plan</a><a class="btn ghost" href="provera.html">Pokreni proveru u 7 koraka</a></div></div>
  <div><p class="small mute" style="margin:0 0 8px">Sledeći kalkulator koji preporučujem</p>${tcard(TOOLS.find(o => o.id === t.next))}<p style="margin:12px 0 0"><a href="alati.html">Svi kalkulatori →</a></p></div>
</div></section>`
  };
}

/* ================= MOJ PLAN ================= */
const ASK = ['Koliko iznose sve naknade: ulazne, godišnje i izlazne?', 'Šta se dešava ako prekinem posle 1, 3 ili 5 godina?', 'Šta tačno nije pokriveno?', 'Ko snosi rizik ulaganja, ja ili kompanija?', 'Kako i kada mogu da dođem do svog novca?', 'Kako zarađuje osoba koja mi ovo nudi?'];
pages['plan.html'] = {
  title: 'Moj plan',
  search: 'Lični finansijski plan koji se sastavlja iz provere u 7 koraka i rezultata kalkulatora: status po koracima, sledeća tri koraka sa brojkama, pregled rezultata, slanje plana na mejl i čuvanje kao PDF. Podaci ostaju u pretraživaču. Uz listu pitanja pre potpisivanja bilo kog finansijskog proizvoda.',
  body: `<section class="band" style="padding-bottom:0"><div class="wrap planh">
  <div><div class="kicker">Moj plan</div><h1>Tvoj finansijski plan</h1><p class="lead" style="margin:0">Provera i brojke iz kalkulatora na jednom mestu, sa sledećim koracima. Plan je samo u ovom pretraživaču, dok ga ne pošalješ sebi.</p></div>
  <div class="planmeta">${CURSW}<span class="small mute" id="plan-date"></span></div>
</div></section>
<section class="band" id="plan-empty" hidden><div class="wrap emptyplan">
  <div>
    <h2>Plan nastaje za dva minuta</h2>
    <p class="mute">Odgovori na sedam pitanja u proveri. Plan onda pokazuje gde si, sledeća tri koraka i brojke iz kalkulatora koje koristiš. Ništa se ne šalje dok to sam ne zatražiš.</p>
    <div class="actions"><a class="btn" href="provera.html">Pokreni proveru</a><a class="btn ghost" href="alati.html">Počni od kalkulatora</a></div>
  </div>
  <div><div class="report" aria-label="Primer plana">
    <div class="rh"><b>Primer: sledeći koraci</b></div>
    <div class="chk"><div class="s bad">1</div><div><b>Puna rezerva</b><span>Nedostaje 550.000 RSD. Uz 30.000 RSD mesečno, cilj je dostignut za 19 meseci.</span></div></div>
    <div class="chk"><div class="s warn">2</div><div><b>Zaštićen prihod i porodica</b><span>Za šest meseci bez rada nedostaje 530.000 RSD.</span></div></div>
    <div class="chk"><div class="s warn">3</div><div><b>Odvajam za penziju</b><span>Za dodatak od 59.000 RSD mesečno treba odvajati oko 24.000 RSD.</span></div></div>
  </div><p class="sample">Primer za izmišljen profil.</p></div>
</div></section>
<section class="band" id="plan-root" hidden><div class="wrap plan">
  <div>
    <h2>Sledeći koraci</h2>
    <ol class="nsteps" id="plan-steps"></ol>
    <h2 style="margin-top:44px">Tvoji brojevi</h2>
    <div class="nums" id="plan-nums"></div>
    <p class="small mute" id="plan-more" style="margin-top:14px"></p>
  </div>
  <aside class="sticky">
    <div class="report"><div class="rh"><b>Gde si</b><span class="tally" id="plan-tally"></span></div><div id="plan-check"></div></div>
    <div class="sendbox">
      <h3>Pošalji plan sebi</h3>
      <p class="small mute" style="margin:0 0 10px">Stiže kao PDF, da ga imaš i na telefonu. Ne prosleđujem ga nikome.</p>
      <form class="form" data-proto="Slanje još nije povezano, pa plan nije poslat. Do tada ga sačuvaj kao PDF." novalidate>
        <div class="field"><label for="pl-mail">Email</label><input id="pl-mail" type="email" autocomplete="email"></div>
        <label class="checkline"><input type="checkbox" required><span>Saglasan sam da mi pošaljete ovaj plan na mejl, u skladu sa <a href="zastita-podataka.html">obaveštenjem o zaštiti podataka</a>.</span></label>
        <label class="checkline"><input type="checkbox"><span>Može i jedan edukativni tekst mesečno. Odjava jednim klikom.</span></label>
        <div><button class="btn" type="submit">Pošalji mi plan</button></div>
        <div class="out-msg" aria-live="polite"></div>
      </form>
      <div class="actions" style="margin-top:14px"><button class="btn ghost" type="button" id="plan-print">Sačuvaj kao PDF</button><a class="btn ghost" href="kontakt.html">Prođimo plan zajedno</a></div>
    </div>
    <button class="linkbtn" type="button" id="plan-clear">Obriši plan sa ovog uređaja</button>
  </aside>
</div></section>
<section class="band paper"><div class="wrap two">
  <div><h2>Pre bilo kog potpisa, pitaj ovo</h2><p class="mute">Važi za svaki proizvod: osiguranje, fond ili kredit, i za svakog savetnika, uključujući mene. Dobar savetnik na ova pitanja odgovara rado i pismeno.</p></div>
  <ol class="asklist">${ASK.map(q => `<li>${q}</li>`).join('')}</ol>
</div></section>
<script type="application/json" id="tool-meta">${JSON.stringify(TOOLS.map(t => ({ id: t.id, n: t.name, c: t.col, t: t.tint, q: t.q })))}</script>`
};

/* ================= SEGMENTI ================= */
const SEGPAGES = {
  'za-pausalce.html': { k: 'pausalac', it: true, kicker: 'Za paušalce, preduzetnike i IT ljude', h1: 'Ti si i firma i zaposleni. Tvoj sistem treba backup.', lead: 'Visok prihod nije isto što i sigurnost. Bez poslodavca niko ti ne plaća prvi mesec bolovanja, ne uplaćuje dodatnu penziju i ne pokriva gubitak klijenta.',
    pri: [['Runway, ne 3 meseca', 'Neredovan prihod traži rezervu od 6 do 9 meseci troškova. Jedan veliki klijent je jedna tačka pucanja.'], ['Prvih 30 dana plaćaš sam', `Bolovanje preduzetnika prvih 30 dana ide na njegov teret, a doprinosi se i dalje plaćaju (<a href="${SRC.bolovanje}">Biznis.rs</a>).`], ['Penzija prati osnovicu', 'Državna penzija zavisi od osnovice za doprinose, ne od stvarnog prihoda. Razliku gradiš sam.']],
    hl: '4,5,6', tool: ['alat-bez-prihoda.html', 'Koliko dugo možeš bez prihoda, sa RFZO naknadom'], arts: ['bolovanje', 'rezerva', 'porezi'] },
  'za-zaposlene.html': { k: 'zaposlen', kicker: 'Za zaposlene', h1: 'Plata stiže redovno. Plan ne stiže sam.', lead: 'Stalna plata daje sigurnost, ali ne pravi rezervu, ne vraća dug i ne gradi penziju umesto tebe. Za to je dovoljan dobar redosled i malo automatizacije.',
    pri: [['Skupi dug prvo', 'Dozvoljeni minus i kartice koštaju više nego što bilo koje razumno ulaganje donosi. Vraćanje je najsigurnija „zarada“.'], ['Rezerva od 3 meseca', 'Sa stalnom platom obično su dovoljna tri meseca troškova, odvojena od tekućeg računa.'], ['Vreme je saveznik', 'Što ranije kreneš, manje mesečno treba za isti cilj. Odlaganje od pet godina ima svoju cenu u evrima.']],
    hl: '2,3,6', tool: ['alat-cekanje.html', 'Koliko košta odlaganje ulaganja'], arts: ['rezerva', 'inflacija', 'naknade'] },
  'za-roditelje.html': { k: 'roditelj', kicker: 'Za roditelje', h1: 'Plan za porodicu koji ne zavisi od sreće.', lead: 'Deca menjaju troškove, rizike i rokove. Redosled ostaje isti, ali zaštita porodice dolazi ranije, a svaki cilj dobija datum.',
    pri: [['Zaštita porodice', 'Ako prihod jednog roditelja nestane, šta ostaje? To pitanje dolazi odmah posle rezerve, pre ulaganja.'], ['Rezerva od 6 meseci', 'Sa decom su troškovi veći i manje fleksibilni. Šest meseci je razuman cilj.'], ['Cilj sa rokom', 'Štednja za dete ima jasan rok. Kraći rok znači manje rizika, duži ostavlja prostor za rast.']],
    hl: '4,5,7', tool: ['alat-cekanje.html', 'Koliko vredi početi ranije'], arts: ['rezerva', 'rizici', 'naknade'] },
  'pred-penziju.html': { k: 'penzija', vi: true, kicker: 'Za one kojima je penzija bliža', h1: 'Penzija Vam je bliža od početka karijere. Sada je važan red.', lead: 'Kada je horizont kraći, manje je vremena da se gubitak nadoknadi. Plan se pomera sa rasta na čuvanje vrednosti i predvidljiv prihod, a o svemu odlučujete Vi, bez žurbe.',
    pri: [['Koliko Vam zaista treba', 'Računajte u današnjem novcu: koliki mesečni dodatak penziji želite i koliko godina.'], ['Inflacija ne miruje', `Inflacija je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS</a>). Novac koji samo stoji gubi kupovnu moć.`], ['Manje rizika, više reda', 'Kraći horizont znači oprezniji izbor rizika i veću rezervu, da ne prodajete ulaganje u lošem trenutku.']],
    hl: '4,6', tool: ['alat-penzija.html', 'Koliko da odvajaš za penziju'], arts: ['dovoljno', 'rizici', 'inflacija'] }
};
for (const [file, s] of Object.entries(SEGPAGES)) {
  pages[file] = {
    title: s.kicker.replace('Za ', 'Plan za ').replace('Plan za one kojima je penzija bliža', 'Plan pred penziju'),
    search: `Stranica edukativne finansijske platforme namenjena grupi: ${s.kicker.toLowerCase()}. Tri glavna prioriteta, put od 7 finansijskih koraka sa naglašenim koracima, alat i članci, uz poziv na proveru od 2 minuta.`,
    body: `<section class="band"><div class="wrap hero">
  <div>
    <div class="kicker">${s.kicker}</div>
    <h1>${s.h1}</h1>
    <p class="lead">${s.lead}</p>
    <div class="actions"><a class="btn" href="provera.html#${s.k}">Pokreni proveru, 2 minuta</a><a class="btn ghost" href="${s.tool[0]}">${s.tool[1]}</a></div>
  </div>
  <div class="hero-art"><div class="blob"></div><div class="report">
    <div class="rh"><b>${s.vi ? 'Na šta da pazite najviše' : 'Na šta da paziš najviše'}</b></div>
    ${s.pri.map(([t, d], i) => `<div class="chk"><div class="s ${i === 0 ? 'bad' : 'warn'}">${i + 1}</div><div><b>${t}</b><span>${d}</span></div></div>`).join('')}
  </div></div>
</div></section>
<section class="band paper"><div class="wrap closing seg">
  <div class="scene" style="background:#e8f5fe">${ILL[s.k]}</div>
  <div><h2>${s.vi ? 'Vaš put od 7 koraka' : 'Tvoj put od 7 koraka'}</h2><p class="mute">${s.vi ? 'Istaknuti koraci su oni na kojima ljudi u Vašoj situaciji najčešće zapnu.' : 'Istaknuti koraci su oni na kojima ljudi u tvojoj situaciji najčešće zapnu.'}</p></div>
</div></section>
<section class="band"><div class="wrap">
  <div class="route" data-route="${s.hl}"${s.it ? ' data-it="1"' : ''}></div>
  <div class="actions"><a class="btn" href="provera.html#${s.k}">${s.vi ? 'Proverite gde ste' : 'Proveri gde si'}</a></div>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>Za čitanje</h2>
  ${artCards(s.arts)}
</div></section>
<section class="band"><div class="wrap" style="text-align:center">
  <h2>${s.vi ? 'Pogledajmo to za Vašu situaciju' : 'Hajde da to pogledamo za tvoju situaciju'}</h2>
  <p class="mute" style="margin:0 auto 18px">45 minuta, besplatno, bez potpisivanja na prvom razgovoru.</p>
  <a class="btn" href="kontakt.html">${s.vi ? 'Zakažite razgovor' : 'Zakaži razgovor'}</a>
</div></section>`
  };
}

/* ================= EDUKACIJA ================= */
const artList = keys => `<ul class="alist">${keys.map(k => { const a = ARTS[k], c = CAT[a[1]] || CAT['Osnove']; return `<li><a href="${a[0]}" style="--tc:${c[0]};--tt:${c[1]}"><span class="at"><b>${a[2]}</b><span>${a[3]}</span></span><span class="am">${a[4]}</span></a></li>`; }).join('')}</ul>`;
const LESSONS = [
  ['Novac koji stoji gubi vrednost.', 'Rezerva da, ali sve preko nje treba da ima posao.', 'clanak-inflacija.html', 'Inflacija: tihi trošak'],
  ['Prvo presek, pa plan.', 'Zapiši šta imaš, šta duguješ i koliki je udeo svake vrste imovine. Ponovi za šest meseci.', 'alat-imovina.html', 'Kalkulator Neto vrednost'],
  ['Profil pre proizvoda.', 'Rok i tolerancija na rizik određuju koliko akcija ima smisla, a slabija od te dve stvari odlučuje.', 'alat-profil.html', 'Kalkulator Profil rizika'],
  ['Različitost je glavna odbrana.', 'Većina rizika se smanjuje imovinom koja se ne kreće zajedno.', 'clanak-rizici.html', 'Osam rizika ulaganja'],
  ['Vreme na tržištu je važnije od trenutka ulaska.', 'Počni ranije, dodaj postepeno i ne povlači novac bez potrebe.', 'alat-cekanje.html', 'Kalkulator Cena čekanja'],
  ['Troškovi i porezi su deo prinosa.', 'Naknada fonda, domicil i pravilo od 10 godina menjaju rezultat više nego što deluje.', 'clanak-etf-porezi.html', 'ETF i porezi u Srbiji']
];
const BOOKS = [
  ['pocetak', 'Početak', '#18804f', '#e4f4ea', [['The Little Book of Common Sense Investing', 'John C. Bogle', 'Zašto jeftin indeksni fond dugoročno pobeđuje većinu aktivnih upravljača.'], ['One Up on Wall Street', 'Peter Lynch', 'Kako običan čovek može da prepozna dobru firmu pre analitičara.'], ['The Little Book That Beats the Market', 'Joel Greenblatt', 'Kratko i jasno o kupovini dobrih firmi po razumnoj ceni.']]],
  ['psiha', 'Psihologija', '#5b4bc4', '#eeebff', [['Misliti, brzo i sporo', 'Daniel Kahneman', 'Zašto donosimo loše finansijske odluke i kako da ih uhvatimo na vreme.'], ['The Most Important Thing', 'Howard Marks', 'Rizik, ciklusi i strpljenje, iz ugla investitora sa decenijama iskustva.']]],
  ['napredno', 'Napredno', '#176fa8', '#e3f2fd', [['Inteligentni investitor', 'Benjamin Graham', 'Osnova vrednosnog ulaganja i razlika između investitora i špekulanta.'], ['Common Stocks and Uncommon Profits', 'Philip Fisher', 'Kako se procenjuje kvalitet firme, ne samo njena cena.'], ['Market Wizards', 'Jack D. Schwager', 'Razgovori sa vrhunskim trgovcima; korisno za razumevanje, ne za kopiranje.']]]
];
const SOURCES = [
  ['RR', 'Rade Rakočević, Senzal Capital', 'Tridesetak godina na tržištu kapitala. Kod njega sam završio kurs investiranja.', SRC.senzal, 'senzalcapital.com', '#0a2540'],
  ['NBS', 'Narodna banka Srbije', 'Inflacija, kursna lista i registar ovlašćenih institucija. Proveri dozvolu pre svakog ulaganja.', 'https://nbs.rs', 'nbs.rs', '#176fa8'],
  ['KHV', 'Komisija za hartije od vrednosti', 'Registar investicionih fondova i upozorenja o prevarama na mrežama.', 'https://www.sec.gov.rs', 'sec.gov.rs', '#5b4bc4'],
  ['RFZO', 'Republički fond za zdravstveno osiguranje', 'Pravila o bolovanju i naknadama, važna svakom preduzetniku.', 'https://rfzo.rs', 'rfzo.rs', '#d6336a'],
  ['jE', 'justETF', 'Pretraga evropskih ETF-ova po domicilu, naknadi i isplati dividendi.', 'https://www.justetf.com', 'justetf.com', '#18804f'],
  ['SEC', 'Kalkulator složene kamate', 'Brza provera bilo koje računice sa redovnim ulaganjem, od američke komisije za hartije.', 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator', 'investor.gov', '#a86400']
];
pages['edukacija.html'] = {
  title: 'Finansijska edukacija',
  search: 'Edukativni članci o ličnim finansijama u Srbiji: rezerva, dugovi, inflacija, bolovanje preduzetnika, rizici ulaganja, vrste imovine, ETF i porezi, pravilo 25 puta. Šest lekcija sa kursa investiranja Radeta Rakočevića prepričanih sopstvenim rečima, knjige po nivoima i proverljivi izvori.',
  body: `<section class="band eduhead"><div class="wrap">
  <h1>Edukacija</h1>
  <p class="lead">Kratki tekstovi o novcu, sa brojkama i izvorima. Pišem i o opcijama koje ne nudim, jer bez toga edukacija nije poštena.</p>
</div></section>
<nav class="jump" aria-label="Na ovoj strani"><div class="wrap"><a href="#clanci">Članci</a><a href="#lekcije">Lekcije sa kursa</a><a href="#knjige">Knjige</a><a href="#izvori">Izvori</a></div></nav>
<section class="band" id="clanci"><div class="wrap">
  <a class="feat" href="${ARTS.rezerva[0]}">
    <span class="fk">Počni ovde</span>
    <span class="ft">${ARTS.rezerva[2]}</span>
    <span class="fd">${ARTS.rezerva[3]}</span>
    <span class="fm"><span>${ARTS.rezerva[4]} čitanja</span><b>Čitaj →</b></span>
  </a>
  <div class="agroups">
    <div><h2 class="tgroup">Osnove</h2>${artList(['dugovi', 'inflacija', 'bolovanje'])}</div>
    <div><h2 class="tgroup">Ulaganje i penzija</h2>${artList(['rizici', 'vrste', 'porezi', 'naknade', 'dovoljno'])}</div>
  </div>
</div></section>

<section class="band paper" id="lekcije"><div class="wrap">
  <div class="kicker">Šta sam poneo sa kursa</div>
  <h2>Šest lekcija sa kursa Radeta Rakočevića koje primenjujem</h2>
  <p class="mute" style="max-width:60ch">Moj sažetak, ne materijal kursa. Svaka lekcija vodi na alat ili tekst u kome je pretvorena u nešto što možeš da uradiš danas.</p>
  <ol class="lessons2">
    ${LESSONS.map(([t, d, h, l], i) => `<li><span class="ln">${String(i + 1).padStart(2, '0')}</span><div><b>${t}</b><p>${d}</p><a href="${h}">${l} →</a></div></li>`).join('')}
  </ol>
</div></section>

<section class="band" id="knjige"><div class="wrap">
  <h2>Šta da čitaš, po nivoima</h2>
  <p class="mute" style="max-width:60ch">Knjige preporučene na kursu, sa mojom rečenicom o tome zašto vrede.</p>
  <div class="btabs" role="tablist" aria-label="Nivo">${BOOKS.map(([id, n, c, t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" aria-controls="bk-${id}" style="--tc:${c};--tt:${t}">${n}</button>`).join('')}</div>
  <div class="bcols">${BOOKS.map(([id, n, c, t, list], i) => `<div class="bpanel${i === 0 ? ' on' : ''}" id="bk-${id}" role="tabpanel" style="--tc:${c};--tt:${t}"><h3><span class="tname">${n}</span></h3><ul>${list.map(([b, a, w]) => `<li><b>${b}</b><span class="ba">${a}</span><p>${w}</p></li>`).join('')}</ul></div>`).join('')}</div>
</div></section>

<section class="band paper" id="izvori"><div class="wrap">
  <h2>Izvori koje preporučujem</h2>
  <p class="mute" style="max-width:60ch">Ljudi i institucije od kojih učim i koje proveravam pre nego što napišem broj.</p>
  <ul class="srcs">${SOURCES.map(([m, n, d, u, dom, c]) => `<li><a href="${u}" rel="noopener" style="--tc:${c}"><span class="mono">${m}</span><span class="st2"><b>${n}</b><span>${d}</span><em>${dom} ↗</em></span></a></li>`).join('')}</ul>
</div></section>

<section class="band"><div class="wrap eduend">
  <div><h2>Od čitanja do plana</h2><p class="mute" style="margin:0">Provera traje dva minuta i pokazuje koja su tvoja sledeća tri koraka.</p></div>
  <div class="actions" style="margin:0"><a class="btn" href="provera.html">Pokreni proveru</a><a class="btn ghost" href="alati.html">Kalkulatori</a></div>
</div></section>`
};

const article = (title, tag, mins, html, date = '10. decembar 2026') => ({
  title, search: `Edukativni članak: ${title}. Objavljeno ${date}, sa izvorima i napomenom da je sadržaj opšti.`,
  body: `<div class="rprog" aria-hidden="true" style="--tc:${(CAT[tag] || CAT['Osnove'])[0]}"><i></i></div><section class="band"><article class="article">
  <a class="back" href="edukacija.html">← Sva edukacija</a>
  <span class="acat" style="--tc:${(CAT[tag] || CAT['Osnove'])[0]};--tt:${(CAT[tag] || CAT['Osnove'])[1]}">${tag}</span>
  <h1>${title}</h1>
  <div class="meta">${date} · ${mins} čitanja</div>
  ${html}
  <p class="small mute" style="margin-top:28px">Tekst je edukativan i opšti; ne zamenjuje savet za tvoju situaciju. Autor je saradnik WVP-a.</p>
  <div class="endcta"><b>Hoćeš da vidiš gde si?</b><p>Provera traje dva minuta i pravi tvoj plan sa sledećim koracima.</p><div class="actions"><a class="btn" href="provera.html">Pokreni proveru</a><a class="btn ghost" href="kontakt.html">Zakaži razgovor</a></div></div>
</article></section><!--related-->`
});

pages['clanak-bolovanje.html'] = article('Preduzetnik na bolovanju: ko plaća prvih 30 dana?', 'Zaštita prihoda', '5 min', `
  <p>Zaposleni na bolovanju prvih 30 dana dobija naknadu od poslodavca, a posle toga od RFZO. Preduzetnik je sam sebi poslodavac. Bez obzira na to da li je radnja odjavljena, prvih 30 dana bolovanja su u potpunosti njegov trošak, a doprinose mora da plaća i tokom tog perioda, najmanje na najnižu osnovicu (<a href="${SRC.bolovanje}">Biznis.rs</a>).</p>
  <p>Od 31. dana naknadu isplaćuje RFZO, u bruto iznosu, a doprinosi za zdravstveno ostaju na preduzetniku. Visina naknade zavisi od osnovice na koju plaćaš doprinose, a kod paušalca je ona često niža od stvarnog prihoda.</p>
  <div class="box"><b>Primer:</b> troškovi 180.000 RSD, doprinosi 25.000 RSD, rezerva 400.000 RSD, naknada od 31. dana procenjena na 60.000 RSD. Rezerva se istroši u trećem mesecu, a za šest meseci bez rada nedostaje oko 530.000 RSD. <a href="alat-bez-prihoda.html">Unesi svoje brojke.</a></div>
  <h2>Tri sloja zaštite, ovim redom</h2>
  <p><b>1. Rezerva.</b> Pokriva prvi mesec i kratke prekide. Za neredovan prihod cilj je 6 meseci troškova.</p>
  <p><b>2. Pokriće za nezgodu i teže bolesti.</b> Isplaćuje iznos kada se dogodi ono što ugovor pokriva. Pre potpisa proveri šta je isključeno.</p>
  <p><b>3. Zaštita porodice.</b> Ako neko zavisi od tvog prihoda ili imaš kredit, riziko osiguranje života je najjeftiniji način da se taj rizik ne prenese na njih.</p>
  <h2>Šta da uradiš ove nedelje</h2>
  <p>Zapiši mesečne troškove, pitaj knjigovođu kolika bi ti bila naknada od RFZO i unesi oba broja u kalkulator. Taj jedan broj, manjak, govori više od bilo kog prodajnog razgovora.</p>`);

pages['clanak-naknade.html'] = article('ETF, domaći fond ili polisa: kada šta ima smisla', 'Ulaganje', '7 min', `
  <p>Na srpskom internetu ovo pitanje se obično vodi kao navijanje. Jedni dokazuju da je ETF uvek jeftiniji, drugi da je polisa uvek sigurnija. Obe strane su delimično u pravu, jer porede različite stvari.</p>
  <p>Troškovi su stvarni. Jedan domaći portal računa da na ulog od 10.000 EUR kroz 20 godina razlika između fonda sa 2% i ETF-a sa 0,22% godišnje naknade iznosi oko 10.800 EUR (<a href="${SRC.fin101}">Finansije101</a>). To je tačna računica i treba je znati. Probaj je u <a href="alat-naknade.html">alatu za naknade</a>.</p>
  <div class="scroll"><table>
    <thead><tr><th>Opcija</th><th>Jača strana</th><th>Slabija strana</th><th>Kome odgovara</th></tr></thead>
    <tbody>
      <tr><td>ETF preko brokera</td><td>Najniže naknade, široka diversifikacija</td><td>Sam otvaraš račun, prijavljuješ porez i održavaš disciplinu u padu tržišta</td><td>Ko ima rezervu, mirne živce i ne treba mu podsetnik</td></tr>
      <tr><td>Domaći investicioni fond</td><td>Jednostavno ulaganje, likvidnost, bez brokera</td><td>Veće naknade od ETF-a</td><td>Ko želi jednostavnost i domaćeg sagovornika</td></tr>
      <tr><td>Životno osiguranje sa ulaganjem</td><td>Spaja zaštitu porodice i dugoročnu štednju, ugrađena disciplina</td><td>Veći troškovi u prvim godinama, gubitak pri ranom prekidu</td><td>Ko ima porodicu i treba mu i pokriće i prinuda da štedi 10+ godina</td></tr>
    </tbody>
  </table></div>
  <h2>Pravo pitanje nije „šta je najbolje“</h2>
  <p>Pravo pitanje je šta ti nedostaje: niski troškovi, zaštita porodice ili disciplina. Najskuplji proizvod je onaj koji prekineš posle dve godine, bez obzira na naknadu.</p>`);

pages['clanak-rezerva.html'] = article('Rezerva nije štednja. Rezerva je kiseonik.', 'Osnove', '4 min', `
  <p>Štednja ima cilj: stan, auto, penziju. Rezerva ima samo jedan posao: da postoji kada se nešto pokvari, da ne bi morao da prodaješ ulaganje u lošem trenutku ili da uzimaš skup kredit.</p>
  <h2>Koliko</h2>
  <p>Sa stalnom platom obično su dovoljna 3 meseca troškova. Sa neredovnim prihodom, posebno ako zavisiš od jednog klijenta, cilj je 6 do 9 meseci. Računaj troškove, ne prihode.</p>
  <h2>Gde</h2>
  <p>Tamo gde je dostupna za nekoliko dana i gde ne može mnogo da padne: štedni račun, oročenje sa mogućnošću razročenja ili novčani fond. Inflacija je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS</a>), pa rezerva na tekućem računu bez kamate realno gubi vrednost. Zato rezerva ima granicu: sve preko nje ide u dugoročne ciljeve.</p>
  <div class="box">Izračunaj svoj cilj u <a href="alat-rezerva.html">alatu za rezervu</a>.</div>`);

const D11 = '11. decembar 2026';
const fromCourse = `<p class="small mute">Neke ideje u ovom tekstu sam usvojio na kursu investiranja kod Radeta Rakočevića (<a href="${SRC.senzal}">Senzal Capital</a>). Tekst, primeri i računice su moji.</p>`;

pages['clanak-dugovi.html'] = article('Kojim redom vraćati dugove', 'Osnove', '4 min', `
  <p>Skup dug je jedino „ulaganje“ sa garantovanim prinosom: svaki dinar koji vratiš ranije štedi tačno onoliko kamate koliko bi platio. Zato u redosledu dolazi odmah posle startne rezerve, pre pune rezerve i ulaganja.</p>
  <h2>Prvo spisak</h2>
  <p>Za svaki dug zapiši iznos, minimalnu ratu i <b>efektivnu kamatnu stopu (EKS)</b>. EKS uključuje i naknade, pa je pravi broj za poređenje; banka je dužna da ga navede u ugovoru i izvodu. Dozvoljeni minus i kreditne kartice obično su najskuplji.</p>
  <h2>Dva pravila, oba rade</h2>
  <p><b>Lavina:</b> na sve dugove plaćaš minimalnu ratu, a sav višak ide na dug sa najvišim EKS. Kada ga zatvoriš, ta rata prelazi na sledeći najskuplji. Matematički je najjeftinije.</p>
  <p><b>Grudva:</b> isto, ali višak ide na najmanji dug. Plaćaš malo više kamate, ali brže zatvaraš prve dugove, a to mnogima daje volju da istraju.</p>
  <div class="box"><b>Primer, izmišljeni brojevi:</b> gotovinski kredit 80.000 RSD po 14%, dozvoljeni minus 150.000 RSD po 24% i kredit za auto 600.000 RSD po 9%. Lavina kreće od minusa, jer je najskuplji. Grudva kreće od gotovinskog, jer je najmanji. Bolje je pravilo kojeg ćeš se držati.</div>
  <h2>Tri zamke</h2>
  <p><b>Refinansiranje bez računice.</b> Niža rata nije isto što i jeftiniji dug. Uporedi EKS i ukupan iznos koji vraćaš, uključujući troškove obrade.</p>
  <p><b>Vraćanje bez rezerve.</b> Ako potrošiš sve na otplatu, prvi kvar te vraća u minus. Zato prvo jedan mesec troškova sa strane, pa tek onda ubrzana otplata.</p>
  <p><b>Prevremena otplata stambenog kredita pre osnova.</b> Stambeni kredit je obično najjeftiniji dug. Pre nego što ga otplaćuješ ranije, neka budu postavljeni puna rezerva, zaštita prihoda i penzija.</p>
  <div class="box">Koliki ti je mesečni višak za otplatu, vidi u kalkulatoru <a href="alat-imovina.html">Neto vrednost</a>.</div>`, '11. decembar 2026');

pages['clanak-inflacija.html'] = article('Inflacija: tihi trošak novca koji stoji', 'Osnove', '5 min', `
  <p>Inflacija je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS, preko Biznis.rs</a>). Zvuči malo. Ali ako bi takva ostala deset godina, 100.000 dinara bi tada kupovalo koliko danas kupuje oko 65.000. Pri istoj stopi, kupovna moć se prepolovi za otprilike 16 godina.</p>
  <div class="box"><b>Računica:</b> 100.000 ÷ 1,044<sup>10</sup> ≈ 65.000 dinara današnje kupovne moći. Novac nije nestao sa računa; nestalo je ono što možeš da kupiš za njega.</div>
  <h2>Nominalno i realno</h2>
  <p>Banka ti prikazuje nominalnu kamatu. Za tebe je važan realni prinos: ono što ostane posle inflacije, naknada i poreza. Štednja sa kamatom od 3% pri inflaciji od 4,4% realno gubi oko 1,3% godišnje. Zato svi kalkulatori na ovom sajtu koji gledaju daleko u budućnost računaju u današnjem novcu.</p>
  <h2>Šta rade ljudi koji ne gube trku sa inflacijom</h2>
  <p>Na kursu Radeta Rakočevića videli smo američke podatke o tome kako ljudi drže imovinu: što je neko imućniji, to manji deo drži u gotovini, a veći u imovini koja radi, pre svega u akcijama i fondovima. U Srbiji se imovina i dalje najčešće drži u stanovima i sopstvenom biznisu. Ni jedno ni drugo nije greška samo po sebi, ali sve na jednom mestu jeste rizik.</p>
  <h2>Pravilo koje primenjujem</h2>
  <p><b>Rezerva ostaje sigurna, i to je svesna cena.</b> Rezerva od 3 do 9 meseci troškova treba da bude dostupna, pa joj je prinos nizak. To je u redu, jer plaćaš mir.</p>
  <p><b>Sve preko rezerve ima posao.</b> Novac koji ti ne treba narednih pet i više godina pripada imovini koja dugoročno raste brže od inflacije. Ta imovina usput i pada, pa redosled ostaje isti: prvo rezerva, pa ulaganje.</p>
  <div class="box">Pogledaj koliki deo tvoje imovine stoji u gotovini u kalkulatoru <a href="alat-imovina.html">Neto vrednost</a>.</div>
  ${fromCourse}`, D11);

pages['clanak-rizici.html'] = article('Osam rizika ulaganja i odbrana koja radi protiv većine', 'Ulaganje', '7 min', `
  <p>Svako ulaganje nosi rizik. Pošten razgovor ne počinje pitanjem koliko možeš da zaradiš, već pitanjem šta može da pođe naopako i koliko si spreman da izdržiš.</p>
  <div class="scroll"><table>
    <thead><tr><th>Rizik</th><th>Šta znači</th><th>Kako se smanjuje</th></tr></thead>
    <tbody>
      <tr><td>Tržišni</td><td>Pada gotovo sve odjednom, kao 2008. ili u martu 2020.</td><td>Ne može da se izbegne. Smanjuje se mešavinom sa stabilnijom imovinom, rezervom i dužim horizontom.</td></tr>
      <tr><td>Pojedinačni</td><td>Problem jedne firme ili jednog sektora.</td><td>Širok fond umesto nekoliko akcija. Pravilo palca: ne više od petine u jednom sektoru.</td></tr>
      <tr><td>Inflacija</td><td>Novac i fiksni prinos gube kupovnu moć.</td><td>Deo imovine u akcijama i realnoj imovini.</td></tr>
      <tr><td>Kamatni</td><td>Kada kamate rastu, cene postojećih obveznica padaju.</td><td>Kraći rokovi dospeća i obveznice raspoređene po rokovima.</td></tr>
      <tr><td>Kreditni</td><td>Izdavalac obveznice ili druga strana ne vrati novac.</td><td>Kvalitetni izdavaoci i nikad sve kod jednog.</td></tr>
      <tr><td>Likvidnost</td><td>Ne možeš da prodaš kada ti treba, bar ne po fer ceni.</td><td>Rezerva i dovoljan deo imovine koja se prodaje za par dana.</td></tr>
      <tr><td>Valutni</td><td>Troškovi su ti u dinarima, a ulaganje u dolarima ili evrima.</td><td>Svesno biraj valute i ne meri uspeh u jednoj godini.</td></tr>
      <tr><td>Politički i regulatorni</td><td>Rat, sankcije, nova pravila ili porezi.</td><td>Raspored po državama i valutama.</td></tr>
    </tbody>
  </table></div>
  <h2>Odbrana koja radi protiv većine: različitost</h2>
  <p>Većinu rizika iz tabele smanjuje ista stvar: imovina raspoređena na delove koji se ne kreću zajedno. Kada jedan deo pada, drugi stoji ili raste. Ali ni to nije garancija. U 2022. su, uz nagli rast inflacije i kamata, i akcije i obveznice imale lošu godinu istovremeno. Različitost smanjuje rizik, ne briše ga.</p>
  <h2>Najveći rizik nije na listi</h2>
  <p>Najviše novca ljudi izgube ponašanjem: prodaju u panici na dnu, pa kupe ponovo kada je sve već poraslo. Zato profil rizika postoji pre izbora proizvoda. Ako ćeš na pad od 25% reagovati prodajom, to nije slabost; to je podatak, i plan mora da ga uzme u obzir.</p>
  <p>Ako ulažeš redovno, pad ima i dobru stranu: isti mesečni iznos tada kupuje više udela, pa se prosečna cena po kojoj si kupovao spušta. To radi samo ako imaš rezervu i ne moraš da prodaješ.</p>
  <div class="box">Proveri svoj profil u kalkulatoru <a href="alat-profil.html">Profil rizika</a>.</div>
  ${fromCourse}`, D11);

pages['clanak-vrste-imovine.html'] = article('Štednja, obveznice, nekretnine, zlato, akcije, kripto: pošteno poređenje', 'Ulaganje', '8 min', `
  <p>Ne postoji najbolja imovina. Svaka vrsta ima posao za koji je dobra i posao za koji nije. Ova tabela je moja procena za ulagača iz Srbije, a ne rang lista.</p>
  <div class="scroll"><table>
    <thead><tr><th>Vrsta</th><th>Rizik</th><th>Do novca</th><th>Ulaz i troškovi</th><th>Za šta služi</th></tr></thead>
    <tbody>
      <tr><td>Štednja i oročenje</td><td>Nizak</td><td>Odmah do par meseci</td><td>Jednostavno, bez naknada</td><td>Rezerva i kratki ciljevi</td></tr>
      <tr><td>Novčani fondovi</td><td>Nizak</td><td>Par dana</td><td>Niske naknade</td><td>Rezerva koja donosi kamatu</td></tr>
      <tr><td>Državne obveznice</td><td>Nizak do srednji</td><td>Dani do nedelje</td><td>Preko banke ili brokera</td><td>Stabilan prihod, balans</td></tr>
      <tr><td>Nekretnine</td><td>Srednji, sve na jednom mestu</td><td>Meseci</td><td>Velik ulog, notar, porezi, održavanje</td><td>Stanovanje, renta, dug rok</td></tr>
      <tr><td>Zlato</td><td>Srednji</td><td>Dani</td><td>Razlika kupovne i prodajne cene, čuvanje</td><td>Osigurač u krizi, bez prihoda</td></tr>
      <tr><td>Fondovi i ETF</td><td>Zavisi od sastava</td><td>Dani</td><td>Od vrlo niskih do visokih naknada</td><td>Jezgro dugoročnog ulaganja</td></tr>
      <tr><td>Pojedinačne akcije</td><td>Visok</td><td>Dani</td><td>Provizija brokera, mnogo vremena</td><td>Manji deo, uz znanje</td></tr>
      <tr><td>Kriptovalute</td><td>Vrlo visok</td><td>Dani, uz rizik platforme</td><td>Naknade menjačnica, nejasna pravila</td><td>Spekulativni deo</td></tr>
    </tbody>
  </table></div>
  <h2>Nekretnine: najomiljenije, retko poređene</h2>
  <p>Stan je opipljiv i dugoročno prati inflaciju, zato ga ljudi u Srbiji vole. Ali traži velik ulog, prodaja traje mesecima, a renta se smanjuje za poreze, održavanje i prazne mesece. Kada je stan 80% nečije imovine, to je jedna velika opklada na jedan grad i jednu zgradu.</p>
  <h2>Obveznice ukratko</h2>
  <p>Obveznica je pozajmica državi ili firmi. Primer: obveznica od 1.000 EUR sa kuponom od 5% donosi 50 EUR godišnje, a na dan dospeća vraća 1.000 EUR. Ako kamate na tržištu porastu na 6%, nove obveznice donose 60 EUR, pa cena tvoje stare pada dok njen prinos ne postane jednako privlačan. Zato obveznice nisu bez rizika iako su mirnije od akcija.</p>
  <h2>Kripto: iskreno</h2>
  <p>Može mnogo da donese i mnogo da odnese, a pravila i platforme su mlađi od svega ostalog u tabeli. Ako ga držiš, neka to bude iznos koji možeš mirno da izgubiš. Na kursu je kao gornja granica pomenuto do 5% imovine, i to mi zvuči razumno kao plafon, ne kao preporuka.</p>
  <h2>Pojedinačne akcije</h2>
  <p>Biranje akcija je posao: bilansi, dug firme, konkurentska prednost i stalno praćenje. Za većinu ljudi jezgro je širok, jeftin fond, a pojedinačne akcije su manji deo za one koje to zanima. Ako te zanima, literatura je na strani <a href="edukacija.html#literatura">Edukacija</a>.</p>
  <p class="small mute">Depoziti fizičkih lica u bankama u Srbiji osigurani su do 50.000 EUR po banci, preko Agencije za osiguranje depozita.</p>
  ${fromCourse}`, D11);

pages['clanak-etf-porezi.html'] = article('ETF i porezi u Srbiji: šta da znaš pre prvog naloga', 'Ulaganje', '8 min', `
  <p>ETF je fond kojim se trguje na berzi kao akcijom. Jednim nalogom kupuješ mali deo stotina ili hiljada firmi. Većina prati indeks, na primer 500 najvećih američkih firmi ili svetsko tržište, pa su naknade niske. Pre prvog naloga vredi znati pet stvari.</p>
  <h2>1. Akumulirajući ili distribuirajući</h2>
  <p>Akumulirajući fond dividende sam ponovo ulaže; distribuirajući ih isplaćuje tebi. Za dugoročno ulaganje akumulirajući je obično jednostavniji: nema isplata koje treba prijaviti, a složena kamata radi bez tvog učešća.</p>
  <h2>2. Godišnja naknada (TER)</h2>
  <p>Procenat koji fond uzima svake godine, nevidljivo, iz vrednosti. Razlika između 0,2% i 2% na 20 godina je velika; proveri je u <a href="alat-naknade.html">kalkulatoru naknada</a>.</p>
  <h2>3. Domicil: zašto Irska</h2>
  <p>Investitor iz Srbije koji drži fond registrovan u SAD plaća 30% američkog poreza na dividende, jer SAD i Srbija nemaju ugovor o izbegavanju dvostrukog oporezivanja. Fond registrovan u Irskoj na američke dividende plaća 15%. Uz to, američka imovina stranaca iznad 60.000 dolara može da podlegne američkom porezu na nasleđe. Zato ulagači iz Evrope uglavnom biraju fondove sa irskim domicilom. Prepoznaješ ih po oznaci <b>IE</b> na početku ISIN koda.</p>
  <h2>4. Tržišni i limitirani nalog</h2>
  <p>Na berzi uvek postoje dve cene: najviša po kojoj neko kupuje i najniža po kojoj neko prodaje. Ako je prodajna 100,10, a kupovna 99,80, tržišni nalog za kupovinu odmah plaća 100,10. Ako po toj ceni nema dovoljno komada, ostatak se kupuje po sledećoj, višoj ceni. Limitirani nalog na 100,00 čeka da neko pristane na tvoju cenu, a možda se i ne izvrši. Za fondove sa malim prometom limitirani nalog je sigurniji izbor.</p>
  <h2>5. Porezi u Srbiji</h2>
  <p><b>Kapitalna dobit:</b> 15% na razliku između prodajne i kupovne cene. Prijava se podnosi na obrascu PPDG-3R, u roku od 30 dana od isteka polugodišta u kome si prodao (<a href="${SRC.kpmgPolugodiste}">KPMG</a>, <a href="${SRC.porezNovosti}">Novosti</a>).</p>
  <p><b>Posle 10 godina:</b> ako hartiju držiš neprekidno najmanje deset godina, kapitalna dobit se ne oporezuje (<a href="${SRC.porezBiznis}">Biznis.rs</a>). To je dodatni razlog da dugoročno ulaganje zaista bude dugoročno.</p>
  <p><b>Dividende iz inostranstva:</b> stopa u Srbiji je 15%. Ako je u inostranstvu već plaćeno 15% ili više i imaš potvrdu, Srbija priznaje poreski kredit i dodatni porez se ne plaća (<a href="${SRC.porezNovosti}">Novosti</a>). Prijavu i rokove proveri sa knjigovođom; greške ovde koštaju kazne.</p>
  <div class="box"><b>Iskreno o mom interesu:</b> kupovinu ETF-a preko stranog brokera ne nudim i od nje ne zarađujem. Pišem o njoj jer je za mnoge ljude to dobar izbor, a za druge je bolji domaći fond ili polisa. Poređenje je u tekstu <a href="clanak-naknade.html">ETF, domaći fond ili polisa</a>.</div>
  ${fromCourse}`, D11);

pages['clanak-25-puta.html'] = article('Pravilo 25 puta: koliko je dovoljno za finansijsku slobodu', 'Penzija', '5 min', `
  <p>Finansijska sloboda ima jednostavnu definiciju: imovina od koje možeš da živiš bez obaveznog rada. Najpoznatija gruba računica kaže da ti treba <b>25 puta više od godišnjih troškova</b>.</p>
  <h2>Odakle dolazi</h2>
  <p>Pravilo potiče iz američkih istraživanja iz devedesetih, najpoznatije je ono Vilijama Bengena iz 1994. Na istorijskim podacima za mešavinu američkih akcija i obveznica, povlačenje 4% početne vrednosti godišnje, uvećano za inflaciju, izdržalo je 30 godina u skoro svim periodima. Kada je 4% dovoljno, kapital je 25 puta godišnji trošak.</p>
  <h2>Gde ne važi bez korekcije</h2>
  <p><b>Naknade i porezi.</b> Istraživanja ne računaju naknade fondova i savetnika. Ako tvoje ulaganje košta 1 do 2% godišnje, za isti mir ti treba više.</p>
  <p><b>Duži period.</b> Ako se povlačiš sa 45, novac treba da traje 40 i više godina, ne 30.</p>
  <p><b>Jedna zemlja, jedna istorija.</b> Američko tržište je bilo jedno od najuspešnijih. Oprezniji plan računa sa 28 do 33 puta godišnjih troškova, odnosno povlačenjem od 3 do 3,5%.</p>
  <h2>Računaj samo razliku</h2>
  <p>Ne moraš da pokriješ sve troškove. Ako očekuješ državnu penziju, rentu ili drugi prihod, kapital gradiš samo za razliku.</p>
  <div class="mini" id="mini-25">
    <div class="grid2">${f('m-exp', 'Mesečni troškovi u penziji', 1200, 'EUR', 'step="50"')}${f('m-pen', 'Penzija i drugi sigurni prihodi', 500, 'EUR', 'step="50"')}</div>
    <div class="mini-out"><div><span class="mute small">25 puta, povlačenje 4%</span><b id="m-25"></b></div><div><span class="mute small">30 puta, povlačenje 3,3%</span><b id="m-30"></b></div></div>
    <p class="small mute" id="m-sum" style="margin:10px 0 0"></p>
  </div>
  <p>Koliko to znači mesečno do penzije, izračunaj u <a href="alat-penzija.html">kalkulatoru za penziju</a>.</p>
  ${fromCourse}`, D11);

/* ================= O MENI ================= */
pages['o-meni.html'] = {
  title: 'O meni',
  search: 'Stranica o autoru finansijske platforme: iskustvo, finansijska edukacija, saradnja sa WVP-om i šta radi do dobijanja licence Narodne banke Srbije.',
  body: `<section class="band"><div class="wrap two">
  <div>
    <h1>O meni</h1>
    <p>Ja sam David. Petnaest godina pravim softver, većinu tog vremena kao samostalac. Naučio sam na svojoj koži ono što mnogi shvate kasno: visok prihod nije isto što i sigurnost. Zato sam ozbiljno učio finansije, završio kurs kod Radeta Rakočevića i počeo da radim u WVP-u.</p>
    <p>Iz IT-a sam doneo naviku koja dobro radi i u finansijama: prvo dijagnoza, pa rešenje. Nijedan dobar inženjer ne menja sistem pre nego što razume gde puca.</p>
    <h2>Šta radim, a šta ne</h2>
    <p>Sadržaj na ovom sajtu je edukativan i važi za svakoga. Ličnu analizu i ponudu radimo na razgovoru, uz licenciranog savetnika WVP-a, dok ne položim ispit za ovlašćenog zastupnika kod Narodne banke Srbije.</p>
  </div>
  <aside class="facts">
    <div class="photo" style="width:160px;margin-bottom:18px">${PHOTO}<span>Mesto za fotografiju</span></div>
    <dl>
      <dt>Osnovna struka</dt><dd>Senior frontend developer, 15+ godina</dd>
      <dt>Finansijska edukacija</dt><dd>Kurs investiranja kod Radeta Rakočevića (Senzal Capital); WVP obuka</dd>
      <dt>Licenca NBS</dt><dd>U pripremi, ispit planiran za maj 2027</dd>
      <dt>Saradnja</dt><dd>WVP: osiguranje i investicioni fondovi</dd>
      <dt>Grad</dt><dd>Novi Sad, uživo i online</dd>
    </dl>
  </aside>
</div></section>`
};

/* ================= ZAŠTITA PODATAKA ================= */
pages['zastita-podataka.html'] = {
  title: 'Zaštita podataka',
  search: 'Obaveštenje o obradi podataka o ličnosti: šta ostaje samo u pretraživaču (provera, kalkulatori, plan), šta se obrađuje kroz forme (plan na mejl, zakazivanje razgovora), pravni osnov, rok čuvanja, prava i pritužba Povereniku.',
  body: `<section class="band"><article class="article">
  <h1>Zaštita podataka</h1>
  <div class="meta">Važi od 11. decembra 2026.</div>
  <p>Ovde piše koje podatke koristim, zašto i kako ih brišeš. Kratko: provera, kalkulatori i tvoj plan ne napuštaju tvoj uređaj. Podatke dobijam samo kada mi ih sam pošalješ kroz formu.</p>
  <h2>Ko obrađuje podatke</h2>
  <p>David, Novi Sad, kontakt: kontakt@finansijskikod.rs.</p>
  <h2>Šta ostaje samo kod tebe</h2>
  <p>Odgovori iz provere, brojke iz kalkulatora, preseci neto vrednosti i tvoj plan čuvaju se samo u pretraživaču na tvom uređaju (localStorage). Ne šalju se na server i ne vidim ih. Brišeš ih jednim klikom na strani <a href="plan.html">Moj plan</a> ili brisanjem podataka sajta u pretraživaču. Sajt ne koristi kolačiće za praćenje ni oglase.</p>
  <h2>Šta mi šalješ kroz forme</h2>
  <div class="scroll"><table>
    <thead><tr><th>Forma</th><th>Podaci</th><th>Svrha</th><th>Koliko čuvam</th></tr></thead>
    <tbody>
      <tr><td>Pošalji plan sebi</td><td>Email, tvoj plan</td><td>Slanje plana; mesečni tekst samo ako to posebno označiš</td><td>Dok ne povučeš pristanak, najduže 2 godine od poslednjeg kontakta</td></tr>
      <tr><td>Zakaži razgovor</td><td>Ime, email, telefon, poruka, plan ako ga priložiš</td><td>Dogovor termina i priprema razgovora; prosleđivanje licenciranom savetniku WVP-a</td><td>Dok ne povučeš pristanak, najduže 2 godine od poslednjeg kontakta</td></tr>
    </tbody>
  </table></div>
  <p>Pravni osnov je tvoj pristanak. Podatke ne prodajem i ne ustupam nikome osim licenciranom savetniku WVP-a, i to samo uz pristanak iz forme za razgovor.</p>
  <h2>Tvoja prava</h2>
  <p>Imaš pravo da tražiš uvid u svoje podatke, ispravku, brisanje, ograničenje obrade i prenos podataka, kao i da povučeš pristanak u svakom trenutku, bez posledica. Dovoljan je mejl na kontakt@finansijskikod.rs; odgovaram u roku od 30 dana. Ako smatraš da su prava povređena, možeš da podneseš pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti (<a href="https://www.poverenik.rs">poverenik.rs</a>).</p>
</article></section>`
};

/* ================= KONTAKT ================= */
pages['kontakt.html'] = {
  title: 'Zakaži razgovor',
  search: 'Forma za zakazivanje besplatnog finansijskog pregleda od 45 minuta, uživo u Novom Sadu ili online, sa opisom kako razgovor izgleda u četiri koraka i saglasnošću za obradu podataka.',
  body: `<section class="band"><div class="wrap two">
  <div>
    <h1>Zakaži besplatan finansijski pregled</h1>
    <p class="mute">45 minuta, uživo u Novom Sadu ili online. Nema obaveze kupovine i ništa se ne potpisuje na prvom razgovoru.</p>
    <form class="form" data-proto="Slanje još nije povezano, pa zahtev nije poslat. Piši direktno na kontakt@finansijskikod.rs." novalidate>
      <div class="field"><label for="c-name">Ime</label><input id="c-name" autocomplete="name" data-req></div>
      <div class="field"><label for="c-mail">Email</label><input id="c-mail" type="email" autocomplete="email"></div>
      <div class="field"><label for="c-tel">Telefon, nije obavezno</label><input id="c-tel" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="c-st">Šta te najbolje opisuje</label><select id="c-st"><option>Zaposlen sam</option><option>Paušalac ili preduzetnik</option><option>Roditelj</option><option>Bliži mi se penzija</option><option>Drugo</option></select></div>
      <div class="field"><label for="c-msg">Šta te najviše brine kod novca?</label><textarea id="c-msg"></textarea></div>
      <label class="checkline" id="c-plan" hidden><input type="checkbox" checked><span>Priloži moj plan iz ovog pretraživača, da razgovor počne od mojih brojki.</span></label>
      <label class="checkline"><input type="checkbox" id="c-ok" required><span>Saglasan sam da autor sajta obrađuje moje podatke i prosledi ih licenciranom savetniku WVP-a radi zakazivanja razgovora. Pristanak mogu da povučem u svakom trenutku. <a href="zastita-podataka.html">Kako se čuvaju podaci</a>.</span></label>
      <div><button class="btn" type="submit">Pošalji zahtev</button></div>
      <div class="out-msg" aria-live="polite"></div>
    </form>
  </div>
  <div class="facts">
    <h2>Kako izgleda razgovor</h2>
    <ol class="steps">
      <li><div><h3>Slika današnjeg stanja</h3><p class="mute">Prihodi, troškovi, rezerva, dugovi, postojeća osiguranja i štednja.</p></div></li>
      <li><div><h3>Redosled koraka</h3><p class="mute">Gde si na putu od 7 koraka i šta je sledeće. Često je to nešto što ne košta ništa.</p></div></li>
      <li><div><h3>Opcije sa troškovima</h3><p class="mute">Ako ti treba proizvod, vidiš opcije sa svim naknadama i šta se dešava ako prekineš.</p></div></li>
      <li><div><h3>Vreme za odluku</h3><p class="mute">Odluku donosiš kod kuće, kada tebi odgovara.</p></div></li>
    </ol>
  </div>
</div></section>`
};

const ORDER = ['rezerva', 'dugovi', 'inflacija', 'bolovanje', 'rizici', 'vrste', 'porezi', 'naknade', 'dovoljno'];
for (const k of ORDER) {
  const f = ARTS[k][0], pg = pages[f]; if (!pg) continue;
  const i = ORDER.indexOf(k), rel = [ORDER[(i + 1) % ORDER.length], ORDER[(i + 2) % ORDER.length]];
  pg.body = pg.body.replace('<!--related-->', `<section class="band paper"><div class="wrap"><h2>Sledeće za čitanje</h2><div class="relw">${artList(rel)}</div></div></section>`);
}
for (const [file, p] of Object.entries(pages)) writeFileSync(new URL(file, import.meta.url), layout({ file, ...p }));
console.log('Generisano:', Object.keys(pages).join(', '));
