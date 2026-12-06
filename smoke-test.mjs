// Interactive smoke test for Wordmine: start a game, mine a real word, try an
// invalid one, pause and resume. Prints PASS/FAIL per check.
// Usage: node smoke-test.mjs [--port 8080]
import { chromium } from '/home/hatch/workspace/makefun/shot-tools/node_modules/playwright-core/index.mjs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? 8080);
const server = spawn(process.execPath, [join(here, 'serve.ts'), '--port', String(port)], { cwd: here, stdio: ['ignore', 'pipe', 'pipe'] });
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('server did not start')), 15000);
  server.stdout.on('data', (c) => { if (String(c).includes(`http://localhost:${port}`)) { clearTimeout(timer); resolve(); } });
  server.on('error', reject);
});

let pass = 0;
let fail = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
  ok ? pass++ : fail++;
};

// Words known to be in the book, one per vein's letters.
const CANDIDATES = ['cure', 'care', 'tape', 'rate', 'sear', 'word', 'wonder', 'earth', 'dance', 'panel', 'spark', 'kite', 'lion', 'pond', 'agent', 'trail'];

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(`http://localhost:${port}/index.html?seed=1`, { waitUntil: 'load' });
  await page.waitForTimeout(500);

  check('title overlay visible', await page.locator('#title-overlay:not(.hidden)').count() === 1);
  await page.click('#start-button');
  await page.waitForTimeout(300);
  check('play screen after start', await page.locator('#title-overlay.hidden').count() === 1);
  const vein = await page.evaluate(() => [...document.querySelectorAll('#tiles .tile')].map((t) => t.textContent).join(''));
  check('7 tiles shown', vein.length === 7, vein);

  // Mine the first candidate that fits this vein's letters.
  let mined = '';
  for (const word of CANDIDATES) {
    const fits = [...word].every((letter) => vein.toLowerCase().includes(letter));
    if (!fits) continue;
    await page.keyboard.type(word);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const msg = await page.textContent('#message');
    if (/mined|motherlode/i.test(msg)) { mined = word; break; }
    // Refused: the draft keeps the word, so clear it before the next try.
    for (let i = 0; i < word.length; i++) await page.keyboard.press('Backspace');
  }
  check('valid word mined', mined !== '', mined);
  const score1 = await page.textContent('#score');
  check('score increased', score1 !== '0 pts', score1);

  // Same word again must be refused as already mined.
  await page.keyboard.type(mined);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const msg2 = await page.textContent('#message');
  check('duplicate refused', /already mined/.test(msg2), msg2);
  for (let i = 0; i < mined.length; i++) await page.keyboard.press('Backspace');

  // A 2-letter draft is refused as too short.
  await page.keyboard.type('at');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const msg3 = await page.textContent('#message');
  check('too short refused', /too short/.test(msg3), msg3);
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');

  // A word with letters outside the vein is refused.
  await page.keyboard.type('zzzz');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const msg4 = await page.textContent('#message');
  check('foreign letters refused', /no .* left/.test(msg4), msg4);
  for (let i = 0; i < 4; i++) await page.keyboard.press('Backspace');

  // Tile click spells a letter into the empty draft.
  await page.locator('#tiles .tile').first().click();
  await page.waitForTimeout(100);
  const draft = await page.textContent('#draft');
  check('tile click fills draft', draft.length === 1 && draft !== 'type or tap letters…', draft);
  await page.keyboard.press('Backspace');

  // Pause and resume.
  await page.keyboard.press('p');
  await page.waitForTimeout(150);
  check('pause overlay shows', await page.locator('#pause-overlay:not(.hidden)').count() === 1);
  await page.keyboard.press('p');
  await page.waitForTimeout(150);
  check('pause overlay hides', await page.locator('#pause-overlay.hidden').count() === 1);

  check('no page errors', errors.length === 0, errors.join(' | '));
} finally {
  await browser.close();
  server.kill();
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
