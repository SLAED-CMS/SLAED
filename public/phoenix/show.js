(function () {
    'use strict';
    if (window.SlaedShow) return;
    const node = document.currentScript;
    const base = new URL('./', node.src);
    const tail = new URL(node.src).search;
    const once = node.dataset.slPhoenixOnce !== undefined;
    const hash = '#phoenix';
    const seen = 'slaed-phoenix:show';
    const font = '"Phoenix Show", Magistral, system-ui, sans-serif';
    const parts = ['player/timeline.js', 'show/shaders.js', 'show/stage.js', 'show/scenes.js', 'show/wings.js', 'show/engine.js', 'show/sound.js', 'show/play.js'];
    let first = null;
    let ready = null;
    let tools = null;
    let music = null;
    let canvas = null;
    let gone = null;
    let wait = null;
    let halt = null;
    let turn = 0;

    /* Load one script of the package, all of them run in the order they were asked for */
    function getPart(path) {
        return new Promise((done, fail) => {
            const part = document.createElement('script');
            part.async = false;
            part.src = new URL(path + tail, base).href;
            part.addEventListener('load', done, {once: true});
            part.addEventListener('error', () => fail(new Error('A part of the show is missing: ' + path)), {once: true});
            document.head.append(part);
        });
    }

    /* Load the style sheet of the ember and the show */
    function getStyle() {
        return new Promise((done, fail) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = new URL('show/show.css' + tail, base).href;
            link.addEventListener('load', done, {once: true});
            link.addEventListener('error', () => fail(new Error('The style of the show is missing')), {once: true});
            document.head.append(link);
        });
    }

    /* Load the letters of the show */
    async function getFont() {
        const face = new FontFace('Phoenix Show', 'url("' + new URL('vendor/fonts/magistral.woff2' + tail, base).href + '")');
        document.fonts.add(await face.load());
    }

    /* Give the selector of the button the last ember flies to, the usual one when that of the page is broken */
    function getGoal() {
        const usual = 'a[href*="/files/"]';
        const own = node.dataset.slPhoenixGoal || usual;
        try { document.querySelector(own); }
        catch (error) {
            console.warn('The selector of data-sl-phoenix-goal is broken', error);
            return usual;
        }
        return own;
    }

    /* Load what the ember needs and answer with the words in the language of the page */
    function getFirst() {
        if (!first) {
            first = Promise.all([getStyle(), getPart('show/words.js'), getPart('show/ember.js'), getFont()]);
            first.catch(() => { first = null; });
        }
        return first.then(() => window.PhoenixWords.getWords());
    }

    /* Load the scenes and build them while the ember smoulders */
    function getTools() {
        if (!ready) {
            ready = getFirst().then(() => Promise.all(parts.map(getPart)));
            ready.catch(() => { ready = null; });
        }
        if (!tools) {
            const own = tools = Promise.all([getFirst(), ready, gone]).then(async ([words]) => {
                if (tools !== own) throw new Error('The show was given up while it was loading');
                const board = getCanvas();
                board.addEventListener('webglcontextlost', () => { if (canvas === board && !wait) setRelease(); }, {once: true});
                await window.PhoenixEngine.setReady({canvas: board, font, words, calm: matchMedia('(prefers-reduced-motion: reduce)').matches});
                return {canvas: board, words, font, goal: getGoal()};
            });
            own.catch(() => { if (tools === own) setRelease(); });
        }
        return tools;
    }

    /* Load the music, after a failure the next call tries again */
    function getMusic() {
        if (!music) {
            const own = music = getTools().then(() => window.PhoenixSound.setReady()).catch((error) => {
                if (music !== own) return;
                music = null;
                console.warn('The show stays silent', error);
            });
        }
        return music;
    }

    /* Free the memory of the scenes and the music once they are built, the next start waits for it */
    function setRelease() {
        const [old, song] = [tools, music];
        [tools, music, canvas] = [null, null, null];
        if (old) gone = old.catch(() => {}).then(() => window.PhoenixEngine.setRelease()).catch(() => {});
        if (song) song.then(() => { if (!music) window.PhoenixSound.setRelease(true); }).catch(() => {});
    }

    /* Give the surface of the show, or nothing on a machine that draws without a graphics card */
    function getCanvas() {
        if (canvas) return canvas;
        const board = document.createElement('canvas');
        if (board.getContext('webgl2', {antialias: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true})) canvas = board;
        return canvas;
    }

    /* Tell whether the visitor has seen the show, a browser that keeps nothing says yes */
    function isSeen() {
        try { return Boolean(localStorage.getItem(seen)); }
        catch (error) { return true; }
    }

    /* Keep in this browser whether the visitor has seen the show or closed the ember */
    function setSeen(known) {
        try { known ? localStorage.setItem(seen, '1') : localStorage.removeItem(seen); }
        catch (error) { return; }
    }

    /* Hand over to the former player where the graphics of the new show are not to be had */
    function setSpare(own) {
        const part = document.createElement('script');
        part.src = new URL('embed.js' + tail, base).href;
        if (own) part.dataset.slPhoenixOnce = '';
        return new Promise((done) => {
            part.addEventListener('load', () => done(own ? null : window.SlaedPhoenix.setPlay()), {once: true});
            part.addEventListener('error', () => done({reason: 'error'}), {once: true});
            document.head.append(part);
        });
    }

    /* Open the audio device, which browsers allow only within a gesture of the visitor */
    function getDevice() {
        try {
            const audio = new (window.AudioContext || window.webkitAudioContext)();
            audio.resume().catch(() => {});
            return audio;
        } catch (error) { return null; }
    }

    /* Light the fire where the visitor has pressed and answer with the way the show has ended */
    function setPlay(options = {}) {
        if (wait) return halt || window.PhoenixPlay?.isPlaying() ? wait : wait.then(() => setPlay(options));
        if (!getCanvas()) return setSpare(false);
        const known = isSeen();
        const audio = options.sound === false ? null : getDevice();
        const quit = new Promise((done) => {
            halt = () => {
                halt = null;
                done('skip');
            };
        });
        setSeen(true);
        wait = Promise.race([setShow(options, audio), quit]).catch((error) => {
            console.warn('The show could not begin', error);
            setSeen(known);
            return 'error';
        }).then((reason) => {
            [wait, halt] = [null, null];
            if (audio && audio.state !== 'closed') audio.close().catch(() => {});
            window.PhoenixPlay?.setStop(true);
            window.PhoenixEmber?.setGone(true);
            if (reason === 'complete') setLast();
            else setRelease();
            return {reason};
        });
        return wait;
    }

    /* Load while the ember grows, then hand the page over to the fire */
    async function setShow(options, audio) {
        const own = halt;
        const [from, level] = [Math.max(0, +options.at || 0), Math.min(1, Math.max(0, +(options.volume ?? 0.8) || 0))];
        await getFirst();
        if (halt !== own) return 'skip';
        window.PhoenixEmber.setLastGone();
        window.PhoenixEmber.setGrow(options.click || [window.innerWidth * 0.5, window.innerHeight * 0.7]);
        const setup = await getTools();
        if (halt !== own) return 'skip';
        const late = new Promise((done) => { setTimeout(done, 12000); });
        if (audio) await Promise.race([getMusic(), late]);
        if (halt !== own) return 'skip';
        halt = null;
        const play = window.PhoenixPlay.setPlay({...setup, ...window.PhoenixEmber.setGone(), audio, getDevice, getMusic, from, level});
        if (audio) getMusic().then(() => window.PhoenixPlay.setMusic(audio));
        return play;
    }

    /* Give the page back, or drop a start that is still loading */
    function setStop(quick) {
        turn++;
        if (halt) halt();
        else window.PhoenixPlay?.setStop(quick);
    }

    /* Send the address of the show from a phone, copy it on a computer */
    async function setShare() {
        const url = location.href.split('#')[0] + hash;
        const send = navigator.share && matchMedia('(pointer: coarse)').matches;
        try {
            await (send ? navigator.share({title: 'SLAED CMS 8', url}) : navigator.clipboard.writeText(url));
            return !send;
        } catch (error) { return false; }
    }

    /* Offer to watch again and to tell friends while the scenes are still at hand */
    async function setLast() {
        const {words} = await getTools();
        if (wait) return;
        window.PhoenixEmber.setLast(words, (click) => setPlay({click}), setShare, () => {
            window.PhoenixEmber.setLastGone();
            setRelease();
        });
    }

    /* Show one second as a still picture, for checks and recordings */
    async function setFrame(second, options = {}) {
        const own = turn;
        const setup = wait || await getTools();
        if (wait || own !== turn) return;
        window.PhoenixPlay.setStill({...setup, click: options.click || [window.innerWidth * 0.5, window.innerHeight * 0.7], from: second, level: 0}, second);
    }

    /* Wait until something of the page has come true */
    function getMoment(target, name, call) {
        return new Promise((done) => {
            const check = () => {
                if (!call()) return;
                target.removeEventListener(name, check);
                done();
            };
            target.addEventListener(name, check);
            check();
        });
    }

    /* Bring the ember to a new visitor once, and to everybody who comes by the address of the show */
    async function setInvite() {
        const asked = location.hash === hash;
        const robot = /(^|[^u])bot|crawl|spider|lighthouse/i.test(navigator.userAgent);
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
        if (window !== window.top || robot || !asked && (!once || calm || isSeen())) return;
        try {
            await getMoment(window, 'load', () => document.readyState === 'complete');
            if (!getCanvas()) { setSpare(true); return; }
            const words = await getFirst();
            await new Promise((done) => { setTimeout(done, asked ? 300 : 1200); });
            await getMoment(document, 'visibilitychange', () => !document.hidden);
            if (wait || window.PhoenixEmber.isLaid() || !asked && isSeen()) return;
            window.PhoenixEmber.setEmber(words, () => setPlay(), () => {
                setSeen(true);
                window.PhoenixEmber.setGone(true);
                setRelease();
            });
            if (/2g|3g/.test(navigator.connection?.effectiveType)) return;
            getMusic();
            setTimeout(() => { if (!wait) setRelease(); }, 180000);
        } catch (error) { console.warn('The show is not at hand', error); }
    }

    /* Light the fire from any button of the page that is marked for it */
    function setTrigger(event) {
        const item = event.target.closest('[data-sl-phoenix-show]');
        if (!item) return;
        event.preventDefault();
        const box = item.getBoundingClientRect();
        setPlay({click: event.clientX || event.clientY ? [event.clientX, event.clientY] : [box.left + box.width / 2, box.top + box.height / 2]});
    }

    window.SlaedShow = Object.freeze({setPlay, setFrame, setStop: () => setStop(), isPlaying: () => Boolean(wait)});
    document.addEventListener('click', setTrigger);
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && halt) halt(); });
    window.addEventListener('hashchange', setInvite);
    window.addEventListener('pagehide', () => setStop(true));
    setInvite();
})();
