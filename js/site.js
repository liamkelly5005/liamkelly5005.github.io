{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EMAIL = 'liamkelly5005@gmail.com';
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => window.gsap && !calm.matches;

$('#yr').textContent = new Date().getFullYear();

/* ---- email: open the mail app, and copy the address in case there isn't one ---- */
const toast = $('#toast'); let toastTimer;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 5000); };
const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); return true; } catch { return false; } };
$$('[data-email]').forEach(a => a.addEventListener('click', async () => {
  say(await copy() ? `Opening your mail app. Address copied: ${EMAIL}` : `Opening your mail app. My address: ${EMAIL}`);
}));
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  if (await copy()) { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 2500); say('Email address copied'); }
  else { getSelection().selectAllChildren($('#addr')); say('Address selected. Press Ctrl or Cmd and C to copy it.'); }
});

/* ---- phone menu ---- */
const burger = $('.burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.bar')) setMenu(false); });

/* ---- job match ----
   ASKS: what an ad can ask for, as phrases to look for.
   DONE: what Liam has done, and how strongly each thing answers an ask (3 = direct, 2 = good).
   Add a new project or job by adding a line to DONE. */
const ASKS = {
  digital: /digital marketing|digital campaigns?|digital channels?|content marketing|email marketing|marketing campaigns?|hubspot|inbound/,
  marketing: /marketing|marketers?/,
  search: /seo|search engine optimi[sz]ation|aeo|answer engines?|ai search|organic search/,
  social: /social media|social content|content creat(?:ion|ors?)|creators?|influencers?|tiktok|instagram/,
  brand: /brand ambassadors?|brand awareness|brands?/,
  events: /events?|conferences?|activations?|summits?/,
  customer: /customer (?:service|needs|experience|journey|insight|advice)s?|customers?|clients?|shoppers?/,
  sales: /sales|selling|retail/,
  talk: /communicat(?:e|es|or|ion|ing)(?: skills)?|interpersonal/,
  listen: /good listener|active listening|listening skills/,
  guests: /guests?|hospitality|front of house/,
  pitch: /present(?:ing|ations?| (?:your )?ideas)|pitch(?:es|ing)?|storytelling/,
  team: /team ?work|team ?players?|collaborat(?:e|es|ing|ion|ive)|cross-functional|(?:in|as|with|part of) a (?:small )?team/,
  lead: /leadership|lead a team|team leader|leading a team/,
  drive: /initiative|self-starter|proactive|take ownership|entrepreneurial/,
  strategy: /strateg(?:y|ic|ies)|business plans?|recommendations?|growth plans?/,
  consulting: /consult(?:ing|ants?|ancy)|case stud(?:y|ies)|business cases?|advisory/,
  problem: /problem[- ]solv(?:ing|ers?)|solv(?:e|ing) problems/,
  startup: /start-?ups?|founders?|entrepreneurs?(?:hip)?|venture capital|investors?|early-stage/,
  ai: /artificial intelligence|generative ai|ai(?:[- ]tools?)?|large language models?|chatgpt|claude/,
  automate: /automat(?:e|es|ed|ing|ions?)|workflows?|process improvements?/,
  product: /product (?:management|development|design|managers?|teams?)|prototyp(?:e|es|ing)|build(?:ing)? (?:internal )?tools|internal tools|web apps?|software/,
  organise: /organi[sz](?:ed|ation(?:al)? skills)|deadlines?|project management|coordinat(?:e|es|ing|ion)|attention to detail|multi-?task(?:ing)?|prioriti[sz](?:e|ing)/,
  degree: /business degree|marketing degree|degree|undergraduates?|bachelor(?:’|')?s?|students?|2[.:]1|honours/,
  pricing: /pricing|commercial(?:ly)?(?: awareness| aware)?/
};
const DONE = [
  { t: 'CALLAB, my internship tracker', to: '#callab', d: 'I built my own tool for every application, deadline, interview and follow-up.', a: { ai: 3, automate: 3, product: 3, organise: 3, problem: 3, drive: 3 } },
  { t: 'OptimizedIn, built in one hackathon', to: '#optimizedin', d: 'My team built a CV and LinkedIn tool, priced it for students and pitched it live.', a: { product: 3, startup: 2, team: 2, pitch: 2, pricing: 3 } },
  { t: 'Second place at Deloitte x ISCG', to: '#coill', d: 'My team of five weighed three routes for Coill and pitched a five-year plan.', a: { consulting: 3, strategy: 3, pitch: 3, team: 3, problem: 2 } },
  { t: 'Sales Assistant, Holland & Barrett', to: '#hb', d: 'I find out what each customer needs and give advice they can act on.', a: { customer: 3, sales: 3, talk: 3, listen: 3 } },
  { t: 'Team Lead, Rebase at Baseline', to: '#rebase', d: 'I led a team of five at a pre-seed event for founders and investors.', a: { events: 2, startup: 3, lead: 3 } },
  { t: 'Brand Ambassador, Frontline Ventures', to: '#frontline', d: 'I welcomed guests at the Investor Summit and helped set up the stages.', a: { events: 3, brand: 3, guests: 3, startup: 2 } },
  { t: 'College Creator Cup, Fearless Media', to: '#creator-cup', d: 'I was there from stage setup to the final five and helped pick the winner.', a: { social: 3 } },
  { t: 'Digital marketing certificates', to: '#education', d: 'HubSpot Academy, plus a Level 5 with Distinction.', a: { digital: 3, marketing: 2 } },
  { t: 'AEO Fundamentals, HubSpot Academy', to: '#education', d: 'A certificate in answer engine optimisation.', a: { search: 3 } },
  { t: 'BSc Marketing, Innovation & Technology', to: '#education', d: 'Dublin City University. First Class Honours in year one.', a: { degree: 2, marketing: 2 } }
];

const ADS = {
  marketing: `Marketing Intern

We need someone to:
• Run digital campaigns
• Make social media content
• Help at events and look after guests
• Keep our brand consistent

It helps if you know Google Analytics.`,
  consulting: `Consulting Placement

We need someone to:
• Work on strategy projects
• Solve problems for our clients
• Present ideas to senior people

You should be on track for a 2.1 degree.
It helps if you know Excel and PowerPoint.`,
  sales: `Sales Intern

We need someone to:
• Talk to customers and find out what they need
• Meet founders at conferences
• Take the initiative and follow up
• Keep track of deadlines

It helps if you know Salesforce.`,
  ai: `AI and Operations Intern

We need someone to:
• Try out new AI tools
• Automate slow, manual work
• Present ideas to the team
• Learn how a startup runs

It helps if you know Python.`
};

const desk = $('.desk'), list = $('#fit-list'), read = $('#ad-read'), text = $('#ad-text'), err = $('#ad-err');
const ALL = Object.entries(ASKS).map(([k, r]) => [k, new RegExp(`(?<![\\w-])(?:${r.source})(?![\\w-])`, 'gi')]);
const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const node = (tag, txt, cls) => { const e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; };
let own = false, tl;

/* Up to three matches. Each ask is answered once, by the thing that answers it best,
   so every yellow word in the ad has one partner in the list. */
const scan = ad => {
  const hits = [];
  for (const [k, re] of ALL) for (const m of ad.matchAll(re)) hits.push({ k, s: m.index, e: m.index + m[0].length });
  hits.sort((a, b) => (b.e - b.s) - (a.e - a.s) || a.s - b.s);
  const mark = {}, taken = [];
  for (const h of hits) if (!mark[h.k] && !taken.some(t => h.s < t.e && h.e > t.s)) { mark[h.k] = h; taken.push(h); }
  const open = new Set(Object.keys(mark)), fits = [];
  while (fits.length < 3) {
    let best = null;
    for (const d of DONE) {
      if (fits.some(f => f.t === d.t)) continue;
      const keys = Object.keys(d.a).filter(k => open.has(k)).sort((x, y) => d.a[y] - d.a[x]).slice(0, 4);
      const score = keys.reduce((n, k) => n + d.a[k] ** 1.5, 0);
      if (score > (best?.score || 0)) best = { ...d, keys, score };
    }
    if (!best) break;
    Object.keys(best.a).forEach(k => open.delete(k));
    best.keys.sort((x, y) => mark[x].s - mark[y].s);
    best.words = best.keys.map(k => ad.slice(mark[k].s, mark[k].e).replace(/\s+/g, ' '));
    fits.push(best);
  }
  /* same order as the ad, so the two sides read down together */
  fits.sort((x, y) => mark[x.keys[0]].s - mark[y.keys[0]].s);
  const marks = fits.flatMap((f, i) => f.keys.map(k => ({ ...mark[k], i }))).sort((a, b) => a.s - b.s);
  return { fits, marks };
};

const show = (ad, animate = true) => {
  const { fits, marks } = scan(ad), n = fits.length;
  /* ad text goes in as text, never as HTML */
  read.replaceChildren(); let at = 0;
  for (const m of marks) {
    const el = node('mark', ad.slice(m.s, m.e)); el.dataset.i = m.i;
    read.append(ad.slice(at, m.s), el); at = m.e;
  }
  read.append(ad.slice(at)); read.scrollTop = 0; desk.classList.remove('dim');

  $('#fit-count').textContent = n ? `${n} ${n === 1 ? 'match' : 'matches'} found` : '';
  $('#fit-cols').hidden = !n; $('#fit-mail').hidden = false;
  list.replaceChildren(...fits.map((f, i) => {
    const li = node('li'), need = node('div', '', 'need'), got = node('div', '', 'got'), a = node('a', f.t);
    a.href = f.to;
    need.append(...f.words.map(w => { const m = node('mark', w); m.dataset.i = i; return m; }));
    got.append(a, node('p', f.d)); li.append(need, got);
    const light = on => { desk.classList.toggle('dim', on); desk.querySelectorAll('mark').forEach(m => m.classList.toggle('on', on && m.dataset.i == i)); };
    li.addEventListener('pointerenter', e => e.pointerType === 'mouse' && light(true)); li.addEventListener('pointerleave', () => light(false));
    a.addEventListener('focus', () => light(a.matches(':focus-visible'))); a.addEventListener('blur', () => light(false));
    return li;
  }));
  $('#fit-gap').textContent = n ? '' : 'I couldn’t find a match in that. Try pasting more of the ad, or just email me.';

  const body = n ? `Hi Liam,\n\nYour site matched you to a role I’m hiring for:\n${fits.map(f => `- ${join(f.words)}: ${f.t}`).join('\n')}\n\n` : 'Hi Liam,\n\n';
  $('#fit-mail').href = `mailto:${EMAIL}?subject=${encodeURIComponent('A role that might fit you')}&body=${encodeURIComponent(body)}`;

  tl?.progress(1).kill(); tl = null;
  if (animate && motion() && n) {
    /* one match at a time: the words light up in the ad, then their answer appears beside them */
    tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    fits.forEach((f, i) => {
      const t = .15 + i * .75, li = list.children[i];
      tl.fromTo(read.querySelectorAll(`mark[data-i="${i}"]`), { '--p': '0%' }, { '--p': '100%', duration: .4, stagger: .1 }, t)
        .fromTo(li, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45, clearProps: 'all' }, t + .3);
    });
  }
};

const press = b => $$('.samples button').forEach(x => x.setAttribute('aria-pressed', x === b));
const mode = writing => {
  $('#ad-write').hidden = $('#ad-go').hidden = !writing;
  read.hidden = writing; $('#ad-edit').hidden = writing || !own;
  $('#ad-note').textContent = writing || own ? 'Stays in your browser. Nothing is sent.' : 'Example ad, made up for this page.';
  err.textContent = ''; text.removeAttribute('aria-invalid');
};
const write = () => {
  tl?.progress(1).kill(); tl = null;
  press($('#ad-own')); mode(true); desk.classList.remove('dim');
  list.replaceChildren(); $('#fit-cols').hidden = true; $('#fit-mail').hidden = true; $('#fit-count').textContent = '';
  $('#fit-gap').textContent = 'Paste your job ad and press “Show what fits”. My matching experience will appear here.';
  text.focus();
};

$$('[data-sample]').forEach(b => b.addEventListener('click', () => { own = false; press(b); mode(false); show(ADS[b.dataset.sample]); }));
$('#ad-own').addEventListener('click', write);
$('#ad-edit').addEventListener('click', write);
$('#ad-form').addEventListener('submit', e => {
  e.preventDefault();
  const ad = text.value.trim();
  if (ad.length < 20) { err.textContent = ad ? 'That’s very short. Paste the whole ad.' : 'Paste a job ad first.'; text.setAttribute('aria-invalid', 'true'); text.focus(); return; }
  own = true; mode(false); show(ad); read.focus({ preventScroll: true });
});
text.addEventListener('input', () => { if (err.textContent) { err.textContent = ''; text.removeAttribute('aria-invalid'); } });

/* ---- first load ---- */
show(ADS.marketing, false);
const begin = () => {
  /* highlight the sample the first time the tool is on screen */
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); const b = $('[data-sample][aria-pressed=true]'); if (b) show(ADS[b.dataset.sample]); } }, { threshold: .45 });
  seen.observe($('.paper'));
  /* the outcome in each project heading gets highlighted once, as it comes into view */
  const late = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    late.unobserve(e.target); gsap.to(e.target, { '--p': '100%', duration: .6, ease: 'power2.inOut', delay: .15 });
  }), { rootMargin: '0px 0px -18% 0px' });
  $$('.late').forEach(m => late.observe(m));
};

/* the opening plays in CSS. When it ends, or on any click, key or scroll, take it away and run the highlighter once. */
const cover = $('.open'), root = document.documentElement;
if (motion() && root.classList.contains('intro')) {
  const quit = ['pointerdown', 'wheel', 'touchmove', 'keydown'], line = $('.hero .sweep');
  const seenIt = getComputedStyle(cover).visibility === 'hidden';
  const done = () => {
    if (!cover.isConnected) return;
    quit.forEach(t => removeEventListener(t, done)); cover.remove(); root.classList.remove('intro'); begin();
    if (!seenIt) gsap.to(line, { '--p': '100%', duration: .4, ease: 'power2.inOut', delay: .1 });
  };
  $$('.late').forEach(m => m.style.setProperty('--p', '0%'));
  if (seenIt) done();
  else {
    line.style.setProperty('--p', '0%');
    cover.addEventListener('animationend', e => e.target === cover && done());
    quit.forEach(t => addEventListener(t, done, { passive: true }));
  }
} else {
  cover.remove(); root.classList.remove('intro');
  if (motion()) begin();
}

/* ---- event photos: drift slowly with a mouse, plain swipe on touch or with reduced motion ---- */
if (window.gsap) gsap.matchMedia().add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
  const strip = $('#strip'), row = strip.querySelector('ul'), hold = $('#hold'), items = [...row.children];
  let held = false;
  strip.scrollLeft = 0; strip.classList.add('drift'); strip.removeAttribute('tabindex'); hold.hidden = false;
  /* enough copies of the set to cover the widest screen while it loops */
  const full = row.scrollWidth, sets = Math.ceil(Math.max(innerWidth, screen.width) / full) + 1;
  const copies = Array.from({ length: sets - 1 }, () => items.map(li => { const c = li.cloneNode(true); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); row.append(c); return c; })).flat();
  const edge = () => $('#events h2').getBoundingClientRect().left;
  const drift = gsap.fromTo(row, { xPercent: 0 }, { xPercent: -100 / sets, duration: 70, ease: 'none', repeat: -1, paused: true });
  const place = li => drift.progress((((li.offsetLeft - items[0].offsetLeft - edge()) / (row.scrollWidth / sets)) % 1 + 1) % 1);
  place(items[0]);
  let onScreen = false;
  const go = () => gsap.to(drift, { timeScale: held ? 0 : 1, duration: .6, overwrite: true });
  const vis = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; drift.paused(!onScreen); });
  vis.observe(strip);
  const toggle = () => { held = !held; hold.textContent = held ? 'Play photos' : 'Pause photos'; go(); };
  /* a match that points at one of these photos brings it to the left edge and waits there */
  const jump = e => {
    const li = e.target.closest('#fit-list a') && items.find(i => '#' + i.id === e.target.closest('a').getAttribute('href'));
    if (!li) return;
    place(li);
    if (!held) toggle(); drift.timeScale(0);
  };
  hold.addEventListener('click', toggle); document.addEventListener('click', jump);
  return () => {
    vis.disconnect(); copies.forEach(c => c.remove()); strip.classList.remove('drift'); strip.tabIndex = 0; hold.hidden = true; hold.textContent = 'Pause photos';
    hold.removeEventListener('click', toggle); document.removeEventListener('click', jump);
  };
});

/* ---- pictures: fetched early, then each fades in once it is ready and on screen, so none pop up ---- */
if (motion() && 'IntersectionObserver' in window) {
  /* the event photos are always moving, so they fade in together */
  const group = i => i.closest('.strip') || i;
  const inside = t => t.matches('img') ? [t] : [...t.querySelectorAll('img')];
  const pics = $$('main img').filter(i => !i.closest('.hero') || !i.complete);
  pics.forEach(i => i.classList.add('wait'));
  const look = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    look.unobserve(e.target);
    const imgs = inside(e.target);
    imgs.forEach(i => { i.loading = 'eager'; });
    Promise.all(imgs.map(i => i.decode().catch(() => {}))).then(() => inside(e.target).forEach(i => i.classList.remove('wait')));
  }), { rootMargin: '0px 0px -6% 0px' });
  new Set(pics.map(group)).forEach(t => look.observe(t));
  const early = () => pics.forEach(i => { i.loading = 'eager'; });
  if (document.readyState === 'complete') early(); else addEventListener('load', early);
}
}
