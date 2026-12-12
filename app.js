{
  const $ = id => document.getElementById(id);

  /* ---------- Drawing ---------- */
  // Students are listed back row first so nearer ones overlap them.
  // look: [skin, hair colour, shirt, hairstyle]
  const students = [
    { id: 1, x: 90, y: 205, s: .64, look: ['#8a4753', '#2d1724', '#fbd5de', 'short'] },
    { id: 2, x: 325, y: 205, s: .64, look: ['#6d3443', '#241019', '#c9496b', 'afro'] },
    { id: 3, x: 566, y: 205, s: .64, look: ['#935060', '#8f2f50', '#8f2f50', 'scarf'] },
    { id: 4, x: 826, y: 205, s: .64, look: ['#5f2c3a', '#241019', '#ffffff', 'short'] },
    { id: 5, x: 1075, y: 205, s: .64, look: ['#8a4753', '#2d1724', '#b53a5e', 'braids'] },
    { id: 6, x: 1310, y: 205, s: .64, look: ['#6d3443', '#241019', '#fbd5de', 'short'] },
    { id: 7, x: 185, y: 342, s: .9, look: ['#7b3d4b', '#241019', '#ffffff', 'braids'] },
    { id: 8, x: 696, y: 342, s: .9, look: ['#6d3443', '#241019', '#a12f52', 'short'] },
    { id: 9, x: 1215, y: 342, s: .9, look: ['#935060', '#2d1724', '#fbd5de', 'afro'] },
    { id: 10, x: 436, y: 505, s: 1.2, look: ['#7b3d4b', '#241019', '#fff3f6', 'afro'] },
    { id: 11, x: 956, y: 505, s: 1.2, look: ['#5f2c3a', '#fbd5de', '#fbd5de', 'scarf'] }
  ];

  function hair(kind, c) {
    const back = {
      short: '',
      afro: `<ellipse cx="0" cy="-108" rx="47" ry="43" fill="${c}"/>`,
      braids: `<path d="M-38-100C-44-146 44-146 38-100C46-66 48-36 42-14L26-18C32-50 30-70 28-84H-28C-30-70-32-50-26-18L-42-14C-48-36-46-66-38-100Z" fill="${c}"/>`,
      scarf: `<path d="M-41-94C-44-148 44-148 41-94C43-62 52-40 46-24H-46C-52-40-43-62-41-94Z" fill="${c}"/>`
    }[kind];
    const top = {
      short: `<path d="M-33-92C-38-142 38-142 33-92C29-112 20-118 0-118S-29-112-33-92Z" fill="${c}"/>`,
      afro: `<path d="M-33-94C-34-128 34-128 33-94C25-112 14-114 0-114S-25-112-33-94Z" fill="${c}"/>`,
      braids: `<path d="M-33-90C-36-138 36-138 33-90C28-110 10-118 0-122C-10-118-28-110-33-90Z" fill="${c}"/>`,
      scarf: `<path d="M-34-84C-40-138 40-138 34-84C32-112 16-119 0-119S-32-112-34-84Z" fill="${c}"/><path d="M-34-84C-30-58-16-50 0-50S30-58 34-84C42-56 38-38 24-32H-24C-38-38-42-56-34-84Z" fill="${c}"/>`
    }[kind];
    return [back, top];
  }

  function body(p) {
    const [skin, hc, shirt, kind] = p.look;
    const [back, top] = hair(kind, hc);
    return `
      <path d="M-82 62C-84-12-56-32-22-40H22C56-32 84-12 82 62Z" fill="${shirt}"/>
      <path d="M30-38C58-30 84-12 82 62H46C56 20 50-16 30-38Z" fill="#5a1f3a" opacity=".2"/>
      <g class="head">${back}
        <path d="M-13-66H13V-40C6-30-6-30-13-40Z" fill="${skin}"/><path d="M-13-60C-4-50 6-50 13-60V-48C4-42-6-42-13-50Z" fill="#241019" opacity=".3"/>
        ${kind === 'scarf' ? '' : `<ellipse cx="-33" cy="-88" rx="6" ry="9" fill="${skin}"/><ellipse cx="33" cy="-88" rx="6" ry="9" fill="${skin}"/>`}
        <path d="M-33-96C-33-124 33-124 33-96C33-70 18-52 0-52S-33-70-33-96Z" fill="${skin}"/>
        <path d="M14-116C30-112 33-104 33-96C33-70 18-52 0-52C20-64 24-90 14-116Z" fill="#241019" opacity=".16"/>
        <g class="face ${kind}"><path d="M-19-99Q-12-103-6-99M6-99Q12-103 19-99" stroke="#241019" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse cx="-12" cy="-90" rx="3.4" ry="3.8" fill="#1a0a12"/><ellipse cx="12" cy="-90" rx="3.4" ry="3.8" fill="#1a0a12"/>
          <path d="M0-88Q4-78-2-77" stroke="#241019" stroke-width="2" fill="none" opacity=".6"/>
          <path class="shut" d="M-8-66Q0-62 8-66" stroke="#241019" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse class="open" cx="0" cy="-65" rx="8" ry="6.5" fill="#1a0a12"/></g>
        ${top}</g>
      <path d="M-112 46H112L130 74H-130Z" fill="#d9718c"/><path d="M-130 74H130V88H-130Z" fill="#a83f5f"/><path d="M-118 88H118V190H-118Z" fill="#bd5272"/><path d="M-118 88H118V104H-118Z" fill="#7d2848" opacity=".5"/>
      <path d="M-34 50H30L36 69H-42Z" fill="#fff"/><path d="M-27 55H20M-29 60H12" stroke="#e58aa3" stroke-width="2"/>
      <path d="M-82 34C-92 62-66 70-36 64L-34 54C-54 54-62 46-60 24Z" fill="${shirt}"/><ellipse cx="-32" cy="59" rx="11" ry="7" fill="${skin}"/>
      <path d="M82 34C92 62 66 70 40 62L38 52C54 52 62 46 60 24Z" fill="${shirt}"/><path d="M82 34C92 62 66 70 40 62L39 57C62 62 76 52 72 26Z" fill="#5a1f3a" opacity=".2"/>
      <g class="pen"><ellipse cx="34" cy="57" rx="11" ry="7" fill="${skin}"/><path d="M22 62L40 34" stroke="#1f3df2" stroke-width="3.6" stroke-linecap="round"/></g>
      <g class="phone"><path d="M32 58L22 30L34 26L46 54Z" fill="${skin}"/><rect x="12" y="4" width="25" height="42" rx="4" transform="rotate(8 24 25)" fill="#1a0a12"/><rect x="15" y="8" width="19" height="33" rx="2" transform="rotate(8 24 25)" fill="#dfe4ff"/><path d="M14 22L34 25L33 44L20 43Z" fill="${skin}" opacity=".95"/></g>`;
  }

  const still = (p, act, inner = '') => `<g class="st" data-act="${act}">${body(p)}${inner}</g>`;

  function room() {
    const win = x => `<g transform="translate(${x} 6)"><rect width="172" height="104" fill="#c95f7e"/><rect x="7" y="7" width="158" height="90" fill="#fff1f4"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M7 ${12 + i * 15}H165L160 ${21 + i * 15}H12Z" fill="#fbcbd7"/>`).join('')}<path d="M83 7H89V97H83Z" fill="#c95f7e"/></g>`;
    return `<rect x="-600" y="-200" width="2600" height="460" fill="#f7a9bb"/>
      <g class="wall">${[-170, 92, 354, 874, 1136, 1398].map(win).join('')}
      <g transform="translate(700 52)"><circle r="44" fill="#c95f7e"/><circle r="37" fill="#fff"/><path d="M0-32V-26M32 0H26M0 32V26M-32 0H-26" stroke="#261a26" stroke-width="3"/><path id="hh" d="M0 4V-18" stroke="#261a26" stroke-width="5" stroke-linecap="round"/><path id="mh" d="M0 5V-27" stroke="#261a26" stroke-width="3" stroke-linecap="round"/></g></g>
      <rect x="-600" y="138" width="2600" height="14" fill="#d9718c"/><rect x="-600" y="152" width="2600" height="520" fill="#e88ba3"/>
      <path d="M-600 250H2000V672H-600Z" fill="#dd7792"/>
      <path d="M100 250H300L60 672H-280ZM620 250H800L820 672H440ZM1130 250H1300L1620 672H1220Z" fill="#f3a3b6" opacity=".55"/>`;
  }

  /* ---------- Simulation: a direct port of evaluation.py ---------- */
  const INTERVAL = 2, BUFFER = Math.max(2, Math.round(4 / INTERVAL)), COOLDOWN = 10;
  const acts = {
    write: { name: 'Writing', rule: null, hint: 'normal' },
    left: { name: 'Looking left', rule: 'Looking left', hint: 'head past 22°' },
    right: { name: 'Looking right', rule: 'Looking right', hint: 'head past 22°' },
    talk: { name: 'Talking', rule: 'Talking', hint: 'mouth ratio above 0.16' },
    phone: { name: 'Using a phone', rule: 'Phone', hint: 'flagged on sight', item: true }
  };
  let now = 0, chosen = 10, paused = false, log = [];
  for (const p of students) Object.assign(p, { act: 'write', buf: [], last: {}, state: '' });

  const ready = (p, rule) => {
    if (rule in p.last && now - p.last[rule] < COOLDOWN) return false;
    p.last[rule] = now;
    return true;
  };

  function check(p) {
    const a = acts[p.act], fresh = [];
    p.buf.push(a.rule);
    if (p.buf.length > BUFFER) p.buf.shift();
    if (p.buf.length === BUFFER) {
      for (const rule of new Set(p.buf.filter(Boolean))) {
        const n = p.buf.filter(r => r === rule).length;
        if (n >= BUFFER * .6 && ready(p, rule)) fresh.push({ rule, held: n * INTERVAL });
      }
    }
    if (a.item && ready(p, a.rule)) fresh.push({ rule: a.rule, held: 0 });
    for (const f of fresh) log.unshift({ ...f, p, act: p.act, t: now });
    const cooling = a.rule && a.rule in p.last && now - p.last[a.rule] < COOLDOWN;
    p.state = fresh.length || (a.item && a.rule) ? 'flag' : cooling ? 'cool' : '';
  }

  function pass() {
    now += INTERVAL;
    students.forEach(check);
    log = log.slice(0, 4);
  }

  const clock = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

  function paint() {
    for (const p of students) {
      const g = $('s' + p.id);
      g.dataset.act = p.act;
      g.setAttribute('class', `st ${p.state} ${p.id === chosen ? 'sel' : ''}`);
      g.setAttribute('aria-label', `Student ${p.id}, ${acts[p.act].name}${p.state ? ', flagged' : ''}`);
      g.setAttribute('aria-pressed', p.id === chosen);
    }
    const p = students.find(s => s.id === chosen), a = acts[p.act];
    $('who').textContent = `What is student ${p.id} doing?`;
    document.querySelector(`#opts input[value=${p.act}]`).checked = true;
    const seen = p.buf.filter(r => r && r === a.rule).length;
    $('buf').innerHTML = Array.from({ length: BUFFER }, (_, i) => `<i class="b ${i < seen ? (p.state ? 'pen' : 'on') : ''}"></i>`).join('');
    const left = a.rule in p.last ? COOLDOWN - (now - p.last[a.rule]) : 0;
    $('why').textContent = !a.rule ? 'Nothing unusual. Frames like this are checked in memory and thrown away.'
      : a.item && left === COOLDOWN ? 'A phone is reported the first time it is seen, because it could be hidden again within seconds.'
      : left > 0 ? `Alert raised and evidence saved. The same rule stays quiet for this student for another ${left} seconds.`
      : `Seen in ${seen} of ${BUFFER} checks. One glance is not enough, so it waits for the next check.`;
    $('log').innerHTML = log.map(e => `<li><svg viewBox="-112 -148 224 160" aria-hidden="true">${still(e.p, e.act)}<rect x="-88" y="-142" width="176" height="200" fill="none" stroke="#1f3df2" stroke-width="7"/></svg><div><b>${e.rule}</b><span>Student ${e.p.id}${e.held ? `, held for ${e.held} s` : ', on sight'}</span></div><time>${clock(e.t)}</time></li>`).join('');
  }

  $('scene').innerHTML = room() + students.map(p => `
    <g transform="translate(${p.x} ${p.y}) scale(${p.s})"><g id="s${p.id}" class="st" tabindex="0" role="button">
      ${body(p)}<rect x="-92" y="-156" width="184" height="212" fill="transparent"/><rect class="box" vector-effect="non-scaling-stroke" x="-92" y="-156" width="184" height="212"/>
      <g transform="translate(-92 -156) scale(${1 / p.s})"><rect class="tag" width="${p.id > 9 ? 36 : 28}" height="25"/><text class="tagt" x="8" y="18">${p.id}</text></g>
      <path class="ring" d="M-12-184H12L0-166Z" fill="#261a26"/></g></g>`).join('');

  $('opts').innerHTML = `<legend class="skip">Behaviour</legend>` + Object.entries(acts).map(([k, a]) => `<label><input type="radio" name="act" id="act-${k}" value="${k}">${a.name}<small>${a.hint}</small></label>`).join('');

  for (const p of students) {
    const pick = () => { chosen = p.id; paint(); };
    $('s' + p.id).addEventListener('click', pick);
    $('s' + p.id).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  }
  $('opts').addEventListener('change', e => { students.find(s => s.id === chosen).act = e.target.value; paint(); });
  $('pause').addEventListener('click', () => { paused = !paused; $('pause').textContent = paused ? 'Resume' : 'Pause'; });

  // Open part-way through an exam rather than on an empty hall.
  const set = (id, act) => { students.find(s => s.id === id).act = act; };
  set(4, 'talk'); pass(); pass(); set(4, 'write'); pass();
  set(8, 'phone'); pass(); pass(); set(10, 'left'); pass(); pass();
  paint();
  setInterval(() => { if (!paused && !document.hidden) { pass(); paint(); } }, INTERVAL * 1000);

  const d = new Date();
  $('hh').setAttribute('transform', `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2})`);
  $('mh').setAttribute('transform', `rotate(${d.getMinutes() * 6})`);

  /* ---------- How it works ---------- */
  const A = students[9], B = students[7], C = students[10];
  const box = (x, y, w, h, c = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="4"/>`;
  const tag = (x, y, t, w, c = '#1f3df2') => `<rect x="${x}" y="${y}" width="${w}" height="28" fill="${c}"/><text x="${x + 9}" y="${y + 20}" fill="#fff" font-family="Archivo, Arial, sans-serif" font-weight="640" font-size="17">${t}</text>`;
  const pair = (l, r, over) => `<svg viewBox="-210 -190 420 315" role="img" aria-hidden="true"><g transform="translate(-105 0) scale(.82)">${l}</g><g transform="translate(105 0) scale(.82)">${r}</g>${over}</svg>`;
  const solo = (g, over, v = '-160 -165 320 240') => `<svg viewBox="${v}" aria-hidden="true">${g}${over}</svg>`;
  const mesh = [[0, -82], [0, -54], [-22, -92], [22, -92], [-9, -66], [9, -66]].map(([x, y]) => `<circle cx="${x - 15}" cy="${y}" r="4" fill="#fff" stroke="#1f3df2" stroke-width="2.5"/>`).join('');
  const steps = [
    ['Find people and objects', 'YOLO12 scans the whole frame for people, phones, books, laptops and other listed items.',
      pair(still(A, 'write'), still(B, 'phone'), box(-186, -130, 162, 178) + box(24, -130, 162, 178) + box(107, -2, 34, 44, '#1f3df2') + tag(107, 44, 'phone', 68))],
    ['Give each person a number', 'ByteTrack follows everyone from one check to the next. The number is the only identity the system has.',
      pair(still(A, 'write'), still(B, 'phone'), box(-186, -130, 162, 178) + box(24, -130, 162, 178) + tag(-186, -158, '10', 40, '#261a26') + tag(24, -158, '8', 30, '#261a26'))],
    ['Measure one person at a time', 'Each person is cropped out, then MediaPipe locates the face. Head angle, eye position and lip gap become numbers.',
      solo(still(A, 'left'), mesh + `<path d="M-15-82L-84-88M-84-88L-70-96M-84-88L-71-79" stroke="#1f3df2" stroke-width="5" fill="none" stroke-linecap="round"/>` + tag(-146, -134, 'turned left', 106), '-160 -165 320 240')],
    ['Match objects to hands', 'A phone belongs to whoever has the closest wrist. In a packed row, boxes overlap but hands rarely do.',
      solo(still(B, 'phone'), box(6, 0, 38, 50, '#1f3df2') + `<circle cx="36" cy="56" r="7" fill="#fff" stroke="#1f3df2" stroke-width="4"/><circle cx="-32" cy="59" r="7" fill="#fff" stroke="#261a26" stroke-width="4"/>` + tag(52, 34, 'wrist', 62), '-110 -95 220 165')],
    ['Wait for a second look', 'Turning or talking must show up in two checks running, two seconds apart. Phones and other items skip the wait.',
      `<svg viewBox="-210 -190 420 315" aria-hidden="true"><g transform="translate(-105 0) scale(.82)">${still(C, 'left')}</g><g transform="translate(105 0) scale(.82)">${still(C, 'left')}</g><path d="M0-190V125" stroke="#fff" stroke-width="6"/>${tag(-200, -180, 'first check', 108, '#261a26')}${tag(10, -180, '2 s later', 92)}${box(24, -128, 162, 176, '#1f3df2')}</svg>`],
    ['Save something reviewable', 'The full frame is saved with the student outlined and the rule written on it, plus a clip from 3.5 seconds before to 2 seconds after.',
      `<svg viewBox="-210 -190 420 315" aria-hidden="true"><g transform="rotate(5)"><rect x="-150" y="-150" width="300" height="226" fill="#261a26"/><path d="M-22-64L34-32L-22 0Z" fill="#fff"/></g><g transform="rotate(-4) translate(-14 18)"><rect x="-152" y="-150" width="300" height="228" fill="#fff"/><svg x="-142" y="-140" width="280" height="180" viewBox="-160 -165 320 206"><rect x="-160" y="-165" width="320" height="240" fill="#f7a9bb"/>${still(C, 'left')}${box(-92, -152, 184, 200, '#1f3df2')}</svg><text x="-140" y="64" font-family="Archivo, Arial, sans-serif" font-weight="640" font-size="18" fill="#261a26">Looking left, student 11</text></g></svg>`]
  ];
  $('steps').innerHTML = steps.map(([h, t, g]) => `<li>${g}<h3>${h}</h3><p>${t}</p></li>`).join('');
  $('ticks').innerHTML = '<i></i>'.repeat(20);

  /* ---------- Results ---------- */
  const dots = (n, c) => `<i class="b ${c}"></i>`.repeat(n);
  $('all').innerHTML = dots(74, 'on') + dots(23, '');
  $('false').innerHTML = dots(24, 'pen');
  const types = [['Phone', 17, 2, 0], ['Head turn', 19, 10, 5], ['Talking', 13, 3, 4], ['Eyes only', 3, 0, 0]];
  $('types').innerHTML = types.map(([n, hit, miss, wrong]) => `<div class="type"><b>${n}</b><div class="dots" aria-hidden="true">${dots(hit, 'on')}${dots(miss, '')}${dots(wrong, 'pen')}</div><span>${hit} of ${hit + miss} caught, ${wrong || 'no'} false alarm${wrong === 1 ? '' : 's'}</span></div>`).join('');

  /* ---------- Calibration strips ---------- */
  function strip(id, min, max, unit, bands, marks, ticks) {
    const svg = $(id);
    const draw = () => {
      const w = svg.clientWidth; if (!w) return;
      const X = v => (v - min) / (max - min) * w, small = w < 620;
      svg.setAttribute('height', 176); svg.setAttribute('viewBox', `0 0 ${w} 176`);
      const at = x => x < 60 ? ['start', Math.max(0, x)] : x > w - 60 ? ['end', Math.min(w, x)] : ['middle', x];
      svg.innerHTML = `<path d="M0 88H${w}" stroke="var(--line)" stroke-width="2"/>` +
        ticks.map(t => { const [a, x] = at(X(t)); return `<path d="M${X(t)} 112V118" stroke="var(--line)" stroke-width="2"/><text x="${x}" y="136" text-anchor="${a}" style="fill:var(--soft)">${t}${unit}</text>`; }).join('') +
        bands.map(([a, b, label, c, up]) => { const [k, x] = at((X(a) + X(b)) / 2); return `<rect x="${X(a)}" y="66" width="${X(b) - X(a)}" height="44" fill="${c}"/><text x="${x}" y="${up ? 34 : 56}" text-anchor="${k}">${small ? label[1] : label[0]}</text>`; }).join('') +
        marks.map(([v, label]) => { const [k, x] = at(X(v)); return `<path d="M${X(v)} 60V148" stroke="var(--pen)" stroke-width="4"/><text x="${x}" y="168" text-anchor="${k}" style="fill:var(--pen);font-weight:650">${label}</text>`; }).join('');
    };
    new ResizeObserver(draw).observe(svg);
    draw();
  }
  strip('yaw', -50, 70, '°', [[-44, -26, ['Turning left', 'Left'], 'var(--ink)'], [11, 15, ['Facing forward', 'Forward'], 'var(--line)'], [24, 68, ['Turning right', 'Right'], 'var(--ink)']], [[-22, 'limit −22°'], [22, 'limit 22°']], [-40, 0, 60]);
  strip('mar', 0, .34, '', [[0, .12, ['Quiet', 'Quiet'], 'var(--line)'], [.19, .21, ['Yawn or murmur', 'Yawn'], 'var(--line)'], [.27, .3, ['Talking', 'Talking'], 'var(--ink)']], [[.16, 'limit 0.16']], [0, .3]);

  /* ---------- Docs: copy buttons and page switching ---------- */
  for (const pre of document.querySelectorAll('.code pre')) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText.trim()); b.textContent = 'Copied'; }
      catch { b.textContent = 'Select to copy'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1600);
    });
    pre.parentNode.append(b);
  }
  const links = [...document.querySelectorAll('.side a')];
  const mark = id => links.forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  let first = true;
  function route() {
    const id = location.hash.slice(1), docs = id.startsWith('docs'), was = !$('docs').hidden;
    $('home').hidden = docs; $('docs').hidden = !docs;
    $('navdocs').toggleAttribute('aria-current', docs);
    document.title = docs ? 'Documentation, AI Examination Monitor' : 'AI Examination Monitor';
    const target = id && $(id);
    if (docs !== was || first || target) {
      if (target && id !== 'docs' && id !== 'home') target.scrollIntoView({ behavior: docs === was && !first ? 'smooth' : 'instant' });
      else scrollTo({ top: 0, behavior: 'instant' });
    }
    if (docs) mark(id === 'docs' ? 'docs-start' : id);
    first = false;
  }
  addEventListener('hashchange', route);
  route();
  const spy = new IntersectionObserver(es => { const e = es.find(x => x.isIntersecting); if (e) mark(e.target.id); }, { rootMargin: '-90px 0px -70% 0px' });
  document.querySelectorAll('.doc section').forEach(s => spy.observe(s));
}
