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
    const back = !open && side && side.contains(document.activeElement);
    root.classList.toggle('sl-drawer', open);
    if (!menu) return;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? menu.dataset.close : menu.dataset.open);
    menu.querySelector('use').setAttribute('href', sprite + (open ? '#i-x-lg' : '#i-list'));
    document.querySelectorAll('.sl-skip, .sl-band, main, .sl-foot').forEach((part) => { part.inert = open; });
    if (open && side) (side.querySelector('[aria-current="page"]') || side.querySelector('a')).focus();
    else if (back) menu.focus();
  };
  if (menu && side) {
    menu.addEventListener('click', () => setDrawer(!root.classList.contains('sl-drawer')));
    document.querySelector('.sl-scrim').addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', (evt) => {
      if (evt.key === 'Escape' && root.classList.contains('sl-drawer')) setDrawer(false);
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

  /* A table wider than the page becomes a region with a name, so the keyboard reaches it and scrolls it */
  const tables = Array.from(document.querySelectorAll('.sl-table'));
  const setTables = () => tables.forEach((box) => {
    const wide = box.scrollWidth > box.clientWidth;
    if (wide === box.hasAttribute('tabindex')) return;
    const list = { tabindex: '0', role: 'region', 'aria-label': (document.documentElement.dataset.table || 'Table') + ': ' + box.dataset.name };
    Object.keys(list).forEach((key) => { if (wide) box.setAttribute(key, list[key]); else box.removeAttribute(key); });
  });
  if (tables.length) {
    addEventListener('resize', setTables, { passive: true });
    setTables();
  }

  /* Copy buttons of the code samples; the line of the page with the role status tells a screen reader that the text is copied */
  const live = document.querySelector('.sl-live');
  document.addEventListener('click', (evt) => {
    const btn = evt.target.closest('.sl-copy');
    if (!btn) return;
    const code = btn.closest('.sl-code').querySelector('pre').textContent;
    const label = btn.querySelector('span');
    const word = btn.dataset.done;
    const setDone = () => {
      const was = label.textContent;
      if (was === word) return;
      label.textContent = word;
      live.textContent = word;
      setTimeout(() => {
        label.textContent = was;
        live.textContent = '';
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
  const skip = new Set('a an and are be can do does for from how i in is it me my not of on or our the this to we what when where which why will with you your'.split(' '));
  const getLow = (text) => text.toLowerCase().replace(/\bemail/g, 'e-mail');
  const getIndex = () => {
    if (store) return Promise.resolve(store);
    if (!load) {
      load = fetch(dialog.dataset.index).then((res) => res.json()).then((data) => {
        data.pages.forEach((page) => { page.low = getLow([page.t, page.k, page.d, page.x].join(' ')); page.tl = getLow(page.t); });
        data.parts.forEach((part) => { part.low = getLow(part.h + ' ' + part.x); part.tl = getLow(part.h); });
        store = data;
        return data;
      });
    }
    return load;
  };
  const getTerms = (query) => {
    const all = Array.from(new Set(getLow(query).split(/[^a-z0-9.#_\-+]+/).filter((term) => term.length > 0)));
    const some = all.filter((term) => !skip.has(term));
    return some.length ? some : all;
  };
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
  /* 2 for a word that starts with the term, 1 for the term inside a word; a term of up to three letters counts only from the start of a word */
  const getFind = (hay, term) => {
    for (let at = hay.indexOf(term); at >= 0; at = hay.indexOf(term, at + 1)) {
      if (at === 0 || /[^a-z0-9]/.test(hay[at - 1])) return 2;
    }
    return term.length > 3 && hay.includes(term) ? 1 : 0;
  };
  const getRank = (item, terms) => {
    let count = 0;
    let rank = 0;
    for (const term of terms) {
      const find = getFind(item.low, term);
      if (!find) continue;
      count++;
      rank += find === 2 ? 3 : 1;
      const name = getFind(item.tl, term);
      if (name) rank += item.tl.startsWith(term) ? 14 : name === 2 ? 9 : 4;
    }
    return { count, rank };
  };
  /* The answers with the most words of the query, the generated reference of the templates after every other page unless the query names one template */
  const getHits = (data, query, limit) => {
    const terms = getTerms(query);
    const text = getLow(query).trim();
    const hits = [];
    data.pages.forEach((page, i) => {
      const { count, rank } = getRank(page, terms);
      if (!count) return;
      const more = page.tl === text ? 30 : 4;
      hits.push({ count, rank: rank + more, last: page.r || 0, url: page.u, title: page.t, path: page.g, text: getCut(page.d, terms), icon: 'file-earmark-text', page: i });
    });
    data.parts.forEach((part) => {
      const page = data.pages[part.p];
      const { count, rank } = getRank(part, terms);
      if (!count) return;
      const same = part.tl === text;
      const path = page.g + ' › ' + page.t;
      const cut = getCut(part.x, terms);
      hits.push({ count, rank: rank + (same ? 30 : 0), last: same ? 0 : page.r || 0, url: page.u + '#' + part.a, title: part.h, path, text: cut, icon: 'hash', page: part.p });
    });
    const best = Math.max(0, ...hits.map((hit) => hit.count));
    const seen = {};
    const list = hits.filter((hit) => hit.count === best).sort((a, b) => a.last - b.last || b.rank - a.rank).filter((hit) => {
      seen[hit.page] = (seen[hit.page] || 0) + 1;
      return seen[hit.page] <= 3;
    }).slice(0, limit).map((hit) => Object.assign(hit, { terms }));
    return { list, note: list.length === 0 ? 'none' : best < terms.length ? 'part' : '' };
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
        note.textContent = hits.note ? note.dataset[hits.note].replace('%s', query) : '';
        note.className = 'sl-hits-note' + (hits.note === 'none' ? ' sl-hits-none' : hits.note ? ' sl-hits-part' : '');
        board.innerHTML = hits.list.map((hit, i) => getHit(hit, 'sl-hit-' + i)).join('');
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
        const text = hits.note ? getSafe(note.dataset[hits.note].replace('%s', query)) : '';
        found.innerHTML = (text ? '<li class="sl-hits-' + hits.note + '">' + text + '</li>' : '') + hits.list.map((hit) => '<li>' + getHit(hit, '') + '</li>').join('');
        document.title = query + ' · ' + document.title;
      });
    }
  }
})();
