// Genera las páginas de proyecto, la versión inglesa (/en/) y el sitemap.
// Uso: npm run build (tras editar index.html, proyectos.html, translations.js o tools/projects.js)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { JSDOM } = require('jsdom');
const projects = require('./projects');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://castordafonte.github.io';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), s.replace(/[ \t]+$/gm, ''));
};
const urlOf = f => SITE + '/' + f.replace(/(^|\/)index\.html$/, '$1');

// Página española -> página inglesa
const EN = { 'index.html': 'en/index.html', 'proyectos.html': 'en/projects.html', 'waypoint.html': 'en/waypoint.html', 'showroom.html': 'en/showroom.html', 'dojo.html': 'en/dojo.html' };

function setHead(doc, { title, description, es, en, url, image, ld }) {
  const set = (sel, attr, value) => { const el = doc.querySelector(sel); if (el) el.setAttribute(attr, value); };
  doc.title = title;
  set('meta[name="description"]', 'content', description);
  for (const p of ['og:title', 'twitter:title']) set(`meta[property="${p}"]`, 'content', title);
  for (const p of ['og:description', 'twitter:description']) set(`meta[property="${p}"]`, 'content', description);
  for (const p of ['og:url', 'twitter:url']) set(`meta[property="${p}"]`, 'content', url);
  if (image) for (const p of ['og:image', 'twitter:image']) set(`meta[property="${p}"]`, 'content', image);
  set('link[rel="canonical"]', 'href', url);
  set('link[hreflang="es"]', 'href', es);
  set('link[hreflang="en"]', 'href', en);
  set('link[hreflang="x-default"]', 'href', en);
  if (ld) {
    let s = doc.querySelector('script[type="application/ld+json"]');
    if (!s) { s = doc.createElement('script'); s.type = 'application/ld+json'; doc.head.appendChild(s); }
    s.textContent = '\n' + JSON.stringify(ld, null, 2) + '\n';
  }
}

// ---------- Páginas de proyecto (ES) sobre la cabecera y el pie de proyectos.html ----------
function productMain(name, lang) {
  const p = projects[name], t = p[lang], en = lang === 'en';
  const Name = name[0].toUpperCase() + name.slice(1);
  return `
        <article class="container product">
            <p><a href="proyectos.html">${en ? 'All projects' : 'Todos los proyectos'}</a></p>
            <h1>${t.h1}</h1>
            <p>${t.intro}</p>
            <div class="project-actions">
                <a href="assets/downloads/${Name}_${p.version}.app" download class="btn btn-primary">${en ? 'Download' : 'Descargar'} ${Name} ${p.version} (.app)</a>
                <a href="https://github.com/castordafonte/${p.repo || 'bc-' + name}" target="_blank" rel="noopener" class="btn btn-outline">${en ? 'Source code on GitHub' : 'Código en GitHub'}</a>
                <a href="manual-${name}${en ? '-en' : ''}.html" class="btn btn-outline">${en ? 'User guide' : 'Manual de uso'}</a>
            </div>
            <img src="assets/images/projects/${name}/${t.shot}" alt="${t.shotAlt}">
${t.sections.map(([h, body]) => `            <h2>${h}</h2>\n            ${body}`).join('\n')}
            <h2>${en ? 'Frequently asked questions' : 'Preguntas frecuentes'}</h2>
${t.faq.map(([q, a]) => `            <h3>${q}</h3>\n            <p>${a}</p>`).join('\n')}
            <p>${en ? 'Built by' : 'Creado por'} <a href="index.html">Castor Dafonte</a>, ${en ? 'AI and Business Central software architect' : 'Software Architect en IA y Business Central'}.</p>
        </article>
    `;
}

function productHead(doc, name, lang) {
  const p = projects[name], t = p[lang], Name = name[0].toUpperCase() + name.slice(1);
  const es = urlOf(`${name}.html`), en = urlOf(`en/${name}.html`), url = lang === 'en' ? en : es;
  const image = `${SITE}/assets/images/og-${name}.png`;
  setHead(doc, {
    title: t.title, description: t.description, es, en, url, image,
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication', '@id': url + '#app', name: Name, description: t.description, url, image, inLanguage: lang,
          applicationCategory: 'BusinessApplication', applicationSubCategory: 'Dynamics 365 Business Central extension',
          operatingSystem: 'Dynamics 365 Business Central 28+', softwareVersion: p.version,
          downloadUrl: `${SITE}/assets/downloads/${Name}_${p.version}.app`,
          sameAs: `https://github.com/castordafonte/${p.repo || 'bc-' + name}`, license: 'https://opensource.org/licenses/MIT',
          isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
          author: { '@type': 'Person', '@id': SITE + '/#person', name: 'Castor Dafonte', url: SITE + '/' }
        },
        {
          '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Castor Dafonte', item: urlOf(lang === 'en' ? 'en/index.html' : 'index.html') },
            { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Projects' : 'Proyectos', item: urlOf(lang === 'en' ? 'en/projects.html' : 'proyectos.html') },
            { '@type': 'ListItem', position: 3, name: Name, item: url }
          ]
        }
      ]
    }
  });
}

for (const name of Object.keys(projects)) {
  const dom = new JSDOM(read('proyectos.html'));
  const doc = dom.window.document;
  doc.body.dataset.page = 'product';
  doc.querySelectorAll('.nav-link.active').forEach(a => { a.removeAttribute('aria-current'); });
  doc.querySelector('main').innerHTML = productMain(name, 'es');
  productHead(doc, name, 'es');
  write(`${name}.html`, dom.serialize() + '\n');
}

// ---------- Versión inglesa ----------
for (const [es, en] of Object.entries(EN)) {
  const dom = new JSDOM(read(es), { url: urlOf(es), runScripts: 'outside-only' });
  const win = dom.window, doc = win.document;
  doc.documentElement.lang = 'en';
  // Reutiliza las traducciones de la web
  vm.runInContext(read('translations.js') + '\n;updatePageContent();updateLanguageButtons();window.__t = translations.en;', dom.getInternalVMContext());
  const t = win.__t;
  const name = path.basename(es, '.html');

  const labels = {
    '.brand': ['aria-label', 'Castor Dafonte - Home'], 'nav.nav': ['aria-label', 'Main'], '.footer-nav': ['aria-label', 'Footer'],
    '.language-switcher': ['aria-label', 'Language'], '#theme-toggle': ['aria-label', 'Toggle theme'],
    '.mobile-menu-toggle': ['aria-label', 'Open menu'], '#scroll-to-top': ['aria-label', 'Back to top'], '.hero-badges': ['aria-label', 'Summary']
  };
  for (const [sel, [attr, v]] of Object.entries(labels)) doc.querySelectorAll(sel).forEach(el => el.setAttribute(attr, v));
  doc.querySelectorAll('.showcase').forEach(c => {
    const tabs = c.querySelectorAll('.shot-tab');
    c.querySelector('.showcase-shot').setAttribute('alt', tabs[0].textContent.replace(/^\d\. /, '') + ' - ' + c.id.replace('-card', ''));
  });

  const alt = { es: urlOf(es), en: urlOf(en), url: urlOf(en) };
  if (projects[name]) {
    doc.querySelector('main').innerHTML = productMain(name, 'en');
    productHead(doc, name, 'en');
  } else if (name === 'proyectos') {
    const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
    Object.assign(ld, { url: alt.url, name: t.prMetaTitle, inLanguage: 'en' });
    ld.mainEntity.itemListElement.forEach(i => { i.url = i.url.replace(SITE + '/', SITE + '/en/'); });
    setHead(doc, { ...alt, title: t.prMetaTitle, description: t.prMetaDescription, ld });
  } else {
    const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
    Object.assign(ld, { '@id': alt.url + '#profilepage', url: alt.url, name: t.metaTitle, inLanguage: 'en' });
    ld.mainEntity.description = t.metaDescription;
    ld.mainEntity.knowsAbout = ld.mainEntity.knowsAbout.map(k => ({ 'Inteligencia artificial': 'Artificial intelligence', 'IA generativa': 'Generative AI', 'Agentes de IA': 'AI agents', 'Copilot en Business Central': 'Copilot in Business Central', 'Migraciones C/AL a AL': 'C/AL to AL migrations', 'Integraciones REST': 'REST integrations' }[k] || k));
    ld.mainEntity.subjectOf.forEach(a => { a.url = a.url.replace(SITE + '/', SITE + '/en/'); a['@id'] = a.url + '#app'; });
    setHead(doc, { ...alt, title: t.metaTitle, description: t.metaDescription, ld });
  }
  doc.querySelector('meta[property="og:locale"]')?.setAttribute('content', 'en_US');
  doc.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', 'es_ES');

  // Desde /en/ las rutas relativas cuelgan de la raíz
  const map = f => (EN[f] ? '/' + EN[f].replace(/index\.html$/, '') : '/' + f);
  for (const attr of ['href', 'src', 'data-src']) {
    doc.querySelectorAll(`[${attr}]`).forEach(el => {
      const v = el.getAttribute(attr);
      if (/^(https?:|mailto:|tel:|#|\/|data:)/.test(v)) return;
      const [, file, rest] = v.match(/^([^?#]*)(.*)$/);
      el.setAttribute(attr, (file === 'index.html' && es !== 'index.html' ? '/en/' : map(file)) + rest);
    });
  }
  write(en, dom.serialize() + '\n');
}

// ---------- Sitemap ----------
const today = new Date().toISOString().slice(0, 10);
const pairs = [...Object.entries(EN).map(([a, b]) => [a, b]), ['manual-waypoint.html', 'manual-waypoint-en.html'], ['manual-showroom.html', 'manual-showroom-en.html'], ['manual-dojo.html', 'manual-dojo-en.html']];
const entry = (u, es, en) => `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
  </url>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(([a, b]) => [entry(urlOf(a), urlOf(a), urlOf(b)), entry(urlOf(b), urlOf(a), urlOf(b))]).join('\n')}
</urlset>
`);
console.log('OK');
