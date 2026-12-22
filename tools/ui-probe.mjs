// Author: Eduard Laas
// 2005 - 2026 SLAED
// License: MIT
// Website: slaed.net
//
// The CLI probes, reached from the two runners that need them. A probe is PHP that boots the real core from a terminal
// and answers one job as JSON - tests/Support/<name>_probe.php - and it exists because some things a browser has to be
// shown cannot be arranged from a browser: a theme has to be selected through the account row before the request that
// renders it, and the OAuth card renders only for a browser already carrying a pending flow.
//
// Both runners walk tools/ui-shots.json, so both meet the same `probe` key on the same page, and the seeding is written
// here once rather than twice. A page names its probe; the seed runs `make` before the walk and answers with the cookie
// every context is then handed, and `gone` takes the state away afterwards. A run that dies before that leaves nothing
// behind for long - the probe stamps its row with its own expiry.
//
// The login lives here too: the screenshot rig, the label crawl and the browser audit sign in and prove it one way.

import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// One job of one probe, answered as JSON. Whatever the probe writes it writes under a scratch directory outside the
// repository: a directory left inside storage/cache is one the next reader has to work out the provenance of
export function getProbeAnswer(file, name, ...rest) {
  const work = join(tmpdir(), 'slaed_' + file);
  const out = execFileSync('php', [join(root, 'tests/Support/' + file + '_probe.php'), name, work, ...rest], { encoding: 'utf8' });
  const said = JSON.parse(out);
  if (said.error) throw new Error(file + ' probe: ' + said.error);
  return said;
}

// Seed the state every page of the manifest names a probe for, and answer with the cookies and what has to be taken back
export function setSeededState(conf) {
  const out = { cookies: [], sown: [] };
  for (const kind of new Set((conf.pages || []).filter((one) => one.probe).map((one) => one.probe))) {
    const said = getProbeAnswer(kind, 'make');
    out.sown.push([kind, said.token]);
    out.cookies.push({ name: said.cookie, value: said.token, url: conf.base, secure: !!said.secure, httpOnly: true, sameSite: 'Lax' });
  }
  return out;
}

// Take back what the seed sowed, and never let that failing be the thing that fails a walk which already finished
export function deleteSeededState(seed) {
  for (const [kind, tok] of seed.sown) {
    try {
      getProbeAnswer(kind, 'gone', tok);
    } catch (err) {
      console.log('  the ' + kind + ' probe could not clear its own state: ' + err.message);
    }
  }
}

// Write the copies of the stylesheets and scripts without comments again, which the stand serves in place of the sources. An
// edit reaches them only with the next rebuild of config/local.php, so without this a rig would show the tree of that day.
// The configuration itself is not touched: a rebuild makes every tracked setting live, and a rig must not decide that
export function setAssetCopies() {
  const code = 'define("FUNC_FILE", true); define("BASE_DIR", getcwd()); define("PUBLIC_DIR", BASE_DIR."/public"); define("ASSETS_DIR", PUBLIC_DIR."/assets");'
    + ' require "core/classes/template.php"; echo count(Template::setAssetCopies(Template::getAssetVersions()));';
  const done = execFileSync('php', ['-r', code], { cwd: root, encoding: 'utf8' });
  if (!(Number(done) > 0)) throw new Error('the copies of the stylesheets and scripts could not be written: ' + done);
}

// Answer a document with the addresses of the sources in place of their copies, for a rig that lays a file over the address
// of a source; every other request goes on as it is
export async function setSourcePage(route) {
  const req = route.request();
  if (!req.isNavigationRequest() || req.method() !== 'GET') return route.continue();
  const res = await route.fetch();
  return route.fulfill({ response: res, body: getSourcePage(await res.text()) });
}

// The text of a document with the addresses of the sources
export function getSourcePage(text) {
  return text.replace(/(\\?\/)assets\\?\/(templates|plugins)(?=\\?\/)/g, '$1$2');
}

// Sign one context in through the form of tools/ui-shots.json and prove it: the password field leaves, the proof appears
export async function setSession(page, conf, kind) {
  const form = conf.auth[kind];
  await page.goto(conf.base + form.url, { waitUntil: 'domcontentloaded' });
  await page.fill(form.user, process.env[conf.env.user] || '');
  await page.fill(form.pass, process.env[conf.env.pass] || '');
  await page.locator(form.submit).first().click();
  try {
    await page.locator(form.gone).first().waitFor({ state: 'detached', timeout: 60000 });
  } catch {
    throw new Error('login as ' + kind + ' did not take: ' + form.gone + ' is still on the page after 60s');
  }
  await page.waitForLoadState('load');
  if (!(await page.locator(form.proof).first().count())) throw new Error('login as ' + kind + ' did not take: ' + form.proof + ' is absent');
}
