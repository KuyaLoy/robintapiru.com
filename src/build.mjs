// Writes the static pages into public/. Run: node src/build.mjs
// To add a site: one entry in src/projects.mjs, its screenshots through src/images.py, then run this again.
import fs from 'node:fs'; import path from 'node:path';
import homePage from './home.mjs';
import { groups, projects, jobs, skills, award, videos, quote, study } from './projects.mjs';

const SITE = 'https://kuyaloy.github.io/robintapiru.com/'; // on a custom domain: change this one line
const BASE = new URL(SITE).pathname;
const OUT = path.resolve(import.meta.dirname, '../public');
const WA = 'https://wa.me/971565944497?text=Hi%20Robin%2C%20I%20need%20a%20website.';
const MAIL = 'mailto:robintapiru0894@gmail.com?subject=Website%20quote&amp;body=Hi%20Robin%2C%0A%0AWhat%20the%20site%20is%20for%3A%0APages%20or%20features%20I%20need%3A%0ASites%20I%20like%3A%0AWhen%20I%20need%20it%3A%0A';

const esc = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const by = slug => projects.find(p => p.slug === slug) ?? (() => { throw new Error(`No project "${slug}"`); })();
const host = url => { const u = new URL(url); return u.host.replace(/^www\./, '') + (u.host.endsWith('github.io') ? u.pathname.replace(/\/$/, '') : ''); };
const cap = s => s[0].toUpperCase() + s.slice(1);

// Screenshot sizes. Everything uses the images.py sizes except the Spa Dental set, which was shot larger.
const KINDS = { home: [720, 1440], inner: [720, 1440], phone: [240, 480], photo: [450, 900] };
const SPECIAL = { 'spa-dental-home': [880, 1760], 'spa-dental-inner': [1000, 1600, 2624] };
const file = (slug, kind) => `${slug}-${slug === 'spa-dental' && kind === 'inner' ? 'inside' : kind}`;
function img(root, slug, kind, sizes, alt, attrs = 'loading="lazy"') {
  const widths = SPECIAL[`${slug}-${kind}`] ?? KINDS[kind], f = file(slug, kind);
  const src = w => { const p = `img/${f}-${w}.webp`; if (!fs.existsSync(path.join(OUT, p))) throw new Error(`Missing ${p}`); return root + p; };
  const [w, h] = size(`img/${f}-${widths.at(-1)}.webp`);
  return `<img ${attrs} src="${src(widths[0])}" srcset="${widths.map(x => `${src(x)} ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}">`;
}
function size(p) { // reads width and height from the WebP header (lossy VP8)
  const b = fs.readFileSync(path.join(OUT, p));
  if (b.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`Unexpected WebP type: ${p}`);
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

const top = (root, active) => `
<header class="top">
  <a class="mark" href="${root || './'}" aria-label="Robin Tapiru, home">Robin Tapiru</a>
  <nav aria-label="Main"><ul>${[[root + 'work/', 'Work', 'work'], [root + 'about/', 'About', 'about'], ['#contact', 'Contact', '']].map(([href, label, key]) => `<li><a href="${href}"${key && active === key ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav>
</header>`;

const contact = `
  <section class="end" id="contact" aria-labelledby="c">
    <h2 id="c">Need a website?</h2>
    <div class="end-row">
      <div class="acts"><a class="btn solid" href="${WA}">WhatsApp me</a><a class="btn" href="${MAIL}">Email me</a></div>
      <ul>
        <li><a href="tel:+971565944497">+971 56 594 4497</a></li>
        <li><a href="mailto:robintapiru0894@gmail.com">robintapiru0894@gmail.com</a></li>
        <li><a href="https://www.linkedin.com/in/mynameisloloy/">LinkedIn</a></li>
        <li><a href="https://github.com/KuyaLoy">GitHub</a></li>
      </ul>
    </div>
  </section>`;

const pages = [];
// tone: the client's colour (a class in site.css). script: a file in public/js.
function page({ url, title, share = title, desc, main, active, tone, ld, script }) {
  const root = '../'.repeat(url.split('/').length - 1), here = SITE + url;
  pages.push(url);
  write(url + 'index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${here}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(share)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${here}">
<meta property="og:image" content="${SITE}img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="I build websites. Robin Tapiru, front-end engineer in Dubai.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0c0f">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}img/apple-touch-icon.png">
<link rel="preload" href="${root}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}css/site.css">${script ? `\n<script type="module" src="${root}js/${script}"></script>` : ''}${ld ? `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body${tone ? ` class="toned ${tone}"` : ''}>
<a class="skip" href="#main">Skip to content</a>${top(root, active)}

<main id="main">
${main(root).trim()}
${contact}
</main>
<footer class="foot"><p class="giant" aria-hidden="true">Robin Tapiru</p><p>© 2026 Robin Tapiru, Dubai</p></footer>
</body>
</html>
`);
}
function write(p, s) { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); }

// A project card. shot: 'home' (desktop) or 'phone'. Links to the project page, or to the live site.
function card(root, p, shot, sizes) {
  const href = p.page ? `${root}work/${p.slug}/` : p.url;
  const body = `<span class="pic">${img(root, p.slug, shot, sizes, '')}</span><h3>${esc(p.name)}</h3><p>${esc(p.line)}</p>`;
  return `<li>${href ? `<a href="${href}">${body}</a>` : `<div class="flat">${body}</div>`}</li>`;
}

// ---------- Home
page({
  url: '', script: 'home.js',
  title: 'Robin Tapiru, web developer in Dubai: WordPress, Next.js, landing pages', // clients search for "web developer"; everywhere else the title is front-end engineer
  share: 'Robin Tapiru, front-end engineer in Dubai: WordPress, Next.js, landing pages',
  desc: 'Robin Tapiru is a front-end engineer in Dubai. See over a hundred websites, built, redesigned or looked after in WordPress, Next.js and Shopify, and ask for a quote.',
  ld: { '@context': 'https://schema.org', '@type': 'Person', name: 'Robin Tapiru', jobTitle: 'Front-end Engineer', url: SITE, email: 'robintapiru0894@gmail.com', telephone: '+971565944497', address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' }, sameAs: ['https://github.com/KuyaLoy', 'https://www.linkedin.com/in/mynameisloloy/'] },
  main: r => homePage({ r, by, img, esc, WA }),
});

// ---------- Work index
const COLS = { gulf: 'two', websites: 'two', updates: 'two' };
const cards = (r, l, shot, cols) => l.length ? `
    <ul class="cards ${cols}">
      ${l.map(p => card(r, p, shot, { two: '(min-width: 40rem) 46vw, 92vw', three: '(min-width: 60rem) 31vw, (min-width: 40rem) 46vw, 92vw', phones: '(min-width: 60rem) 15vw, (min-width: 40rem) 30vw, 45vw' }[cols])).join('\n      ')}
    </ul>` : '';
const names = l => l.length ? `
    <ul class="names">
      ${l.map(p => `<li><a href="${p.url}"><strong>${esc(p.name)}</strong><span>${esc(p.line)}</span></a></li>`).join('\n      ')}
    </ul>` : '';
page({
  url: 'work/', active: 'work',
  title: 'Work: websites, landing pages and shops | Robin Tapiru',
  desc: 'Over a hundred websites, landing pages and shops that front-end engineer Robin Tapiru built or worked on: clinics, gyms, caterers, trades and online shops.',
  main: r => `
  <section class="head split">
    <h1 class="huge">Work</h1>
    <p>Over a hundred websites, landing pages and shops I’ve built or worked on.</p>
    <ul class="jump">${groups.map(g => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join('')}</ul>
  </section>
${groups.map((g, i) => { const l = projects.filter(p => p.group === g.id), shot = l.filter(p => p.slug); return `
  <section class="group${i % 2 ? '' : ' white'}" id="${g.id}" aria-labelledby="${g.id}-title">
    <div class="group-head"><h2 id="${g.id}-title">${esc(g.title)}</h2><p>${esc(g.lead)}</p></div>${
    cards(r, shot.filter(p => !p.wide), g.shot ?? 'home', g.shot ? 'phones' : COLS[g.id] ?? 'three')}${
    cards(r, shot.filter(p => p.wide), 'home', 'three')}${names(l.filter(p => !p.slug))}
  </section>`; }).join('\n')}`,
});

// ---------- One page per main project, in the client's colour
const TONES = { 'spa-dental': 'gold', 'zl-entertainment': 'bronze', 'sync-health': 'sand', 'ufc-gym-australia': 'red', rateseeker: 'forest', 'benefit-allied-health': 'rose', 'hero-plumbing': 'blue', 'awan-buyers-agency': 'copper', 'mr-flow-plumbing': 'green', 'melton-plumbing': 'comic', 'test-tag-shop': 'steel', 'sps-plumbers': 'teal', 'sammys-catering': 'wine', betterkabugao: 'navy', 'pure-reformer': 'mocha' };
const own = projects.filter(p => p.page);
// Search and share text: the name, then as many whole sentences of the project text (or its shorter brief) as fit in 155 characters.
const describe = p => {
  let out = `${p.name}:`;
  for (const s of (p.brief ?? p.text).split(/(?<=\.) /)) { if (out.length + 1 + s.length > 155) break; out += ` ${s}`; }
  if (!out.endsWith('.')) throw new Error(`The first sentence of "${p.slug}" is too long for a description`);
  return out;
};
own.forEach((p, i) => {
  const also = p.also && by(p.also);
  const next = own[(i + 1) % own.length], shows = p.shows ?? 'the home page', tone = TONES[p.slug];
  if (!tone) throw new Error(`No colour for "${p.slug}": add it to TONES`);
  page({
    url: `work/${p.slug}/`, active: 'work', tone,
    title: `${p.name}: ${p.seo} | Robin Tapiru`, desc: describe(p),
    main: r => `
  <article>
    <div class="case">
      <header class="head split">
        <h1>${esc(p.name)}</h1>
        <p>${esc(p.text)}</p>
        <div class="acts"><a class="btn" href="${p.url}">Visit the site</a></div>
      </header>
      <div class="shots">
        <span class="wide">${img(r, p.slug, 'home', '(min-width: 60rem) 88vw, 92vw', `${p.name}, ${shows} on a desktop screen.`, 'fetchpriority="high"')}</span>
        <span class="tall">${img(r, p.slug, 'phone', '(min-width: 60rem) 18vw, 25vw', `${p.name}, ${shows} on a phone.`, '')}</span>
      </div>
    </div>

    <section class="work-done" aria-labelledby="part-title">
      <div>
        <h2 id="part-title">${esc(p.title)}</h2>
        <dl class="facts">
          <div><dt>${p.group === 'own' ? 'My part' : 'My part, as the developer'}</dt><dd>${esc(p.part)}</dd></div>
          <div><dt>Built with</dt><dd>${esc(p.built)}</dd></div>
          ${p.year ? `<div><dt>Live since</dt><dd>${esc(p.year)}</dd></div>` : ''}
          <div><dt>Address</dt><dd><a href="${p.url}">${esc(host(p.url))}</a></dd></div>
        </dl>
      </div>
      <ul class="did">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
    </section>
    ${p.inner ? `
    <figure class="inside">${img(r, p.slug, 'inner', '92vw', `${p.name}, ${p.inner}.`)}<figcaption>${esc(cap(p.inner))}.</figcaption></figure>` : ''}${also ? `
    <section class="also" aria-labelledby="also-title">
      <div class="group-head"><h2 id="also-title">The landing page</h2><p>${esc(also.line)}</p></div>
      <a href="${also.url}">${img(r, also.slug, 'home', '92vw', `${also.name}, on a desktop screen.`)}</a>
      <a class="btn" href="${also.url}">Visit the offer page</a>
    </section>` : ''}
  </article>

  <nav aria-label="More projects"><a class="next ${TONES[next.slug]}" href="${r}work/${next.slug}/"><span>Next project</span><strong>${esc(next.name)}</strong><span>${esc(next.line)}</span></a></nav>`,
  });
});

// ---------- About
page({
  url: 'about/', active: 'about',
  title: 'About Robin Tapiru, front-end engineer in Dubai',
  desc: 'Robin Tapiru is a front-end engineer, working on the web since 2017 and in Dubai since 2019. AI-assisted work, jobs, skills and contact.',
  main: r => `
  <section class="head">
    <h1>I’m a <span>front-end</span> engineer.</h1>
    <p>Working on the web since 2017, and in Dubai since 2019.</p>
  </section>

  <section class="bio" aria-label="About me">
    <figure><a href="${r}work/zl-entertainment/">${img(r, 'zl-entertainment', 'home', '(min-width: 60rem) 55vw, 92vw', 'ZL Entertainment home page, one of the sites Robin built in WordPress.', '')}</a><figcaption>ZL Entertainment, built in WordPress in 2026.</figcaption></figure>
    <div>
      <p>I’m Robin Tapiru, from Apayao in the Philippines. I studied computer programming, and worked on websites and business software there before I moved.</p>
      <p>Today I work mostly in WordPress and Next.js. I build custom themes, without a page builder, so the site matches the design and stays light.</p>
      <p>I’ve used AI tools every day since I joined AIIMS, a digital marketing agency, in 2024. Today that’s Claude, Codex, Antigravity and Muse. They make me faster, and I still review and test the work myself, so the quality stays the same. My projects have doubled over the past few years.</p>
      <p>I care about what happens after launch too: the forms that have to arrive, the old links that have to keep working, and the person who has to change a photo on a Sunday.</p>
    </div>
  </section>

  <section class="praise" aria-label="Recommendation">
    <figure><blockquote>“${esc(quote.text)}”</blockquote><figcaption>${esc(quote.by)}</figcaption></figure>
  </section>

  <section class="awards" aria-labelledby="award-title">
    <div><h2 id="award-title">${esc(award.name)}</h2><p>${esc(award.from)}</p></div>
    <figure>${img(r, 'award', 'photo', '(min-width: 60rem) 36vw, (min-width: 36rem) 32rem, 92vw', award.alt)}</figure>
  </section>

  <section class="group white" aria-labelledby="videos-title">
    <div class="group-head"><h2 id="videos-title">On camera</h2><p>Short videos I’ve made with AIIMS Changemakers. I also use AI tools for video editing.</p></div>
    <ul class="cards films">
      ${videos.map(([t, when, url, pic]) => `<li><a href="${url}" target="_blank" rel="noopener"><span class="pic"><img loading="lazy" src="${r}img/video-${pic}.webp" width="400" height="711" alt=""></span><h3>${esc(t)}</h3><p>${esc(when)}</p><p class="watch">Watch on ${url.includes('instagram.com') ? 'Instagram' : 'YouTube'} (new tab)</p></a></li>`).join('\n      ')}
    </ul>
  </section>

  <section class="rows" aria-labelledby="jobs-title">
    <h2 id="jobs-title">Where I’ve worked</h2>
    <ol>
      ${jobs.map(j => `<li><span>${esc(j.when)}</span><div><h3>${esc(j.role)}</h3><p class="at">${esc(j.at)}</p><p>${esc(j.text)}</p></div></li>`).join('\n      ')}
    </ol>
  </section>

  <section class="rows white" aria-labelledby="skills-title">
    <h2 id="skills-title">What I work with</h2>
    <ul>
      ${skills.map(([k, v]) => `<li><h3>${esc(k)}</h3><p>${esc(v)}</p></li>`).join('\n      ')}
    </ul>
  </section>

  <section class="rows" aria-labelledby="study-title">
    <h2 id="study-title">Courses and education</h2>
    <ul>
      ${study.map(([y, n, w]) => `<li><span>${y}</span><div><h3>${esc(n)}</h3><p>${esc(w)}</p></div></li>`).join('\n      ')}
    </ul>
  </section>`,
});

// ---------- 404 (GitHub Pages serves it at any depth, so it needs the site's base path)
write('404.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="${BASE}">
<title>Page not found | Robin Tapiru</title>
<meta name="robots" content="noindex">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header class="top"><a class="mark" href="./">Robin Tapiru</a><nav aria-label="Main"><ul><li><a href="work/">Work</a></li><li><a href="about/">About</a></li></ul></nav></header>
<main class="head lost">
  <h1>This page doesn’t exist.</h1>
  <p>The link may be old or mistyped.</p>
  <a class="btn solid" href="./">Go to the home page</a>
</main>
</body>
</html>
`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(u => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${pages.length} pages, ${projects.length} projects`);
