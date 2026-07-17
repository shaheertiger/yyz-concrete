// Post-build step: renders every route to static HTML so crawlers (and
// anything else that doesn't execute JS) see full page content and per-page
// <title>/<meta>/JSON-LD directly in the response, not just after hydration.
//
// Keep this list in sync with the <Route> paths in src/App.jsx.
const ROUTES = [
  '/',
  '/concrete-contractor-toronto/',
  '/concrete-driveway-toronto/',
  '/concrete-repair-toronto/',
  '/ready-mix-concrete-delivery-toronto/',
  '/concrete-slab-toronto/',
  '/stamped-concrete-toronto/',
  '/commercial-concrete-contractor-toronto/',
  '/ready-mix-concrete-prices-toronto/',
  '/ready-mix-concrete-mississauga/',
  '/concrete-delivery-brampton/',
  '/ready-mix-concrete-vaughan/',
  '/concrete-delivery-markham/',
  '/ready-mix-concrete-scarborough/',
  '/concrete-delivery-north-york/',
  '/ready-mix-concrete-etobicoke/',
  '/concrete-delivery-richmond-hill/',
  '/privacy-policy/',
  '/terms-of-service/',
];

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const distDir = path.join(root, '..', 'dist');
const ssrDir = path.join(root, '..', 'dist-ssr');

const { render } = await import(path.join(ssrDir, 'entry-server.js'));

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');

function inject(html, { appHtml, helmet }) {
  let out = html.replace('<!--ssr-outlet-->', appHtml);

  const head = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
  ].join('\n  ');
  out = out.replace(
    /<!-- ssr-head-start:[\s\S]*?<!-- ssr-head-end -->/,
    `<!-- ssr-head-start -->\n  ${head}\n  <!-- ssr-head-end -->`
  );

  const schema = helmet.script.toString();
  out = out.replace(
    /<!-- ssr-schema-start:[\s\S]*?<!-- ssr-schema-end -->/,
    `<!-- ssr-schema-start -->\n  ${schema}\n  <!-- ssr-schema-end -->`
  );

  return out;
}

async function writeRoute(routePath, html) {
  const outPath =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\/|\/$/g, ''), 'index.html');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html);
  console.log(`  ✓ ${routePath === '/' ? '/' : routePath} -> ${path.relative(distDir, outPath)}`);
}

console.log(`Prerendering ${ROUTES.length} routes...`);
for (const routePath of ROUTES) {
  const rendered = render(routePath);
  await writeRoute(routePath, inject(template, rendered));
}

// Static-host convention: serve this for any unmatched path (Netlify,
// GitHub Pages, S3+CloudFront, etc. all look for a top-level 404.html).
const notFound = render('/__unmatched-route-for-404-generation__');
await fs.writeFile(path.join(distDir, '404.html'), inject(template, notFound));
console.log('  ✓ (catch-all) -> 404.html');

await fs.rm(ssrDir, { recursive: true, force: true });
console.log('Prerender complete.');
