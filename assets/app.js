{
const $ = id => document.getElementById(id);
const has = id => !!document.getElementById(id);
const num = id => Math.max(0, parseFloat($(id).value) || 0);
const fmt = v => Math.round(v).toLocaleString('sr-RS');
// jedna valuta za ceo sajt; preračun po srednjem kursu NBS od 9. 12. 2026.
const RATE = 117.65;
let CUR = 'RSD';
try { CUR = JSON.parse(localStorage.getItem('fk-cur')) === 'EUR' ? 'EUR' : 'RSD'; } catch (e) {}
const money = v => fmt(v) + ' ' + CUR;
const rsd = money, eur = money;
const toEUR = (v, c = CUR) => c === 'EUR' ? v : v / RATE;
const fromEUR = (v, c = CUR) => c === 'EUR' ? v : v * RATE;
const conv = (v, a, b) => a === b ? v : a === 'EUR' ? v * RATE : v / RATE;
const nice = (v, sig = 2) => { if (!v) return 0; const p = 10 ** (Math.floor(Math.log10(Math.abs(v))) - sig + 1); return Math.round(v / p) * p; };
const mesec = n => { const r = Math.round(n); return r % 10 === 1 && r % 100 !== 11 ? 'mesec' : (r % 10 >= 2 && r % 10 <= 4 && (r % 100 < 12 || r % 100 > 14)) ? 'meseca' : 'meseci'; };
// efektivna mesečna stopa iz godišnje: (1+r)^(1/12)-1, da 6% godišnje bude tačno 6%, a ne 6,17%
const mr = r => (1 + r / 100) ** (1 / 12) - 1;
const fv = (c, r, y) => { const i = mr(r), n = Math.round(y * 12); return i === 0 ? c * n : c * ((1 + i) ** n - 1) / i; };
// prinos posle godišnje naknade na imovinu: (1+r)(1-f)-1, tačnije od r-f
const net = (r, f) => ((1 + r / 100) * (1 - f / 100) - 1) * 100;
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const on = (ids, fn) => ids.forEach(id => has(id) && $(id).addEventListener('input', fn));

/* ---------- valuta, zapamćeni unosi i zajedničke brojke ---------- */
let touched = false;
const IN = store.get('fk-in', {}), SH = store.get('fk-shared', {});
const moneyInputs = () => [...document.querySelectorAll('input[data-m]')];
// podrazumevana vrednost u valuti koju izabereš; nepromenjena polja se uvek računaju od originala, bez gomilanja zaokruživanja
const setDefault = el => { const b = el.dataset.m; el.value = b === CUR ? el.dataset.d : nice(conv(+el.dataset.d, b, CUR)); if (el.dataset.s) el.step = b === CUR ? el.dataset.s : nice(conv(+el.dataset.s, b, CUR), 1); };
moneyInputs().forEach(el => { el.dataset.d = el.value; if (el.getAttribute('step')) el.dataset.s = el.getAttribute('step'); setDefault(el); });
let carried = false;
document.querySelectorAll('.tool input[id], .tool select[id], .mini input[id]').forEach(el => {
  const sv = IN[el.id];
  if (sv) { el.value = el.dataset.m ? Math.round(conv(+sv[0], sv[1], CUR)) : sv[0]; touched = true; return; }
  const k = el.dataset.share;
  if (k && SH[k] != null) { el.value = Math.round(fromEUR(SH[k])); el.dataset.own = 1; carried = true; touched = true; }
});
const setCurUI = () => {
  document.querySelectorAll('.cu').forEach(x => x.textContent = CUR);
  document.querySelectorAll('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cur === CUR));
};
setCurUI();
if (carried) { const c = document.querySelector('.tool .tdh'); if (c) c.insertAdjacentHTML('afterend', '<p class="carry">Neke brojke su prenete iz kalkulatora koje si već koristio. Slobodno ih promeni.</p>'); }
document.addEventListener('input', e => {
  if (!e.isTrusted) return; touched = true; const el = e.target; if (!el.id) return;
  if (el.closest('.tool, .mini')) { IN[el.id] = [el.value, el.dataset.m ? CUR : null]; store.set('fk-in', IN); }
  if (el.dataset.share) { SH[el.dataset.share] = toEUR(+el.value || 0); store.set('fk-shared', SH); }
}, true);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cur]'); if (!b || b.dataset.cur === CUR) return;
  const nc = b.dataset.cur;
  const own = el => IN[el.id] || el.dataset.own;
  moneyInputs().forEach(el => { if (own(el)) el.value = Math.round(conv(+el.value, CUR, nc)); });
  CUR = nc; store.set('fk-cur', CUR); setCurUI();
  moneyInputs().forEach(el => { if (!own(el)) setDefault(el); else if (el.dataset.s) el.step = el.dataset.m === CUR ? el.dataset.s : nice(conv(+el.dataset.s, el.dataset.m, CUR), 1); });
  moneyInputs().forEach(el => el.dispatchEvent(new Event('input')));
  document.dispatchEvent(new Event('fk-cur'));
});
// rezultat alata ide u plan; iznosi se čuvaju u evrima
const saveRes = (id, main, rows = []) => {
  if (!touched) return;
  const enc = r => ({ l: r[0], v: r[2] ? toEUR(r[1]) : r[1], m: !!r[2] });
  const R = store.get('fk-rez', {}); R[id] = { main: enc(main), rows: rows.map(enc), ts: Date.now() }; store.set('fk-rez', R);
};

/* ---------- 7 koraka ---------- */
const STEPS = [
  { t: 'Znam gde ide novac', d: 'Okviran mesečni pregled prihoda i troškova.', why: 'Bez ovog broja nijedan drugi korak nema osnovu. Zapiši troškove za poslednja tri meseca.', tip: {} },
  { t: 'Startna rezerva', d: 'Troškovi za jedan mesec, odvojeni od tekućeg računa.', why: 'Najkraći put do mira: kvar auta ili zubar više nisu kriza.', tip: { pausalac: 'Kod preduzetnika prvih 30 dana bolovanja ide na njegov teret.' } },
  { t: 'Bez skupih dugova', d: 'Nema dozvoljenog minusa, kartica i keš kredita sa visokom kamatom.', why: 'Kamata na skupi dug je veća od bilo kog razumnog prinosa. Vraćanje duga je najsigurnija „zarada“.', tip: { zaposlen: 'Dozvoljeni minus i kartice su najskuplji dug koji većina ljudi ima.' } },
  { t: 'Puna rezerva', d: '3 do 9 meseci troškova, zavisno od stabilnosti prihoda.', why: 'Sa punom rezervom gubitak posla ili klijenta je neprijatnost, a ne kriza.', tip: { zaposlen: 'Sa stalnom platom obično su dovoljna 3 meseca.', pausalac: 'Sa neredovnim prihodom cilj je 6 do 9 meseci.', roditelj: 'Sa decom cilj je bar 6 meseci.', penzija: 'Pred penziju veća rezerva znači da ne prodaješ ulaganje u lošem trenutku.' } },
  { t: 'Zaštićen prihod i porodica', d: 'Pokriće za nezgodu, težu bolest i, ako neko zavisi od tebe, za slučaj smrti.', why: 'Tvoja sposobnost da radiš je tvoja najveća imovina. Pogledaj alat „Koliko dugo možeš bez prihoda“.', tip: { pausalac: 'Ako zavisiš od jednog klijenta ili od svoje radne sposobnosti, to je jedna tačka pucanja.', roditelj: 'Ako deca zavise od tvog prihoda, ovo je najvažniji korak posle rezerve.' } },
  { t: 'Odvajam za penziju', d: 'Redovno, automatski, cilj 10 do 15% prihoda.', why: 'Državna penzija zavisi od osnovice za doprinose. Izračunaj koliko ti treba u alatu za penziju.', tip: { pausalac: 'Paušalac plaća doprinose na osnovicu koja je često niža od stvarnog prihoda.', penzija: 'Manje vremena znači veći mesečni iznos i oprezniji izbor rizika.' } },
  { t: 'Ulažem za ostale ciljeve', d: 'Deca, stan, sloboda izbora, svaki cilj sa rokom.', why: 'Osnove su postavljene. Sada su pitanja troškovi, rizik i rok za svaki cilj.', tip: { roditelj: 'Štednja za dete ima jasan rok, a rok određuje koliki rizik ima smisla.' } }
];
const SEGS = { zaposlen: 'Zaposlen sam', pausalac: 'Paušalac ili preduzetnik', roditelj: 'Roditelj', penzija: 'Bliži mi se penzija' };
const ST = { da: 'ok', delimicno: 'warn', ne: 'bad' };
const SYM = { ok: '✓', warn: '!', bad: '✕' };

/* ---------- home: koliko dugo bez prihoda ---------- */
if (has('rw-exp')) {
  const cells = $('rw-cells');
  cells.innerHTML = Array.from({ length: 12 }, () => '<i></i>').join('');
  const run = () => {
    const E = num('rw-exp'), S = num('rw-sav'), m = E ? S / E : 0;
    $('rw-out').textContent = (m >= 12 ? '12+' : (Math.round(m * 10) / 10).toLocaleString('sr-RS')) + ' ' + mesec(Math.floor(m));
    [...cells.children].forEach((c, i) => { c.className = m >= i + 1 ? 'on' : (m > i ? 'part' : ''); c.style.setProperty('--p', ((m - i) * 100) + '%'); });
    $('rw-txt').textContent = m < 1 ? 'Manje od jednog meseca. Prvi korak je startna rezerva, i to ne košta ništa osim discipline.'
      : m < 3 ? 'Imaš početak. Za većinu ljudi sledeći cilj su 3 meseca, a za neredovne prihode 6.'
      : m < 6 ? 'Solidna osnova. Ako ti prihod nije stalan ili od tebe zavise drugi, cilj je 6 meseci.'
      : 'Odlična rezerva. Sve preko cilja može da ide u dugoročne ciljeve, gde ga inflacija ne jede.';
  };
  on(['rw-exp', 'rw-sav'], run); run();
}

/* ---------- route ---------- */
document.querySelectorAll('[data-route]').forEach(el => {
  const hl = (el.dataset.route || '').split(',').filter(Boolean).map(Number);
  const it = el.dataset.it === '1';
  const IT = ['Monitoring', 'Backup', 'Tehnički dug', 'Runway', 'Failover', 'Roadmap', 'Skaliranje'];
  el.innerHTML = STEPS.map((s, i) => `<div class="st${hl.includes(i + 1) ? ' hl' : ''}"><div class="dot">${i + 1}</div><div>${it ? `<em>${IT[i]}</em>` : ''}<h3>${s.t}</h3><p>${s.d}</p></div></div>`).join('');
});

/* ---------- provera ---------- */
if (has('qs')) {
  const KEY = 'fk-provera-v1';
  const saved = store.get(KEY, {});
  let seg = (location.hash.slice(1) in SEGS) ? location.hash.slice(1) : (saved.seg || 'zaposlen');
  let ans = saved.ans || [];
  $('chips').innerHTML = Object.entries(SEGS).map(([k, v]) => `<button type="button" data-seg="${k}" aria-pressed="${k === seg}">${v}</button>`).join('');
  const render = () => {
    $('qs').innerHTML = STEPS.map((s, i) => { const st = ST[ans[i]] || ''; return `<div class="q"><div class="n ${st}">${st === 'ok' ? '✓' : i + 1}</div><div><h3>${s.t}</h3><p>${s.d}</p>${s.tip[seg] ? `<p class="tip">${s.tip[seg]}</p>` : ''}<div class="segb" role="group" aria-label="${s.t}">${[['da', 'Da'], ['delimicno', 'Delimično'], ['ne', 'Ne']].map(([k, l]) => `<button type="button" data-q="${i}" data-a="${k}" aria-pressed="${ans[i] === k}">${l}</button>`).join('')}</div></div></div>`; }).join('');
    const answered = ans.filter(Boolean).length;
    const c = { ok: 0, warn: 0, bad: 0 }; ans.forEach(a => a && c[ST[a]]++);
    $('rep-tally').textContent = answered < 7 ? `Odgovoreno ${answered} od 7` : `${c.ok} prolazi · ${c.warn} upozorenja · ${c.bad} za rešavanje`;
    $('rep-list').innerHTML = STEPS.map((s, i) => { const st = ST[ans[i]]; return `<div class="chk"><div class="s ${st || ''}" style="${st ? '' : 'background:#eef2f6;color:#4a5f78'}">${st ? SYM[st] : i + 1}</div><div><b>${s.t}</b><span>${st === 'ok' ? 'Prolazi' : st === 'warn' ? 'Delimično' : st === 'bad' ? 'Nedostaje' : 'Bez odgovora'}</span></div></div>`; }).join('');
    const ni = STEPS.findIndex((s, i) => ans[i] !== 'da');
    $('rep-next').innerHTML = answered < 7 ? 'Odgovori na sva pitanja i ovde se pojavljuje tvoj sledeći korak.'
      : ni < 0 ? '<b>Sve osnove su postavljene.</b> Vreme je za godišnji pregled: promene u prihodima, porodici i ciljevima menjaju plan.'
      : `<b>Sledeći korak: ${ni + 1}. ${STEPS[ni].t}.</b> ${STEPS[ni].why}`;
    store.set(KEY, { seg, ans });
    if (has('pbar')) { $('pbar-t').textContent = answered < 7 ? `${answered} od 7` : 'Gotovo'; $('pbar-f').style.width = (answered / 7 * 100) + '%'; $('pbar').classList.toggle('done', answered === 7); }
  };
  $('chips').addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (!b) return; seg = b.dataset.seg; [...$('chips').children].forEach(x => x.setAttribute('aria-pressed', x === b)); render(); });
  $('qs').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; ans[+b.dataset.q] = b.dataset.a; render(); });
  $('rep-reset').addEventListener('click', () => { ans = []; render(); });
  $('rep-copy').addEventListener('click', async () => {
    const txt = `Finansijski pregled (${SEGS[seg]})\n` + STEPS.map((s, i) => `${SYM[ST[ans[i]]] || '-'} ${i + 1}. ${s.t}`).join('\n');
    try { await navigator.clipboard.writeText(txt); $('rep-msg').textContent = 'Pregled je kopiran.'; } catch (e) { $('rep-msg').textContent = 'Kopiranje nije dozvoljeno u ovom prikazu.'; }
  });
  render();
}

/* ---------- stari linkovi alati.html#x vode na zasebnu stranu alata ---------- */
if (/alati\.html$/.test(location.pathname) || has('tool-index')) {
  const h = location.hash.slice(1);
  if (['bez-prihoda', 'rezerva', 'cekanje', 'naknade', 'penzija'].includes(h)) location.replace('alat-' + h + '.html');
}

/* ---------- alati: tabs (stari raspored) ---------- */
if (has('tool-tabs')) {
  const ids = ['bez-prihoda', 'rezerva', 'cekanje', 'naknade', 'penzija'];
  const show = () => { const h = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : ids[0];
    ids.forEach(id => { $('tool-' + id).hidden = id !== h; });
    document.querySelectorAll('#tool-tabs a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + h)); };
  window.addEventListener('hashchange', show); show();
}

/* bez prihoda (napredno) */
if (has('g-exp')) {
  const run = () => {
    const E = num('g-exp'), D = num('g-con'), S = num('g-st'), I = num('g-ins'), M = +$('g-m').value;
    let R = num('g-res'), gap = 0, state = 0, last = null; const cols = [];
    for (let m = 0; m < M; m++) {
      const need = E + D, aid = Math.min(need, (m === 0 ? 0 : S) + I); state += aid;
      const rest = need - aid, fromR = Math.min(R, rest); R -= fromR; const g = rest - fromR; gap += g;
      if (g > 0 && last === null) last = m + (rest > 0 ? fromR / rest : 0);
      cols.push([aid / need, fromR / need, g / need]);
    }
    $('g-gap').textContent = rsd(gap); $('g-gap').style.color = gap > 0 ? 'var(--pink)' : 'var(--sky)';
    $('g-last').textContent = gap > 0 ? (Math.round(last * 10) / 10).toLocaleString('sr-RS') + ' ' + mesec(Math.floor(last)) : 'ceo period';
    $('g-need').textContent = rsd((E + D) * M); $('g-state').textContent = rsd(state);
    $('g-bars').innerHTML = cols.map(c => `<div class="mo"><i class="s" style="height:${c[0] * 100}%"></i><i class="r" style="height:${c[1] * 100}%"></i><i class="g" style="height:${c[2] * 100}%"></i></div>`).join('');
    $('g-lab').innerHTML = cols.map((c, i) => `<span>${i + 1}.</span>`).join('');
    $('g-txt').textContent = gap > 0 ? `Za ${M} meseci bez rada nedostaje ${rsd(gap)}. Taj manjak se zatvara većom rezervom, pokrićem za gubitak prihoda ili kombinacijom ta dva.` : `Rezerva pokriva ceo period od ${M} meseci. Sledeće pitanje je duži prekid ili trajna nesposobnost za rad.`;
    saveRes('bez-prihoda', [`Manjak za ${M} meseci bez rada`, gap, 1], [['Rezerva traje', $('g-last').textContent], ['Troškovi i doprinosi mesečno', E + D, 1]]);
  };
  on(['g-exp', 'g-con', 'g-res', 'g-st', 'g-m', 'g-ins'], run); run();
}

/* rezerva */
if (has('r-exp')) {
  const run = () => { const E = num('r-exp'), H = num('r-have'), V = +$('r-vol').value, S = num('r-save'), T = E * V, p = T ? Math.min(1, H / T) : 1;
    $('r-target').textContent = rsd(T); $('r-bar').style.width = (p * 100) + '%'; $('r-pct').textContent = Math.round(p * 100) + '%';
    const miss = Math.max(0, T - H), mm = S ? Math.ceil(miss / S) : null;
    $('r-text').textContent = miss === 0 ? `Rezerva je puna. Sve preko ${rsd(T)} može da ide u dugoročne ciljeve.` : mm ? `Nedostaje ${rsd(miss)}. Uz ${rsd(S)} mesečno, cilj dostižeš za ${mm} ${mesec(mm)}.` : `Nedostaje ${rsd(miss)}. Upiši mesečni iznos da vidiš rok.`;
    $('r-sum').textContent = `${rsd(E)} × ${V} meseci = ${rsd(T)}.`;  saveRes('rezerva', ['Cilj rezerve', T, 1], [['Imaš', H, 1], ['Nedostaje', miss, 1], ['Rok', miss === 0 ? 'cilj dostignut' : mm ? mm + ' ' + mesec(mm) : 'nije zadat mesečni iznos']]); };
  on(['r-exp', 'r-have', 'r-vol', 'r-save'], run); run();
}

/* trošak čekanja */
if (has('w-c')) {
  const run = () => { const c = num('w-c'), a = Math.min(64, Math.max(18, num('w-age'))), d = num('w-d'), r = num('w-r'), y1 = 65 - a, y2 = Math.max(0, y1 - d);
    const A = fv(c, r, y1), B = fv(c, r, y2), mx = Math.max(A, 1);
    $('w-diff').textContent = eur(A - B);
    $('w-rows').innerHTML = [[`Kreneš sada (${y1} god.)`, A], [`Kreneš za ${d} god. (${y2} god.)`, B]].map(x => `<div class="row"><span>${x[0]}</span><div class="bar"><i style="width:${x[1] / mx * 100}%"></i></div><b>${eur(x[1])}</b></div>`).join('');
    $('w-sum').textContent = `Uplate: ${eur(c * 12 * y1)} naspram ${eur(c * 12 * y2)}. Razlika u uplatama je ${eur(c * 12 * (y1 - y2))}, a u rezultatu ${eur(A - B)}. Ostatak je rad složene kamate.`;  saveRes('cekanje', [`Cena odlaganja od ${d} god.`, A - B, 1], [['Mesečno ulaganje', c, 1], ['Realni prinos', r.toLocaleString('sr-RS') + '%']]); };
  on(['w-c', 'w-age', 'w-d', 'w-r'], run); run();
}

/* naknade */
if (has('f-c')) {
  const run = () => { const c = num('f-c'), y = num('f-y'), r = num('f-r');
    const o = [['Opcija A', num('f-a')], ['Opcija B', num('f-b')], ['Opcija C', num('f-cc')]].map(x => ({ l: `${x[0]} (${x[1].toLocaleString('sr-RS')}%)`, v: fv(c, net(r, x[1]), y), f: x[1] }));
    const mx = Math.max(...o.map(x => x.v), c * 12 * y, 1), hi = o.reduce((a, b) => b.f > a.f ? b : a), lo = o.reduce((a, b) => b.f < a.f ? b : a);
    $('f-loss').textContent = eur(lo.v - hi.v);
    saveRes('naknade', ['Razlika najskuplje i najjeftinije opcije', lo.v - hi.v, 1], [['Mesečno ulaganje', c, 1], ['Period', y + ' god.']]);
    $('f-rows').innerHTML = o.map(x => `<div class="row"><span>${x.l}</span><div class="bar"><i style="width:${x.v / mx * 100}%;background:${x === hi && hi !== lo ? 'var(--pinkd)' : 'var(--skyd)'}"></i></div><b>${eur(x.v)}</b></div>`).join('') + `<div class="row"><span>Uplaćeno</span><div class="bar"><i style="width:${c * 12 * y / mx * 100}%;background:var(--mute)"></i></div><b>${eur(c * 12 * y)}</b></div>`; };
  on(['f-c', 'f-y', 'f-r', 'f-a', 'f-b', 'f-cc'], run); run();
}

/* penzija */
if (has('p-w')) {
  const run = () => { const w = num('p-w'), n = num('p-n'), t = num('p-t'), r = num('p-r'), i = mr(r);
    const cap = i === 0 ? w * t * 12 : w * (1 - (1 + i) ** -(t * 12)) / i, m = cap / (fv(1, r, n) || 1);
    $('p-m').textContent = eur(m); $('p-cap').textContent = eur(cap); $('p-paid').textContent = eur(m * 12 * n);
    $('p-sum').textContent = `Da bi ${t} godina isplaćivao ${eur(w)} mesečno, treba ti oko ${eur(cap)} na dan penzije, u današnjem novcu. Uz realni prinos od ${r.toLocaleString('sr-RS')}% to je ${eur(m)} mesečno narednih ${n} godina.`;  saveRes('penzija', ['Odvajati mesečno', m, 1], [['Potreban kapital', cap, 1], ['Dodatak penziji mesečno', w, 1]]); };
  on(['p-w', 'p-n', 'p-t', 'p-r'], run); run();
}

/* neto vrednost */
if (has('n-cash')) {
  const IDS = ['n-cash', 'n-dep', 'n-re', 'n-mov', 'n-biz', 'n-inv', 'n-cry', 'n-debt', 'n-inc', 'n-exp'];
  const SNAP = 'fk-imovina-preseci';
  const CATS = [
    { l: 'Gotovina i štednja', ids: ['n-cash', 'n-dep'], lo: 5, hi: 10 },
    { l: 'Nekretnine', ids: ['n-re'], lo: 35, hi: 50 },
    { l: 'Vozila i stvari', ids: ['n-mov'], lo: 0, hi: 5 },
    { l: 'Biznis', ids: ['n-biz'], lo: null },
    { l: 'Fondovi i akcije', ids: ['n-inv'], lo: 20, hi: 40 },
    { l: 'Kripto', ids: ['n-cry'], lo: 0, hi: 5 }
  ];
  const pct = v => Math.round(v).toLocaleString('sr-RS') + '%';
  let last = null;
  const run = () => {
    const v = CATS.map(c => c.ids.reduce((a, id) => a + num(id), 0)), G = v.reduce((a, b) => a + b, 0);
    const Dt = num('n-debt'), N = G - Dt, L = v[0], E = num('n-exp'), I = num('n-inc'), S = I - E, M = E ? L / E : 0;
    const sh = v.map(x => G ? x / G * 100 : 0);
    last = { n: N, g: G };
    $('n-net').textContent = eur(N); $('n-net').style.color = N < 0 ? 'var(--pinkd)' : '';
    $('n-gross').textContent = eur(G);
    $('n-liq').textContent = (M >= 24 ? '24+' : (Math.round(M * 10) / 10).toLocaleString('sr-RS')) + ' ' + mesec(Math.floor(M));
    $('n-sur').textContent = eur(S); $('n-sur').style.color = S <= 0 ? 'var(--pinkd)' : '';
    $('n-rows').innerHTML = CATS.map((c, i) => (c.lo === null && !v[i]) ? '' : `<div class="row"><span>${c.l}</span><div class="bar">${c.lo === null ? '' : `<u style="left:${c.lo}%;width:${Math.max(1.5, c.hi - c.lo)}%"></u>`}<i style="width:${sh[i]}%"></i></div><b>${pct(sh[i])}</b></div>`).join('');
    const t = [];
    if (N < 0) t.push('Dugovi su veći od imovine. Prvi cilj je da neto vrednost pređe nulu: vraćaj najskuplji dug prvo i ne uzimaj nove.');
    if (S <= 0) t.push('Troškovi su jednaki prihodima ili veći od njih. Pre svakog ulaganja mora da nastane mesečni višak; kreni od pregleda troškova.');
    if (M < 3) t.push(`Likvidna rezerva pokriva ${(Math.round(M * 10) / 10).toLocaleString('sr-RS')} ${mesec(Math.floor(M))} troškova. Cilj je 3 do 9 meseci; to je sledeći korak, pre ulaganja. <a href="alat-rezerva.html">Izračunaj cilj</a>.`);
    if (sh[1] > 70) t.push(`Nekretnine su ${pct(sh[1])} imovine. To je velika opklada na jedno mesto, a stan se ne pretvara u novac za nedelju dana.`);
    if (sh[3] > 50) t.push(`Više od polovine imovine je u biznisu. Ako posao stane, staju i prihod i imovina; zato je važno graditi imovinu van firme.`);
    if (sh[2] > 15) t.push(`Vozila i stvari su ${pct(sh[2])} imovine. One svake godine gube vrednost; to je potrošnja, ne ulaganje.`);
    if (sh[5] > 5) t.push(`Kripto je ${pct(sh[5])} imovine, iznad orijentira od 5%. Pitaj se da li bi mirno podneo pad od 70%.`);
    if (M > 12 && sh[0] > 10) t.push(`Gotovina pokriva više od godinu dana troškova. Deo iznad rezerve inflacija polako jede. <a href="clanak-inflacija.html">Zašto</a>.`);
    if (sh[4] < 10 && M >= 3 && S > 0 && N >= 0) t.push(`Fondovi i akcije su ${pct(sh[4])} imovine. Ako je rezerva u redu, sledeće pitanje je koliki rizik ti odgovara. <a href="alat-profil.html">Proveri profil</a>.`);
    if (!t.length) t.push('Struktura nema krajnosti. Sačuvaj presek i proveri pravac za šest meseci.');
    $('n-tips').innerHTML = t.slice(0, 3).map(x => `<li>${x}</li>`).join('');
    $('n-sum').textContent = `Imovina ${eur(G)} − dugovi ${eur(Dt)} = ${eur(N)}. Likvidno ${eur(L)} ÷ troškovi ${eur(E)} = ${(Math.round(M * 10) / 10).toLocaleString('sr-RS')} meseci. Višak ${eur(I)} − ${eur(E)} = ${eur(S)} mesečno, ${eur(S * 12)} godišnje.`;
    saveRes('imovina', ['Neto vrednost', N, 1], [['Likvidna rezerva', $('n-liq').textContent], ['Mesečni višak', S, 1]]);
  };
  const snaps = () => {
    const list = store.get(SNAP, []);
    if (!list.length) { $('n-snaps').innerHTML = ''; return; }
    const rows = list.map((s, i) => ({ ...s, d0: i ? s.n - list[i - 1].n : null })).slice(-6).reverse();
    $('n-snaps').innerHTML = `<table class="snaps"><thead><tr><th>Datum</th><th>Neto vrednost</th><th>Promena</th></tr></thead><tbody>${rows.map(s => `<tr><td>${new Date(s.d).toLocaleDateString('sr-RS')}</td><td>${eur(s.n)}</td><td>${s.d0 === null ? 'prvi presek' : (s.d0 >= 0 ? '+' : '') + eur(s.d0)}</td></tr>`).join('')}</tbody></table><button class="linkbtn" type="button" id="n-clear">Obriši preseke</button>`;
    $('n-clear').addEventListener('click', () => { store.set(SNAP, []); snaps(); });
  };
  $('n-save').addEventListener('click', () => {
    const d = new Date().toISOString().slice(0, 10), list = store.get(SNAP, []).filter(s => s.d !== d);
    list.push({ d, n: last.n, g: last.g }); list.sort((a, b) => a.d < b.d ? -1 : 1); store.set(SNAP, list.slice(-24)); snaps();
  });
  on(IDS, run); run(); snaps();
}

/* profil rizika */
if (has('q-list')) {
  const Q = [
    { id: 'h1', g: 'h', t: 'Kada će ti trebati veći deo ovog novca?', o: [['Za manje od 3 godine', 0], ['Za 3 do 5 godina', 3], ['Za 6 do 10 godina', 6], ['Za više od 10 godina', 10]] },
    { id: 'h2', g: 'h', t: 'Kada počneš da ga trošiš, koliko dugo treba da traje?', o: [['Trošim odjednom ili za manje od 2 godine', 0], ['2 do 5 godina', 1], ['6 do 10 godina', 3], ['Više od 10 godina', 5]] },
    { id: 'r1', g: 'r', t: 'Kako bi opisao svoje znanje o ulaganju?', o: [['Skoro nikakvo', 0], ['Početnik sam', 1], ['Solidno', 2], ['Napredno', 3]] },
    { id: 'r2', g: 'r', t: 'Šta je najrizičnije što sada imaš?', o: [['Štednja u banci', 0], ['Stan, obveznice ili polisa', 1], ['Investicioni fond ili ETF', 2], ['Pojedinačne akcije ili kripto', 3]] },
    { id: 'r3', g: 'r', t: 'Ulaganje je za tri meseca palo 25%. Šta radiš?', o: [['Prodajem sve', 0], ['Prodajem deo', 2], ['Ne diram ništa', 4], ['Dokupljujem', 5]] },
    { id: 'r4', g: 'r', t: 'Koliki pad u lošoj godini bi izdržao bez prodaje?', o: [['Do 5%', 0], ['Do 10%', 2], ['Do 20%', 4], ['Do 30%', 6], ['40% i više', 8]] }
  ];
  const P = [
    { n: 'Kratak rok', eq: 0, eqt: '0%', dd: 'bez pada', hz: 'ispod 3 god.', d: 'Novac koji ti treba za manje od tri godine ne pripada akcijama, bez obzira na hrabrost. Mesto mu je u štednji, oročenju, novčanom fondu ili kratkim državnim obveznicama.' },
    { n: 'Konzervativan', eq: 20, eqt: 'oko 20%', dd: 'do oko 10%', hz: '3+ god.', d: 'Cilj je da novac sačuva vrednost uz mali rast. Većina je u obveznicama i novčanim fondovima, a akcije su manjinski deo, najbolje kroz široke fondove.' },
    { n: 'Umereno konzervativan', eq: 40, eqt: 'oko 40%', dd: 'do oko 15%', hz: '5+ god.', d: 'Blagi rast uz naglasak na stabilnosti. Akcije donose rast, a veći stabilni deo drži padove podnošljivim.' },
    { n: 'Umeren', eq: 60, eqt: 'oko 60%', dd: 'do oko 25%', hz: '7+ god.', d: 'Uravnotežen rast. Padovi su osetni, ali manji nego kod čistog akcijskog portfelja. Za mnoge ljude ovo je razumna sredina.' },
    { n: 'Umereno agresivan', eq: 80, eqt: 'oko 80%', dd: 'do oko 30%', hz: '10+ god.', d: 'Rast je glavni cilj. Mali stabilni deo služi kao amortizer i kao novac za dokupljivanje kada tržište padne.' },
    { n: 'Agresivan', eq: 100, eqt: '90 do 100%', dd: '40% i više', hz: '15+ god.', d: 'Najveći dugoročni potencijal i najdublji padovi. Ima smisla samo uz punu rezervu, dug rok i iskustvo da si već prošao kroz pad bez prodaje.' }
  ];
  const KEY = 'fk-profil-v1', ans = store.get(KEY, {});
  $('q-list').innerHTML = Q.map((q, i) => `<fieldset class="pq"><legend><span class="qn">${i + 1}</span>${q.t}</legend><div class="opts">${q.o.map((o, j) => `<label class="opt"><input type="radio" name="q-${q.id}" value="${j}"${ans[q.id] === j ? ' checked' : ''}><span>${o[0]}</span></label>`).join('')}</div></fieldset>`).join('');
  $('q-scale').innerHTML = P.slice(1).map((p, i) => `<span data-i="${i + 1}">${p.n}</span>`).join('');
  const run = () => {
    Q.forEach(q => { const c = document.querySelector(`input[name="q-${q.id}"]:checked`); if (c) ans[q.id] = +c.value; });
    store.set(KEY, ans);
    const left = Q.filter(q => ans[q.id] == null).length;
    if (left) {
      $('q-name').textContent = `Još ${left} ${left === 1 ? 'pitanje' : 'pitanja'}`;
      ['q-eqp', 'q-dd', 'q-hz'].forEach(id => $(id).textContent = '–'); $('q-eq').style.width = '0%';
      $('q-txt').textContent = 'Kada odgovoriš na sva pitanja, ovde vidiš profil, okvirni udeo akcija i koliki pad treba da očekuješ u lošoj godini.';
      $('q-sum').textContent = ''; document.querySelectorAll('#q-scale span').forEach(s => s.removeAttribute('aria-current')); return;
    }
    const pts = q => q.o[ans[q.id]][1];
    const H = Q.filter(q => q.g === 'h').reduce((a, q) => a + pts(q), 0), R = Q.filter(q => q.g === 'r').reduce((a, q) => a + pts(q), 0);
    const rl = R <= 4 ? 1 : R <= 8 ? 2 : R <= 12 ? 3 : R <= 15 ? 4 : 5;
    const hc = ans.h1 === 0 ? 0 : H <= 5 ? 2 : H <= 8 ? 3 : H <= 12 ? 4 : 5;
    const k = Math.min(rl, hc), p = P[k];
    $('q-name').textContent = p.n; $('q-eq').style.width = p.eq + '%';
    $('q-eqp').textContent = p.eqt; $('q-dd').textContent = p.dd; $('q-hz').textContent = p.hz;
    document.querySelectorAll('#q-scale span').forEach(s => s.toggleAttribute('aria-current', +s.dataset.i === k));
    const why = k === 0 ? 'Odlučio je rok.' : rl < hc ? 'Ograničava te tolerancija na rizik: rok bi dozvolio više akcija, ali plan koji napustiš u padu gori je od opreznijeg plana koji izdržiš.' : hc < rl ? 'Ograničava te rok: spreman si na više rizika, ali novac ti treba pre nego što bi tržište stiglo da se oporavi od lošeg perioda.' : 'Rok i tolerancija na rizik se slažu.';
    $('q-txt').textContent = `${p.d} ${why}`;
    $('q-sum').textContent = k === 0 ? `Novac ti treba za manje od 3 godine, pa rok odlučuje bez obzira na ostale odgovore (tolerancija na rizik: ${R} od 19).` : `Rok: ${H} od 15 bodova, dozvoljava najviše „${P[hc].n}“. Tolerancija na rizik: ${R} od 19, odgovara profilu „${P[rl].n}“. Važi niži od ta dva.`;
    saveRes('profil', ['Profil rizika', p.n], [['Akcije, okvirno', p.eqt], ['Pad u lošoj godini', p.dd]]);
  };
  $('q-list').addEventListener('change', run); run();
}

/* pravilo 25 puta (članak) */
if (has('m-exp')) {
  const run = () => { const g = Math.max(0, num('m-exp') - num('m-pen'));
    $('m-25').textContent = eur(g * 12 * 25); $('m-30').textContent = eur(g * 12 * 30);
    $('m-sum').textContent = g ? `Razlika ${eur(g)} mesečno, odnosno ${eur(g * 12)} godišnje, pomnožena sa 25 i sa 30. Iznosi su u današnjem novcu.` : 'Sigurni prihodi pokrivaju troškove, pa dodatni kapital nije potreban za osnovne troškove.'; };
  on(['m-exp', 'm-pen'], run); run();
}

/* ---------- moj plan ---------- */
const STEPLINK = [
  { act: 'Zapiši prihode i troškove za poslednja tri meseca. Kalkulator neto vrednosti računa i mesečni višak.', tool: 'imovina' },
  { act: 'Odvoji troškove za jedan mesec na poseban račun, odvojen od kartice. To je cilj ovog koraka; puna rezerva dolazi kasnije.', tool: 'rezerva', art: ['clanak-rezerva.html', 'Rezerva nije štednja'], line: () => SH.exp ? `Cilj: jedan mesec troškova, <b>${money(fromEUR(SH.exp))}</b>` : '' },
  { act: 'Spiši dugove sa efektivnom kamatnom stopom (EKS). Na sve plaćaj minimalnu ratu, a višak daj na najskuplji, obično minus ili karticu.', art: ['clanak-dugovi.html', 'Kojim redom vraćati dugove'] },
  { act: 'Dopuni rezervu do 3 do 9 meseci troškova, zavisno od stabilnosti prihoda.', tool: 'rezerva', art: ['clanak-inflacija.html', 'Zašto rezerva ima granicu'] },
  { act: 'Proveri koliko dugo bi izdržao bez prihoda i šta pokriva manjak.', tool: 'bez-prihoda', art: ['clanak-bolovanje.html', 'Ko plaća prvih 30 dana'] },
  { act: 'Izračunaj koliki dodatak penziji ti treba i koliko je to mesečno, pa podesi automatski nalog.', tool: 'penzija', art: ['clanak-25-puta.html', 'Pravilo 25 puta'] },
  { act: 'Pre izbora proizvoda odredi profil rizika, pa uporedi naknade.', tool: 'profil', art: ['clanak-rizici.html', 'Osam rizika ulaganja'] }
];
const planData = () => ({ pv: store.get('fk-provera-v1', {}), rez: store.get('fk-rez', {}) });
if (has('c-plan')) { const d = planData(); if ((d.pv.ans || []).some(Boolean) || Object.keys(d.rez).length) $('c-plan').hidden = false; }
if (has('plan-root')) {
  const meta = JSON.parse($('tool-meta').textContent), M = Object.fromEntries(meta.map(t => [t.id, t]));
  const val = r => r.m ? money(fromEUR(r.v)) : r.v;
  const date = ts => new Date(ts).toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'long' });
  const render = () => {
    const { pv, rez } = planData(), ans = pv.ans || [], answered = ans.filter(Boolean).length, used = meta.filter(t => rez[t.id]);
    const empty = !answered && !used.length;
    $('plan-empty').hidden = !empty; $('plan-root').hidden = empty;
    document.querySelector('.planmeta').hidden = empty;
    if (empty) return;
    $('plan-date').textContent = 'Sastavljeno ' + new Date().toLocaleDateString('sr-Latn-RS') + ' iz tvojih odgovora';
    // gde si
    const c = { ok: 0, warn: 0, bad: 0 }; ans.forEach(a => a && c[ST[a]]++);
    $('plan-tally').textContent = answered < 7 ? `Provera: ${answered} od 7` : `${c.ok} prolazi · ${c.warn} delimično · ${c.bad} nedostaje`;
    $('plan-check').innerHTML = STEPS.map((s, i) => { const st = ST[ans[i]]; return `<div class="chk"><div class="s ${st || 'none'}">${st ? SYM[st] : i + 1}</div><div><b>${s.t}</b><span>${st === 'ok' ? 'Prolazi' : st === 'warn' ? 'Delimično' : st === 'bad' ? 'Nedostaje' : 'Bez odgovora'}</span></div></div>`; }).join('')
      + (answered < 7 ? `<div class="next"><a href="provera.html${pv.seg ? '#' + pv.seg : ''}">${answered ? 'Završi proveru' : 'Pokreni proveru'}, 2 minuta →</a></div>` : `<div class="next small">${SEGS[pv.seg] || ''} · <a href="provera.html">promeni odgovore</a></div>`);
    // sledeći koraci
    let idx = STEPS.map((s, i) => i).filter(i => ans[i] && ans[i] !== 'da');
    if (answered < 7) idx = [...idx, ...STEPS.map((s, i) => i).filter(i => !ans[i])];
    idx = idx.slice(0, 3);
    const stepHtml = idx.map((i, n) => { const L = STEPLINK[i], t = L.tool && M[L.tool], r = t && rez[L.tool], st = ST[ans[i]];
      const line = L.line ? L.line() : r ? `${r.main.l === t.n ? '' : r.main.l + ': '}<b>${val(r.main)}</b>` : '';
      return `<li class="nstep"><div class="nnum ${st || 'none'}">${n + 1}</div><div>
        <span class="small mute">Korak ${i + 1} od 7 · ${st === 'bad' ? 'nedostaje' : st === 'warn' ? 'delimično' : 'nije provereno'}</span>
        <h3>${STEPS[i].t}</h3><p>${L.act}</p>
        ${line ? `<p class="nres"${t ? ` style="--tc:${t.c};--tt:${t.t}"` : ''}>${t ? `<span class="tname">${t.n}</span> ` : ''}${line}</p>` : ''}
        <p class="nlinks">${t ? `<a href="alat-${t.id}.html">${r ? 'Promeni brojke' : 'Izračunaj: ' + t.q.toLowerCase()} →</a>` : ''}${L.art ? ` <a href="${L.art[0]}">${L.art[1]} →</a>` : ''}</p>
      </div></li>`; }).join('');
    $('plan-steps').innerHTML = stepHtml || `<li class="nstep"><div class="nnum ok">✓</div><div><h3>Osnove su postavljene</h3><p>Rezerva, zaštita, penzija i ulaganje su na mestu. Sada je važan godišnji pregled: promene u prihodima, porodici i ciljevima menjaju plan. Pre svakog novog proizvoda proveri profil rizika i naknade.</p><p class="nlinks"><a href="alat-profil.html">Profil rizika →</a> <a href="alat-naknade.html">Naknade →</a></p></div></li>`;
    // brojevi
    $('plan-nums').innerHTML = used.length ? used.map(t => { const r = rez[t.id]; return `<a class="numcard" href="alat-${t.id}.html" style="--tc:${t.c};--tt:${t.t}">
      <span class="tname">${t.n}</span><span class="nl">${r.main.l}</span><b>${val(r.main)}</b>
      <dl>${r.rows.map(x => `<div><dt>${x.l}</dt><dd>${val(x)}</dd></div>`).join('')}</dl>
      <span class="small mute">Izračunato ${date(r.ts)} · promeni →</span></a>`; }).join('')
      : '<p class="mute">Još nema brojki. Svaki kalkulator koji koristiš upisuje rezultat ovde.</p>';
    const rest = meta.filter(t => !rez[t.id]);
    $('plan-more').innerHTML = rest.length ? 'Još nisi koristio: ' + rest.map(t => `<a href="alat-${t.id}.html">${t.n}</a>`).join(', ') + '.' : '';
  };
  render(); document.addEventListener('fk-cur', render);
  $('plan-print').addEventListener('click', () => window.print());
  $('plan-clear').addEventListener('click', () => {
    ['fk-provera-v1', 'fk-rez', 'fk-in', 'fk-shared', 'fk-profil-v1', 'fk-imovina-preseci', 'fk-imovina-v1'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    render();
  });
}

/* ---------- meni na telefonu ---------- */
{
  const btn = document.querySelector('.menu-btn'), top = document.querySelector('header.top');
  if (btn) {
    const set = o => { top.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
    btn.addEventListener('click', () => set(!top.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    top.querySelectorAll('nav a, .cta').forEach(a => a.addEventListener('click', () => set(false)));
  }
}

/* ---------- čitljiv zapis velikih iznosa ispod polja ---------- */
moneyInputs().forEach(el => {
  const h = document.createElement('span'); h.className = 'hint'; h.setAttribute('aria-hidden', 'true');
  el.closest('.unit').after(h);
  const upd = () => { const v = +el.value; h.textContent = v >= 10000 ? '= ' + money(v) : ''; };
  el.addEventListener('input', upd); upd();
});

/* ---------- rezultat uvek na vidiku dok menjaš brojke (telefon) ---------- */
{
  const out = document.querySelector('.tool .out'), big = out && out.querySelector('.big');
  if (big && 'IntersectionObserver' in window) {
    const lab = big.previousElementSibling ? big.previousElementSibling.textContent : 'Rezultat';
    const bar = document.createElement('button'); bar.type = 'button'; bar.className = 'mbar'; bar.hidden = true;
    const th = document.querySelector('.thead'); if (th) document.body.style.setProperty('--tc', th.style.getPropertyValue('--tc'));
    bar.innerHTML = `<span>${lab}</span><b></b><i aria-hidden="true">↑</i>`; document.body.appendChild(bar);
    const sync = () => { bar.querySelector('b').textContent = big.textContent; };
    new MutationObserver(sync).observe(big, { childList: true, characterData: true, subtree: true }); sync();
    let outVis = true, toolVis = false;
    const show = () => { bar.hidden = !(toolVis && !outVis && innerWidth <= 880); };
    new IntersectionObserver(([e]) => { outVis = e.isIntersecting; show(); }).observe(out);
    new IntersectionObserver(([e]) => { toolVis = e.isIntersecting; show(); }).observe(out.closest('.tool'));
    addEventListener('resize', show);
    bar.addEventListener('click', () => out.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
}

/* ---------- telefon: glavni poziv uvek na dohvat palca ---------- */
if (!document.querySelector('.tool .out .big') && !has('pbar') && !has('plan-root') && !has('c-name')) {
  const pv = store.get('fk-provera-v1', {}), hasPlan = (pv.ans || []).filter(Boolean).length > 0 || Object.keys(store.get('fk-rez', {})).length > 0;
  const a = document.createElement('a'); a.className = 'mcta'; a.hidden = true;
  a.href = hasPlan ? 'plan.html' : 'provera.html';
  a.innerHTML = hasPlan ? '<span>Tvoj plan je spreman</span><b>Otvori moj plan →</b>' : '<span>2 minuta, bez registracije</span><b>Pokreni proveru →</b>';
  document.body.appendChild(a);
  const foot = document.querySelector('footer'); let footVis = false;
  if ('IntersectionObserver' in window && foot) new IntersectionObserver(([e]) => { footVis = e.isIntersecting; upd(); }).observe(foot);
  const upd = () => { a.hidden = !(innerWidth <= 880 && scrollY > 520 && !footVis); };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

/* ---------- tabele u člancima: oznake kolona za prikaz kartica na telefonu ---------- */
document.querySelectorAll('.article table').forEach(t => {
  const h = [...t.querySelectorAll('thead th')].map(x => x.textContent);
  t.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, i) => c.setAttribute('data-label', h[i] || '')));
});

/* ---------- napredak čitanja ---------- */
{
  const bar = document.querySelector('.rprog i'), art = document.querySelector('.article');
  if (bar && art) {
    const upd = () => { const r = art.getBoundingClientRect(), total = r.height - innerHeight; bar.style.width = Math.min(100, Math.max(0, total > 0 ? -r.top / total * 100 : 100)) + '%'; };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }
}

/* ---------- knjige: kartice po nivou na telefonu ---------- */
document.querySelectorAll('.btabs').forEach(tl => tl.addEventListener('click', e => {
  const b = e.target.closest('[role=tab]'); if (!b) return;
  tl.querySelectorAll('[role=tab]').forEach(x => x.setAttribute('aria-selected', x === b));
  document.querySelectorAll('.bpanel').forEach(p => p.classList.toggle('on', p.id === b.getAttribute('aria-controls')));
}));

/* ---------- forme ---------- */
document.querySelectorAll('form[data-proto]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const out = f.querySelector('.out-msg'), mail = f.querySelector('input[type=email]'), ok = f.querySelector('input[type=checkbox][required]'), name = f.querySelector('[data-req]');
  if (name && !name.value.trim()) { out.innerHTML = '<p style="color:var(--pinkd)">Upiši ime.</p>'; return; }
  if (mail && !/^\S+@\S+\.\S+$/.test(mail.value)) { out.innerHTML = '<p style="color:var(--pinkd)">Upiši ispravan email.</p>'; return; }
  if (ok && !ok.checked) { out.innerHTML = '<p style="color:var(--pinkd)">Bez saglasnosti ne možemo da ti pišemo.</p>'; return; }
  out.innerHTML = `<div class="okmsg">${f.dataset.proto}</div>`;
}));
}
