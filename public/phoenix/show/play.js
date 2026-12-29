(function () {
    'use strict';
    const engine = window.PhoenixEngine;
    const stage = window.PhoenixStage;
    const sound = window.PhoenixSound;
    const {film} = window.PhoenixScenes;
    const {getNode} = window.PhoenixEmber;
    const root = document.documentElement;
    const ask = window.requestAnimationFrame.bind(window);
    const drop = window.cancelAnimationFrame.bind(window);
    const props = ['overflow-x', 'overflow-y', 'padding-right'];
    const tone = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2.5 7v4h2.7L9 14.2V3.8L5.2 7z"/>'
        + '<path class="sl-phx-on" d="M11.6 6.6a3.4 3.4 0 0 1 0 4.8M13.8 4.6a6.2 6.2 0 0 1 0 8.8"/><path class="sl-phx-off" d="m11.8 7 4 4m0-4-4 4"/></svg>';
    const steps = [
        [film.bare, () => setPage('away')], [film.drop, () => setShake([60, 40, 140])], [film.wake, () => setPage('held')], [film.burst, () => setShake([50, 30, 90])],
        [film.back, () => engine.setGoal(getGoal(engine.getView()))], [film.clear + 0.1, () => setFree()], [film.end, () => setDone('complete')]
    ];
    let live = null;

    /* Tell the page and its scripts what happens to the show */
    function setEvent(name, data = {}) {
        document.dispatchEvent(new CustomEvent('slaed:phoenix:' + name, {detail: data}));
    }

    /* Let a phone feel the blow of the music */
    function setShake(list) {
        if (navigator.vibrate) navigator.vibrate(list);
    }

    /* Split the page into groups of elements that one frame can restyle */
    function setParts(box) {
        live.boxes.push(box);
        for (const node of box.children) {
            if (node === live.view || node.matches('script, style, link, template')) continue;
            const size = node.getElementsByTagName('*').length + 1;
            const last = live.parts.at(-1);
            if (size > 200 && node instanceof HTMLElement) setParts(node);
            else if (last && last.size + size <= 200) {
                last.size += size;
                last.list.push(node);
            } else live.parts.push({size, list: [node]});
        }
    }

    /* Keep the page from moving under the show and take it out of reach */
    function setPageLock() {
        const room = window.innerWidth - root.clientWidth + 'px';
        live.style = props.map((name) => [name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name)]);
        props.forEach((name, i) => root.style.setProperty(name, i < 2 ? 'hidden' : room, 'important'));
        setParts(document.body);
        live.shut = new Set(live.parts.flatMap((part) => part.list).filter((node) => !node.inert));
        live.shut.forEach((node) => { node.inert = true; });
    }

    /* Do the next piece of work with the page, or all that is left of it */
    function setWork(whole = false) {
        do live.work.shift()?.();
        while (whole && live.work.length);
    }

    /* Hide the page, show it while it still stands, or let it live: one group of elements a frame */
    function setPage(state) {
        if (live.page === state) return;
        live.page = state;
        setLoops(Boolean(state));
        [root, ...live.boxes].forEach((node) => node.toggleAttribute('data-sl-phx-box', Boolean(state)));
        live.work = live.parts.map(({list}) => () => list.forEach((node) => {
            if (state) node.setAttribute('data-sl-phx', state);
            else node.removeAttribute('data-sl-phx');
            if (!state && live.shut.has(node)) node.inert = false;
        }));
    }

    /* Hold the frame loops and the drawn animations of the page, then let them go on from the same place */
    function setLoops(hold) {
        if (Boolean(live.loops) === hold) return;
        if (hold) {
            const loops = new Map();
            let last = 0;
            Object.assign(live, {loops, own: [window.requestAnimationFrame, window.cancelAnimationFrame]});
            window.requestAnimationFrame = (call) => { loops.set(--last, call); return last; };
            window.cancelAnimationFrame = (num) => { if (!loops.delete(num)) drop(num); };
            live.drawn = [...document.querySelectorAll('svg')].filter((node) => !node.ownerSVGElement && !node.animationsPaused());
            live.drawn.forEach((node) => node.pauseAnimations());
            return;
        }
        [window.requestAnimationFrame, window.cancelAnimationFrame] = live.own;
        live.loops.forEach((call) => window.requestAnimationFrame(call));
        live.drawn.forEach((node) => node.unpauseAnimations());
        live.loops = null;
    }

    /* Give the page back to the visitor while the last sparks fall over it */
    function setFree() {
        if (live.free) return;
        live.free = true;
        setPage('');
        live.style.forEach((one) => root.style.setProperty(...one));
        live.view.classList.add('sl-phx-free');
        live.work.push(() => {
            if (live.focus && live.focus.isConnected) live.focus.focus({preventScroll: true});
            setEvent('reveal');
        });
    }

    /* Find the button the last ember flies to, or the logo of the site when no button is in sight */
    function getGoal(view) {
        for (const node of [live.setup.goal, '.sl-logo img'].flatMap((name) => [...document.querySelectorAll(name)])) {
            const box = node.getBoundingClientRect();
            if (box.width && box.left >= 0 && box.top >= 0 && box.right <= view.wide && box.bottom <= view.high) return [box.left + box.width / 2, box.top + box.height / 2];
        }
        return null;
    }

    /* Fit the scenes to the window and deal the sparks over the page that is seen in it */
    function setStage(click) {
        const {clientWidth: wide, clientHeight: high} = live.view;
        const away = live.page === 'away';
        engine.setView(wide, high);
        engine.setSize(live.scale);
        const {tall} = engine.getView();
        if (live.tall !== tall) engine.setWords(live.setup.words, live.setup.font, live.tall = tall);
        if (away) setPage('held');
        setWork(true);
        const map = stage.getPageMap(live.view, wide, high);
        const count = Math.round(Math.max(20000, Math.min(95000, wide * high / 22)));
        engine.setPlan({map, click, goal: getGoal(engine.getView()), count});
        if (away) setPage('away');
        live.click = [click[0] / wide, click[1] / high];
    }

    /* Do a piece of the show and give the page back at once when it fails */
    function setSafe(call) {
        try { call(); }
        catch (error) {
            console.warn('The show had to stop', error);
            setDone('error');
        }
    }

    /* Fit the show anew after the window was turned or stretched */
    function setResize() {
        clearTimeout(live.fit);
        live.fit = setTimeout(() => {
            if (!live) return;
            live.scale = engine.getInfo().scale;
            setSafe(() => {
                setStage([live.click[0] * live.view.clientWidth, live.click[1] * live.view.clientHeight]);
                if (live.held) engine.setFrame(live.clock);
            });
        }, 160);
    }

    /* Build the layer of the show over the page */
    function setLayer(setup) {
        const {words} = setup;
        const view = getNode('div', 'sl-phx-show');
        const bar = getNode('div', 'sl-phx-bar');
        const mute = getNode('button', 'sl-phx-key sl-phx-tone');
        const skip = getNode('button', 'sl-phx-key', words.skip);
        const play = getNode('button', 'sl-phx-go');
        for (const [name, text] of [['role', 'dialog'], ['aria-modal', 'true'], ['aria-label', words.open], ['tabindex', '-1']]) view.setAttribute(name, text);
        mute.innerHTML = tone;
        mute.setAttribute('aria-label', words.mute);
        mute.setAttribute('aria-pressed', 'false');
        play.setAttribute('aria-label', words.play);
        play.hidden = true;
        setup.canvas.setAttribute('aria-hidden', 'true');
        bar.append(mute, skip);
        view.append(setup.canvas, bar, play);
        mute.addEventListener('click', () => setVoice(live.mute || !live.sound));
        skip.addEventListener('click', () => setStop());
        play.addEventListener('click', () => setHold(false));
        for (const name of ['pointermove', 'pointerdown']) view.addEventListener(name, setHand);
        document.body.append(view);
        Object.assign(live, {view, bar, play, tone: mute});
    }

    /* Lead the bird by the pointer and show the buttons while it moves */
    function setHand(event) {
        if (!live) return;
        engine.setHand(event.clientX, event.clientY);
        live.view.classList.remove('sl-phx-idle');
        clearTimeout(live.idle);
        live.idle = setTimeout(() => live && live.view.classList.add('sl-phx-idle'), 2600);
    }

    /* Tell the second of the show by what is heard, in silence by the clock of the machine */
    function getClock(now) {
        const heard = live.sound ? sound.getClock(now) : null;
        if (heard !== null) return heard;
        if (live.sound) {
            Object.assign(live, {sound: false, from: live.clock, begun: live.last});
            setTone();
        }
        return live.from + Math.max(0, now - live.begun) / 1000;
    }

    /* Take the audio device, and let the music join again when a device that was gone comes back */
    function setDevice(audio) {
        live.setup.audio = audio;
        if (!audio) return;
        sound.setDevice(audio);
        sound.setLevel(live.setup.level, 0.02);
        audio.addEventListener('statechange', () => setMusic(audio));
    }

    /* Show on the button whether the visitor hears the show */
    function setTone() {
        live.tone.setAttribute('aria-pressed', String(live.sound && !live.mute));
    }

    /* Turn the sound on or off, and let the music join at the second the show has reached */
    async function setVoice(loud) {
        const own = live;
        own.mute = !loud;
        if (loud && !own.sound && !own.held) {
            if (!own.setup.audio) setDevice(own.setup.getDevice());
            await own.setup.getMusic();
            const heard = live === own && await sound.setPlay(() => own.clock);
            if (live !== own) return;
            own.sound = heard;
            if (own.held) sound.setStop();
        }
        sound.setLevel(own.mute ? 0 : own.setup.level);
        setTone();
    }

    /* Hold the show at a frame or go on from it, the last wish counts */
    async function setHold(hold, auto = false) {
        const own = live;
        if (!own || own.held === hold || own.leave) return;
        const turn = ++own.turn;
        own.held = hold;
        own.auto = auto;
        own.play.hidden = !hold || auto;
        if (hold) {
            drop(own.ask);
            sound.setStop();
            return;
        }
        own.from = own.clock;
        const heard = await sound.setPlay(() => own.clock);
        if (live !== own) return;
        if (own.held) sound.setStop();
        if (own.turn !== turn) return;
        own.sound = heard;
        setTone();
        own.begun = own.last = performance.now();
        own.ask = ask(setTick);
    }

    /* Ask for the next frame and draw this one */
    function setTick(now) {
        if (!live || live.held) return;
        live.ask = ask(setTick);
        setSafe(() => setNext(now));
    }

    /* Draw a frame and do what the page has to do at this second */
    function setNext(now) {
        live.clock = getClock(now);
        engine.setPace((now - live.last) / 1000);
        live.last = now;
        const hole = live.leave ? (now - live.leave) / 900 : 0;
        engine.setFrame(live.clock, Math.min(1, hole));
        if (hole >= 1) setDone('skip');
        while (live && !live.leave && live.next < steps.length && live.clock >= steps[live.next][0]) steps[live.next++][1]();
        if (live) setWork();
    }

    /* Open the page from the middle by a wave of light, or at once when the visitor leaves it */
    function setStop(quick = false) {
        if (!live || live.leave && !quick) return;
        if (quick || !live.begun || live.held) { setDone('skip'); return; }
        setPage('');
        live.leave = performance.now();
        live.play.hidden = true;
        live.bar.remove();
        sound.setLevel(0, 0.8);
    }

    /* End the show when its graphics are lost */
    function setLost() {
        setDone('error');
    }

    /* Take the show away, give back everything it has borrowed and tell how it ended */
    function setDone(reason) {
        const own = live;
        if (!own) return;
        drop(own.ask);
        setFree();
        setWork(true);
        for (const one of [own.idle, own.fit]) clearTimeout(one);
        window.removeEventListener('resize', setResize);
        document.removeEventListener('keydown', setKey, true);
        document.removeEventListener('visibilitychange', setSight);
        own.setup.canvas.removeEventListener('webglcontextlost', setLost);
        own.lamp?.release().catch(() => {});
        own.view.remove();
        sound.setRelease();
        live = null;
        setEvent(reason === 'error' ? 'error' : 'end', {reason});
        own.done(reason);
    }

    /* Escape leaves the show, the space bar holds it until the page has its keys back */
    function setKey(event) {
        const space = event.key === ' ' && live.begun && !live.free && !event.target.closest?.('button');
        if (event.key !== 'Escape' && !space) return;
        event.preventDefault();
        event.stopPropagation();
        if (space) setHold(!live.held);
        else setStop();
    }

    /* Hold the show while its tab is hidden */
    function setSight() {
        if (document.hidden) setHold(true, true);
        else if (live.auto) setHold(false);
    }

    /* Open the layer, read the page and deal the sparks */
    function setOpen(setup) {
        live = {
            setup, done: setup.done, from: setup.from, clock: setup.from, begun: 0, last: 0, next: 0, turn: 0, held: false, sound: false, mute: false, scale: setup.scale || 1,
            focus: setup.focus || document.activeElement, page: 'seen', boxes: [], parts: [], work: []
        };
        setLayer(setup);
        setPageLock();
        setStage(setup.click);
        if (setup.coal) {
            setup.coal.style.left = setup.click[0] + 'px';
            setup.coal.style.top = setup.click[1] + 'px';
            live.view.append(setup.coal);
        }
        live.view.focus({preventScroll: true});
    }

    /* Begin the show from the click, a failure gives the page back */
    function setPlay(setup) {
        setDone('skip');
        return new Promise((done, fail) => {
            const setBack = (error) => {
                fail(error);
                setDone('error');
            };
            try {
                setOpen({...setup, done});
                setStart(live).catch(setBack);
            } catch (error) { setBack(error); }
        });
    }

    /* Start the sound and the frames together */
    async function setStart(own) {
        own.setup.canvas.addEventListener('webglcontextlost', setLost);
        window.addEventListener('resize', setResize);
        document.addEventListener('keydown', setKey, true);
        setDevice(own.setup.audio);
        own.sound = await sound.setPlay(() => own.from);
        if (live !== own) return;
        setTone();
        while (own.next < steps.length - 1 && own.from >= steps[own.next][0]) steps[own.next++][1]();
        document.addEventListener('visibilitychange', setSight);
        own.idle = setTimeout(() => live === own && own.view.classList.add('sl-phx-idle'), 4200);
        if (navigator.wakeLock) navigator.wakeLock.request('screen').then((lamp) => { if (live === own) own.lamp = lamp; else lamp.release(); }).catch(() => {});
        own.begun = own.last = performance.now();
        own.ask = ask(setTick);
        setEvent('ready');
        if (document.hidden) setHold(true, true);
    }

    /* Show one second as a still picture in the full density of the screen */
    function setStill(setup, second) {
        try {
            if (!live) setOpen({...setup, scale: 4, done: () => {}});
            live.bar.remove();
            setPage(second > film.bare && second < film.wake ? 'away' : 'held');
            setWork(true);
            engine.setFrame(second);
        } catch (error) {
            setDone('error');
            throw error;
        }
    }

    /* Let late music in, but only into the show that has asked for it */
    function setMusic(audio) {
        if (live && live.begun && !live.leave && live.setup.audio === audio && !live.sound && !live.mute) setVoice(true);
    }

    window.PhoenixPlay = Object.freeze({setPlay, setStop, setStill, setMusic, isPlaying: () => Boolean(live)});
})();
