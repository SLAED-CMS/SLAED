(function () {
    'use strict';
    if (window.SlaedPhoenix) return;
    const base = new URL('./', document.currentScript.src);
    const root = document.documentElement;
    const once = document.currentScript.dataset.slPhoenixOnce !== undefined;
    const seen = 'slaed-phoenix:seen';
    let active = null;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('embed.css', base).href;
    const styles = new Promise((done) => {
        link.addEventListener('load', () => done(true), {once: true});
        link.addEventListener('error', () => done(false), {once: true});
    });
    document.head.append(link);

    /* The film is dark over a page of any theme, unless the light one is asked for by name */
    function getFilmTheme(mode) {
        return mode === 'light' ? 'light' : 'dark';
    }

    /* Load a named preset only from this package */
    async function getFilmPreset(name, signal) {
        if (!/^[a-z][a-z0-9-]{0,31}$/.test(name)) throw new Error('Invalid Phoenix preset');
        const url = new URL('presets/' + name + '.json', base);
        const reply = await fetch(url, {signal});
        if (!reply.ok) throw new Error('Phoenix preset is unavailable');
        return reply.json();
    }

    /* Expose lifecycle events to any page that integrates the presentation */
    function setFilmEvent(name, data = {}) {
        document.dispatchEvent(new CustomEvent('slaed:phoenix:' + name, {detail: data}));
    }

    /* Keep the mark of a visitor who was shown the presentation or closed it while it was loading */
    function setFilmSeen() {
        try { localStorage.setItem(seen, '1'); }
        catch (error) { return; }
    }

    /* Hide the host page and hold its animations and frame loops while the film covers it */
    function setHostRest(live, rest) {
        if (Boolean(live.loops) === rest) return;
        root.classList.toggle('sl-phx-rest', rest);
        if (rest) {
            const loops = new Map();
            let last = 0;
            Object.assign(live, {loops, ask: window.requestAnimationFrame, drop: window.cancelAnimationFrame});
            window.requestAnimationFrame = (call) => { loops.set(--last, call); return last; };
            window.cancelAnimationFrame = (num) => { if (!loops.delete(num)) live.drop.call(window, num); };
            live.drawn = [...document.querySelectorAll('svg')].filter((node) => !node.ownerSVGElement && !node.animationsPaused());
            live.drawn.forEach((node) => node.pauseAnimations());
            return;
        }
        window.requestAnimationFrame = live.ask;
        window.cancelAnimationFrame = live.drop;
        live.loops.forEach((call) => window.requestAnimationFrame(call));
        live.drawn.forEach((node) => node.unpauseAnimations());
        live.loops = null;
    }

    /* Release the modal and audio context and restore the host page */
    function setFilmDone(reason) {
        const live = active;
        if (!live) return;
        active = null;
        if (reason === 'skip' || reason === 'close') setFilmSeen();
        clearTimeout(live.timer);
        clearTimeout(live.tail);
        live.abort.abort();
        setHostRest(live, false);
        if (root.style.overflow === 'hidden') root.style.overflow = live.scroll;
        if (live.view?.open) live.view.close();
        live.view?.remove();
        if (live.audio && live.audio.state !== 'closed') live.audio.close().catch(() => {});
        const focus = document.activeElement;
        if (live.focus?.isConnected && (live.phase !== 'revealed' || focus === document.body || live.view?.contains(focus))) {
            live.focus.focus({preventScroll: true});
        }
        const result = {reason, preset: live.preset};
        setFilmEvent(reason === 'error' ? 'error' : 'end', result);
        live.done(result);
    }

    /* Close a running presentation while stopping its musical tail */
    function setFilmStop() {
        const live = active;
        if (!live) return;
        if (live.frame?.contentWindow) {
            live.frame.contentWindow.postMessage({channel: 'slaed-phoenix', action: 'stop'}, base.origin);
            clearTimeout(live.tail);
            live.tail = setTimeout(() => {if (active === live) setFilmDone('close');}, 250);
        } else setFilmDone('close');
    }

    /* Create one isolated player on the current page using a movable package URL */
    async function setFilmView(live, setup, cfg) {
        if (active !== live) return;
        if (base.origin !== location.origin) throw new Error('Phoenix must be served from the same origin as its host page');
        const theme = getFilmTheme(setup.theme || cfg.theme);
        const sound = typeof setup.sound === 'boolean' ? setup.sound : cfg.sound === true;
        const level = Number(setup.volume ?? cfg.volume ?? 0.7);
        const auto = typeof setup.autoplay === 'boolean' ? setup.autoplay : cfg.autoplay === true;
        const url = new URL('index.html', base);
        url.searchParams.set('embed', '1');
        url.searchParams.set('theme', theme);
        url.searchParams.set('volume', String(Number.isFinite(level) ? Math.max(0, Math.min(1, level)) : 0.7));
        url.searchParams.set('sound', sound ? '1' : '0');
        url.searchParams.set('autoplay', auto && (!sound || live.audio?.state === 'running') ? '1' : '0');
        if (typeof setup.at === 'number' && Number.isFinite(setup.at)) url.searchParams.set('at', String(setup.at));
        const view = document.createElement('dialog');
        const frame = document.createElement('iframe');
        view.className = 'sl-phx-host';
        view.setAttribute('aria-label', 'Презентация SLAED Phoenix');
        frame.title = 'Презентация SLAED Phoenix';
        frame.allow = 'autoplay';
        frame.referrerPolicy = 'same-origin';
        frame.src = url.href;
        view.append(frame);
        document.body.append(view);
        live.view = view;
        live.frame = frame;
        live.phase = 'loading';
        root.style.overflow = 'hidden';
        view.addEventListener('cancel', (event) => {event.preventDefault(); setFilmStop();});
        view.addEventListener('close', () => {if (active === live && live.phase !== 'revealed') setFilmDone('close');});
        view.showModal();
        frame.focus({preventScroll: true});
    }

    /* Start from a button gesture or show the existing sound choice for automatic launches */
    function setFilmPlay(options = {}) {
        if (active) return active.wait;
        const setup = options && typeof options === 'object' ? options : {};
        let done;
        const wait = new Promise((reply) => {done = reply;});
        const live = {wait, done, preset: setup.preset || getFilmTheme(setup.theme), abort: new AbortController(),
            audio: null, view: null, frame: null, phase: 'preparing', focus: document.activeElement, scroll: root.style.overflow};
        active = live;
        live.timer = setTimeout(() => {if (active === live) setFilmDone('error');}, 30000);
        let resumed = Promise.resolve();
        const audioctx = window.AudioContext || window.webkitAudioContext;
        if (audioctx && navigator.userActivation?.isActive && setup.sound !== false) {
            live.audio = new audioctx();
            resumed = live.audio.resume().catch(() => {});
        }
        Promise.all([getFilmPreset(live.preset, live.abort.signal), styles, resumed]).then(([cfg, styled]) => {
            if (!styled) throw new Error('Phoenix host stylesheet is unavailable');
            return setFilmView(live, setup, cfg);
        }).catch(() => {if (active === live) setFilmDone('error');});
        return wait;
    }

    /* Open by itself on the first visit, but not in a frame, for a robot or without storage */
    function setFilmOnce() {
        const robot = /(^|[^u])bot|crawl|spider|lighthouse/i.test(navigator.userAgent);
        try { if (window !== window.top || robot || localStorage.getItem(seen)) return; }
        catch (error) { return; }
        setFilmPlay();
    }

    /* Listen to the active player alone, a frame of another colour scheme than its film gets an opaque ground */
    function setFilmMessage(event) {
        const live = active;
        const data = event.data;
        if (!live?.frame || event.source !== live.frame.contentWindow || event.origin !== base.origin || data?.channel !== 'slaed-phoenix') return;
        if (data.theme) live.frame.style.colorScheme = data.theme === 'light' ? 'light' : 'dark';
        if (data.event === 'ready') {
            clearTimeout(live.timer);
            live.phase = 'ready';
            setFilmSeen();
            setHostRest(live, true);
            setFilmEvent('ready', {preset: live.preset, theme: data.theme});
        } else if (data.event === 'dissolve') setHostRest(live, false);
        else if (data.event === 'reveal') {
            live.phase = 'revealed';
            setHostRest(live, false);
            if (live.view.open) live.view.close();
            if (root.style.overflow === 'hidden') root.style.overflow = live.scroll;
            setFilmEvent('reveal', {preset: live.preset});
            live.tail = setTimeout(() => {if (active === live) setFilmDone('complete');}, Math.max(0, Number(data.tail) || 0) * 1000 + 500);
        } else if (data.event === 'end') setFilmDone(data.reason || 'complete');
        else if (data.event === 'error') setFilmDone('error');
    }

    /* Connect declarative launch buttons without altering the host form or router */
    function setFilmTrigger(event) {
        const node = event.target.closest('[data-sl-phoenix]');
        if (!node) return;
        event.preventDefault();
        const setup = {};
        if (node.dataset.slPhoenixPreset) setup.preset = node.dataset.slPhoenixPreset;
        if (node.dataset.slPhoenixSound !== undefined) setup.sound = node.dataset.slPhoenixSound === '1';
        if (node.dataset.slPhoenixAutoplay !== undefined) setup.autoplay = node.dataset.slPhoenixAutoplay === '1';
        if (node.dataset.slPhoenixVolume !== undefined) setup.volume = Number(node.dataset.slPhoenixVolume);
        setFilmPlay(setup);
    }

    window.SlaedPhoenix = Object.freeze({setPlay: setFilmPlay, setStop: setFilmStop,
        isPlaying: () => Boolean(active), getAudioContext: () => active?.audio || null});
    window.addEventListener('message', setFilmMessage);
    window.addEventListener('pagehide', () => setFilmDone('pagehide'));
    document.addEventListener('click', setFilmTrigger);
    if (once) setFilmOnce();
})();
