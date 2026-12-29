(function () {
    'use strict';
    const icons = {
        again: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M14.6 9a5.6 5.6 0 1 1-1.7-4M13.2 2v3.2H10"/></svg>',
        share: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 11V2.6M5.9 5.4 9 2.4l3.1 3M5.2 8.2H4v7h10v-7h-1.2"/></svg>'
    };
    let ember = null;
    let last = null;
    let origin = null;

    /* Create an element with its class and its words */
    function getNode(tag, name, text = '') {
        const node = document.createElement(tag);
        node.className = name;
        if (tag === 'button') node.type = 'button';
        node.textContent = text;
        return node;
    }

    /* Tell the middle of an element in the window */
    function getMiddle(node) {
        const box = node.getBoundingClientRect();
        return [box.left + box.width / 2, box.top + box.height / 2];
    }

    /* Tell where the visitor has pressed, a key presses in the middle */
    function getClick(event, node) {
        return event.clientX || event.clientY ? [event.clientX, event.clientY] : getMiddle(node);
    }

    /* Remember the element of the page the focus comes from when it enters a box of the show */
    function setOrigin(view) {
        view.addEventListener('focusin', (event) => { if (event.relatedTarget && !view.contains(event.relatedTarget)) origin = event.relatedTarget; });
    }

    /* Give the focus a box of the show holds back to the element it came from */
    function setOriginBack(view) {
        if (view.contains(document.activeElement) && origin?.isConnected) origin.focus({preventScroll: true});
        origin = null;
    }

    /* Lay the ember on the page: a spark falls, the page begins to smoulder and invites to fan it */
    function setEmber(words, onplay, onshut) {
        const view = getNode('div', 'sl-phx-ember');
        const coal = getNode('button', 'sl-phx-coal');
        const body = getNode('span', 'sl-phx-body');
        const note = getNode('span', 'sl-phx-note');
        const shut = getNode('button', 'sl-phx-shut');
        const from = window.scrollY;
        body.append(...['i', 'i', 'i'].map((tag) => document.createElement(tag)));
        note.append(getNode('b', '', words.call), getNode('small', '', words.hint));
        shut.setAttribute('aria-label', words.shut);
        coal.append(body, ...['u', 'u', 'u', 'u'].map((tag) => document.createElement(tag)), note);
        view.append(getNode('span', 'sl-phx-fall'), coal, shut);
        document.body.append(view);
        view.style.setProperty('--sl-phx-edge', note.offsetWidth / 2 - 36 + 'px');
        ember = {view, body, coal, rest: setTimeout(setAside, 16000), onmove: () => { if (Math.abs(window.scrollY - from) > window.innerHeight * 0.4) setAside(); }};
        window.addEventListener('scroll', ember.onmove, {passive: true});
        coal.addEventListener('click', onplay);
        shut.addEventListener('click', onshut);
        setOrigin(view);
    }

    /* Let an ember nobody has fanned step aside, small and without words */
    function setAside() {
        if (!ember) return;
        clearTimeout(ember.rest);
        window.removeEventListener('scroll', ember.onmove);
        ember.view.classList.add('sl-phx-aside');
    }

    /* Let the ember grow while the show is on its way */
    function setGrow(seat) {
        if (!ember) {
            const view = getNode('div', 'sl-phx-ember');
            const coal = getNode('span', 'sl-phx-coal');
            const body = getNode('span', 'sl-phx-body');
            body.append(...['i', 'i', 'i'].map((tag) => document.createElement(tag)));
            coal.append(body);
            view.append(coal);
            [view.style.left, view.style.top] = seat.map((num) => num + 'px');
            document.body.append(view);
            ember = {view, body, coal};
        }
        clearTimeout(ember.rest);
        requestAnimationFrame(() => ember && ember.view.classList.add('sl-phx-wait'));
    }

    /* Take the ember off the page and tell where it lay and where the focus came from */
    function setGone(back = false) {
        if (!ember) return null;
        const {view, coal, body, onmove, rest} = ember;
        const [click, focus] = [getMiddle(coal), origin];
        if (back) setOriginBack(view);
        clearTimeout(rest);
        window.removeEventListener('scroll', onmove);
        view.remove();
        [ember, origin] = [null, null];
        return {click, focus, coal: body};
    }

    /* Offer to watch again and to tell friends, and go away when nobody answers */
    function setLast(words, onplay, onshare, onshut) {
        const view = getNode('div', 'sl-phx-end');
        const shut = getNode('button', 'sl-phx-shut');
        const [again, share] = ['again', 'share'].map((name) => {
            const node = getNode('button', 'sl-phx-key');
            node.innerHTML = icons[name];
            node.append(getNode('span', '', words[name]));
            return node;
        });
        let timer = 0;
        const setShut = () => {
            setOriginBack(view);
            onshut();
        };
        const setTimer = () => {
            clearTimeout(timer);
            timer = setTimeout(setShut, 20000);
        };
        last = () => {
            clearTimeout(timer);
            view.remove();
        };
        view.setAttribute('role', 'status');
        view.setAttribute('aria-label', words.done);
        shut.setAttribute('aria-label', words.shut);
        view.append(again, share, shut);
        again.addEventListener('click', (event) => onplay(getClick(event, again)));
        share.addEventListener('click', async () => { if (await onshare()) share.lastChild.textContent = words.copied; });
        shut.addEventListener('click', setShut);
        setOrigin(view);
        for (const name of ['pointerenter', 'focusin']) view.addEventListener(name, () => clearTimeout(timer));
        for (const name of ['pointerleave', 'focusout']) view.addEventListener(name, setTimer);
        document.body.append(view);
        setTimer();
    }

    /* Take the last notice off the page */
    function setLastGone() {
        if (last) last();
        last = null;
    }

    window.PhoenixEmber = Object.freeze({getNode, getClick, setEmber, setGrow, setGone, setLast, setLastGone, isLaid: () => Boolean(ember || last)});
})();
