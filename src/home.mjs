// The Home page. Used by build.mjs.
// Idea: the page itself is only ink and white. Every colour on it belongs to a client's site.
const floor = ['gebal-group', 'zl-entertainment', 'ambassador', 'ufc-gym-australia', 'padel-kult', 'sync-health', 'clarence-house', 'house-of-perfumes', 'rateseeker', 'passant-aldeeb', 'hero-plumbing', 'atelier', 'football-kult', 'soma', 'mr-flow-plumbing', 'awan-buyers-agency', 'sammys-catering', 'house-down-under', 'test-tag-shop', 'dc-smoke', 'spa-dental', 'melton-plumbing', 'benefit-allied-health', 'jg-vertical'];

// slug, tone (a colour pair in home.css), what the project is, said to a client, his part (default: `part` in projects.mjs)
export const stages = [
  ['ambassador', 'orange', 'An English school in Dubai. One page that leads to WhatsApp.'],
  ['passant-aldeeb', 'cobalt', 'A brand strategist for companies in the Gulf. One page, one free session to book.'],
  ['gebal-group', 'rust', 'Playgrounds, parks and outdoor spaces across the GCC.', 'WordPress website build'],
  ['spa-dental', 'gold', 'A dental clinic in Sydney, shown like a gallery.'],
  ['ufc-gym-australia', 'red', 'Five gyms, each with its own site, and one page to find yours.'],
  ['sync-health', 'sand', 'A medical centre with every service in one calm place.'],
];

const names = ['house-of-perfumes', 'padel-kult', 'football-kult', 'zl-entertainment', 'hero-plumbing', 'sammys-catering', 'mr-flow-plumbing', 'rateseeker', 'benefit-allied-health', 'clarence-house', 'awan-buyers-agency', 'betterkabugao'];

export default function home({ r, by, img, esc, WA }) {
  const words = s => s.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const tiles = floor.map(s => `<img src="${r}img/wall/${s}.webp" width="560" height="319" alt="" decoding="async">`).join('');
  return `
  <section class="hero" aria-labelledby="h">
    <h1 id="h">I build websites.</h1>
    <div class="intro">
      <p>I’m Robin Tapiru, a senior web developer in Dubai. Over a hundred websites so far: built, redesigned or looked after.</p>
      <div class="acts"><a class="btn solid" href="${WA}">WhatsApp me</a><a class="btn" href="#work">See the work</a></div>
    </div>
    <div class="floor" aria-hidden="true"><div class="plane"><div class="run">${tiles}${tiles}</div></div></div>
    <button class="hold" type="button" aria-pressed="false">Pause</button>
  </section>

  <section class="say" aria-label="What I do">
    <p class="light">${words('You bring the design, or just the idea. I turn it into a site that loads fast, fits every phone, and that your own team can change without calling me.')}</p>
  </section>

  <div class="stages" id="work">
    ${stages.map(([slug, tone, text, role]) => { const p = by(slug), href = p.page ? `${r}work/${slug}/` : p.url; return `<section class="stage ${tone}" aria-labelledby="s-${slug}">
      <div class="stage-in">
        <h2 id="s-${slug}">${esc(p.name)}</h2>
        <div class="stage-text"><p>${esc(text)}</p><p class="role">${esc(role ?? p.part)}</p><a class="btn" href="${href}">${p.page ? 'See the project' : 'Visit the site'}</a></div>
        <div class="shots" aria-hidden="true">
          <span class="wide">${img(r, slug, 'home', '(min-width: 60rem) 62vw, 92vw', '')}</span>
          <span class="tall">${img(r, slug, 'phone', '(min-width: 60rem) 15vw, 28vw', '')}</span>
        </div>
      </div>
    </section>`; }).join('\n    ')}
  </div>

  <section class="index" aria-labelledby="i">
    <div class="index-head"><h2 id="i">More sites I’ve worked on</h2><p>Shops, clinics, venues and a small town.</p></div>
    <ul>
      ${names.map(s => { const p = by(s); return `<li><a href="${p.page ? `${r}work/${s}/` : p.url}"><span class="name">${esc(p.name)}</span><span class="kind">${esc(p.line.split('. ')[0].replace(/\.$/, ''))}</span>${img(r, s, 'home', '(min-width: 60rem) 26rem, 30vw', '')}</a></li>`; }).join('\n      ')}
    </ul>
    <a class="btn" href="${r}work/">See all websites</a>
  </section>

  <section class="offer" aria-labelledby="o">
    <h2 id="o">What I can do for you</h2>
    <ul>
      <li><h3>Company websites</h3><p>In WordPress, with a dashboard your team can use.</p></li>
      <li><h3>Landing pages</h3><p>One page for one offer, season or campaign.</p></li>
      <li><h3>Online shops</h3><p>Shopify or WooCommerce: menus, product pages and filters.</p></li>
      <li><h3>Next.js sites</h3><p>For when speed and motion matter most.</p></li>
      <li><h3>AI-built sites, fixed</h3><p>Made it with AI and got stuck? I find what’s broken, fix it and get it ready to launch.</p></li>
      <li><h3>Consulting</h3><p>Advice on your site, your code or your AI workflow, before you spend more on it.</p></li>
    </ul>
    <ol>
      <li><h3>Tell me the goal</h3><p>What it’s for, who it’s for, and sites you like.</p></li>
      <li><h3>Get a plan and price</h3><p>In writing, before any work starts.</p></li>
      <li><h3>Check the preview</h3><p>On your own phone. Send me your changes.</p></li>
      <li><h3>Go live</h3><p>I test every form and link, then launch.</p></li>
    </ol>
  </section>

  <section class="me" aria-labelledby="m">
    <h2 id="m">You deal with me, from the first message to launch.</h2>
    <div><p>I’m a front-end engineer from Apayao in the Philippines, in web development since 2017 and working in Dubai since 2019. I use AI tools to deliver faster, and I check the work myself. In 2026 my agency gave me its Craft of Code award for web development.</p><a class="btn" href="${r}about/">More about me</a></div>
  </section>`;
}
