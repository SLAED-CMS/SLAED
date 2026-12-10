/* SLAED CMS documentation: the scheme switch, the navigation drawer, the contents of a page, the copy buttons and the search */
(() => {
  'use strict';
  const root = document.documentElement;
  const sprite = root.dataset.sprite || '/assets/icons.svg';
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  const getIcon = (name) => '<svg class="sl-icon" aria-hidden="true"><use href="' + sprite + '#i-' + name + '"></use></svg>';
  const getSafe = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Scheme: light, system or dark, kept in the browser of the reader */
  const setScheme = (mode) => {
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode);
    else root.removeAttribute('data-theme');
    try {
      if (mode === 'light' || mode === 'dark') localStorage.setItem('sl-theme', mode);
      else localStorage.removeItem('sl-theme');
    } catch (err) {
      /* A browser that blocks storage keeps the choice for this page only */
    }
    document.querySelectorAll('[data-scheme]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.scheme === mode)));
  };
  const mode = root.getAttribute('data-theme') || 'system';
  document.querySelectorAll('[data-scheme]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.scheme === mode));
    btn.addEventListener('click', () => setScheme(btn.dataset.scheme));
  });

  /* Shortcut labels follow the keyboard of the reader */
  if (mac) document.querySelectorAll('[data-keys]').forEach((kbd) => { kbd.textContent = '⌘ K'; });

  /* Navigation drawer on small screens */
  const menu = document.querySelector('.sl-menu');
  const side = document.getElementById('sl-side');
  const setDrawer = (open) => {
    root.classList.toggle('sl-drawer', open);
    if (!menu) return;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? menu.dataset.close : menu.dataset.open);
    menu.querySelector('use').setAttribute('href', sprite + (open ? '#i-x-lg' : '#i-list'));
    if (open && side) (side.querySelector('[aria-current="page"]') || side.querySelector('a')).focus();
  };
  if (menu && side) {
    menu.addEventListener('click', () => setDrawer(!root.classList.contains('sl-drawer')));
    document.querySelector('.sl-scrim').addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', (evt) => {
      if (evt.key === 'Escape' && root.classList.contains('sl-drawer')) {
        setDrawer(false);
        menu.focus();
      }
    });
    matchMedia('(min-width: 981px)').addEventListener('change', (query) => { if (query.matches) setDrawer(false); });
    const here = side.querySelector('[aria-current="page"]');
    if (here && here.offsetTop > side.clientHeight * 0.6) side.scrollTop = here.offsetTop - side.clientHeight / 2;
  }

  /* Contents of the page: the section in view, its number and how far the reader got */
  const toc = document.querySelector('.sl-toc');
  if (toc) {
    const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
    const heads = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
    const count = toc.querySelector('.sl-toc-count');
    const bar = toc.querySelector('.sl-toc-bar');
    const fold = toc.querySelector('details');
    const text = document.querySelector('.sl-prose');
    const total = Number(toc.dataset.parts) || 0;
    const wide = matchMedia('(min-width: 1281px)');
    const getPad = (num) => String(num).padStart(2, '0');
    const setFold = () => { fold.open = wide.matches; };
    let wait = false;
    const setSpy = () => {
      wait = false;
      const line = innerHeight * 0.3;
      let on = -1;
      for (let i = 0; i < heads.length; i++) {
        if (!heads[i] || heads[i].getBoundingClientRect().top > line) break;
        on = i;
      }
      links.forEach((link, i) => {
        if (i === on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      if (count && total) count.textContent = getPad(on < 0 ? 1 : Number(links[on].dataset.part)) + ' / ' + getPad(total);
      if (bar && text) {
        const box = text.getBoundingClientRect();
        const span = box.height - innerHeight * 0.5;
        const done = span > 0 ? Math.min(1, Math.max(0, (line - box.top) / span)) : 1;
        bar.style.setProperty('--sl-toc-done', (done * 100).toFixed(1) + '%');
      }
    };
    const getSpy = () => {
      if (wait) return;
      wait = true;
      requestAnimationFrame(setSpy);
    };
    setFold();
    wide.addEventListener('change', setFold);
    fold.querySelector('summary').addEventListener('click', (evt) => { if (wide.matches) evt.preventDefault(); });
    links.forEach((link) => link.addEventListener('click', () => { if (!wide.matches) fold.open = false; }));
    addEventListener('scroll', getSpy, { passive: true });
    addEventListener('resize', getSpy, { passive: true });
    setSpy();
  }

  /* Copy buttons of the code samples */
  document.addEventListener('click', (evt) => {
    const btn = evt.target.closest('.sl-copy');
    if (!btn) return;
    const code = btn.closest('.sl-code').querySelector('pre').textContent;
    const label = btn.querySelector('span');
    const setDone = () => {
      const was = label.textContent;
      btn.setAttribute('data-done', '');
      label.textContent = btn.dataset.done;
      setTimeout(() => {
        btn.removeAttribute('data-done');
        label.textContent = was;
      }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(setDone, () => {});
      return;
    }
    const area = document.createElement('textarea');
    area.value = code;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      if (document.execCommand('copy')) setDone();
    } catch (err) {
      /* The reader selects the text by hand */
    }
    area.remove();
  });

  /* Search: the index is fetched once, on the first search */
  const dialog = document.getElementById('sl-search');
  const field = dialog ? dialog.querySelector('input') : null;
  const board = dialog ? dialog.querySelector('.sl-hits') : null;
  const note = dialog ? dialog.querySelector('.sl-hits-note') : null;
  const more = dialog ? dialog.querySelector('.sl-search-more') : null;
  let store = null;
  let load = null;
  const getIndex = () => {
    if (store) return Promise.resolve(store);
    if (!load) {
      load = fetch(dialog.dataset.index).then((res) => res.json()).then((data) => {
        data.pages.forEach((page) => { page.low = (page.t + ' ' + page.k + ' ' + page.d).toLowerCase(); page.tl = page.t.toLowerCase(); });
        data.parts.forEach((part) => { part.hl = part.h.toLowerCase(); part.xl = part.x.toLowerCase(); });
        store = data;
        return data;
      });
    }
    return load;
  };
  const getTerms = (query) => query.toLowerCase().split(/[^a-z0-9.#_\-+]+/i).filter((term) => term.length > 0);
  const getMark = (text, terms) => {
    const html = getSafe(text);
    if (!terms.length) return html;
    const list = terms.map((term) => getSafe(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length);
    return html.replace(new RegExp('(^|[^&#\\w])(' + list.join('|') + ')', 'gi'), '$1<mark>$2</mark>');
  };
  const getCut = (text, terms) => {
    const low = text.toLowerCase();
    let at = -1;
    terms.some((term) => {
      at = low.indexOf(term);
      return at >= 0;
    });
    if (at < 60) return text.length > 170 ? text.slice(0, 170) + '…' : text;
    const from = text.lastIndexOf(' ', at - 50);
    const cut = text.slice(from < 0 ? 0 : from + 1);
    return '…' + (cut.length > 170 ? cut.slice(0, 170) + '…' : cut);
  };
  const getRank = (hay, title, terms) => {
    let rank = 0;
    for (const term of terms) {
      const at = hay.indexOf(term);
      if (at < 0) return 0;
      const word = at === 0 || /[^a-z0-9]/.test(hay[at - 1]);
      rank += word ? 3 : 1;
      if (title.includes(term)) rank += title.startsWith(term) ? 14 : 9;
    }
    return rank;
  };
  const getHits = (data, query, limit) => {
    const terms = getTerms(query);
    if (!terms.length) return [];
    const hits = [];
    data.pages.forEach((page, i) => {
      const rank = getRank(page.low, page.tl, terms);
      if (rank) hits.push({ rank: rank + (page.tl === query.toLowerCase().trim() ? 30 : 4), url: page.u, title: page.t, path: page.g, text: page.d, icon: 'file-earmark-text', page: i });
    });
    data.parts.forEach((part) => {
      const page = data.pages[part.p];
      const rank = getRank(part.hl + ' ' + part.xl, part.hl, terms);
      if (rank) hits.push({ rank, url: page.u + '#' + part.a, title: part.h, path: page.g + ' › ' + page.t, text: getCut(part.x, terms), icon: 'hash', page: part.p });
    });
    hits.sort((a, b) => b.rank - a.rank);
    const seen = {};
    return hits.filter((hit) => {
      seen[hit.page] = (seen[hit.page] || 0) + 1;
      return seen[hit.page] <= 3;
    }).slice(0, limit).map((hit) => Object.assign(hit, { terms }));
  };
  const getHit = (hit, id) => '<a class="sl-hit" href="' + getSafe(hit.url) + '"' + (id ? ' id="' + id + '" role="option" aria-selected="false"' : '') + '>'
    + getIcon(hit.icon) + '<span class="sl-hit-body"><span class="sl-hit-title">' + getMark(hit.title, hit.terms) + '</span>'
    + '<span class="sl-hit-path">' + getSafe(hit.path) + '</span>'
    + (hit.text ? '<span class="sl-hit-text">' + getMark(hit.text, hit.terms) + '</span>' : '') + '</span></a>';
  const setPick = (step) => {
    const items = Array.from(board.querySelectorAll('.sl-hit'));
    if (!items.length) return;
    let at = items.findIndex((item) => item.getAttribute('aria-selected') === 'true');
    at = step === 0 ? 0 : (at + step + items.length) % items.length;
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === at)));
    field.setAttribute('aria-activedescendant', items[at].id);
    items[at].scrollIntoView({ block: 'nearest' });
  };
  const setHits = () => {
    const query = field.value.trim();
    if (more) more.href = '/search.html' + (query ? '?q=' + encodeURIComponent(query) : '');
    getIndex().then((data) => {
      if (field.value.trim() !== query) return;
      if (!query) {
        const top = data.top.map((num) => ({ url: data.pages[num].u, title: data.pages[num].t, path: data.pages[num].g, text: '', icon: 'file-earmark-text', terms: [] }));
        note.textContent = note.dataset.top;
        note.className = 'sl-hits-note sl-hits-head';
        board.innerHTML = top.map((hit, i) => getHit(hit, 'sl-hit-' + i)).join('');
      } else {
        const hits = getHits(data, query, 24);
        note.textContent = hits.length ? '' : note.dataset.none.replace('%s', query);
        note.className = 'sl-hits-note' + (hits.length ? '' : ' sl-hits-none');
        board.innerHTML = hits.map((hit, i) => getHit(hit, 'sl-hit-' + i)).join('');
      }
      field.removeAttribute('aria-activedescendant');
      if (query) setPick(0);
    }).catch(() => {
      note.textContent = note.dataset.fail;
      note.className = 'sl-hits-note sl-hits-none';
      board.innerHTML = '';
    });
  };
  const setOpen = () => {
    if (!dialog || dialog.open) return;
    dialog.showModal();
    field.select();
    setHits();
  };
  if (dialog) {
    document.querySelectorAll('[data-search]').forEach((btn) => btn.addEventListener('click', setOpen));
    field.addEventListener('input', setHits);
    field.addEventListener('keydown', (evt) => {
      if (evt.key === 'ArrowDown' || evt.key === 'ArrowUp') {
        evt.preventDefault();
        setPick(evt.key === 'ArrowDown' ? 1 : -1);
      } else if (evt.key === 'Escape') {
        evt.preventDefault();
        dialog.close();
      } else if (evt.key === 'Enter') {
        const pick = board.querySelector('[aria-selected="true"]') || board.querySelector('.sl-hit');
        if (pick) {
          evt.preventDefault();
          dialog.close();
          location.href = pick.href;
        }
      }
    });
    board.addEventListener('click', (evt) => { if (evt.target.closest('.sl-hit')) dialog.close(); });
    dialog.addEventListener('click', (evt) => { if (evt.target === dialog) dialog.close(); });
    document.addEventListener('keydown', (evt) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((evt.key === 'k' || evt.key === 'K') && (evt.ctrlKey || evt.metaKey)) {
        evt.preventDefault();
        setOpen();
      } else if (evt.key === '/' && !typing) {
        evt.preventDefault();
        setOpen();
      }
    });
  }

  /* The search page lists every hit of the query in the address */
  const found = document.getElementById('sl-found');
  if (found && dialog) {
    const query = new URLSearchParams(location.search).get('q') || '';
    const input = document.querySelector('.sl-found-bar input');
    input.value = query;
    if (query) {
      getIndex().then((data) => {
        const hits = getHits(data, query, 60);
        found.innerHTML = hits.length ? hits.map((hit) => '<li>' + getHit(hit, '') + '</li>').join('') : '<li class="sl-hits-none">' + getSafe(note.dataset.none.replace('%s', query)) + '</li>';
        document.title = query + ' · ' + document.title;
      });
    }
  }
})();
