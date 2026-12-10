// Generiše statičke HTML stranice iz zajedničkog layout-a.  Pokretanje: node build.mjs
import { writeFileSync } from 'node:fs';

const SRC = {
  bolovanje: 'https://biznis.rs/vesti/srbija/kako-preduzetnik-moze-da-otvori-bolovanje/',
  inflacija: 'https://biznis.rs/vesti/medjugodisnja-inflacija-u-srbiji-u-oktobru-povecana-na-44-odsto-mesecna-08-odsto/',
  rade: 'https://biznis.kurir.rs/novcanik/4376366/ne-radite-nista-a-novac-svakodnevno-kaplje-da-moguce-je-ovakav-nacin-zarade-praktikuje-cak-61-odsto-amerikanaca',
  fin101: 'https://finansije101.rs/blog'
};

const NAV = [['index.html', 'Početna'], ['provera.html', 'Provera'], ['alati.html', 'Alati'], ['edukacija.html', 'Edukacija'], ['o-meni.html', 'O meni']];

const ICON = {
  zaposlen: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="13" width="28" height="20" rx="4" fill="#8fd3ff"/><path d="M15 13v-3a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3" stroke="#0a2540" stroke-width="2.4" fill="none"/><rect x="6" y="20" width="28" height="3" fill="#0a2540" opacity=".25"/></svg>',
  pausalac: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="8" width="30" height="20" rx="3" fill="#8fd3ff"/><path d="M14 15l-4 3 4 3M26 15l4 3-4 3M22 13l-4 10" stroke="#0a2540" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="30" width="16" height="3" rx="1.5" fill="#0a2540"/></svg>',
  roditelj: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="14" cy="11" r="5" fill="#0a2540"/><path d="M5 34c0-7 4-12 9-12s9 5 9 12z" fill="#8fd3ff"/><circle cx="28" cy="18" r="4" fill="#0a2540"/><path d="M21 34c0-5 3-9 7-9s7 4 7 9z" fill="#8fd3ff" opacity=".7"/></svg>',
  penzija: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="#8fd3ff"/><path d="M20 11v9l6 4" stroke="#0a2540" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>'
};

const layout = ({ file, title, search, body }) => `<!DOCTYPE html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="${search}">
<meta name="description" content="${search}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
<div class="proto">Prototip platforme. Radni naziv „Finansijski kod“; brojke u primerima menjaš sam.</div>
<header class="top"><div class="wrap">
  <a class="logo" href="index.html" aria-label="Finansijski kod, početna"><svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#8fd3ff"/><path d="M8 20 L13 14 L17 17 L23 9" stroke="#0a2540" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23" cy="9" r="2.4" fill="#0a2540"/></svg>Finansijski kod</a>
  <nav class="main" aria-label="Glavna navigacija">${NAV.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<a class="cta" href="kontakt.html"${file === 'kontakt.html' ? ' aria-current="page"' : ''}>Zakaži razgovor</a></nav>
</div></header>
<main>
${body}
</main>
<footer class="band"><div class="wrap">
  <div><b>Finansijski kod</b><p style="margin-top:8px">Sadržaj je edukativan i opšti. Ne predstavlja investicioni savet niti ponudu osiguranja. Alati koriste pretpostavke koje unosiš sam i ne garantuju rezultat; vrednost ulaganja može da padne. Autor je saradnik WVP-a; <a href="o-meni.html">kako zarađujem</a>.</p></div>
  <div><b>Za koga</b><p style="margin-top:8px"><a href="za-zaposlene.html">Zaposleni</a><br><a href="za-pausalce.html">Paušalci i preduzetnici</a><br><a href="za-roditelje.html">Roditelji</a><br><a href="pred-penziju.html">Pred penziju</a></p></div>
  <div><b>Kontakt</b><p style="margin-top:8px">Novi Sad, uživo i online<br>kontakt@finansijskikod.rs<br><a href="kontakt.html">Zakaži razgovor</a></p><p class="small">Adresa i domen su primer za prototip.</p></div>
</div></footer>
<script src="assets/app.js"></script>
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
  rezerva: ['clanak-rezerva.html', 'Osnove', 'Rezerva nije štednja. Rezerva je kiseonik.', 'Koliko, gde i zašto je rezerva prvi korak koji ne košta ništa osim discipline.', '4 min']
};
const artCards = keys => `<div class="arts">${keys.map(k => { const a = ARTS[k]; return `<a class="art" href="${a[0]}"><span class="tag">${a[1]}</span><h3>${a[2]}</h3><p>${a[3]}</p><span class="meta">10. decembar 2026 · ${a[4]}</span></a>`; }).join('')}</div>`;

const sampleReport = `<div class="report" aria-label="Primer finansijskog pregleda">
  <div class="rh"><b>Finansijski pregled</b><span class="tally">4 prolaze · 2 upozorenja · 1 za rešavanje</span></div>
  ${[['ok', 'Znam gde ide novac', 'Pregled troškova postoji'], ['ok', 'Startna rezerva', 'Jedan mesec troškova odvojen'], ['ok', 'Bez skupih dugova', 'Nema minusa ni kartica'], ['warn', 'Puna rezerva', '2,4 od 6 meseci troškova'], ['bad', 'Zaštićen prihod i porodica', 'Nema pokrića ako ne može da radi'], ['warn', 'Odvajam za penziju', '5% prihoda, cilj 10 do 15%'], ['ok', 'Ulažem za ostale ciljeve', 'Mesečno ulaganje u fond']].map(([s, b, t]) => `<div class="chk"><div class="s ${s}">${s === 'ok' ? '✓' : s === 'warn' ? '!' : '✕'}</div><div><b>${b}</b><span>${t}</span></div></div>`).join('')}
  <div class="next"><b>Sledeći korak: zaštita prihoda.</b> Ulaganje postoji, ali jedan prekid u radu bi ga istopio. Redosled je pogrešan, ne proizvod.</div>
</div>
<p class="sample">Primer izveštaja za izmišljen profil. Tvoj nastaje posle provere.</p>`;

pages['index.html'] = {
  title: 'Finansijski kod',
  search: 'Edukativna platforma o ličnim finansijama u Srbiji sa besplatnim alatima, proverom finansijskog redosleda u 7 koraka i člancima. Za zaposlene, paušalce i preduzetnike, roditelje i one pred penziju. Tamnoplavi i beli dizajn sa primerom finansijskog izveštaja.',
  body: `<section class="band dark"><div class="wrap hero">
  <div>
    <div class="kicker">Finansijsko planiranje, pošteno i sa brojevima</div>
    <h1>Tvoj novac, posložen pravim redom.</h1>
    <p class="lead" style="color:#cfe0f0">Besplatni alati i edukacija pokazuju gde si danas i koji je tvoj sledeći korak. Kada ti zatreba, plan pravimo zajedno, sa svim troškovima na stolu.</p>
    <div class="actions"><a class="btn" href="provera.html">Pokreni proveru, 2 minuta</a><a class="btn ghost" href="alati.html">Pogledaj alate</a></div>
    <ul class="trust"><li>Bez prodaje na prvom razgovoru</li><li>Svaka naknada na stolu</li><li>Tvoji odgovori ostaju kod tebe</li></ul>
  </div>
  <div>${sampleReport}</div>
</div></section>

<section class="band"><div class="wrap">
  <h2>Šta te najbolje opisuje?</h2>
  <p class="mute">Put od 7 koraka je isti za sve. Menja se naglasak: šta je hitno, šta može da sačeka i koliki rizik ima smisla.</p>
  <div class="segs">${SEGCARDS.map(([h, k, t, d]) => `<a class="seg-card" href="${h}">${ICON[k]}<h3>${t}</h3><p>${d}</p><span class="go">Pogledaj plan →</span></a>`).join('')}</div>
</div></section>

<section class="band tint"><div class="wrap runway">
  <div>
    <h2>Koliko dugo možeš bez prihoda?</h2>
    <p class="mute">Dva broja, jedan odgovor. Ovo je prvo pitanje svakog dobrog plana.</p>
    <div class="grid2" style="margin-top:16px">
      <div class="field"><label for="rw-exp">Mesečni troškovi života</label><div class="unit"><input id="rw-exp" type="number" inputmode="numeric" min="0" step="5000" value="150000"><span>RSD</span></div></div>
      <div class="field"><label for="rw-sav">Ušteđevina dostupna odmah</label><div class="unit"><input id="rw-sav" type="number" inputmode="numeric" min="0" step="10000" value="350000"><span>RSD</span></div></div>
    </div>
    <p class="note">Za paušalce postoji <a href="alati.html#bez-prihoda">napredna verzija</a> sa naknadom od RFZO i doprinosima.</p>
  </div>
  <div class="out" style="background:var(--bg)" aria-live="polite">
    <div class="mute small">Tvoja rezerva traje</div>
    <div class="big" id="rw-out">0</div>
    <div class="cells" id="rw-cells"></div>
    <div class="cells-l"><span>1. mesec</span><span>6.</span><span>12. mesec</span></div>
    <p style="margin:14px 0 0" id="rw-txt"></p>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <h2>Redosled je važniji od proizvoda</h2>
  <p class="mute">Najčešća finansijska greška nije loš izbor fonda, nego pogrešan redosled: ulaganje pre rezerve, štednja pre zaštite prihoda.</p>
  <div class="route" data-route=""></div>
  <div class="actions"><a class="btn solid" href="provera.html">Proveri gde si na putu</a></div>
</div></section>

<section class="band tint"><div class="wrap person">
  <div class="avatar" aria-hidden="true">D</div>
  <div>
    <h2>Ko stoji iza ovoga</h2>
    <p>Ja sam David. Petnaest godina pravim softver i radim kao samostalac. Na svojoj koži sam naučio da visok prihod nije isto što i sigurnost, pa sam ozbiljno učio finansije, između ostalog na kursu Radeta Rakočevića.</p>
    <p>Danas pomažem ljudima da im finansije rade kao dobro napravljen sistem: jasno, sa rezervom i bez skrivenih troškova.</p>
    <a href="o-meni.html">Više o meni →</a>
  </div>
  <div class="money">
    <h3>Kako zarađujem</h3>
    <p>Saradnik sam WVP-a. Kada izabereš proizvod koji WVP nudi, provizija dolazi od osiguravajuće kuće ili društva za upravljanje fondom.</p>
    <p>Za razgovor ne plaćaš ništa. Pišem ovo ovde, a ne u sitnim slovima, jer poverenje počinje od toga.</p>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <h2>Za čitanje uz kafu</h2>
  ${artCards(['bolovanje', 'naknade', 'rezerva'])}
  <p style="margin-top:18px"><a href="edukacija.html">Sva edukacija →</a></p>
</div></section>

<section class="band dark"><div class="wrap magnet">
  <div>
    <h2>12 stvari koje treba da proveriš pre nego što bilo šta potpišeš</h2>
    <p class="mute">Kratka lista za svaki finansijski proizvod: osiguranje, fond ili kredit. Pošaljem je na mejl, uz jedan koristan tekst mesečno. Bez spama, odjava jednim klikom.</p>
    <form class="inline" data-proto="Ovo je prototip: lista nije poslata. U pravoj verziji stiže na mejl za minut." novalidate>
      <div class="field"><label for="m-mail">Email</label><input id="m-mail" type="email" autocomplete="email"></div>
      <div style="align-self:end"><button class="btn" type="submit">Pošalji mi listu</button></div>
      <div class="out-msg" style="flex-basis:100%" aria-live="polite"></div>
    </form>
  </div>
  <ul class="checklist">
    <li>Koliko iznose sve naknade, ulazne, godišnje i izlazne?</li>
    <li>Šta se dešava ako prekinem posle 1, 3 ili 5 godina?</li>
    <li>Šta tačno nije pokriveno osiguranjem?</li>
    <li>Ko snosi rizik ulaganja, ja ili kompanija?</li>
    <li>Kako i kada mogu da dođem do svog novca?</li>
  </ul>
</div></section>

<section class="band"><div class="wrap" style="text-align:center">
  <h2>Kada poželiš, razgovaramo</h2>
  <p class="mute" style="margin:0 auto 18px">45 minuta, uživo u Novom Sadu ili online. Na prvom razgovoru se ništa ne potpisuje.</p>
  <a class="btn solid" href="kontakt.html">Zakaži besplatan pregled</a>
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
  </div>
  <aside class="sticky">
    <div class="report" aria-live="polite">
      <div class="rh"><b>Tvoj finansijski pregled</b><span class="tally" id="rep-tally"></span></div>
      <div id="rep-list"></div>
      <div class="next" id="rep-next"></div>
    </div>
    <div class="actions"><a class="btn solid" href="kontakt.html">Prođimo pregled zajedno</a><button class="btn ghost" type="button" id="rep-copy">Kopiraj</button><button class="btn ghost" type="button" id="rep-reset">Počni ispočetka</button></div>
    <p class="small mute" id="rep-msg"></p>
  </aside>
</div></section>`
};

/* ================= ALATI ================= */
const f = (id, label, val, unit, attrs = '') => `<div class="field"><label for="${id}">${label}</label>${unit ? `<div class="unit"><input id="${id}" type="number" inputmode="decimal" min="0" value="${val}" ${attrs}><span>${unit}</span></div>` : `<input id="${id}" type="number" inputmode="numeric" min="0" value="${val}" ${attrs}>`}</div>`;
pages['alati.html'] = {
  title: 'Finansijski alati',
  search: 'Pet besplatnih finansijskih kalkulatora: koliko dugo možeš bez prihoda uz RFZO naknadu, kolika ti rezerva treba, koliko košta odlaganje ulaganja, koliko naknade umanjuju ulaganje i koliko odvajati za penziju.',
  body: `<section class="band"><div class="wrap">
  <h1>Alati</h1>
  <p class="mute">Svaki alat pokazuje računicu, ne preporuku proizvoda. Pretpostavke su ispisane i menjaš ih sam.</p>
  <nav class="tabs" id="tool-tabs" aria-label="Alati"><a href="#bez-prihoda">Bez prihoda</a><a href="#rezerva">Rezerva</a><a href="#cekanje">Trošak čekanja</a><a href="#naknade">Naknade</a><a href="#penzija">Penzija</a></nav>

  <div class="tool" id="tool-bez-prihoda">
    <div>
      <h2>Koliko dugo možeš bez prihoda</h2>
      <p class="mute">Za preduzetnike i paušalce: prvih 30 dana bolovanja su na tvoj teret, a doprinosi se i dalje plaćaju (<a href="${SRC.bolovanje}">Biznis.rs</a>). Od 31. dana stiže naknada od RFZO.</p>
      <div class="grid2">${f('g-exp', 'Mesečni troškovi života', 180000, 'RSD', 'step="5000"')}${f('g-con', 'Doprinosi i obaveze dok ne radiš', 25000, 'RSD', 'step="1000"')}${f('g-res', 'Ušteđevina dostupna odmah', 400000, 'RSD', 'step="10000"')}${f('g-st', 'Naknada RFZO od 31. dana, bruto', 60000, 'RSD', 'step="5000"')}
        <div class="field"><label for="g-m">Koliko meseci ne radiš</label><select id="g-m"><option>3</option><option selected>6</option><option>9</option><option>12</option></select></div>${f('g-ins', 'Mesečna isplata iz pokrića prihoda', 0, 'RSD', 'step="5000"')}</div>
      <p class="note">Kod bolesti ili povrede van rada naknada je po pravilu 65% osnova, a osnov je prosek iz prethodnih 12 meseci (<a href="https://www.novosti.rs/ekonomija/vesti/1639522/plata-bolovanje-odlazak-bolovanje-znaci-automatski-zaposleni-primiti-punu-platu">Novosti</a>). Kod preduzetnika je to osnovica na koju plaća doprinose, ne stvarni prihod, a doprinosi za zdravstveno se plaćaju i iz naknade. Tačan iznos potvrdi sa knjigovođom; ovde unesi procenu.</p>
    </div>
    <div class="out darkout" aria-live="polite">
      <div class="mute small">Manjak novca za izabrani period</div><div class="big" id="g-gap">0</div>
      <div class="kpis"><div><span class="mute small">Rezerva traje</span><b id="g-last"></b></div><div><span class="mute small">Ukupno treba</span><b id="g-need"></b></div><div><span class="mute small">Od RFZO i pokrića</span><b id="g-state"></b></div></div>
      <div class="months" id="g-bars"></div><div class="mlab" id="g-lab"></div>
      <div class="key"><span><i style="background:#cfeeff"></i>RFZO i pokriće</span><span><i style="background:var(--sky)"></i>Tvoja rezerva</span><span><i style="background:var(--pink)"></i>Manjak</span></div>
      <p style="margin:14px 0 0" id="g-txt"></p>
    </div>
  </div>

  <div class="tool" id="tool-rezerva" hidden>
    <div>
      <h2>Kolika ti rezerva treba</h2>
      <p class="mute">Računaj troškove, ne prihode. Što je prihod nestabilniji, to je cilj duži.</p>
      <div class="grid2">${f('r-exp', 'Mesečni troškovi', 150000, 'RSD', 'step="5000"')}${f('r-have', 'Imaš sada', 350000, 'RSD', 'step="10000"')}
        <div class="field"><label for="r-vol">Koliko je stabilan prihod</label><select id="r-vol"><option value="3">Stalna plata</option><option value="6" selected>Više klijenata ili porodica</option><option value="9">Jedan klijent ili sezonski posao</option></select></div>${f('r-save', 'Mesečno možeš da odvojiš', 30000, 'RSD', 'step="5000"')}</div>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Cilj rezerve</div><div class="big" id="r-target">0</div>
      <div class="rows"><div class="row"><span>Popunjeno</span><div class="bar"><i id="r-bar"></i></div><b id="r-pct">0%</b></div></div>
      <p style="margin:14px 0 0" id="r-text"></p><div class="sum" id="r-sum"></div>
    </div>
  </div>

  <div class="tool" id="tool-cekanje" hidden>
    <div>
      <h2>Koliko košta čekanje</h2>
      <p class="mute">Isti mesečni iznos, isti prinos, samo kasniji početak.</p>
      <div class="grid2">${f('w-c', 'Mesečno ulaganje', 150, 'EUR', 'step="10"')}${f('w-age', 'Tvoje godine', 32, '', 'min="18" max="64"')}${f('w-d', 'Odlažeš početak', 5, 'god.', 'max="20"')}${f('w-r', 'Realni godišnji prinos, iznad inflacije', 4, '%', 'step="0.5" max="10"')}</div>
      <p class="note">Ulaganje do 65. godine, iznosi u današnjem novcu. Prinos je pretpostavka za računicu, ne obećanje; u pojedinim godinama može biti i negativan. Naknade i porezi nisu uračunati.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Razlika na 65. godini</div><div class="big" id="w-diff">0</div>
      <div class="rows" id="w-rows"></div><div class="sum" id="w-sum"></div>
    </div>
  </div>

  <div class="tool" id="tool-naknade" hidden>
    <div>
      <h2>Koliko te koštaju naknade</h2>
      <p class="mute">Uporedi bilo koje tri opcije po ukupnoj godišnjoj naknadi sa dokumenata proizvoda.</p>
      <div class="grid2">${f('f-c', 'Mesečno ulaganje', 150, 'EUR', 'step="10"')}${f('f-y', 'Period', 20, 'god.', 'max="40"')}${f('f-r', 'Prinos pre naknada', 7, '%', 'step="0.5" max="12"')}${f('f-a', 'Opcija A, godišnja naknada', 0.25, '%', 'step="0.05" max="6"')}${f('f-b', 'Opcija B, godišnja naknada', 1.5, '%', 'step="0.05" max="6"')}${f('f-cc', 'Opcija C, godišnja naknada', 2.5, '%', 'step="0.05" max="6"')}</div>
      <p class="note">Iznosi su nominalni, pre poreza. Ulazne naknade i troškovi pribave kod polisa dodatno smanjuju rezultat u prvim godinama, a porezi se razlikuju po proizvodu; ovaj alat ih ne prikazuje.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Najviša naknada te košta u odnosu na najnižu</div><div class="big" id="f-loss">0</div>
      <div class="rows" id="f-rows"></div>
      <div class="sum">Niska naknada nije jedini kriterijum. Polisa uključuje i osiguranje za slučaj smrti, a fond je likvidniji. Poređenje ima smisla tek kada znaš šta ti od toga zaista treba.</div>
    </div>
  </div>

  <div class="tool" id="tool-penzija" hidden>
    <div>
      <h2>Koliko da odvajaš za penziju</h2>
      <p class="mute">Sve u današnjem novcu: prinos je realan, već umanjen za inflaciju, koja je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS, preko Biznis.rs</a>).</p>
      <div class="grid2">${f('p-w', 'Željeni dodatak penziji mesečno', 500, 'EUR', 'step="50"')}${f('p-n', 'Godina do penzije', 25, '', 'min="1" max="45"')}${f('p-t', 'Koliko godina isplate', 20, '', 'min="5" max="35"')}${f('p-r', 'Realni prinos godišnje', 3, '%', 'step="0.5" max="8"')}</div>
      <p class="note">Državna penzija nije uračunata; ovo je samo dodatak koji gradiš sam. Realni prinos unesi posle naknada: ako proizvod košta 1,5% godišnje, a očekuješ 4,5% iznad inflacije, upiši 3%.</p>
    </div>
    <div class="out" aria-live="polite">
      <div class="mute small">Treba da odvajaš mesečno</div><div class="big" id="p-m">0</div>
      <div class="kpis"><div><span class="mute small">Potreban kapital</span><b id="p-cap"></b></div><div><span class="mute small">Ukupno uplatiš</span><b id="p-paid"></b></div></div>
      <div class="sum" id="p-sum"></div>
    </div>
  </div>
</div></section>`
};

/* ================= SEGMENTI ================= */
const SEGPAGES = {
  'za-pausalce.html': { k: 'pausalac', it: true, kicker: 'Za paušalce, preduzetnike i IT ljude', h1: 'Ti si i firma i zaposleni. Tvoj sistem treba backup.', lead: 'Visok prihod nije isto što i sigurnost. Bez poslodavca niko ti ne plaća prvi mesec bolovanja, ne uplaćuje dodatnu penziju i ne pokriva gubitak klijenta.',
    pri: [['Runway, ne 3 meseca', 'Neredovan prihod traži rezervu od 6 do 9 meseci troškova. Jedan veliki klijent je jedna tačka pucanja.'], ['Prvih 30 dana plaćaš sam', `Bolovanje preduzetnika prvih 30 dana ide na njegov teret, a doprinosi se i dalje plaćaju (<a href="${SRC.bolovanje}">Biznis.rs</a>).`], ['Penzija prati osnovicu', 'Državna penzija zavisi od osnovice za doprinose, ne od stvarnog prihoda. Razliku gradiš sam.']],
    hl: '4,5,6', tool: ['alati.html#bez-prihoda', 'Koliko dugo možeš bez prihoda, sa RFZO naknadom'], arts: ['bolovanje', 'rezerva', 'naknade'] },
  'za-zaposlene.html': { k: 'zaposlen', kicker: 'Za zaposlene', h1: 'Plata stiže redovno. Plan ne stiže sam.', lead: 'Stalna plata daje sigurnost, ali ne pravi rezervu, ne vraća dug i ne gradi penziju umesto tebe. Za to je dovoljan dobar redosled i malo automatizacije.',
    pri: [['Skupi dug prvo', 'Dozvoljeni minus i kartice koštaju više nego što bilo koje razumno ulaganje donosi. Vraćanje je najsigurnija „zarada“.'], ['Rezerva od 3 meseca', 'Sa stalnom platom obično su dovoljna tri meseca troškova, odvojena od tekućeg računa.'], ['Vreme je saveznik', 'Što ranije kreneš, manje mesečno treba za isti cilj. Odlaganje od pet godina ima svoju cenu u evrima.']],
    hl: '2,3,6', tool: ['alati.html#cekanje', 'Koliko košta odlaganje ulaganja'], arts: ['rezerva', 'naknade', 'bolovanje'] },
  'za-roditelje.html': { k: 'roditelj', kicker: 'Za roditelje', h1: 'Plan za porodicu koji ne zavisi od sreće.', lead: 'Deca menjaju troškove, rizike i rokove. Redosled ostaje isti, ali zaštita porodice dolazi ranije, a svaki cilj dobija datum.',
    pri: [['Zaštita porodice', 'Ako prihod jednog roditelja nestane, šta ostaje? To pitanje dolazi odmah posle rezerve, pre ulaganja.'], ['Rezerva od 6 meseci', 'Sa decom su troškovi veći i manje fleksibilni. Šest meseci je razuman cilj.'], ['Cilj sa rokom', 'Štednja za dete ima jasan rok. Kraći rok znači manje rizika, duži ostavlja prostor za rast.']],
    hl: '4,5,7', tool: ['alati.html#cekanje', 'Koliko vredi početi ranije'], arts: ['rezerva', 'naknade', 'bolovanje'] },
  'pred-penziju.html': { k: 'penzija', kicker: 'Za one kojima je penzija bliža', h1: 'Penzija je bliža od početka karijere. Sada je važan red.', lead: 'Kada je horizont kraći, manje je vremena da se gubitak nadoknadi. Plan se pomera sa rasta na čuvanje vrednosti i predvidljiv prihod.',
    pri: [['Koliko ti zaista treba', 'Računaj u današnjem novcu: koliki mesečni dodatak penziji želiš i koliko godina.'], ['Inflacija ne miruje', `Inflacija je u oktobru 2026. bila 4,4% međugodišnje (<a href="${SRC.inflacija}">RZS</a>). Novac koji samo stoji gubi kupovnu moć.`], ['Manje rizika, više reda', 'Kraći horizont znači oprezniji izbor rizika i veću rezervu, da ne prodaješ ulaganje u lošem trenutku.']],
    hl: '4,6', tool: ['alati.html#penzija', 'Koliko da odvajaš za penziju'], arts: ['naknade', 'rezerva', 'bolovanje'] }
};
for (const [file, s] of Object.entries(SEGPAGES)) {
  pages[file] = {
    title: s.kicker.replace('Za ', 'Plan za ').replace('Plan za one kojima je penzija bliža', 'Plan pred penziju'),
    search: `Stranica edukativne finansijske platforme namenjena grupi: ${s.kicker.toLowerCase()}. Tri glavna prioriteta, put od 7 finansijskih koraka sa naglašenim koracima, alat i članci, uz poziv na proveru od 2 minuta.`,
    body: `<section class="band dark"><div class="wrap hero">
  <div>
    <div class="kicker">${s.kicker}</div>
    <h1>${s.h1}</h1>
    <p class="lead" style="color:#cfe0f0">${s.lead}</p>
    <div class="actions"><a class="btn" href="provera.html#${s.k}">Pokreni proveru, 2 minuta</a><a class="btn ghost" href="${s.tool[0]}">${s.tool[1]}</a></div>
  </div>
  <div class="report">
    <div class="rh"><b>Na šta da paziš najviše</b></div>
    ${s.pri.map(([t, d], i) => `<div class="chk"><div class="s ${i === 0 ? 'bad' : 'warn'}">${i + 1}</div><div><b>${t}</b><span>${d}</span></div></div>`).join('')}
  </div>
</div></section>
<section class="band"><div class="wrap">
  <h2>Tvoj put od 7 koraka</h2>
  <p class="mute">Istaknuti koraci su oni na kojima ljudi u tvojoj situaciji najčešće zapnu.</p>
  <div class="route" data-route="${s.hl}"${s.it ? ' data-it="1"' : ''}></div>
  <div class="actions"><a class="btn solid" href="provera.html#${s.k}">Proveri gde si</a></div>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>Za čitanje</h2>
  ${artCards(s.arts)}
</div></section>
<section class="band"><div class="wrap" style="text-align:center">
  <h2>Hajde da to pogledamo za tvoju situaciju</h2>
  <p class="mute" style="margin:0 auto 18px">45 minuta, besplatno, bez potpisivanja na prvom razgovoru.</p>
  <a class="btn solid" href="kontakt.html">Zakaži razgovor</a>
</div></section>`
  };
}

/* ================= EDUKACIJA ================= */
pages['edukacija.html'] = {
  title: 'Finansijska edukacija',
  search: 'Spisak edukativnih članaka o ličnim finansijama: bolovanje preduzetnika, poređenje ETF-a, domaćih fondova i polisa, rezerva. Uz preporučene izvore: Rade Rakočević, NBS, Komisija za hartije od vrednosti i RFZO.',
  body: `<section class="band"><div class="wrap">
  <h1>Edukacija</h1>
  <p class="mute">Tekstovi sa datumom i izvorima. Pišem i o opcijama koje ne nudim, jer bez toga edukacija nije poštena.</p>
  ${artCards(['bolovanje', 'naknade', 'rezerva'])}
  <h2 style="margin-top:48px">Izvori koje preporučujem</h2>
  <p class="mute">Učim od ljudi i institucija koje se ovim bave decenijama.</p>
  <div class="pri" style="grid-template-columns:repeat(2,minmax(0,1fr))">
    <div><b>Rade Rakočević, podkast „Kako investirati na berzama“</b><p>Tridesetak godina na tržištu kapitala. Njegova poenta koju pamtim: novac vremenom gubi vrednost, a u Srbiji na berzi ulaže tek oko 0,1% ljudi, naspram 61% u SAD (<a href="${SRC.rade}">Kurir</a>). Kod njega sam završio kurs.</p></div>
    <div><b>Narodna banka Srbije</b><p>Zvanični podaci o inflaciji i registri ovlašćenih institucija. Pre svakog ulaganja proveri da li firma ima dozvolu. <a href="https://nbs.rs">nbs.rs</a></p></div>
    <div><b>Komisija za hartije od vrednosti</b><p>Registar investicionih fondova i upozorenja o prevarama na društvenim mrežama. <a href="https://www.sec.gov.rs">sec.gov.rs</a></p></div>
    <div><b>Republički fond za zdravstveno osiguranje</b><p>Pravila o bolovanju i naknadama, važna svakom preduzetniku. <a href="https://rfzo.rs">rfzo.rs</a></p></div>
  </div>
</div></section>`
};

const article = (title, tag, mins, html) => ({
  title, search: `Edukativni članak: ${title}. Objavljeno 10. decembra 2026, sa izvorima i napomenom da je sadržaj opšti.`,
  body: `<section class="band"><article class="article">
  <a class="back" href="edukacija.html">← Sva edukacija</a>
  <h1>${title}</h1>
  <div class="meta">10. decembar 2026 · ${tag} · ${mins}</div>
  ${html}
  <p class="small mute" style="margin-top:28px">Tekst je edukativan i opšti; ne zamenjuje savet za tvoju situaciju. Autor je saradnik WVP-a.</p>
  <div class="box"><b>Hoćeš da vidiš gde si?</b> <a href="provera.html">Pokreni proveru od 2 minuta</a> ili <a href="kontakt.html">zakaži razgovor</a>.</div>
</article></section>`
});

pages['clanak-bolovanje.html'] = article('Preduzetnik na bolovanju: ko plaća prvih 30 dana?', 'Zaštita prihoda', '5 min', `
  <p>Zaposleni na bolovanju prvih 30 dana dobija naknadu od poslodavca, a posle toga od RFZO. Preduzetnik je sam sebi poslodavac. Bez obzira na to da li je radnja odjavljena, prvih 30 dana bolovanja su u potpunosti njegov trošak, a doprinose mora da plaća i tokom tog perioda, najmanje na najnižu osnovicu (<a href="${SRC.bolovanje}">Biznis.rs</a>).</p>
  <p>Od 31. dana naknadu isplaćuje RFZO, u bruto iznosu, a doprinosi za zdravstveno ostaju na preduzetniku. Visina naknade zavisi od osnovice na koju plaćaš doprinose, a kod paušalca je ona često niža od stvarnog prihoda.</p>
  <div class="box"><b>Primer:</b> troškovi 180.000 RSD, doprinosi 25.000 RSD, rezerva 400.000 RSD, naknada od 31. dana procenjena na 60.000 RSD. Rezerva se istroši u trećem mesecu, a za šest meseci bez rada nedostaje oko 530.000 RSD. <a href="alati.html#bez-prihoda">Unesi svoje brojke.</a></div>
  <h2>Tri sloja zaštite, ovim redom</h2>
  <p><b>1. Rezerva.</b> Pokriva prvi mesec i kratke prekide. Za neredovan prihod cilj je 6 meseci troškova.</p>
  <p><b>2. Pokriće za nezgodu i teže bolesti.</b> Isplaćuje iznos kada se dogodi ono što ugovor pokriva. Pre potpisa proveri šta je isključeno.</p>
  <p><b>3. Zaštita porodice.</b> Ako neko zavisi od tvog prihoda ili imaš kredit, riziko osiguranje života je najjeftiniji način da se taj rizik ne prenese na njih.</p>
  <h2>Šta da uradiš ove nedelje</h2>
  <p>Zapiši mesečne troškove, pitaj knjigovođu kolika bi ti bila naknada od RFZO i unesi oba broja u kalkulator. Taj jedan broj, manjak, govori više od bilo kog prodajnog razgovora.</p>`);

pages['clanak-naknade.html'] = article('ETF, domaći fond ili polisa: kada šta ima smisla', 'Ulaganje', '7 min', `
  <p>Na srpskom internetu ovo pitanje se obično vodi kao navijanje. Jedni dokazuju da je ETF uvek jeftiniji, drugi da je polisa uvek sigurnija. Obe strane su delimično u pravu, jer porede različite stvari.</p>
  <p>Troškovi su stvarni. Jedan domaći portal računa da na ulog od 10.000 EUR kroz 20 godina razlika između fonda sa 2% i ETF-a sa 0,22% godišnje naknade iznosi oko 10.800 EUR (<a href="${SRC.fin101}">Finansije101</a>). To je tačna računica i treba je znati. Probaj je u <a href="alati.html#naknade">alatu za naknade</a>.</p>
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
  <div class="box">Izračunaj svoj cilj u <a href="alati.html#rezerva">alatu za rezervu</a>.</div>`);

/* ================= O MENI ================= */
pages['o-meni.html'] = {
  title: 'O meni i kako zarađujem',
  search: 'Stranica o autoru finansijske platforme: iskustvo, finansijska edukacija, saradnja sa WVP-om, kako zarađuje od provizije i šta radi do dobijanja licence Narodne banke Srbije.',
  body: `<section class="band"><div class="wrap two">
  <div>
    <h1>O meni i kako zarađujem</h1>
    <p>Ja sam David. Petnaest godina pravim softver, većinu tog vremena kao samostalac. Naučio sam na svojoj koži ono što mnogi shvate kasno: visok prihod nije isto što i sigurnost. Zato sam ozbiljno učio finansije, završio kurs kod Radeta Rakočevića i počeo da radim u WVP-u.</p>
    <p>Iz IT-a sam doneo naviku koja dobro radi i u finansijama: prvo dijagnoza, pa rešenje. Nijedan dobar inženjer ne menja sistem pre nego što razume gde puca.</p>
    <h2>Kako zarađujem</h2>
    <p>Saradnik sam WVP-a. Kada klijent izabere proizvod koji WVP nudi, osiguravajuća kuća ili društvo za upravljanje fondom plaća proviziju. Za razgovor sa mnom ne plaćaš ništa.</p>
    <p>To znači da imam interes, i zato ga pišem ovde. Moj posao opstaje samo ako si zadovoljan i posle deset godina, pa mi se ne isplati da ti prodam nešto što ćeš prekinuti.</p>
    <h2>Šta radim, a šta ne</h2>
    <p>Sadržaj na ovom sajtu je edukativan i važi za svakoga. Ličnu analizu i ponudu radimo na razgovoru, uz licenciranog savetnika WVP-a, dok ne položim ispit za ovlašćenog zastupnika kod Narodne banke Srbije.</p>
  </div>
  <aside class="facts">
    <div class="avatar" aria-hidden="true" style="margin-bottom:18px">D</div>
    <dl>
      <dt>Osnovna struka</dt><dd>Senior frontend developer, 15+ godina</dd>
      <dt>Finansijska edukacija</dt><dd>Kurs Radeta Rakočevića; WVP obuka</dd>
      <dt>Licenca NBS</dt><dd>U pripremi, ispit planiran za maj 2027</dd>
      <dt>Saradnja</dt><dd>WVP: osiguranje i investicioni fondovi</dd>
      <dt>Grad</dt><dd>Novi Sad, uživo i online</dd>
    </dl>
    <p class="small mute" style="margin:16px 0 0">Podaci za prototip; tačne nazive potvrđuje WVP pre objave.</p>
  </aside>
</div></section>`
};

/* ================= KONTAKT ================= */
pages['kontakt.html'] = {
  title: 'Zakaži razgovor',
  search: 'Forma za zakazivanje besplatnog finansijskog pregleda od 45 minuta, uživo u Novom Sadu ili online, sa opisom kako razgovor izgleda u četiri koraka i saglasnošću za obradu podataka.',
  body: `<section class="band"><div class="wrap two">
  <div>
    <h1>Zakaži besplatan finansijski pregled</h1>
    <p class="mute">45 minuta, uživo u Novom Sadu ili online. Nema obaveze kupovine i ništa se ne potpisuje na prvom razgovoru.</p>
    <form class="form" data-proto="Ovo je prototip: zahtev nije poslat. U pravoj verziji stiže potvrda na mejl i predlog termina u roku od 24 sata." novalidate>
      <div class="field"><label for="c-name">Ime</label><input id="c-name" autocomplete="name" data-req></div>
      <div class="field"><label for="c-mail">Email</label><input id="c-mail" type="email" autocomplete="email"></div>
      <div class="field"><label for="c-tel">Telefon, nije obavezno</label><input id="c-tel" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="c-st">Šta te najbolje opisuje</label><select id="c-st"><option>Zaposlen sam</option><option>Paušalac ili preduzetnik</option><option>Roditelj</option><option>Bliži mi se penzija</option><option>Drugo</option></select></div>
      <div class="field"><label for="c-msg">Šta te najviše brine kod novca?</label><textarea id="c-msg"></textarea></div>
      <label class="checkline"><input type="checkbox" id="c-ok" required><span>Saglasan sam da autor sajta obrađuje moje podatke i prosledi ih licenciranom savetniku WVP-a radi zakazivanja razgovora. Pristanak mogu da povučem u svakom trenutku.</span></label>
      <div><button class="btn solid" type="submit">Pošalji zahtev</button></div>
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

for (const [file, p] of Object.entries(pages)) writeFileSync(new URL(file, import.meta.url), layout({ file, ...p }));
console.log('Generisano:', Object.keys(pages).join(', '));
