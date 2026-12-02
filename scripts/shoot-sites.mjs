// Screenshots each client site listed in src/data/testimonials.ts (entries with `site`),
// using the installed Chrome in headless mode, and saves a WebP thumbnail to
// public/images/clients/<slug>.webp. Not part of the build (needs the network):
//   npm run shots            refresh shots older than 30 days, or missing
//   npm run shots -- --all   refresh every shot
//
// All scratch files (Chrome profile, temp, raw PNGs) live in one folder under .tmp/,
// removed on the way out; stale folders from killed runs are removed at startup.
/* global console, process */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { testimonials } from '../src/data/testimonials.ts';

const OUT = 'public/images/clients';
const TMP_ROOT = '.tmp';
const PREFIX = 'shoot-sites-';
const MAX_AGE_DAYS = 30;
const VIEW = { width: 1280, height: 800 };
const THUMB_WIDTH = 640;
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const all = process.argv.includes('--all');
const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error('shoot-sites: no Chrome or Edge found; set CHROME_PATH.');
  process.exit(1);
}

// Remove stale scratch folders (over a day old) left by runs that were killed.
mkdirSync(TMP_ROOT, { recursive: true });
for (const name of readdirSync(TMP_ROOT)) {
  if (!name.startsWith(PREFIX)) continue;
  const p = join(TMP_ROOT, name);
  if (Date.now() - statSync(p).mtimeMs > 86_400_000) removeDir(p);
}

const work = resolve(TMP_ROOT, `${PREFIX}${process.pid}-${Date.now()}`);
const profile = join(work, 'profile');
const temp = join(work, 'temp');
mkdirSync(profile, { recursive: true });
mkdirSync(temp, { recursive: true });
mkdirSync(OUT, { recursive: true });

let child = null;
let cleaned = false;
async function cleanup() {
  if (cleaned) return;
  cleaned = true;
  if (child && child.exitCode === null) {
    killTree(child.pid);
    await new Promise((r) => child.once('exit', r).once('error', r));
  }
  await removeDirRetry(work);
}
for (const sig of ['SIGINT', 'SIGTERM', 'SIGBREAK']) {
  process.on(sig, async () => {
    await cleanup();
    process.exit(130);
  });
}

const sites = testimonials.filter((t) => t.site).map((t) => t.site);
let made = 0;
let failed = 0;
try {
  for (const site of sites) {
    const out = join(OUT, `${site.slug}.webp`);
    if (!all && existsSync(out) && Date.now() - statSync(out).mtimeMs < MAX_AGE_DAYS * 86_400_000) {
      continue;
    }
    const png = join(work, `${site.slug}.png`);
    try {
      await shoot(site.url, png);
      await sharp(png).resize({ width: THUMB_WIDTH }).webp({ quality: 80 }).toFile(out);
      console.log(`shoot-sites: ${site.url} -> ${out}`);
      made++;
    } catch (err) {
      console.error(`shoot-sites: ${site.url} failed: ${err.message}`);
      failed++;
    }
  }
} finally {
  await cleanup();
}
console.log(`shoot-sites: ${made} made, ${failed} failed, ${sites.length - made - failed} current.`);
process.exit(failed ? 1 : 0);

function shoot(url, png) {
  return new Promise((ok, fail) => {
    child = spawn(
      chrome,
      [
        '--headless=new',
        `--user-data-dir=${profile}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--hide-scrollbars',
        '--virtual-time-budget=8000',
        `--window-size=${VIEW.width},${VIEW.height}`,
        `--screenshot=${resolve(png)}`,
        url,
      ],
      { env: { ...process.env, TEMP: temp, TMP: temp, TMPDIR: temp }, stdio: 'ignore' },
    );
    const timer = setTimeout(() => {
      killTree(child.pid);
      fail(new Error('timed out after 60 s'));
    }, 60_000);
    child.once('error', (e) => {
      clearTimeout(timer);
      fail(e);
    });
    child.once('exit', () => {
      clearTimeout(timer);
      existsSync(png) ? ok() : fail(new Error('Chrome wrote no screenshot'));
    });
  });
}

function killTree(pid) {
  if (!pid) return;
  if (process.platform === 'win32') {
    spawn('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    try {
      process.kill(pid, 'SIGKILL');
    } catch {
      // Already gone.
    }
  }
}

function removeDir(p) {
  try {
    rmSync(p, { recursive: true, force: true });
  } catch (err) {
    console.warn(`shoot-sites: could not remove ${p}: ${err.message}`);
  }
}

async function removeDirRetry(p) {
  for (let i = 0; i < 10; i++) {
    try {
      rmSync(p, { recursive: true, force: true });
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  if (existsSync(p)) console.warn(`shoot-sites: WARNING: scratch folder still there: ${p}`);
}
