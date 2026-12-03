// Tell IndexNow (Bing, Yandex, Seznam, Naver…) about removed URLs: pages that now 301/308/404/410.
// Bing Webmaster (Dec 3, 2026): "Notify IndexNow of dead links". Removed URLs are never in the sitemap,
// so nothing else tells Bing about them and it keeps recrawling them.
//
//   node scripts/indexnow-removed.mjs <file>            submit the paths/URLs listed in <file> (one per line)
//   node scripts/indexnow-removed.mjs <file> --dry-run  check each URL and print what would be submitted
//
// Every URL is checked live first (no redirects followed): only 301/302/307/308/404/410 are submitted,
// never a live 200 page. The key file (public/<key>.txt) must be deployed before this can run.
import { readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://www.yyzconcrete.com';
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[0-9a-f]{32,64}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (<hex>.txt) in public/');
const key = keyFile.replace(/\.txt$/, '');
const host = new URL(SITE).host;
const keyLocation = `${SITE}/${keyFile}`;
const dry = process.argv.includes('--dry-run');
const file = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!file) throw new Error('Usage: node scripts/indexnow-removed.mjs <file> [--dry-run]');

const served = await fetch(keyLocation).then(async (r) => (r.ok ? (await r.text()).trim() : `HTTP ${r.status}`));
if (served !== key) {
  console.error(`Key file not live at ${keyLocation} (${served}). Deploy it first, then rerun.`);
  if (!dry) process.exit(1);
}

const candidates = [...new Set(readFileSync(file, 'utf8').split('\n').map((l) => l.trim())
  .filter((l) => l.startsWith('/') || l.startsWith(SITE))
  .map((l) => (l.startsWith('/') ? SITE + l : l)))];
const DEAD = new Set([301, 302, 307, 308, 404, 410]);
const urlList = [];
for (let i = 0; i < candidates.length; i += 16) {
  const batch = candidates.slice(i, i + 16);
  const codes = await Promise.all(batch.map((u) => fetch(u, { redirect: 'manual' }).then((r) => r.status, () => 0)));
  batch.forEach((u, j) => { if (DEAD.has(codes[j])) urlList.push(u); else console.log(`  skip ${codes[j]} ${u}`); });
}
console.log(`${urlList.length} of ${candidates.length} URLs are dead (301/302/307/308/404/410)`);
if (dry || !urlList.length) { urlList.forEach((u) => console.log('  ' + u)); process.exit(0); }

for (let i = 0; i < urlList.length; i += 10000) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: urlList.slice(i, i + 10000) }),
  });
  // 200 = accepted, 202 = accepted (key validation pending).
  console.log(`IndexNow responded ${res.status} ${res.statusText}`);
  if (res.status !== 200 && res.status !== 202) { console.error(await res.text()); process.exit(1); }
}
