{
const $ = id => document.getElementById(id);
const has = id => !!document.getElementById(id);
const num = id => Math.max(0, parseFloat($(id).value) || 0);
const fmt = v => Math.round(v).toLocaleString('sr-RS');
const rsd = v => fmt(v) + ' RSD';
const eur = v => fmt(v) + ' EUR';
const mesec = n => { const r = Math.round(n); return r % 10 === 1 && r % 100 !== 11 ? 'mesec' : (r % 10 >= 2 && r % 10 <= 4 && (r % 100 < 12 || r % 100 > 14)) ? 'meseca' : 'meseci'; };
// efektivna mesečna stopa iz godišnje: (1+r)^(1/12)-1, da 6% godišnje bude tačno 6%, a ne 6,17%
const mr = r => (1 + r / 100) ** (1 / 12) - 1;
const fv = (c, r, y) => { const i = mr(r), n = Math.round(y * 12); return i === 0 ? c * n : c * ((1 + i) ** n - 1) / i; };
// prinos posle godišnje naknade na imovinu: (1+r)(1-f)-1, tačnije od r-f
const net = (r, f) => ((1 + r / 100) * (1 - f / 100) - 1) * 100;
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const on = (ids, fn) => ids.forEach(id => has(id) && $(id).addEventListener('input', fn));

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
  };
  on(['g-exp', 'g-con', 'g-res', 'g-st', 'g-m', 'g-ins'], run); run();
}

/* rezerva */
if (has('r-exp')) {
  const run = () => { const E = num('r-exp'), H = num('r-have'), V = +$('r-vol').value, S = num('r-save'), T = E * V, p = T ? Math.min(1, H / T) : 1;
    $('r-target').textContent = rsd(T); $('r-bar').style.width = (p * 100) + '%'; $('r-pct').textContent = Math.round(p * 100) + '%';
    const miss = Math.max(0, T - H), mm = S ? Math.ceil(miss / S) : null;
    $('r-text').textContent = miss === 0 ? `Rezerva je puna. Sve preko ${rsd(T)} može da ide u dugoročne ciljeve.` : mm ? `Nedostaje ${rsd(miss)}. Uz ${rsd(S)} mesečno, cilj dostižeš za ${mm} ${mesec(mm)}.` : `Nedostaje ${rsd(miss)}. Upiši mesečni iznos da vidiš rok.`;
    $('r-sum').textContent = `Računica: ${rsd(E)} × ${V} meseci = ${rsd(T)}.`; };
  on(['r-exp', 'r-have', 'r-vol', 'r-save'], run); run();
}

/* trošak čekanja */
if (has('w-c')) {
  const run = () => { const c = num('w-c'), a = Math.min(64, Math.max(18, num('w-age'))), d = num('w-d'), r = num('w-r'), y1 = 65 - a, y2 = Math.max(0, y1 - d);
    const A = fv(c, r, y1), B = fv(c, r, y2), mx = Math.max(A, 1);
    $('w-diff').textContent = eur(A - B);
    $('w-rows').innerHTML = [[`Kreneš sada (${y1} god.)`, A], [`Kreneš za ${d} god. (${y2} god.)`, B]].map(x => `<div class="row"><span>${x[0]}</span><div class="bar"><i style="width:${x[1] / mx * 100}%"></i></div><b>${eur(x[1])}</b></div>`).join('');
    $('w-sum').textContent = `Uplate: ${eur(c * 12 * y1)} naspram ${eur(c * 12 * y2)}. Razlika u uplatama je ${eur(c * 12 * (y1 - y2))}, a u rezultatu ${eur(A - B)}. Ostatak je rad složene kamate.`; };
  on(['w-c', 'w-age', 'w-d', 'w-r'], run); run();
}

/* naknade */
if (has('f-c')) {
  const run = () => { const c = num('f-c'), y = num('f-y'), r = num('f-r');
    const o = [['Opcija A', num('f-a')], ['Opcija B', num('f-b')], ['Opcija C', num('f-cc')]].map(x => ({ l: `${x[0]} (${x[1].toLocaleString('sr-RS')}%)`, v: fv(c, net(r, x[1]), y), f: x[1] }));
    const mx = Math.max(...o.map(x => x.v), c * 12 * y, 1), hi = o.reduce((a, b) => b.f > a.f ? b : a), lo = o.reduce((a, b) => b.f < a.f ? b : a);
    $('f-loss').textContent = eur(lo.v - hi.v);
    $('f-rows').innerHTML = o.map(x => `<div class="row"><span>${x.l}</span><div class="bar"><i style="width:${x.v / mx * 100}%;background:${x === hi && hi !== lo ? 'var(--pinkd)' : 'var(--skyd)'}"></i></div><b>${eur(x.v)}</b></div>`).join('') + `<div class="row"><span>Uplaćeno</span><div class="bar"><i style="width:${c * 12 * y / mx * 100}%;background:var(--mute)"></i></div><b>${eur(c * 12 * y)}</b></div>`; };
  on(['f-c', 'f-y', 'f-r', 'f-a', 'f-b', 'f-cc'], run); run();
}

/* penzija */
if (has('p-w')) {
  const run = () => { const w = num('p-w'), n = num('p-n'), t = num('p-t'), r = num('p-r'), i = mr(r);
    const cap = i === 0 ? w * t * 12 : w * (1 - (1 + i) ** -(t * 12)) / i, m = cap / (fv(1, r, n) || 1);
    $('p-m').textContent = eur(m); $('p-cap').textContent = eur(cap); $('p-paid').textContent = eur(m * 12 * n);
    $('p-sum').textContent = `Da bi ${t} godina isplaćivao ${eur(w)} mesečno, treba ti oko ${eur(cap)} na dan penzije, u današnjem novcu. Uz realni prinos od ${r.toLocaleString('sr-RS')}% to je ${eur(m)} mesečno narednih ${n} godina.`; };
  on(['p-w', 'p-n', 'p-t', 'p-r'], run); run();
}

/* ---------- forme (prototip) ---------- */
document.querySelectorAll('form[data-proto]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const out = f.querySelector('.out-msg'), mail = f.querySelector('input[type=email]'), ok = f.querySelector('input[type=checkbox][required]'), name = f.querySelector('[data-req]');
  if (name && !name.value.trim()) { out.innerHTML = '<p style="color:var(--pinkd)">Upiši ime.</p>'; return; }
  if (mail && !/^\S+@\S+\.\S+$/.test(mail.value)) { out.innerHTML = '<p style="color:var(--pinkd)">Upiši ispravan email.</p>'; return; }
  if (ok && !ok.checked) { out.innerHTML = '<p style="color:var(--pinkd)">Bez saglasnosti ne možemo da ti pišemo.</p>'; return; }
  out.innerHTML = `<div class="okmsg">${f.dataset.proto}</div>`;
}));
}
