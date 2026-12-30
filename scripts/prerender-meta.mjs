// After `vite build`: write dist/<route>/index.html for every route with that route's own
// title, description, canonical and social tags, plus a <noscript> summary, so crawlers and
// link-preview bots that don't run JavaScript still get correct, unique metadata per page.
// Canonical, sitemap and crawler links use the trailing-slash address (/pricing/): the live Render
// site does not apply the rewrites in render.yaml, so /pricing gets the home page's HTML, while
// /pricing/ is served dist/pricing/index.html directly with this page's own tags.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const seo = JSON.parse(readFileSync('src/data/seo.json', 'utf8'));
const sol = JSON.parse(readFileSync('src/data/solutions.json', 'utf8'));
for (const s of sol.solutions) {
  seo.routes['/solutions/' + s.slug] = {
    title: s.title, description: s.description, h1: s.h1,
    summary: s.intro + ' ' + s.groups.map((g) => g.heading + ': ' + g.items.join(', ') + '.').join(' ') + ' ' + (s.sections || []).map((x) => x.heading + '. ' + (x.steps || []).map((st) => st[0] + '. ' + st[1]).join(' ') + ' ' + (x.paragraphs || []).join(' ')).join(' ') + ' ' + s.faqs.map((f) => f.q + ' ' + f.a).join(' '),
    solution: true,
  };
}
const vp = JSON.parse(readFileSync('src/data/videoPages.json', 'utf8'));
for (const v of vp.videos) {
  seo.routes['/videos/' + v.slug] = {
    title: `${v.title} (video) | XionERP`, description: `${v.blurb} Watch the XionERP video.`, h1: v.title,
    summary: v.paragraphs.join(' ') + ' In this video: ' + v.points.join('; ') + '.',
  };
}
const dist = 'dist';
const base = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const nav = Object.entries(seo.routes).map(([p, r]) => `<a href="${p === '/' ? '/' : p + '/'}">${esc(r.h1)}</a>`).join(' ');
const today = new Date().toISOString().slice(0, 10);
const prio = { '/': '1.0', '/pricing': '0.9', '/compliance': '0.9', '/solutions': '0.9' };
writeFileSync(join(dist, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + Object.entries(seo.routes).map(([p, r]) => `  <url><loc>${seo.origin}${p === '/' ? '/' : p + '/'}</loc><priority>${prio[p] || (r.solution ? '0.8' : '0.6')}</priority></url>`).join('\n') + '\n</urlset>\n');

function page(path, r) {
  const url = seo.origin + (path === '/' ? '/' : path + '/');
  let h = base;
  const rep = (re, to) => { if (!re.test(h)) throw new Error('missing ' + re + ' for ' + path); h = h.replace(re, to); };
  rep(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`);
  rep(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(r.description)}" />`);
  rep(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(r.title)}" />`);
  rep(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(r.description)}" />`);
  rep(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  rep(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  rep(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(r.title)}" />`);
  rep(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(r.description)}" />`);
  rep(/<div id="root"><\/div>/, `<div id="root"></div>\n    <noscript><h1>${esc(r.h1)}</h1><p>${esc(r.summary)}</p><nav>${nav}</nav></noscript>`);
  return h;
}

// Every page needs its own rewrite in render.yaml, ahead of the catch-all (see the note there).
const rules = readFileSync('render.yaml', 'utf8');
const unruled = Object.keys(seo.routes).filter((p) => p !== '/' && !new RegExp('source: ' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\n\\s*destination: ' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/index.html').test(rules));
if (unruled.length) throw new Error('render.yaml has no rewrite for: ' + unruled.join(', ') + '. Add one per page before the catch-all.');

for (const [path, r] of Object.entries(seo.routes)) {
  const html = page(path, r);
  if (path === '/') writeFileSync(join(dist, 'index.html'), html);
  else { mkdirSync(join(dist, path), { recursive: true }); writeFileSync(join(dist, path, 'index.html'), html); }
}
// 404.html: Render serves it with a real 404 status for any address that has no file (needs no
// catch-all rewrite in Render; see /academy/verify/* there). noindex so it is never listed.
{
  let h = base;
  const rep = (re, to) => { if (!re.test(h)) throw new Error('missing ' + re + ' for 404'); h = h.replace(re, to); };
  rep(/<title>[^<]*<\/title>/, '<title>Page not found | XionERP</title>');
  rep(/<link rel="canonical" href="[^"]*"\s*\/?>/, '');
  rep(/<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex" />');
  rep(/<div id="root"><\/div>/, `<div id="root"></div>\n    <noscript><h1>Page not found</h1><p>This address does not exist.</p><nav>${nav}</nav></noscript>`);
  writeFileSync(join(dist, '404.html'), h);
}
console.log('prerendered meta for', Object.keys(seo.routes).length, 'routes');
