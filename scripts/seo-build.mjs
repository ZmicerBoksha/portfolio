/**
 * Post-build SEO step (runs after `vite build`).
 *
 * The site is a SPA with client-side language switching, but search engines
 * need crawlable, indexable URLs per language. This script:
 *
 *  1. Injects canonical / hreflang / og:url / og:image / Twitter card /
 *     Schema.org Person JSON-LD into the built root index.html.
 *  2. Duplicates the app into dist/en/ and dist/ru/ with per-language static
 *     <head> metadata (title, description, OG, canonical, JSON-LD), so each
 *     language version is independently indexable. GitHub Pages serves
 *     /portfolio/en/ → dist/en/index.html natively (directory index).
 *  3. Writes robots.txt and sitemap.xml into dist/.
 *
 * Asset URLs stay absolute (/portfolio/assets/…), so the duplicated pages
 * resolve them correctly from any path depth.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url)) + '/..';
const dist = join(root, 'dist');

// Production origin. GitHub Pages serves project sites from /<repo-name>/.
const SITE = 'https://zmicerboksha.github.io/portfolio/';

// Translations are plain TS modules with type-only imports — Node ≥ 23.6
// strips the types natively, so no build step is needed for this script.
const { en } = await import(join(root, 'src/i18n/translations/en.ts'));
const { ru } = await import(join(root, 'src/i18n/translations/ru.ts'));

const GITHUB = 'https://github.com/ZmicerBoksha';
const LINKEDIN = 'https://www.linkedin.com/in/dmitry-boksha-35b311a2/';
const TELEGRAM = 'https://t.me/DmitryBoksha';
const EMAIL = 'zmicerboksha@gmail.com';

/** Escape a string for use inside a double-quoted HTML attribute. */
function esc(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Replace the first occurrence of `search`; throw if absent (keeps script honest). */
function replaceOnce(html, search, replacement) {
  const needle = typeof search === 'string' ? search : search.source;
  if (!html.includes(needle)) {
    throw new Error(`seo-build: expected to find in HTML: ${needle.slice(0, 80)}…`);
  }
  // Function replacer so `$&`-style patterns inside the replacement are literal.
  return html.replace(search, () => replacement);
}

/** Schema.org Person markup with only verifiable, on-page data. */
function personJsonLd({ name, alternateName, url }) {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name,
      alternateName,
      jobTitle: 'Senior Frontend Engineer',
      email: `mailto:${EMAIL}`,
      url,
      sameAs: [GITHUB, LINKEDIN, TELEGRAM],
      knowsAbout: [
        'Frontend Development',
        'Frontend Architecture',
        'Microfrontends',
        'Web Application Development',
        'React',
        'TypeScript',
        'JavaScript',
        'Next.js',
        'Redux',
        'MobX',
      ],
    },
    null,
    2,
  );
}

/** The SEO block injected between the SEO-BUILD anchor comments. */
function seoBlock({ canonicalUrl, ogLocale, jsonLd, meta }) {
  const image = `${SITE}og-image.png`;
  return `    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="en" href="${SITE}en/" />
    <link rel="alternate" hreflang="ru" href="${SITE}ru/" />
    <link rel="alternate" hreflang="x-default" href="${SITE}en/" />

    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:locale:alternate" content="${ogLocale === 'en_US' ? 'ru_RU' : 'en_US'}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Dmitry Boksha — Senior Frontend Engineer. React, TypeScript, Frontend Architecture." />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.ogTitle)}" />
    <meta name="twitter:description" content="${esc(meta.ogDescription)}" />
    <meta name="twitter:image" content="${image}" />

    <script type="application/ld+json">
${jsonLd}
    </script>`;
}

const ANCHOR = /<!-- SEO-BUILD-START -->[\s\S]*?<!-- SEO-BUILD-END -->/;

function injectSeo(html, block) {
  if (!ANCHOR.test(html)) throw new Error('seo-build: SEO-BUILD anchor comments not found in index.html');
  return html.replace(ANCHOR, () => `<!-- SEO-BUILD-START -->\n${block}\n    <!-- SEO-BUILD-END -->`);
}

/** Localize the shared head: <html lang>, title, description, OG title/description. */
function localizeHead(html, meta) {
  let out = replaceOnce(html, '<html lang="en">', `<html lang="${meta.htmlLang}">`);
  out = replaceOnce(out, /<title>[\s\S]*?<\/title>/.exec(out)[0], `<title>${esc(meta.title)}</title>`);
  out = replaceOnce(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/.exec(out)[0],
    `<meta name="description" content="${esc(meta.description)}" />`,
  );
  out = replaceOnce(
    out,
    /<meta property="og:title" content="[^"]*" \/>/.exec(out)[0],
    `<meta property="og:title" content="${esc(meta.ogTitle)}" />`,
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/.exec(out)[0],
    `<meta property="og:description" content="${esc(meta.ogDescription)}" />`,
  );
  return out;
}

const source = readFileSync(join(dist, 'index.html'), 'utf8');

// ── Root page: English content, canonicalised to /en/ ───────────────────────
const rootHtml = injectSeo(
  source,
  seoBlock({
    canonicalUrl: `${SITE}en/`,
    ogLocale: 'en_US',
    meta: en.meta,
    jsonLd: personJsonLd({ name: en.person.name, alternateName: ru.person.name, url: `${SITE}en/` }),
  }),
);
writeFileSync(join(dist, 'index.html'), rootHtml);

// ── /en/ and /ru/ duplicates with per-language static metadata ──────────────
for (const [lang, meta] of [
  ['en', en.meta],
  ['ru', ru.meta],
]) {
  const localized = localizeHead(source, meta);
  const html = injectSeo(
    localized,
    seoBlock({
      canonicalUrl: `${SITE}${lang}/`,
      ogLocale: lang === 'en' ? 'en_US' : 'ru_RU',
      meta,
      jsonLd: personJsonLd({
        name: meta.htmlLang === 'ru' ? ru.person.name : en.person.name,
        alternateName: meta.htmlLang === 'ru' ? en.person.name : ru.person.name,
        url: `${SITE}${lang}/`,
      }),
    }),
  );
  mkdirSync(join(dist, lang), { recursive: true });
  writeFileSync(join(dist, lang, 'index.html'), html);
}

// ── robots.txt ───────────────────────────────────────────────────────────────
writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
`,
);

// ── sitemap.xml (hreflang alternates per URL) ────────────────────────────────
const urlEntry = (loc) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}en/" />
    <xhtml:link rel="alternate" hreflang="ru" href="${SITE}ru/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}en/" />
  </url>`;

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntry(`${SITE}en/`)}
${urlEntry(`${SITE}ru/`)}
</urlset>
`,
);

console.log('seo-build: injected canonical/hreflang/OG/JSON-LD, wrote en/, ru/, robots.txt, sitemap.xml');