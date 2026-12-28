/* The agent on a page of the site: how a person shows a thing, reviews the work and takes it back. Nothing here talks to a
   model or to the server, every answer is written below. The parts:
   - the list of news in the markup of fragments/node/card.html, with faults hidden in it
   - the live floating menu (fragments/dock.html and plugins/system/dock.js) with one more app, "Агент"
   - one window for everything the agent says; it stands by the menu or by the thing it speaks of
   - pointing: a press takes a thing, a drag draws a frame, the chain widens or narrows the choice
   - a change is a snapshot of its host before and after, so a trial, a fix and a way back are one mechanism
   The desk writes data-agt-spot, data-agt-place and data-agt-link on the root; "Прошла неделя" plays the time without a person */

(() => {
  'use strict';

  const doc = document;
  const top = doc.documentElement;
  const root = doc.querySelector('[data-agt-root]');
  const phone = window.matchMedia('(max-width: 560px)');
  const icon = (name) => `<i class="bi bi-${name}" aria-hidden="true"></i>`;
  const safe = (text) => String(text).replace(/[&<>"]/g, (one) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[one]);

  // The notice of the theme; its sentences are long here, so it stays longer
  const setNotice = (text, warn) => window.setToast(text, { time: 7000, warn: !!warn });

  /* ---------- The page ---------- */

  const WALL = ['Мы переписали редактор с нуля.', 'Теперь он понимает Markdown и сразу показывает, как текст увидит посетитель.', 'Картинку можно вставить прямо из буфера обмена.',
    'Черновик сохраняется сам каждые тридцать секунд.', 'Есть поиск эмодзи и иконок на шести языках.', 'Таблицы правятся мышью.', 'Старые материалы открываются без переделки.'];

  // The drawing a card of the sample carries over its text
  function getFigure() {
    return '<svg class="agt-fig" viewBox="0 0 800 220" role="img" aria-label="Картинка новости"><defs><linearGradient id="agt-sky" x2="1" y2="1"><stop stop-color="#1c6e9e"/>' +
      '<stop offset="1" stop-color="#8c2ca9"/></linearGradient></defs><rect width="800" height="220" fill="url(#agt-sky)"/><g fill="#fff"><circle cx="655" cy="64" r="30" opacity=".85"/>' +
      '<path d="M0 220L190 92L320 176L470 60L800 220Z" opacity=".22"/><path d="M0 220L120 160L300 220ZM420 220L610 128L800 206V220Z" opacity=".3"/><rect x="60" y="46" width="230" height="16" rx="8"/>' +
      '<rect x="60" y="76" width="160" height="10" rx="5" opacity=".7"/></g></svg>';
  }

  // One card of the list as the theme draws it, the fan of the editor included
  function getCard(id, date, name, glyph, tone, reads, comm, body) {
    const dial = [['pencil', 'Редактировать', 'hand'], ['hourglass-split', 'На проверку', 'stub'], ['eye-slash', 'Отключить', 'stub'], ['trash', 'В корзину', 'stub']]
      .map(([one, text, act]) => `<button class="sl-dial-item sl-but-mini" type="button" title="${text}" data-agt-do="${act}:node-${id}">${icon(one)}</button>`).join('');
    return `<article id="node-${id}" class="sl-post sl-card"><h2 class="sl-title"><a href="#" title="${name}">${name}</a></h2><div class="sl-meta"><ul class="sl-pull-right">` +
      `<li><a href="#" title="Комментарии" class="sl-chip sl-card-comment">${icon('chat-text')} ${comm}</a></li><li><span title="Прочитано" class="sl-chip sl-card-reads">${icon('eye')} ${reads}</span></li>` +
      `<li class="sl-meta-actions"><span class="sl-dial"><button class="sl-dial-toggle sl-but-mini" type="button" title="Редактор" aria-expanded="false">${icon('gear-fill')}</button>${dial}</span>` +
      `<a href="#node-${id}" title="${id}" class="sl-but-mini">${id}</a></li></ul><ul><li><time title="Дата" class="sl-chip sl-chip-info sl-card-date">${icon('calendar3')} ${date}</time></li>` +
      `<li><a href="#" title="Наши новости" class="sl-chip sl-card-category">${icon('folder')} Наши новости</a></li></ul></div>` +
      `<div class="sl-entry-content"><a href="#" title="Наши новости" class="sl-card-image sl-cat-tone-${tone}">${icon(glyph)}</a>${body}</div>` +
      '<div class="sl-meta-foot"><a href="#" title="Подробнее" class="sl-but">Подробнее</a></div></article>';
  }

  // The list with its faults: a slip of the pen, a dead link, a wall of text under a long name, a link with two likely addresses
  function getFeed() {
    return '<div id="sl-node-items">' +
      getCard(412, '20.12.2026', 'Документация вышла на шести языках', 'translate', 1, 318, 4, getFigure() + '<p>Справка панели переведена на немецкий, французский, польский и украинский. Английский и русский тексты тоже <span data-agt-slip>обнавлены</span>.</p>' +
        '<p>Каждая страница открывается на языке, который выбран в профиле.</p><ul class="agt-list"><li>Короткие разделы</li><li>Поиск по справке</li><li>Примеры с экрана</li></ul>') +
      getCard(411, '18.12.2026', 'Как обновить сайт до версии 8.0', 'arrow-repeat', 2, 704, 12, '<p>Обновление занимает несколько минут. Сначала сделайте копию базы и файлов, потом откройте раздел «Обновление».</p>' +
        '<p>Все шаги описаны в <a href="/docs/update-80" data-agt-dead="one">инструкции по обновлению</a>. Если что-то пошло не так, копия вернёт сайт в прежний вид.</p>') +
      getCard(409, '14.12.2026', 'Новый редактор понимает Markdown, показывает готовый текст и вставляет картинки прямо из буфера обмена', 'pencil-square', 3, 951, 8, `<p>${WALL.join(' ')}</p>`) +
      getCard(405, '9.12.2026', 'Итоги года и планы', 'flag', 0, 1240, 21, '<p>За год вышло больше тысячи изменений. Спасибо всем, кто присылал замечания.</p>' +
        '<p>Предложения на следующий год собираем на <a href="/forum/2026" data-agt-dead="two">форуме</a>. Лучшие войдут в план.</p>') + '</div>';
  }

  // The desk of the stand: three axes, the time without a person and the way to begin anew
  function getDesk() {
    const seg = (key, name, cells) => `<span class="fr-axis"><span class="fr-axis-cap">${name}</span><span class="sl-seg sl-seg-view" role="group" aria-label="${name}">` +
      cells.map(([val, text]) => `<button type="button" class="sl-seg-cell" data-agt-set="${key}:${val}" aria-pressed="false">${text}</button>`).join('') + '</span></span>';
    return '<div class="fr-desk" role="group" aria-label="Пульт стенда"><div class="fr-desk-row"><span class="fr-desk-cap">Пульт стенда</span>' +
      seg('spot', '«Агент» в меню', [['mark', 'У знака'], ['sections', 'У разделов']]) + seg('place', 'Окно', [['thing', 'У вещи'], ['dock', 'Над меню']]) + '</div><div class="fr-desk-row">' +
      seg('link', 'Правая кнопка на ссылке', [['browser', 'Меню браузера'], ['words', 'Меню вещи']]) + '</div><div class="fr-desk-row">' +
      `<button type="button" class="sl-but" data-agt-week>${icon('calendar-week')} Прошла неделя</button><button type="button" class="sl-but fr-desk-reset" data-agt-reset>${icon('arrow-counterclockwise')} Начать заново</button></div>` +
      '<p class="fr-desk-set" data-agt-say></p><details class="agt-hint"><summary>Где что спрятано</summary><p>Первая новость: опечатка. Вторая: битая ссылка. Третья: длинное название и сплошной текст, её удобно сделать ' +
      'как первую. Четвёртая: ссылка, у которой два похожих адреса. Блок «Опрос» в колонке можно перенести.</p></details></div>';
  }

  // The markup of fragments/dock.html with the values of an administrator and the app of the agent
  function getDock() {
    const app = (href, tip, glyph, more = '') => `<a class="sl-dock-app${more}" href="${href}" data-tip="${tip}" aria-label="${tip}">${icon(glyph)}</a>`;
    const queue = [['account', 'Новые пользователи', 'person-plus'], ['comments', 'Комментарии', 'chat-dots'], ['help', 'Помощь', 'life-preserver']];
    const pins = [['blocks', 'Блоки', 'grid-1x2'], ['node', 'Материалы', 'files'], ['config', 'Настройки', 'sliders']];
    const tool = (cls, hook, name, icons) => `<button type="button" class="sl-modal-act sl-dock-tool ${cls}" ${hook} title="${name}" aria-label="${name}">${icons}</button>`;
    const two = (one, two_) => `<i class="bi bi-${one} sl-dock-ax-row" aria-hidden="true"></i><i class="bi bi-${two_} sl-dock-ax-col" aria-hidden="true"></i>`;
    const pages = 'data:application/json,' + encodeURIComponent(JSON.stringify([{ title: 'Администратор', rows: pins.map(([key, label, glyph]) => ({ key, label, icon: glyph, href: '#' })) }]));
    return `<div class="sl-dock" data-sl-dock data-sl-dock-site data-dir="row" data-sl-dock-sections="${pages}">` +
      '<div class="sl-dock-pop sl-dock-pop-wide" id="sl-dock-pop-launch" data-sl-dock-pop-id="launch" role="group" aria-label="Все разделы" hidden><p class="sl-dock-cap">' + icon('grid-3x3-gap') + ' Все разделы</p>' +
      '<p class="sl-dock-note">На стенде разделы не открываются.</p></div>' +
      `<div class="sl-dock-pop" id="sl-dock-pop-queue" data-sl-dock-pop-id="queue" role="group" aria-label="Ждут внимания" hidden><p class="sl-dock-cap">${icon('bell')} Ждут внимания</p><div class="sl-dock-qlist" data-sl-dock-qlist>` +
      queue.map(([key, name, glyph]) => `<a href="#" title="${name}" data-agt-q="${key}">${icon(glyph)} ${name} <b></b></a>`).join('') + '</div></div>' +
      '<nav class="sl-dock-bar" aria-label="Плавающее меню">' +
      '<a class="sl-dock-app sl-dock-plain" href="#" data-tip="Панель администратора" aria-label="Панель администратора"><img src="../templates/aurora/images/logos/slaed-logo-mark-gradient-blue.svg" alt="">' +
      '<b class="sl-dock-badge sl-dock-count sl-dock-home-badge" title="Ждут внимания" data-agt-sum></b></a>' +
      '<span data-agt-slot="mark" hidden></span><div class="sl-dock-body" id="sl-dock-body" data-sl-dock-body data-sl-toggle-display="flex">' +
      app('#', 'Эта страница в панели: Новости', 'newspaper', ' sl-dock-page sl-dock-here') + app('#', 'Изменить страницу', 'layers-half') + '<span class="sl-dock-sep"></span>' +
      `<span class="sl-dock-pins">${pins.map(([, name, glyph]) => app('#', name, glyph)).join('')}</span><span class="sl-dock-sep"></span><span class="sl-dock-queue">` +
      queue.map(([key, name, glyph]) => `<a class="sl-dock-app sl-dock-qapp" href="#" data-agt-q="${key}" data-agt-cap="${name}">${icon(glyph)}<b class="sl-dock-badge sl-dock-count"></b></a>`).join('') +
      `<button type="button" class="sl-dock-app sl-dock-qone" data-tip="Ждут внимания" aria-label="Ждут внимания" data-sl-dock-pop="queue" aria-controls="sl-dock-pop-queue" aria-expanded="false" data-agt-bell>${icon('bell-fill')}<b class="sl-dock-badge sl-dock-count" data-agt-sum></b></button></span>` +
      `<button type="button" class="sl-dock-app sl-dock-launch" data-tip="Все разделы" aria-label="Все разделы" data-sl-dock-pop="launch" aria-controls="sl-dock-pop-launch" aria-expanded="false">${icon('grid-3x3-gap-fill')}</button>` +
      '<span data-agt-slot="sections" hidden></span><span class="sl-dock-sep"></span>' + app('#', 'Выход', 'box-arrow-right', ' sl-dock-plain sl-dock-out') + '</div><span class="sl-dock-sep sl-dock-sep-end"></span><span class="sl-modal-acts sl-dock-tools">' +
      tool('sl-dock-turn', 'data-sl-dock-turn', 'Повернуть меню', two('three-dots-vertical', 'three-dots')) +
      tool('sl-dock-fold', 'data-sl-dock-fold data-sl-fold="Свернуть меню" data-sl-unfold="Развернуть меню" aria-controls="sl-dock-body" aria-expanded="true"', 'Свернуть меню',
        '<i class="bi bi-arrows-collapse-vertical sl-dock-ax-row sl-dock-open" aria-hidden="true"></i><i class="bi bi-arrows-expand-vertical sl-dock-ax-row sl-dock-shut" aria-hidden="true"></i>' +
        '<i class="bi bi-arrows-collapse sl-dock-ax-col sl-dock-open" aria-hidden="true"></i><i class="bi bi-arrows-expand sl-dock-ax-col sl-dock-shut" aria-hidden="true"></i>') +
      tool('sl-modal-act-move sl-dock-grip', 'data-sl-dock-grip', 'Перетащить меню', two('grip-vertical', 'grip-horizontal')) + '</span></nav></div>';
  }

  // The markup of fragments/toast.html, without it the theme drops every notice
  function getToast() {
    return '<div aria-live="polite"><template data-sl-toast><div class="sl-toast"><i class="bi bi-check-lg" data-sl-toast-tone="done" aria-hidden="true"></i>' +
      '<i class="bi bi-exclamation-triangle" data-sl-toast-tone="warn" aria-hidden="true" hidden></i> <span data-sl-toast-text></span></div></template></div>';
  }

  /* ---------- State ---------- */

  const CASES = {
    comment: { key: 'comment', queue: 'comments', icon: 'chat-dots', name: 'Комментарий ждёт решения' },
    twin: { key: 'twin', icon: 'link-45deg', name: 'Два похожих адреса' },
    links: { key: 'links', icon: 'link-45deg', name: 'Битые ссылки в двух новостях' },
    own: { key: 'own', icon: 'pencil', name: 'Битая ссылка в вашей правке' },
  };
  const SAME = [['Тестируем первую сборку 8.0', false], ['Настройка почты на сайте', false], ['Вопросы по установке', false], ['Перенос сайта на другой хостинг', true]];
  const TOUR = [
    ['.agt-app', 'Здесь ждут решения', 'Число на кнопке показывает, сколько дел без вас не решить. Нажмите на кнопку, и сразу откроется первое.'],
    ['[data-agt-dead="one"]', 'Покажите, что не так', 'Нажмите «Показать» и ткните в любое место страницы. На новости и блоке работает и правая кнопка.'],
    ['#node-412', 'Сначала проба', 'Агент показывает правку прямо здесь. Посетители её не видят, пока вы не нажмёте «Исправить на сайте».'],
    ['.agt-app', 'Потом он справится сам', 'Показали один раз, включили проверку, и дальше он ищет такое без вас. Всё сделанное можно вернуть.'],
  ];
  const st = { view: '', cases: ['comment', 'twin'], late: [], log: [], pick: null, draft: null, found: [], thing: '', want: '', stop: false, busy: false, week: 0, waits: 0,
    rule: { on: false, scope: 'news', moved: false, seen: false }, same: SAME.map(([, own]) => !own), open: false, tour: -1, paused: -1, shot: null, note: '', words: '' };
  const revs = new Map();
  const past = [];
  let uid = 0;
  let last = null;

  const getSet = (key) => root.getAttribute('data-agt-' + key);
  const getOpen = () => st.cases.filter((key) => !(st.stop && CASES[key].queue));
  const getNode = (item) => item && item.id ? doc.querySelector(`[data-agt-id="${item.id}"]`) : null;
  const getHost = (node) => node.closest('article.sl-card, #sidebar, .sl-node-head, #header, #hmenu, #topbar, #head-content, #footbox');
  const getHostName = (host) => host.matches('article.sl-card') ? '«' + host.querySelector('.sl-title').textContent.trim() + '»' : (host.id === 'sidebar' ? 'колонка' : 'шаблон сайта');
  const getRev = (host) => revs.get(host) || 0;

  /* ---------- Pointing ---------- */

  // From the smallest thing to the whole of it; the order is the order of the chain
  const KINDS = [
    ['[data-agt-dead], .sl-entry-content p a', 'link', 'Ссылка'],
    ['h2.sl-title', 'name', 'Название'],
    ['.agt-fig, .sl-card-image', 'figure', 'Картинка'],
    ['.sl-entry-content p, .sl-entry-content li', 'text', 'Абзац'],
    ['.sl-meta, .sl-meta-foot', 'line', 'Строка новости'],
    ['article.sl-card', 'news', 'Новость'],
    ['#sidebar > .sl-block', 'block', 'Блок'],
    ['#hmenu', 'part', 'Меню сайта'],
    ['#header, #topbar', 'part', 'Шапка сайта'],
    ['#head-content', 'part', 'Полоса раздела'],
    ['#footbox, #demo-line', 'part', 'Подвал'],
  ];
  const OWN_UI = '.agt-ui, .sl-dock, .demo-panel, .fr-desk, .demo-note';

  function getChain(node) {
    if (!node || !node.closest || node.closest(OWN_UI)) return [];
    const list = [];
    KINDS.forEach(([mask, kind, name]) => {
      const hit = node.closest(mask);
      if (!hit) return;
      if (!hit.dataset.agtId) hit.dataset.agtId = 't' + (++uid);
      const cap = kind === 'block' ? 'Блок «' + hit.querySelector('.sl-pane-title').textContent.trim() + '»' : name;
      list.push({ id: hit.dataset.agtId, kind, name: cap });
    });
    return list;
  }

  const ring = getBox('agt-ring', '<b></b>');
  const frame = getBox('agt-frame', ['nw', 'ne', 'sw', 'se'].map((key) => `<i data-agt-edge="${key}"></i>`).join(''));
  const gap = getBox('agt-gap', '<b>Сюда</b>');
  const bar = getBox('agt-bar', '<span role="status"></span><button type="button" data-agt-do="cancel">Отмена</button>');
  const menu = getBox('agt-menu', '');
  const win = doc.createElement('section');
  win.className = 'agt-win agt-ui sl-pane';
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', 'Агент');
  win.hidden = true;
  menu.setAttribute('role', 'menu');

  function getBox(cls, html) {
    const box = doc.createElement('div');
    box.className = cls + ' agt-ui';
    box.innerHTML = html;
    box.hidden = true;
    return box;
  }

  // Lay the ring over a thing; the name stands inside when there is no room above
  function setRing(node, name, tone) {
    const app = node && node.closest('.sl-dock-app');
    doc.querySelectorAll('[data-agt-mark]').forEach((one) => one.removeAttribute('data-agt-mark'));
    if (app) app.setAttribute('data-agt-mark', '');
    ring.hidden = !node || !!app;
    if (ring.hidden) return;
    const rect = node.getBoundingClientRect();
    const pad = node.matches('article, .sl-block, nav, header, footer, section, div') ? 0 : 4;
    ring.dataset.tone = tone || '';
    ring.style.left = rect.left + window.scrollX - pad + 'px';
    ring.style.top = rect.top + window.scrollY - pad + 'px';
    ring.style.width = rect.width + pad * 2 + 'px';
    ring.style.height = rect.height + pad * 2 + 'px';
    ring.firstChild.textContent = name || '';
    ring.firstChild.hidden = !name;
    ring.firstChild.style.bottom = rect.top + window.scrollY < 24 ? 'auto' : '';
  }

  function setFrame(rect) {
    frame.hidden = !rect;
    if (!rect) return;
    frame.style.left = rect.x + 'px';
    frame.style.top = rect.y + 'px';
    frame.style.width = rect.w + 'px';
    frame.style.height = rect.h + 'px';
  }

  // Start pointing: at a thing, at a sample of the same kind or at a new place of a block
  function setPick(want) {
    st.want = want;
    setMenu();
    setFrame(null);
    setRing(null);
    if (st.tour >= 0) {
      st.paused = st.tour;
      st.tour = -1;
    }
    const touch = window.matchMedia('(pointer: coarse)').matches;
    bar.firstChild.textContent = want === 'sample' ? 'Теперь нажмите на новость, которая нравится' : (want === 'place' ? 'Нажмите, куда перенести' :
      (touch ? 'Нажмите на то, что не так' : 'Нажмите на то, что не так. Потяните, чтобы обвести'));
    bar.hidden = false;
    top.setAttribute('data-agt-pick', want);
  }

  function setPickOff() {
    top.removeAttribute('data-agt-pick');
    bar.hidden = true;
    gap.hidden = true;
    last = null;
  }

  // The place between two blocks of the column nearest to the pointer
  function getGap(y) {
    const side = doc.getElementById('sidebar');
    const list = [...side.querySelectorAll(':scope > .sl-block')];
    const own = getNode({ id: st.thing });
    let best = null;
    list.concat(null).forEach((node, i) => {
      if (node === own || list[i - 1] === own) return;
      const line = node ? node.getBoundingClientRect().top - 8 : list[list.length - 1].getBoundingClientRect().bottom + 6;
      if (!best || Math.abs(line - y) < Math.abs(best.line - y)) best = { line, node, box: side.getBoundingClientRect() };
    });
    return best;
  }

  // The thing a frame speaks of: the largest one that lies in it, else the smallest one around it
  function getUnder(rect) {
    const left = rect.x - window.scrollX;
    const from = rect.y - window.scrollY;
    const size = (node) => node.getBoundingClientRect().width * node.getBoundingClientRect().height;
    const part = (node) => {
      const box = node.getBoundingClientRect();
      const wide = Math.min(box.right, left + rect.w) - Math.max(box.left, left);
      const tall = Math.min(box.bottom, from + rect.h) - Math.max(box.top, from);
      return wide > 0 && tall > 0 ? wide * tall / (size(node) || 1) : 0;
    };
    const inside = [...doc.querySelectorAll(KINDS.map(([mask]) => mask).join(','))].filter((node) => !node.closest(OWN_UI) && part(node) > 0.7).sort((a, b) => size(b) - size(a));
    if (inside.length) return getChain(inside[0]);
    return getChain(doc.elementFromPoint(left + rect.w / 2, from + rect.h / 2)).filter((item) => size(getNode(item)) >= rect.w * rect.h * 0.8);
  }

  function setPicked(chain, x, y, area) {
    setPickOff();
    const head = area ? [{ id: '', kind: 'area', name: 'Рамка' }] : [];
    st.pick = { chain: head.concat(chain), at: 0, x, y, area: area || null };
    st.note = '';
    setView('point');
  }

  let down = null;
  let edge = null;
  doc.addEventListener('pointermove', (event) => {
    if (edge) {
      const area = st.pick.area;
      const right = area.x + area.w;
      const low = area.y + area.h;
      if (edge.includes('w')) { area.x = Math.min(event.pageX, right - 16); area.w = right - area.x; } else area.w = Math.max(16, event.pageX - area.x);
      if (edge.includes('n')) { area.y = Math.min(event.pageY, low - 16); area.h = low - area.y; } else area.h = Math.max(16, event.pageY - area.y);
      return setFrame(area);
    }
    const want = top.getAttribute('data-agt-pick');
    if (!want) return;
    if (want === 'place') return setGap(event.clientY);
    if (down && want === 'thing' && down.mouse && Math.hypot(event.pageX - down.x, event.pageY - down.y) > 6) {
      setRing(null);
      return setFrame({ x: Math.min(down.x, event.pageX), y: Math.min(down.y, event.pageY), w: Math.abs(event.pageX - down.x), h: Math.abs(event.pageY - down.y) });
    }
    if (event.pointerType === 'touch') return;
    setHover(event.target);
  });

  function setGap(y) {
    const at = getGap(y);
    last = at;
    gap.hidden = false;
    gap.style.left = at.box.left + window.scrollX + 'px';
    gap.style.top = at.line + window.scrollY + 'px';
    gap.style.width = at.box.width + 'px';
  }

  function setHover(node) {
    const chain = getChain(node);
    const item = st.want === 'sample' ? chain.find((one) => one.kind === 'news' && getNode(one) !== getHost(getNode({ id: st.thing }))) : chain[0];
    last = item || null;
    setRing(getNode(item), item ? (st.want === 'sample' ? 'Сделать как здесь' : item.name) : '');
  }

  doc.addEventListener('pointerdown', (event) => {
    edge = event.target.dataset ? event.target.dataset.agtEdge || null : null;
    if (edge) return event.preventDefault();
    if (event.target.closest('.agt-app')) st.words = getWords();
    if (!top.hasAttribute('data-agt-pick') || event.target.closest(OWN_UI)) return;
    down = { x: event.pageX, y: event.pageY, mouse: event.pointerType !== 'touch' };
  }, true);
  ['mousedown', 'dragstart'].forEach((name) => doc.addEventListener(name, (event) => {
    if (top.hasAttribute('data-agt-pick') && !event.target.closest('.agt-ui')) event.preventDefault();
  }, true));

  doc.addEventListener('pointerup', (event) => {
    if (edge) {
      edge = null;
      const area = st.pick.area;
      return setPicked(getUnder(area), area.x + area.w, area.y + area.h, area);
    }
    const want = top.getAttribute('data-agt-pick');
    if (!want || !down) return;
    const from = down;
    const rect = { x: Math.min(from.x, event.pageX), y: Math.min(from.y, event.pageY), w: Math.abs(event.pageX - from.x), h: Math.abs(event.pageY - from.y) };
    down = null;
    if (want === 'thing' && from.mouse && Math.hypot(rect.w, rect.h) > 12) {
      setFrame(rect);
      return setPicked(getUnder(rect), event.pageX, event.pageY, rect);
    }
  }, true);

  // A press while pointing never reaches the page
  doc.addEventListener('click', (event) => {
    const want = top.getAttribute('data-agt-pick');
    if (!want || event.target.closest('.agt-ui')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (want === 'place') {
      setGap(event.clientY);
      return setMove(last);
    }
    setHover(event.target);
    if (!last) return setNotice(want === 'sample' ? 'Образцом может быть другая новость.' : 'Здесь ничего нет. Нажмите на новость, блок или меню.');
    if (want === 'sample') return setSample(getNode(last));
    setPicked(getChain(event.target), event.pageX, event.pageY);
  }, true);

  // Marked words are a pointing too
  function getWords() {
    const pick = window.getSelection();
    if (!pick || pick.isCollapsed) return null;
    const node = pick.anchorNode.parentElement;
    const text = pick.toString().trim();
    return text && node && node.closest('.sl-entry-content, .sl-title') ? { text, node } : null;
  }

  /* ---------- What the agent finds ---------- */

  // The faults inside a node; the code knows them without a model
  function getFaults(node, area) {
    const host = getHost(node);
    if (!host || !host.matches('article.sl-card')) return [];
    const inside = (one) => {
      if (!one || !(node === one || node.contains(one) || one.contains(node))) return false;
      if (!area) return true;
      const box = one.getBoundingClientRect();
      return box.left + window.scrollX < area.x + area.w && box.right + window.scrollX > area.x && box.top + window.scrollY < area.y + area.h && box.bottom + window.scrollY > area.y;
    };
    const list = [];
    const slip = host.querySelector('[data-agt-slip]');
    const one = host.querySelector('[data-agt-dead="one"]');
    const twin = host.querySelector('[data-agt-dead="two"]');
    const name = host.querySelector('h2.sl-title');
    const wall = host.querySelector('.sl-entry-content p');
    if (inside(slip)) list.push({ key: 'slip', icon: 'spellcheck', name: 'Опечатка «обнавлены»' });
    if (inside(one)) list.push({ key: 'dead', icon: 'link-45deg', name: 'Ссылка не открывается' });
    if (inside(twin)) list.push({ key: 'twin', icon: 'link-45deg', name: 'Ссылка не открывается' });
    if (inside(name) && name.textContent.trim().length > 70) list.push({ key: 'name', icon: 'type', name: 'Название длиннее 70 знаков' });
    if (inside(wall) && wall.textContent.length > 300) list.push({ key: 'wall', icon: 'text-paragraph', name: 'Сплошной текст без абзацев' });
    return list;
  }

  // A trial: the host is changed, photographed before and after, and shown to the person alone
  function setDraft(host, mask, change, more) {
    const before = host.innerHTML;
    change(host);
    st.draft = Object.assign({ host, mask, before, after: host.innerHTML, side: 'after', rev: getRev(host) }, more);
    setFrame(null);
    setView('draft');
  }

  function setFix(key, host) {
    if (key === 'slip') return setDraft(host, '[data-agt-slip]', (box) => { box.querySelector('[data-agt-slip]').textContent = 'обновлены'; },
      { name: 'Опечатка', why: 'В слове «обнавлены» ошибка.', log: 'Исправлена опечатка', edit: 'page' });
    if (key === 'name') return setDraft(host, '.sl-title', (box) => { box.querySelector('.sl-title a').textContent = 'Новый редактор: Markdown и картинки из буфера'; },
      { name: 'Короткое название', why: `Знаков в названии: ${host.querySelector('.sl-title').textContent.trim().length}. Поисковик покажет около 60 и обрежет остальное.`, log: 'Сокращено название', edit: 'page' });
    if (key === 'dead') return setDraft(host, ':is([data-agt-dead], [data-agt-live])', (box) => setAddress(box, '/docs/update'),
      { name: 'Адрес ссылки', why: 'Страницы по этому адресу нет. Нашёл ту же инструкцию по новому адресу.', facts: [['Было', '/docs/update-80 · не найдена'], ['Стало', '/docs/update · открывается']],
        log: 'Исправлена ссылка', edit: 'address', same: true });
    if (key === 'twin') {
      st.thing = '';
      return setView('twin');
    }
    st.want = '';
    st.thing = getChain(host)[0].id;
    st.sample = { host: doc.getElementById('node-412'), figure: true, parts: true };
    return setStyle();
  }

  function setAddress(box, href) {
    const link = box.querySelector('[data-agt-dead]');
    link.setAttribute('href', href);
    link.dataset.agtWas = link.dataset.agtDead;
    link.removeAttribute('data-agt-dead');
    link.setAttribute('data-agt-live', '');
  }

  // The look of the sample goes over, the words stay
  function setSample(node) {
    setPickOff();
    st.sample = { host: node, figure: !!node.querySelector('.agt-fig'), parts: true };
    setStyle();
  }

  function setStyle() {
    const host = getHost(getNode({ id: st.thing }));
    if (st.draft) st.draft.host.innerHTML = st.draft.before;
    const flags = st.sample;
    setDraft(host, '.sl-entry-content', (box) => {
      const body = box.querySelector('.sl-entry-content');
      const mark = body.querySelector('.sl-card-image').outerHTML;
      const wall = body.textContent.includes(WALL[0]);
      const text = wall && flags.parts ? `<p>${WALL.slice(0, 2).join(' ')}</p><p>${WALL[6]}</p><ul class="agt-list">${WALL.slice(2, 6).map((one) => `<li>${one.replace(/\.$/, '')}</li>`).join('')}</ul>` :
        [...body.querySelectorAll('p, ul.agt-list')].map((one) => one.outerHTML).join('');
      const own = body.querySelector('.agt-fig');
      body.innerHTML = mark + (own ? own.outerHTML : (flags.figure ? getFigure() : '')) + text;
    }, { name: 'Как ' + getHostName(st.sample.host), why: 'Переношу только вид. Слова остаются прежними.', log: 'Новость оформлена по образцу', style: true, edit: 'page' });
  }

  // A block goes to a new place of the column
  function setMove(at) {
    const side = doc.getElementById('sidebar');
    const own = st.thing;
    const near = at.node ? at.node.dataset.agtId || (at.node.dataset.agtId = 't' + (++uid)) : '';
    setPickOff();
    setDraft(side, `[data-agt-id="${own}"]`, (box) => {
      box.insertBefore(box.querySelector(`[data-agt-id="${own}"]`), near ? box.querySelector(`[data-agt-id="${near}"]`) : null);
    }, { name: 'Новое место блока', why: 'Колонка одна на всех страницах сайта, поэтому блок переедет везде.', facts: [['Увидят', 'все посетители на 214 страницах']], log: 'Блок перенесён', edit: '' });
  }

  function setSide(side) {
    const one = st.draft;
    one.side = side;
    one.host.innerHTML = one[side];
    setRender();
  }

  // The trial becomes the page, with a way back of its own
  function setCommit() {
    const one = st.draft;
    one.host.innerHTML = one.after;
    setLog({ text: one.log + (one.own ? ', дописано вами' : ''), host: one.host, before: one.before, after: one.after, by: one.own ? 'you' : 'agent', icon: one.style ? 'brush' : 'check2' });
    if (one.own) one.host.dataset.agtOwn = '1';
    if (one.key) setClosed(one.key);
    st.open = false;
    st.draft = null;
    st.fresh = one;
    setView('done');
  }

  function setLog(row) {
    row.id = 'g' + (++uid);
    row.week = st.week;
    if (row.host) {
      row.from = getRev(row.host);
      row.rev = row.from + 1;
      revs.set(row.host, row.rev);
    }
    st.log.unshift(row);
  }

  const isBack = (row) => !row.back && (!row.host || getRev(row.host) === row.rev);

  function setBack(id) {
    const row = st.log.find((one) => one.id === id);
    if (!row || !isBack(row)) return;
    if (row.host) {
      row.host.innerHTML = row.before;
      revs.set(row.host, row.from);
    }
    if (row.key) st.cases.unshift(row.key);
    row.back = true;
    st.undone = row;
    setView('back');
  }

  function setClosed(key) {
    st.cases = st.cases.filter((one) => one !== key);
  }

  /* ---------- The window ---------- */

  const act = (name, text, glyph, cls = 'agt-plain') => `<button type="button" class="${cls}" data-agt-do="${name}">${glyph ? icon(glyph) + ' ' : ''}${text}</button>`;
  const main = (name, text) => act(name, text, '', 'sl-but');
  const row = (name, text, glyph, small) => `<button type="button" class="agt-row" data-agt-do="${name}">${icon(glyph)}<span>${text}${small ? `<small>${small}</small>` : ''}</span></button>`;
  const lead = (text) => `<p class="agt-lead">${text}</p>`;
  const soft = (text) => `<p class="agt-soft">${text}</p>`;
  const acts = (...list) => `<div class="agt-acts">${list.join('')}</div>`;
  const facts = (list) => list ? `<dl class="agt-facts">${list.map(([name, text]) => `<dt>${name}</dt><dd>${safe(text)}</dd>`).join('')}</dl>` : '';
  const seg = (cells, on) => `<span class="sl-seg sl-seg-view">${cells.map(([name, val, text]) => `<button type="button" class="sl-seg-cell${val === on ? ' sl-is-active' : ''}" data-agt-do="${name}:${val}" aria-pressed="${val === on}">${text}</button>`).join('')}</span>`;

  function getPoint() {
    const item = st.pick.chain[st.pick.at];
    const chain = st.pick.chain.map((one, i) => (i ? icon('chevron-right') : '') + `<button type="button" class="agt-step" data-agt-do="step:${i}" aria-pressed="${i === st.pick.at}">${safe(one.name)}</button>`).join('');
    const kind = item.kind === 'area' && st.pick.chain[1] ? st.pick.chain[1].kind : item.kind;
    const news = ['text', 'news', 'area'].includes(kind);
    return { title: 'Что показали', body: `<div class="agt-chain" role="group" aria-label="Что именно">${chain}</div>` + (item.text ? `<p class="agt-quote">${safe(item.text)}</p>` : '') +
      (st.note ? soft(st.note) : '') + row('wrong', 'Здесь что-то не так', 'exclamation-circle') + (news ? row('like', 'Сделать как…', 'brush', 'Потом нажмите на новость, которая нравится') : '') +
      (kind === 'block' ? row('move', 'Перенести…', 'arrows-move', 'Потом нажмите на новое место') : '') + (getPast().length ? row('past', 'Что здесь менялось', 'clock-history') : ''), hint: 'Или скажите своими словами' };
  }

  function getPast() {
    const node = st.pick ? st.pick.chain.map(getNode).find(Boolean) : null;
    const host = node ? getHost(node) : null;
    return host ? st.log.filter((one) => one.host === host) : [];
  }

  function getCase() {
    const list = getOpen();
    const key = list[0];
    const chip = list.length > 1 ? '1 из ' + list.length : '';
    const skip = list.length > 1 ? act('later', 'Позже') : '';
    if (key === 'comment') return { chip, body: lead('Опубликовать комментарий?') + '<p class="agt-quote">Перешёл на вашу систему три года назад, очень доволен. Кому нужна помощь с переносом, пишите, у меня студия.</p>' +
      soft('Похоже на рекламу, но автор здесь давно, и раньше его не удаляли. Сам не решаю.'), acts: acts(main('yes', 'Опубликовать'), act('no', 'В корзину'), skip) };
    if (key === 'twin') return getTwin(chip, skip);
    if (key === 'links') return { chip, body: lead('Битые ссылки в двух новостях') + facts([['Нашёл', '«Вопросы и ответы», «Новая тема сайта»'], ['Причина', 'раздел документации переехал'], ['Правка', 'адрес один и тот же']]),
      acts: acts(main('fixlinks', 'Исправить 2 на сайте'), act('rule', 'Искать такие самому'), skip) };
    return { chip, body: lead('Исправить ссылку в вашей правке?') + soft('Новость «Перенос сайта на другой хостинг» правили вы, поэтому сам я её не трогал. Меняется только адрес, ваш текст остаётся.') +
      facts([['Было', '/docs/move-old · не найдена'], ['Стало', '/docs/move · открывается']]), acts: acts(main('fixown', 'Исправить на сайте'), act('keepown', 'Оставить как есть'), skip) };
  }

  function getTwin(chip, skip) {
    return { chip, body: lead('Куда должна вести ссылка?') + soft('В новости «Итоги года и планы» ссылка «форуме» не открывается. Нашёл два похожих адреса и не хочу гадать.') +
      row('to:/forum/ideas', 'Идеи и предложения', 'chat-square-text', '/forum/ideas · 48 тем') + row('to:/forum', 'Все разделы форума', 'chat-square', '/forum'), acts: skip ? acts(skip) : '' };
  }

  // Thirty days from today, the time a way back is kept
  function getLimit() {
    return new Date(Date.now() + 30 * 864e5).toLocaleDateString('ru', { day: 'numeric', month: 'long' });
  }

  function getDone() {
    const one = st.fresh;
    const left = SAME.filter(([, own]) => !own).length;
    const num = st.same.filter(Boolean).length;
    const same = one.same && !st.sameDone ? (st.open ? `<div class="agt-checks">${SAME.map(([name, own], i) => `<label><input type="checkbox" class="sl-check" data-agt-same="${i}"${st.same[i] ? ' checked' : ''}> <span>${name}${own ? ' <span class="sl-chip">Ваша правка</span>' : ''}</span></label>`).join('')}</div>` +
      acts(`<button type="button" class="sl-but" data-agt-do="fixsame"${num ? '' : ' disabled'}>Исправить ${num} на сайте</button>`) : row('same', 'Такая же ссылка ещё в 4 новостях', 'layers', left + ' исправлю, одну правили вы')) : '';
    const rest = one.host ? getFaults(one.host).map((left_) => row('fix:' + left_.key, left_.name, left_.icon, 'Тоже в этой новости')).join('') : '';
    const rule = one.same && !st.rule.on ? row('rule', 'Искать такие самому', 'arrow-repeat', 'Чтобы больше не показывать') : '';
    return { title: 'Готово', body: lead(st.doneText || 'Исправлено на сайте') + soft('Вернуть можно до ' + getLimit() + '.') + same + rule + rest, acts: acts(act('back:' + st.log[0].id, 'Вернуть', 'arrow-counterclockwise'), getOpen().length ? act('next', 'К делам · ' + getOpen().length) : '') };
  }

  function getDraft() {
    const one = st.draft;
    if (one.hand) return { title: 'Правьте на странице', body: soft(one.edit === 'address' ? 'Впишите верный адрес.' : 'Текст в зелёной рамке можно менять. Агент запомнит, что это ваша правка, и сам её не тронет.') +
      (one.edit === 'address' ? `<input type="text" class="sl-field" data-agt-href value="${safe(one.host.querySelector('[data-agt-live]').getAttribute('href'))}" aria-label="Адрес ссылки">` : ''), acts: acts(main('handok', 'Готово'), act('handno', 'Отмена')), quiet: true };
    const flags = one.style ? `<div class="agt-checks"><label><input type="checkbox" class="sl-check" data-agt-flag="figure"${st.sample.figure ? ' checked' : ''}> Картинка сверху</label><label><input type="checkbox" class="sl-check" data-agt-flag="parts"${st.sample.parts ? ' checked' : ''}> Короткие абзацы и список</label></div>` : '';
    return { title: 'Пробная правка', body: lead(one.name) + soft(one.why) + facts(one.facts) + flags + seg([['side', 'before', 'Было'], ['side', 'after', 'Стало']], one.side) + soft('Посетители её пока не видят.'),
      acts: acts(one.side === 'before' ? main('side:after', 'Показать правку') : main('commit', one.mask.includes('agt-id') ? 'Перенести на сайте' : 'Исправить на сайте'), one.edit ? act('hand', 'Поправить') : '', act('drop', 'Отмена')), quiet: true };
  }

  function getRule() {
    const rule = st.rule;
    return { title: 'Битые ссылки', chip: rule.on ? 'Включено' : 'Выключено', tone: rule.on ? 'success' : 'neutral', body: lead(rule.on ? 'Ищу такие сам' : 'Искать такие самому?') +
      seg([['scope', 'news', 'Новости · 97'], ['scope', 'site', 'Весь сайт · 214']], rule.scope) + facts([['Адрес один', 'исправлю и покажу в списке'], ['Адресов несколько', 'спрошу вас'], ['Вы правили сами', 'только предложу']]) +
      (rule.moved ? soft('Место поиска изменилось, поэтому проверка выключена. Включите её заново.') : ''), acts: acts(rule.on ? act('rulepause', 'Приостановить', 'pause') : main('ruleon', 'Включить')) };
  }

  const getAge = (one) => ['Сегодня', 'Неделю назад'][st.week - one.week] || 'Давно';

  function getLogList(list) {
    return list.map((one) => `<div class="agt-row">${icon(one.back ? 'arrow-counterclockwise' : one.icon || 'check2')}<span>${safe(one.text)}<small>${getAge(one)} · ${one.by === 'you' ? 'Вы' : 'Агент'}${one.host ? ' · ' + safe(getHostName(one.host)) : ''}</small></span>` +
      (one.back ? '<span class="sl-chip" style="flex: none">Возвращено</span>' : one.flat ? '' : isBack(one) ? act('back:' + one.id, 'Вернуть') : '<span class="sl-chip" style="flex: none" title="Сначала верните более позднюю правку">Есть новее</span>') + '</div>').join('');
  }

  const VIEWS = {
    home: () => ({ body: lead(st.stop ? 'Агент остановлен' : 'Всё решено') + soft(st.stop ? 'Он ничего не меняет. Вещи ждут вас в своих очередях, их значки вернулись в меню.' + (st.held ? ' Незаконченная правка сохранена, посетители её не видят.' : '') : 'Вашего решения ничего не ждёт. Если что-то не нравится, покажите.') +
      getLogList(st.log.slice(0, 2)) }),
    case: getCase,
    twin: () => Object.assign(getTwin('', act('drop', 'Отмена')), { title: 'Нужно выбрать' }),
    point: getPoint,
    found: () => ({ title: 'Что нашёл', body: lead(st.near ? 'Здесь всё в порядке, но рядом заметил' : (st.found.length === 2 ? 'Вижу две вещи' : 'Вижу несколько вещей')) + st.found.map((one) => row('fix:' + one.key, one.name, one.icon)).join('') }),
    fine: () => ({ title: 'Что нашёл', body: lead('Ошибок не вижу') + soft(st.part ? 'Это часть шаблона, она одна на 214 страницах. Скажите, что изменить, и я сначала покажу пробную страницу.' : 'Проверил ссылки, правописание и длину названия. Скажите словами, что не нравится, или покажите образец.'),
      acts: acts(act('pick', 'Показать другое место')), hint: 'Что не нравится?' }),
    draft: getDraft,
    done: getDone,
    back: () => ({ title: 'Возврат', body: lead('Вернул как было') + soft(safe(st.undone.text) + '. ' + (st.undone.auto ? 'Сам это место больше не трону.' : 'Остальное не изменилось.')) + (st.undone.auto && st.rule.on ? row('rulepause', 'Больше так не делать', 'pause', 'Приостановить проверку ссылок') : ''),
      acts: acts(act('next', getOpen().length ? 'К делам · ' + getOpen().length : 'Хорошо')) }),
    rule: getRule,
    log: () => ({ title: 'Что сделано', body: st.log.length ? getLogList(st.log) : soft('Пока ничего. Здесь появится каждая правка, и любую можно вернуть.') }),
    past: () => ({ title: 'Что здесь менялось', body: getLogList(getPast()) }),
    said: () => ({ body: `<p class="agt-quote">${safe(st.said)}</p>` + soft('На стенде агент понимает не все слова. Попробуйте «битая ссылка», «перенеси опрос» или покажите место.') }),
    narrow: () => ({ title: 'Что нашёл', body: lead(st.pick ? 'Здесь такого не вижу' : 'На странице такого не вижу') + (st.pick ? soft('Смотрел только то, что вы показали. Остальную страницу без вас не трогаю.') : ''),
      acts: acts(st.pick ? act('wide', 'Искать на всей странице') : act('pick', 'Показать место')) }),
    shot: () => ({ title: 'Снимок экрана', body: st.shot ? `<div class="agt-shot" data-agt-shot>${st.shot.html}<svg class="agt-ink" viewBox="0 0 100 100" preserveAspectRatio="none"></svg></div>` +
      soft(st.shot.mark ? '' : 'Нажмите или проведите стрелку к тому, что не так.') + (st.shot.mark ? (st.shot.demo ? lead('Это про меню сайта?') + acts(main('shotyes', 'Да'), act('pick', 'Нет, покажу сам')) :
        lead('Что это на странице?') + soft('По картинке я могу ошибиться. Покажите ту же вещь здесь.') + acts(main('pick', 'Показать'))) : '') :
      `<div class="agt-drop">${icon('image')}<span>Нажмите Ctrl+V, чтобы вставить снимок</span>${act('shotdemo', 'Взять пример с телефона')}</div>` + soft('Нужен, когда у вас видно не то, что у других. Агент получит только эту картинку.') }),
    tour: () => ({ title: 'Экскурсия', chip: st.tour + 1 + ' из ' + TOUR.length, body: lead(TOUR[st.tour][1]) + soft(TOUR[st.tour][2]), acts: acts(main('tournext', st.tour === TOUR.length - 1 ? 'Попробовать' : 'Дальше'), act('close', 'Закрыть')) }),
  };

  // Draw the view, put the ring on what it speaks of and stand the window
  function setRender() {
    const open = !!st.view;
    win.hidden = !open;
    setNumbers();
    if (!open) {
      setRing(null);
      return setFrame(null);
    }
    const view = VIEWS[st.view]();
    const stop = st.stop ? `<button type="button" class="agt-tool" data-agt-do="start">${icon('play-fill')} Продолжить</button>` : `<button type="button" class="agt-tool agt-tool-stop" data-agt-do="stop" title="Остановить агента">${icon('stop-circle')} Стоп</button>`;
    win.innerHTML = `<div class="sl-pane-cap">${icon('robot')}<h3 class="sl-pane-title">${view.title || 'Агент'}</h3>` + (view.chip ? `<span class="sl-pane-chips"><span class="sl-chip sl-chip-${view.tone || 'neutral'}">${view.chip}</span></span>` : '') + stop +
      `<button type="button" class="agt-tool" data-agt-do="close" title="Закрыть" aria-label="Закрыть">${icon('x-lg')}</button></div><div class="sl-pane-body agt-body" aria-live="polite">${view.body}${view.acts || ''}</div>` +
      (view.quiet ? '' : `<form class="agt-say"><button type="button" class="agt-tool agt-tool-main" data-agt-do="pick">${icon('cursor')} Показать</button><button type="button" class="agt-tool" data-agt-do="shot" title="Приложить снимок" aria-label="Приложить снимок">${icon('image')}</button>` +
        `<input type="text" name="say" maxlength="200" autocomplete="off" placeholder="${view.hint || 'Скажите словами'}" aria-label="${view.hint || 'Скажите словами'}"><button type="submit" class="agt-tool" title="Отправить" aria-label="Отправить">${icon('send')}</button></form>` +
        `<div class="agt-foot">${act('log', 'Что сделано' + (st.log.length ? ' · ' + st.log.length : ''), '', 'agt-tool')}${st.rule.seen ? act('rule', 'Проверки', '', 'agt-tool') : ''}${st.paused >= 0 ? act('tour', 'Продолжить экскурсию', '', 'agt-tool') : st.tour < 0 ? act('tour', 'Как это работает', '', 'agt-tool') : ''}</div>`);
    setFocus();
    setWinPlace();
    if (st.view === 'shot') setInk();
  }

  // The thing the open view speaks of
  function getFocus() {
    if (st.view === 'draft') return [st.draft.host.querySelector(st.draft.mask) || st.draft.host.querySelector('.sl-entry-content') || st.draft.host, st.draft.hand ? 'Правьте здесь' : 'Проба, видите только вы', 'draft'];
    if (st.view === 'done' && st.fresh && st.fresh.host) return [st.fresh.host.querySelector(st.fresh.mask) || st.fresh.host, 'Уже на сайте', 'live'];
    if (st.view === 'twin' || (st.view === 'case' && getOpen()[0] === 'twin')) return [doc.querySelector('[data-agt-dead="two"]'), 'Ссылка', ''];
    if (st.view === 'tour') return [doc.querySelector(TOUR[st.tour][0]), '', ''];
    if (['point', 'found', 'fine', 'past', 'shot', 'said', 'narrow'].includes(st.view) && st.pick) {
      const item = st.pick.chain[st.pick.at];
      return [getNode(item), item.name, ''];
    }
    if (st.view === 'shot' && st.shot && st.shot.demo && st.shot.mark) return [doc.getElementById('hmenu'), 'Меню сайта', ''];
    return [null];
  }

  function setFocus() {
    const [node, name, tone] = getFocus();
    if (st.view !== 'point') setFrame(null);
    setRing(node || null, name, tone);
    if (!node || node.closest('.sl-dock')) return;
    const box = node.getBoundingClientRect();
    const low = phone.matches ? window.innerHeight * 0.4 : window.innerHeight - 90;
    if (box.top < 60 || (box.bottom > low && box.top > low * 0.5)) {
      window.scrollBy({ top: box.top - (phone.matches ? 80 : Math.max(90, Math.min(200, (window.innerHeight - box.height) / 4))), behavior: 'instant' });
      setRing(node, name, tone);
    }
  }

  // By the thing: beside a wide one, under or over a word; by the menu: on its free side. The menu stays free
  function setWinPlace() {
    if (win.hidden || phone.matches) return;
    const size = win.getBoundingClientRect();
    const box = doc.querySelector('[data-sl-dock]').getBoundingClientRect();
    const col = doc.querySelector('[data-sl-dock]').dataset.dir === 'col';
    const low = !col && box.top > window.innerHeight * 0.45;
    const node = getFocus()[0];
    const wide = window.innerWidth - size.width - 12;
    const tall = (low ? box.top - 10 : window.innerHeight - 12) - size.height;
    const near = getSet('place') === 'thing' && node && !node.closest('.sl-dock');
    const hold = (num, top_) => Math.max(12, Math.min(num, top_));
    win.toggleAttribute('data-fixed', !near);
    if (near) {
      const it = st.view === 'point' && st.pick.area ? frame.getBoundingClientRect() : node.getBoundingClientRect();
      const under = it.bottom + 14;
      const over = it.top - size.height - 34;
      const right = it.right + 14;
      const small = it.height < 60 && it.width < 420;
      let left = hold(it.left, wide);
      let from = under;
      if (!small && right <= wide) [left, from] = [right, it.top];
      else if (under > tall && over >= 12) from = over;
      else if (under > tall && right <= wide) [left, from] = [right, it.top];
      else if (under > tall && it.left - size.width - 14 >= 12) [left, from] = [it.left - size.width - 14, it.top];
      win.style.left = hold(left, wide) + window.scrollX + 'px';
      win.style.top = hold(from, tall) + window.scrollY + 'px';
      return;
    }
    const at = doc.querySelector('.agt-app').getBoundingClientRect();
    const left = col ? (box.left > window.innerWidth / 2 ? box.left - size.width - 14 : box.right + 14) : at.left + at.width / 2 - size.width / 2;
    const from = col ? at.top + at.height / 2 - size.height / 2 : (low ? box.top - size.height - 14 : box.bottom + 14);
    win.style.left = hold(left, wide) + 'px';
    win.style.top = hold(from, tall) + 'px';
  }

  function setView(view) {
    if (st.tour >= 0 && view !== 'tour') {
      st.paused = st.tour;
      st.tour = -1;
    }
    st.view = view;
    setMenu();
    setRender();
  }

  // The figures of the menu: a thing the agent waits with is counted at the agent and left out of its own queue
  function setNumbers() {
    const num = getOpen().length;
    const app = doc.querySelector('.agt-app');
    const held = st.stop ? st.cases.filter((key) => CASES[key].queue).length + st.waits : 0;
    const queue = { account: 1, comments: held, help: 1 };
    const sum = Object.values(queue).reduce((all, one) => all + one, 0);
    app.querySelector('b').textContent = num;
    app.querySelector('b').hidden = !num;
    app.toggleAttribute('data-off', st.stop);
    app.toggleAttribute('data-busy', st.busy);
    app.setAttribute('data-tip', st.busy ? 'Агент работает' : 'Агент' + (st.stop ? ' остановлен' : '') + (num ? ' · ждут решения ' + num : '') + (st.grown && num ? ' · новых за неделю ' + st.grown : ''));
    app.setAttribute('aria-label', app.getAttribute('data-tip'));
    doc.querySelector('.agt-halt').hidden = !st.busy;
    doc.querySelectorAll('[data-agt-q]').forEach((node) => {
      const one = queue[node.dataset.agtQ];
      node.hidden = !one;
      node.querySelector('b').textContent = one;
      if (node.dataset.agtCap) {
        node.setAttribute('data-tip', node.dataset.agtCap + ' · ' + one);
        node.setAttribute('aria-label', node.dataset.agtCap + ' · ' + one);
      }
    });
    doc.querySelectorAll('[data-agt-sum]').forEach((node) => { node.textContent = sum; });
  }

  /* ---------- The menu of words ---------- */

  function setMenu(chain, x, y) {
    menu.hidden = !chain;
    if (!chain) return;
    const item = chain.find((one) => ['news', 'block', 'part'].includes(one.kind)) || chain[0];
    const news = item.kind === 'news';
    const id = news ? getNode(item).id : '';
    const cell = (name, text, glyph, own) => `<button type="button" role="menuitem" data-agt-do="${name}"${own ? ' data-agt-own' : ''}>${icon(glyph)} ${text}</button>`;
    st.pick = { chain, at: 0, x, y, area: null };
    st.note = '';
    menu.innerHTML = `<p>${safe(chain[0] === item ? item.name : chain[0].name + ' · ' + item.name)}</p>` + (news ? cell('hand:' + id, 'Редактировать', 'pencil') + cell('stub', 'На проверку', 'hourglass-split') + cell('stub', 'Отключить', 'eye-slash') + cell('stub', 'В корзину', 'trash') + '<hr>' : '') +
      cell('wrong', 'Здесь что-то не так', 'exclamation-circle', true) + (news ? cell('like', 'Сделать как…', 'brush', true) : '') + (item.kind === 'block' ? cell('move', 'Перенести…', 'arrows-move', true) : '') +
      cell('talk', 'Обсудить', 'chat-dots', true) + (getPast().length ? cell('past', 'Что здесь менялось', 'clock-history', true) : '');
    menu.style.left = Math.min(x, window.scrollX + window.innerWidth - 248) + 'px';
    menu.style.top = Math.min(y, window.scrollY + window.innerHeight - menu.offsetHeight - 12) + 'px';
    setRing(getNode(chain[0]), chain[0].name);
    menu.querySelector('button').focus({ preventScroll: true });
  }

  // The right button: fields and marked words keep the menu of the browser, a link as the desk says, a thing opens the words
  doc.addEventListener('contextmenu', (event) => {
    if (event.target.closest('.agt-ui, .sl-dock, .demo-panel, .fr-desk')) return event.stopImmediatePropagation();
    if (top.hasAttribute('data-agt-pick')) {
      event.preventDefault();
      return event.stopImmediatePropagation();
    }
    const pick = window.getSelection();
    const own = event.target.closest('input, textarea, select, [contenteditable]') || (pick && !pick.isCollapsed && pick.containsNode(event.target, true)) || (event.target.closest('a[href]') && getSet('link') === 'browser');
    event.stopImmediatePropagation();
    if (own && event.target.closest('a[href]') && !st.told) {
      st.told = true;
      setNotice('Это меню браузера. Чтобы показать ссылку агенту, нажмите «Агент», затем «Показать».');
    }
    if (own) return setMenu();
    const chain = getChain(event.target);
    if (!chain.length) return setMenu();
    event.preventDefault();
    if (st.view) setLeave();
    const box = event.target.getBoundingClientRect();
    setMenu(chain, event.clientX ? event.pageX : box.left + window.scrollX, event.clientY ? event.pageY : box.bottom + window.scrollY);
  }, true);

  /* ---------- A picture ---------- */

  function getPhoneShot() {
    return '<svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#e4e9ef"/><rect width="320" height="26" fill="#2a303c"/><rect x="14" y="8" width="70" height="10" rx="5" fill="#fff"/><g fill="#30a2f6"><rect x="0" y="22" width="320" height="34"/></g>' +
      '<g fill="#fff" font-family="Arial" font-size="12"><text x="14" y="44">Продукты</text><text x="78" y="44">Услуги</text><text x="118" y="44">Партнерам</text><text x="168" y="44">Поддержка</text><text x="214" y="44">Каталог файлов</text></g>' +
      '<g fill="#fff"><rect x="14" y="70" width="292" height="118" rx="6"/></g><g fill="#64717e"><rect x="26" y="84" width="200" height="12" rx="4"/><rect x="26" y="108" width="260" height="7" rx="3"/><rect x="26" y="122" width="240" height="7" rx="3"/><rect x="26" y="136" width="250" height="7" rx="3"/></g></svg>';
  }

  function setInk() {
    const box = win.querySelector('[data-agt-shot]');
    if (!box) return;
    const ink = box.querySelector('.agt-ink');
    const at = (event) => {
      const rect = box.getBoundingClientRect();
      return [(event.clientX - rect.left) / rect.width * 100, (event.clientY - rect.top) / rect.height * 100];
    };
    const draw = ([x, y], [u, v]) => {
      const far = Math.hypot(u - x, v - y) > 4;
      const turn = Math.atan2(v - y, u - x);
      const wing = (side) => `L${u} ${v}L${u - 7 * Math.cos(turn + side)} ${v - 7 * Math.sin(turn + side)}`;
      ink.innerHTML = `<g fill="none" stroke="#c2410c" stroke-width="4" vector-effect="non-scaling-stroke"><path vector-effect="non-scaling-stroke" d="${far ? `M${x} ${y}${wing(0.5)}M${u} ${v}${wing(-0.5)}` : `M${u - 3} ${v}h6M${u} ${v - 4}v8`}"/></g>`;
    };
    let from = null;
    if (st.shot.mark) draw(...st.shot.mark);
    box.onpointerdown = (event) => { from = at(event); box.setPointerCapture(event.pointerId); };
    box.onpointermove = (event) => { if (from) draw(from, at(event)); };
    box.onpointerup = (event) => {
      if (!from) return;
      st.shot.mark = [from, at(event)];
      from = null;
      setRender();
    };
  }

  doc.addEventListener('paste', (event) => {
    if (st.view !== 'shot') return;
    const file = [...(event.clipboardData ? event.clipboardData.files : [])].find((one) => one.type.startsWith('image/'));
    if (!file) return;
    const read = new FileReader();
    read.onload = () => {
      st.shot = { html: `<img src="${read.result}" alt="Ваш снимок">` };
      setRender();
    };
    read.readAsDataURL(file);
  });

  /* ---------- The time without a person ---------- */

  function setWeek() {
    if (st.busy) return;
    if (st.view) setLeave();
    setView('');
    st.busy = !st.stop;
    setNumbers();
    past.push(window.setTimeout(setWeekDone, st.stop ? 300 : 2200));
  }

  function setWeekDone() {
    st.busy = false;
    st.week += 1;
    if (st.stop) {
      st.waits += 4;
      setNumbers();
      return setNotice('Прошла неделя. Агент остановлен, четыре новых комментария ждут в своей очереди.');
    }
    const first = !doc.getElementById('node-418');
    st.grown = 0;
    setLog({ text: 'Комментарии: 9 опубликовано, 2 в корзине', by: 'agent', icon: 'chat-dots', flat: true });
    if (first) {
      const list = doc.getElementById('sl-node-items');
      list.insertAdjacentHTML('afterbegin', getCard(418, '30.12.2026', 'Расписание поддержки в праздники', 'calendar-event', 4, 96, 1, '<p>Отвечаем 2, 3 и 5 января. Срочные вопросы пишите в <a href="/docs/help-old" data-agt-dead="one">центр помощи</a>.</p>'));
      const host = doc.getElementById('node-418');
      if (st.rule.on) {
        const before = host.innerHTML;
        setAddress(host, '/docs/help');
        setLog({ text: 'Исправлена ссылка', host, before, after: host.innerHTML, by: 'agent', icon: 'link-45deg', auto: true });
        if (st.rule.scope === 'site') setLog({ text: 'Исправлена ссылка на странице «О проекте»', by: 'agent', icon: 'link-45deg', auto: true });
        st.cases.push('own');
        st.grown = 1;
      } else {
        st.cases.push('links');
        st.grown = 1;
      }
    }
    setNumbers();
    const num = getOpen().length;
    setNotice('Прошла неделя. ' + (num ? 'Ждут вашего решения: ' + num + (st.grown ? ', из них новых ' + st.grown : '') + '.' : 'Вашего решения ничего не ждёт.'));
  }

  function setStop(on) {
    past.splice(0).forEach((one) => window.clearTimeout(one));
    const busy = st.busy;
    st.busy = false;
    st.stop = on;
    if (!on && st.waits) {
      setLog({ text: 'Разобрано комментариев: ' + st.waits, by: 'agent', icon: 'chat-dots', flat: true });
      st.waits = 0;
    }
    setNumbers();
    if (on) setNotice(busy ? 'Агент остановлен на полпути. Сделанное видно в списке «Что сделано».' : 'Агент остановлен.');
    if (!st.view) return;
    setLeave();
    if (!on && st.held) return setOpen();
    setView(on || !getOpen().length ? 'home' : 'case');
  }

  /* ---------- The presses ---------- */

  // Leave a view without losing the work: a trial goes off the page and waits for the way back
  function setLeave() {
    if (st.draft) {
      if (st.draft.hand) setHandOff(false);
      st.draft.host.innerHTML = st.draft.before;
      st.held = st.draft;
      st.draft = null;
    }
    st.view = '';
  }

  // The button of the agent: marked words, a trial left half way, the first case, or the calm window
  function setOpen() {
    const words = st.words;
    st.words = null;
    st.grown = 0;
    if (st.view && !words) return ACTS.close();
    setLeave();
    if (words) {
      const chain = getChain(words.node);
      return setPicked([{ id: words.node.closest('[data-agt-id]').dataset.agtId, kind: 'text', name: 'Выделенные слова', text: words.text }].concat(chain), 0, 0);
    }
    if (st.held && getRev(st.held.host) === st.held.rev) {
      st.draft = st.held;
      st.held = null;
      st.draft.host.innerHTML = st.draft[st.draft.side];
      return setView('draft');
    }
    st.held = null;
    setView(getOpen().length ? 'case' : 'home');
  }

  function setHand(host) {
    setMenu();
    if (!st.draft) st.draft = { host, before: host.innerHTML, after: host.innerHTML, side: 'after', rev: getRev(host), mask: '.sl-entry-content', name: 'Ваша правка', why: 'Текст изменили вы.', log: 'Новость', edit: 'page', whole: true };
    const one = st.draft;
    one.hand = true;
    one.keep = one.after;
    one.host.innerHTML = one.after;
    setView('draft');
    if (one.edit !== 'page') return win.querySelector('[data-agt-href]').focus();
    const box = one.whole ? [...one.host.querySelectorAll('.sl-title a, .sl-entry-content p, .sl-entry-content li')] : [one.host.querySelector(one.mask + (one.mask === '.sl-title' ? ' a' : ''))];
    (one.style ? [...one.host.querySelectorAll('.sl-entry-content p, .sl-entry-content li')] : box).forEach((node) => {
      node.setAttribute('contenteditable', 'true');
      node.setAttribute('data-agt-edit', '');
    });
    one.host.querySelector('[data-agt-edit]').focus({ preventScroll: true });
  }

  function setHandOff(keep) {
    const one = st.draft;
    const field = win.querySelector('[data-agt-href]');
    if (keep && field) one.host.querySelector('[data-agt-live]').setAttribute('href', field.value.trim());
    one.host.querySelectorAll('[data-agt-edit]').forEach((node) => {
      node.removeAttribute('contenteditable');
      node.removeAttribute('data-agt-edit');
    });
    one.after = keep ? one.host.innerHTML : one.keep;
    if (keep && one.after !== one.keep) {
      one.own = true;
      if (field) one.facts = [one.facts[0], ['Стало', field.value.trim() + ' · ваш адрес']];
    }
    one.host.innerHTML = one.after;
    one.hand = false;
  }

  function setWrong() {
    const item = st.pick.chain[st.pick.at];
    const node = getNode(item) || getNode(st.pick.chain[1]);
    const area = item.kind === 'area' ? st.pick.area : null;
    st.found = node ? getFaults(node, area) : [];
    st.part = !!node && !getHost(node)?.matches('article.sl-card');
    if (item.kind === 'text' && item.text) st.found = st.found.filter((one) => one.key !== 'slip' || item.text.includes('обнавл'));
    if (st.found.length === 1) return setFix(st.found[0].key, getHost(node));
    st.near = !st.found.length && !st.part;
    if (st.near) st.found = getFaults(getHost(node));
    setView(st.found.length ? 'found' : 'fine');
  }

  function setNext() {
    setView(getOpen().length ? 'case' : 'home');
  }

  const ACTS = {
    open: setOpen,
    close: () => { setLeave(); st.tour = -1; setView(''); doc.querySelector('.agt-app').focus({ preventScroll: true }); },
    cancel: () => { setPickOff(); setFrame(null); if (st.back === 'tour') return ACTS.tour(); setView(st.back || ''); },
    pick: () => { st.back = st.view; setLeave(); st.view = st.back; setPick('thing'); },
    step: (at) => { st.pick.at = Number(at); setRender(); },
    wrong: setWrong,
    talk: () => { setView('point'); win.querySelector('input[name="say"]').focus({ preventScroll: true }); },
    past: () => setView('past'),
    like: () => { const node = st.pick.chain.map(getNode).find(Boolean); st.thing = node.dataset.agtId; st.back = 'point'; setPick('sample'); },
    move: () => { st.thing = st.pick.chain.find((one) => one.kind === 'block').id; st.back = 'point'; setPick('place'); },
    fix: (key) => setFix(key, st.view === 'done' ? st.fresh.host : getHost(st.pick.chain.map(getNode).find(Boolean))),
    side: setSide,
    commit: setCommit,
    drop: () => { if (st.draft) st.draft.host.innerHTML = st.draft.before; st.draft = null; if (st.pick) return setView('point'); setNext(); },
    hand: (id) => { if (id) { if (st.view) setLeave(); st.draft = null; } setHand(id ? doc.getElementById(id) : null); },
    handok: () => { const whole = st.draft.whole; setHandOff(true); if (whole && st.draft.after === st.draft.before) { st.draft = null; return setView(''); } setView('draft'); },
    handno: () => { const whole = st.draft.whole; setHandOff(false); if (whole) { st.draft = null; return setView(''); } setView('draft'); },
    back: setBack,
    next: setNext,
    later: () => { st.cases.push(st.cases.splice(st.cases.indexOf(getOpen()[0]), 1)[0]); setView('case'); },
    yes: () => setAnswer('Комментарий опубликован', 'comment'),
    no: () => setAnswer('Комментарий в корзине', 'comment'),
    to: (href) => {
      const host = doc.getElementById('node-405');
      setClosed('twin');
      const before = host.innerHTML;
      setAddress(host, href);
      setLog({ text: 'Исправлена ссылка, адрес выбрали вы', host, before, after: host.innerHTML, by: 'agent', icon: 'link-45deg', key: 'twin' });
      setAfter('Ссылка ведёт на ' + href);
    },
    fixlinks: () => setAnswer('Исправлены ссылки в 2 новостях', 'links', true),
    fixown: () => setAnswer('Исправлена ссылка, ваш текст на месте', 'own'),
    keepown: () => setAnswer('Ваша правка оставлена как есть', 'own'),
    same: () => { st.open = true; setRender(); },
    fixsame: () => { const num = st.same.filter(Boolean).length; st.sameDone = true; setLog({ text: 'Исправлены ссылки в новостях: ' + num, by: 'agent', icon: 'link-45deg' }); st.doneText = 'Исправлено ещё в ' + num + ' новостях'; setRender(); },
    rule: () => { if (st.view === 'draft') setLeave(); st.rule.seen = true; setView('rule'); },
    ruleon: () => { st.rule.on = true; st.rule.moved = false; setRender(); },
    rulepause: () => { st.rule.on = false; st.rule.moved = false; setView('rule'); },
    scope: (val) => { if (val !== st.rule.scope) { st.rule.moved = st.rule.on; st.rule.on = false; st.rule.scope = val; } setRender(); },
    wide: () => setWords(st.said, true),
    log: () => { if (st.view === 'draft') setLeave(); setView('log'); },
    stop: () => setStop(true),
    start: () => setStop(false),
    shot: () => { st.pick = null; setView('shot'); },
    shotdemo: () => { st.shot = { demo: true, html: getPhoneShot() }; setRender(); },
    shotyes: () => { st.shot = null; st.note = 'На узком экране пункты меню налезают друг на друга. Меню одно на 214 страницах, поэтому сначала покажу пробную.'; st.pick = { chain: getChain(doc.getElementById('hmenu')), at: 0, x: 0, y: 0, area: null }; setView('point'); },
    tour: () => { st.tour = Math.max(0, st.paused); st.paused = -1; st.pick = null; setView('tour'); },
    tournext: () => { st.tour += 1; if (st.tour < TOUR.length) return setView('tour'); st.tour = -1; st.back = ''; setPick('thing'); },
    stub: () => { setMenu(); setRing(null); setNotice('На стенде это действие выключено.'); },
  };

  // An answer of the person closes the case and leads to the next one, with its way back
  function setAnswer(text, key, same) {
    setClosed(key);
    setLog({ text, by: 'agent', icon: CASES[key].icon, key });
    st.fresh = { same: false };
    setAfter(text);
    if (same) st.rule.seen = true;
  }

  function setAfter(text) {
    st.fresh = { same: false };
    st.doneText = text;
    st.pick = null;
    setView('done');
  }

  doc.addEventListener('click', (event) => {
    const hit = (mask) => event.target.closest(mask);
    const cell = hit('[data-agt-do]');
    if (cell) {
      event.preventDefault();
      const [name, ...rest] = cell.dataset.agtDo.split(':');
      if (['commit', 'fixlinks', 'fixown', 'fixsame', 'yes', 'no', 'to'].includes(name) && st.stop) return setNotice('Агент остановлен. Нажмите «Продолжить», чтобы он выполнил правку.', true);
      if (name !== 'step' && name !== 'side' && name !== 'fixsame') st.doneText = '';
      return ACTS[name](rest.join(':'));
    }
    const set = hit('[data-agt-set]');
    if (set) {
      const [key, val] = set.dataset.agtSet.split(':');
      root.setAttribute('data-agt-' + key, val);
      return setAxes();
    }
    if (hit('[data-agt-week]')) return setWeek();
    if (hit('[data-agt-reset]')) return window.location.reload();
    if (!hit('.agt-menu') && !menu.hidden) {
      setMenu();
      setRing(null);
    }
    if (hit('a[href]') && !hit('.demo-panel')) {
      event.preventDefault();
      if (!hit('.agt-ui, [contenteditable]')) setNotice('На стенде ссылки не открываются.');
    }
  });

  doc.addEventListener('change', (event) => {
    const box = event.target;
    if (box.dataset.agtSame) { st.same[Number(box.dataset.agtSame)] = box.checked; setRender(); }
    if (box.dataset.agtFlag) { st.sample[box.dataset.agtFlag] = box.checked; setStyle(); }
  });

  // Words speak of the chosen thing; the whole page is searched when nothing is chosen or the person allows it
  const WORDS = [[/ссыл/, ['dead', 'twin']], [/опечат|ошибк/, ['slip']], [/назван|заголов/, ['name']], [/абзац|сплошн/, ['wall']]];

  function setWords(text, wide) {
    const say = text.toLowerCase();
    const kept = !wide && st.pick && ['point', 'found', 'fine', 'past', 'said', 'narrow'].includes(st.view);
    const node = kept ? st.pick.chain.map(getNode).find(Boolean) : null;
    const block = node && st.pick.chain.some((one) => one.kind === 'block');
    st.said = text;
    if (!node) st.pick = null;
    if (/опрос/.test(say) || (block && /перенес|перемест/.test(say))) {
      if (!block || /опрос/.test(say)) st.pick = { chain: getChain(doc.querySelector('#sidebar .sl-vote')), at: 0, x: 0, y: 0, area: null };
      return ACTS.move();
    }
    const keys = (WORDS.find(([mask]) => mask.test(say)) || [])[1];
    if (!keys) return setView('said');
    const host = node && getHost(node);
    for (const one of node ? [host].filter(Boolean) : doc.querySelectorAll('#sl-node-items > article')) {
      const hit = getFaults(one).find((fault) => keys.includes(fault.key));
      if (!hit) continue;
      if (!node) st.pick = { chain: getChain(one), at: 0, x: 0, y: 0, area: null };
      return setFix(hit.key, one);
    }
    setView('narrow');
  }

  doc.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!event.target.matches('.agt-say')) return;
    const text = event.target.elements.say.value.trim();
    if (!text) return;
    setWords(text);
  });

  // Escape goes one step back: the menu, the pointing, the window
  doc.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!menu.hidden) { setMenu(); setRing(null); return; }
    if (top.hasAttribute('data-agt-pick')) return ACTS.cancel();
    if (st.view) ACTS.close();
  });
  menu.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const list = [...menu.querySelectorAll('button')];
    list[(list.indexOf(doc.activeElement) + step + list.length) % list.length].focus();
  });
  window.addEventListener('resize', () => { if (st.view) setRender(); });

  /* ---------- The start ---------- */

  const SAYS = { spot: { mark: 'у знака SLAED, виден и в свёрнутом меню', sections: 'рядом со всеми разделами' }, place: { thing: 'рядом с вещью', dock: 'всегда над меню' }, link: { browser: 'меню браузера', words: 'меню вещи' } };

  function setAxes() {
    doc.querySelectorAll('[data-agt-set]').forEach((cell) => {
      const [key, val] = cell.dataset.agtSet.split(':');
      const on = getSet(key) === val;
      cell.classList.toggle('sl-is-active', on);
      cell.setAttribute('aria-pressed', String(on));
    });
    doc.querySelector('[data-agt-say]').textContent = `«Агент» стоит ${SAYS.spot[getSet('spot')]}. Окно открывается ${SAYS.place[getSet('place')]}. Правая кнопка на ссылке открывает ${SAYS.link[getSet('link')]}.`;
    doc.querySelector(`[data-agt-slot="${getSet('spot')}"]`).after(doc.querySelector('.agt-app'), doc.querySelector('.agt-halt'));
    if (window.setDockPlace) window.setDockPlace();
    if (st.view) setRender();
  }

  // The rig stands the column beside the list on its own; one block more gives the poll a place to go to
  function setSidebar() {
    doc.getElementById('sidebar').insertAdjacentHTML('beforeend', `<section class="sl-block"><div class="sl-pane-cap">${icon('chat-square-text')}<h2 class="sl-pane-title">Новое на форуме</h2></div><div class="sl-block-content"><ul class="agt-list">` +
      ['Пожелания к версии 8.0', 'Как перенести сайт', 'Своя тема оформления'].map((name) => `<li><a href="#" title="${name}">${name}</a></li>`).join('') + '</ul></div></section>');
  }

  root.innerHTML = getDesk() + getFeed();
  doc.body.insertAdjacentHTML('beforeend', getDock());
  doc.querySelector('[data-agt-slot="mark"]').insertAdjacentHTML('afterend', `<button type="button" class="sl-dock-app agt-app" data-agt-do="open" aria-haspopup="dialog">${icon('robot')}<b class="sl-dock-badge sl-dock-count"></b></button>` +
    `<button type="button" class="sl-dock-app agt-halt" data-agt-do="stop" data-tip="Стоп" aria-label="Остановить агента" hidden>${icon('stop-circle-fill')}</button>`);
  doc.body.insertAdjacentHTML('beforeend', getToast());
  doc.body.append(ring, frame, gap, menu, win, bar);
  const start = () => {
    const fold = doc.querySelector('.demo-panel-toggle');
    if (fold) fold.click();
    setSidebar();
    setAxes();
    setNumbers();
  };
  if (doc.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
