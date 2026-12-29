// Author: Eduard Laas
// 2005 - 2027 SLAED
// License: MIT
// Website: slaed.net
//
// Records the show of public/phoenix as a video, the keys are listed in the README of the package

import { chromium } from 'playwright';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const pack = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'phoenix');
const args = Object.fromEntries(process.argv.slice(2).map((one) => one.replace(/^--/, '').split(/=(.*)/s)));
const site = args.page || 'https://slaed.loc/';
const theme = args.theme === 'dark' ? 'dark' : 'light';
const [wide, high] = (args.size || '1920x1080').split(/[x×]/).map(Number);
const ratio = wide < high ? wide / 360 : high / 720;
const rate = Number(args.fps || 60);
const music = 83.352;
const from = Number(args.from || 0);
const unto = Number(args.unto || music + 0.6);
const lead = args.from ? 0 : Number(args.lead ?? 3.4);
const crew = Math.max(1, Number(args.crew || 4));
const cap = args.rate || (Math.min(wide, high) > 1200 ? '60M' : '24M');
const work = mkdtempSync(join(tmpdir(), 'phoenix-video-'));
const out = resolve(args.out || join(homedir(), 'Videos'));

// Stop with a word to the user and leave nothing behind
function setFail(text) {
    rmSync(work, {recursive: true, force: true});
    console.error(text);
    process.exit(1);
}

// Hold the timers of the page once its picture has to stand still
function setPageCalm() {
    const [tick, wait] = [window.setInterval, window.setTimeout];
    const hold = (call, rest) => () => { if (!window.slaedStill && typeof call === 'function') call(...rest); };
    window.setInterval = (call, span, ...rest) => tick(hold(call, rest), span);
    window.setTimeout = (call, span, ...rest) => wait(hold(call, rest), span);
    localStorage.setItem('slaed-phoenix:show', '1');
    localStorage.setItem('slaed-phoenix:seen', '1');
    localStorage.setItem('slaed-toggle:saver', '0');
}

// Draw the seconds before the click: the ember falls and smoulders, a pointer comes to it
function setLeadFrame(second, lead) {
    const canvas = document.querySelector('.sl-phx-show > canvas');
    const tall = innerWidth < innerHeight;
    const soft = (low, top) => { const part = Math.max(0, Math.min(1, (second - low) / (top - low))); return part * part * (3 - 2 * part); };
    canvas.style.visibility = second < 0 ? 'hidden' : '';
    if (second >= 0.33) {
        window.PhoenixEmber.setGone();
        document.getElementById('slaed-hand')?.remove();
        return;
    }
    if (!document.querySelector('.sl-phx-ember')) {
        window.PhoenixEmber.setEmber(window.PhoenixWords.getWords(), () => {}, () => {});
        const hand = document.createElement('div');
        hand.id = 'slaed-hand';
        hand.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;width:30px;height:30px;transform-origin:4px 3px';
        hand.innerHTML = tall ? '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="1.5"/></svg>'
            : '<svg viewBox="0 0 30 30"><path d="M4 3v20l5.2-4.6 3.4 7.6 3.6-1.6-3.4-7.4 7-.6z" fill="#fff" stroke="#10202c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
        document.body.append(hand);
    }
    const ember = document.querySelector('.sl-phx-ember');
    const body = ember.querySelector('.sl-phx-body');
    const hand = document.getElementById('slaed-hand');
    for (const one of ember.getAnimations({subtree: true})) {
        one.pause();
        one.currentTime = (second + lead) * 1000;
    }
    const come = soft(-1.75, -0.5);
    const press = soft(-0.16, -0.04) * (1 - soft(-0.02, 0.12));
    const goal = [innerWidth * 0.5 - (tall ? 15 : -8), innerHeight * 0.7 - (tall ? 15 : -10)];
    const start = tall ? goal : [innerWidth * 0.83, innerHeight * 0.95];
    const spot = goal.map((num, i) => start[i] + (num - start[i]) * come + (i ? -innerHeight * 0.05 * Math.sin(come * Math.PI) : 0));
    hand.style.transform = `translate(${spot[0]}px, ${spot[1]}px) scale(${1 - 0.18 * press})`;
    hand.style.opacity = (tall ? soft(-0.45, -0.2) : soft(-1.85, -1.6)) * (1 - soft(0.05, 0.3));
    body.style.transition = 'none';
    body.style.transform = `scale(${1 + 0.2 * soft(-0.7, -0.35) + 0.4 * soft(0, 0.32)}) rotate(${8 * soft(-0.7, -0.35)}deg)`;
    body.style.opacity = 1 - soft(0, 0.32);
    for (const one of ember.querySelectorAll('.sl-phx-note, .sl-phx-shut, u')) one.style.visibility = second < 0 ? '' : 'hidden';
}

// Open the page with the show from the tree, in the theme and the language that are asked for
async function getPage(browser) {
    const box = {ignoreHTTPSErrors: true, viewport: {width: Math.round(wide / ratio), height: Math.round(high / ratio)}, deviceScaleFactor: ratio, colorScheme: theme};
    const context = await browser.newContext(wide < high ? {...box, isMobile: true, hasTouch: true} : box);
    await context.addInitScript(setPageCalm);
    await context.route('**/*', (route) => route.request().method() === 'GET' ? route.fallback() : route.abort());
    await context.route((url) => url.pathname.startsWith('/phoenix/'), (route) => {
        const path = join(pack, decodeURIComponent(new URL(route.request().url()).pathname.slice(9)));
        return path.startsWith(pack + sep) && existsSync(path) ? route.fulfill({path}) : route.fulfill({status: 404, body: ''});
    });
    const page = await context.newPage();
    await page.goto(site, {waitUntil: 'load', timeout: 60000});
    const choice = (await context.cookies()).find((one) => /language$/.test(one.name));
    if (args.lang && choice) {
        await context.addCookies([{...choice, value: args.lang}]);
        await page.reload({waitUntil: 'load'});
    }
    await page.evaluate((tone) => { document.documentElement.dataset.theme = tone; }, theme);
    if (args.lang) await page.evaluate((lang) => { document.documentElement.lang = lang; }, args.lang);
    await page.waitForTimeout(1500);
    await page.addScriptTag({url: new URL('/phoenix/show.js', site).href});
    await page.evaluate(async () => {
        await window.SlaedShow.setFrame(0);
        window.slaedStill = true;
    });
    return page;
}

// Wind the page to a second and keep what is seen
async function setShot(page, second, path) {
    await page.evaluate((second) => window.SlaedShow.setFrame(second), Math.max(0, second));
    if (lead) await page.evaluate(`(${setLeadFrame})(${second}, ${lead})`);
    await page.screenshot({path, ...(path.endsWith('.png') ? {} : {type: 'jpeg', quality: 97})});
}

// Start the encoder that takes the frames one by one and adds the music
function getEncoder(file) {
    const card = !spawnSync('ffmpeg', '-v error -f lavfi -i color=black:s=640x360:d=0.1 -c:v h264_nvenc -f null -'.split(' ')).status;
    const code = card ? `h264_nvenc -preset p7 -tune hq -rc vbr -cq 18 -b:v 0 -spatial-aq 1 -temporal-aq 1 -rc-lookahead 32` : `libx264 -preset slow -crf 17`;
    const tail = unto < music ? `,afade=t=out:st=${(unto - from + lead - 0.05).toFixed(3)}:d=0.05` : '';
    const sound = `${lead ? `adelay=${Math.round(lead * 1000)}:all=1,` : ''}apad${tail}`;
    const tint = 'scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p,'
        + 'setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709';
    console.log(card ? 'NVENC encodes' : 'No card of NVIDIA answers, libx264 encodes');
    const coder = spawn('ffmpeg', [
        ...`-v error -y -f image2pipe -c:v mjpeg -framerate ${rate} -i pipe:0 -ss ${from}`.split(' '), '-i', join(pack, 'archive', 'master.wav'),
        '-vf', tint, '-af', sound, ...`-map 0:v -map 1:a -c:v ${code} -profile:v high -maxrate ${cap} -bufsize ${parseInt(cap, 10) * 2}M -g ${rate}`.split(' '),
        ...'-c:a aac -b:a 320k -shortest -movflags +faststart'.split(' '),
        '-metadata', 'title=SLAED CMS 8', '-metadata', 'artist=SLAED CMS', file
    ], {stdio: ['pipe', 'inherit', 'inherit']});
    coder.stdin.on('error', () => {});
    return coder;
}

// Draw all frames with several pages, each end of the show belongs to one of them
async function setFrames(pages, coder, over) {
    const first = Math.round((from - lead) * rate);
    const total = Math.round(unto * rate) - first;
    const film = await pages[0].evaluate(() => window.PhoenixScenes.film);
    const jobs = [[], [], []];
    const calls = [];
    const ready = Array.from({length: total}, (none, i) => new Promise((done) => { calls[i] = done; }));
    const begun = Date.now();
    let done = 0;
    for (let i = 0; i < total; i++) jobs[(first + i) / rate < film.born ? 0 : (first + i) / rate > film.wake ? 1 : 2].push(i);
    const getPath = (i) => join(work, String(i).padStart(6, '0') + '.jpg');
    const crews = pages.map(async (page, k) => {
        for (const num of pages.length === 1 ? [0, 2, 1] : [[0, 2], [1, 2]][k] || [2]) {
            while (jobs[num].length) {
                const i = jobs[num].shift();
                await setShot(page, (first + i) / rate, getPath(i));
                calls[i]();
                if (++done % (rate * 2) && done < total) continue;
                const pace = done / (Date.now() - begun) * 1000;
                const left = Math.round((total - done) / pace);
                console.log(`${done} of ${total} frames, ${pace.toFixed(1)} a second, ${Math.floor(left / 60)} min ${left % 60} s left`);
            }
        }
    });
    const whole = Promise.all(crews);
    for (let i = 0; i < total; i++) {
        await Promise.race([ready[i], whole]);
        if (!coder.stdin.write(readFileSync(getPath(i)))) await Promise.race([new Promise((done) => { coder.stdin.once('drain', done); }), over]);
        if (coder.exitCode !== null) throw new Error('ffmpeg has stopped before the last frame');
        unlinkSync(getPath(i));
    }
    coder.stdin.end();
    await whole;
}

if (spawnSync('ffmpeg', ['-version']).error) setFail('ffmpeg is not on the PATH, for example: winget install Gyan.FFmpeg');
process.once('SIGINT', () => setFail('Stopped before the end'));
const name = `SLAED-CMS-8-${theme}-${args.lang ? args.lang + '-' : ''}${wide}x${high}`;
let browser = null;
try {
    mkdirSync(out, {recursive: true});
    browser = await chromium.launch({headless: true, channel: 'chromium', args: ['--force_high_performance_gpu', '--force-color-profile=srgb']});
    if (args.still) {
        const file = join(out, `${name}-${args.still}.png`);
        await setShot(await getPage(browser), Number(args.still), file);
        console.log(file);
    } else {
        const file = join(out, `${name}${args.from || args.unto ? `-${from}-${unto}` : ''}.mp4`);
        const pages = await Promise.all(Array.from({length: crew}, () => getPage(browser)));
        const coder = getEncoder(file);
        const over = once(coder, 'close');
        await setFrames(pages, coder, over);
        const [code] = await over;
        if (code) throw new Error('ffmpeg has stopped with ' + code);
        console.log(file);
    }
    await browser.close();
    rmSync(work, {recursive: true, force: true});
} catch (error) {
    await browser?.close();
    setFail(String(error.stack || error));
}
