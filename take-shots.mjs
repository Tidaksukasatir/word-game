// Take Wordmine's screenshots: serve game/, open each shots.json query at
// 1280x720, wait for window.__shotReady, save a JPEG under screenshots/.
// Usage: node take-shots.mjs [--port 8080]
import { chromium } from '/home/hatch/workspace/makefun/shot-tools/node_modules/playwright-core/index.mjs';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? 8080);
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const outDir = join(here, 'screenshots');
mkdirSync(outDir, { recursive: true });

const server = spawn(process.execPath, [join(here, 'serve.ts'), '--port', String(port)], {
  cwd: here,
  stdio: ['ignore', 'pipe', 'pipe'],
});
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('server did not start')), 15000);
  server.stdout.on('data', (chunk) => {
    if (String(chunk).includes(`http://localhost:${port}`)) {
      clearTimeout(timer);
      resolve();
    }
  });
  server.on('error', reject);
});
console.log(`server up on ${port}`);

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.log('PAGE ERROR:', msg.text());
  });
  page.on('pageerror', (err) => console.log('PAGE EXCEPTION:', String(err)));
  for (const shot of shots) {
    const url = `http://localhost:${port}/index.html${shot.query}`;
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 15000 });
    await page.screenshot({ path: join(outDir, shot.name), type: 'jpeg', quality: 88 });
    const size = (await import('node:fs')).statSync(join(outDir, shot.name)).size;
    console.log(`${shot.name}: ${size} bytes`);
  }
} finally {
  await browser.close();
  server.kill();
}
console.log('done');
