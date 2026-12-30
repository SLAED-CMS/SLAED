(function () {
    'use strict';
    const many = 49152;
    const digit = 8192;
    const ends = new Float32Array(32);
    const lines = [
        'function getVar(string $var, string $key, string $type = \'\', mixed $default = \'\'): mixed {',
        '    $arridx = null;',
        '    $allarr = false;',
        '    $path = [];',
        '    if (preg_match(\'/^([^\\[\\]]+)((?:\\[[^\\[\\]]*\\])+)$/\', $key, $matches)) {',
        '        preg_match_all(\'/\\[([^\\[\\]]*)\\]/\', $matches[2], $parts);',
        '        $key = $matches[1];',
        '        $path = $parts[1];',
        '        $last = array_pop($path);',
        '        if ($last === \'\') $allarr = true;',
        '        else $arridx = $last;',
        '    }',
        '    static $filters = null;',
        '    $filters ??= [',
        '        \'num\' => fn($v) => filterNum($v),',
        '        \'let\' => fn($v) => is_string($v) ? mb_substr(trim($v), 0, 1, \'utf-8\') : $v,',
        '        \'word\' => fn($v) => is_string($v) ? filterWord(urldecode(trim($v))) : $v,',
        '        \'name\' => fn($v) => is_string($v) ? filterCutText(filterText(trim($v)), 25) : $v,',
        '        \'title\' => fn($v) => is_string($v) ? filterSourceText($v, isAdmin(true)) : $v,',
        '        \'text\' => fn($v) => is_string($v) ? filterHtml(trim($v)) : $v,',
        '        \'url\' => fn($v) => is_string($v) ? filterText(filterWebUrl(trim($v))) : $v,',
        '        \'var\' => fn($v) => is_string($v) ? filterVar($v) : $v,',
        '        \'bool\' => fn($v) => filter_var($v, FILTER_VALIDATE_BOOLEAN),',
        '    ];',
        '}',
        '',
        '$db->getSqlQuery(\'SELECT id, title FROM \'.PREFIX.\'_node WHERE status = :on\', [\'on\' => 1]);',
        'echo $tpl->getHtmlPage(\'news\', [\'title\' => _NEWS, \'rows\' => $rows]);'
    ];

    /* Draw the same row of random numbers on every run, so that a frame of the show is always the same */
    function getDice(seed) {
        return () => {
            seed = seed + 0x6D2B79F5 | 0;
            let num = Math.imul(seed ^ seed >>> 15, 1 | seed);
            num = num + Math.imul(num ^ num >>> 7, 61 | num) ^ num;
            return ((num ^ num >>> 14) >>> 0) / 4294967296;
        };
    }

    /* Give a drawing board of a size in pixels */
    function getBoard(wide, high) {
        const board = document.createElement('canvas');
        board.width = wide;
        board.height = high;
        return board.getContext('2d', {willReadFrequently: true});
    }

    /* Measure the squared distance to the nearest marked cell along one row or column */
    function setNearRow(cost, from, step, size, best, seat, cut) {
        let top = 0;
        seat[0] = 0;
        cut[0] = -1e20;
        cut[1] = 1e20;
        for (let i = 0; i < size; i++) best[i] = cost[from + i * step];
        for (let i = 1; i < size; i++) {
            let mid = (best[i] + i * i - best[seat[top]] - seat[top] * seat[top]) / (2 * i - 2 * seat[top]);
            while (mid <= cut[top]) {
                top--;
                mid = (best[i] + i * i - best[seat[top]] - seat[top] * seat[top]) / (2 * i - 2 * seat[top]);
            }
            top++;
            seat[top] = i;
            cut[top] = mid;
            cut[top + 1] = 1e20;
        }
        top = 0;
        for (let i = 0; i < size; i++) {
            while (cut[top + 1] < i) top++;
            cost[from + i * step] = (i - seat[top]) ** 2 + best[seat[top]];
        }
    }

    /* Tell for every cell how far the edge of the sign is, below zero inside of it */
    function getMarkField(image, size) {
        const ctx = getBoard(size, size);
        const high = size / 2.2;
        const wide = high * image.naturalWidth / image.naturalHeight;
        ctx.drawImage(image, (size - wide) / 2, (size - high) / 2, wide, high);
        const pix = ctx.getImageData(0, 0, size, size).data;
        const sides = [new Float64Array(size * size), new Float64Array(size * size)];
        for (let i = 0; i < size * size; i++) {
            const full = pix[i * 4 + 3] / 255;
            sides[0][i] = full > 0.5 ? 0 : full > 0.02 ? (0.5 - full) ** 2 : 1e20;
            sides[1][i] = full < 0.5 ? 0 : full < 0.98 ? (full - 0.5) ** 2 : 1e20;
        }
        const best = new Float64Array(size);
        const seat = new Int32Array(size);
        const cut = new Float64Array(size + 1);
        for (const side of sides) {
            for (let i = 0; i < size; i++) setNearRow(side, i, size, size, best, seat, cut);
            for (let i = 0; i < size; i++) setNearRow(side, i * size, 1, size, best, seat, cut);
        }
        const data = new Float32Array(size * size);
        for (let i = 0; i < data.length; i++) data[i] = (Math.sqrt(sides[0][i]) - Math.sqrt(sides[1][i])) / size;
        return data;
    }

    /* Choose places inside a drawing, more of them on its edges, as numbers from 0 to 65535 */
    function setSeats(data, row, count, ctx, area, dice, edge) {
        const [left, top, wide, high] = area;
        const pix = ctx.getImageData(left, top, wide, high).data;
        const isInk = (x, y) => x >= 0 && y >= 0 && x < wide && y < high && pix[(y * wide + x) * 4 + 3] > 127;
        const body = [];
        const rim = [];
        for (let y = 0; y < high; y++) {
            for (let x = 0; x < wide; x++) {
                if (!isInk(x, y)) continue;
                body.push(y * wide + x);
                if (!isInk(x - 1, y) || !isInk(x + 1, y) || !isInk(x, y - 1) || !isInk(x, y + 1)) rim.push(y * wide + x);
            }
        }
        for (let i = 0; i < count; i++) {
            const list = dice() < edge ? rim : body;
            const cell = list[dice() * list.length | 0] || 0;
            data[(row * 1024 + i) * 2] = (cell % wide + dice()) / wide * 65535;
            data[(row * 1024 + i) * 2 + 1] = ((cell / wide | 0) + dice()) / high * 65535;
        }
    }

    /* Draw the ten digits side by side, white on black, with the same width for each */
    function getDigitInk(font) {
        const ctx = getBoard(2560, 384);
        ctx.font = '400px ' + font;
        const size = 400 * 296 / ctx.measureText('0').actualBoundingBoxAscent;
        ctx.font = size + 'px ' + font;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        const wide = Math.min(1, 226 / ctx.measureText('0').width);
        for (let i = 0; i < 10; i++) {
            ctx.setTransform(wide, 0, 0, 1, i * 256 + 128, 340);
            ctx.fillText(String(i), 0, 0);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return ctx;
    }

    /* Write real code of the system in the colours of an editor */
    function getCodeInk(size) {
        const ctx = getBoard(size, size);
        const step = size / lines.length;
        const tone = {word: '#6fc8ff', text: '#ffd37d', name: '#ecf8ff', call: '#30a2f6', sign: '#8fb4c9'};
        const parts = /('(?:[^'\\]|\\.)*')|(\$\w+)|\b(function|string|mixed|static|if|else|fn|null|true|false|echo|SELECT|FROM|WHERE)\b|(\w+)(?=\()|(\w+)|(\s+)|(.)/g;
        let font = step * 0.70;
        ctx.font = font + 'px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        const most = Math.max(...lines.map((line) => ctx.measureText(line).width));
        if (most > size * 0.96) font *= size * 0.96 / most;
        ctx.font = '600 ' + font + 'px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        ctx.textBaseline = 'middle';
        ends.fill(0);
        lines.forEach((line, row) => {
            let left = size * 0.02;
            for (const part of line.matchAll(parts)) {
                ctx.fillStyle = part[1] ? tone.text : part[2] ? tone.name : part[3] ? tone.word : part[4] ? tone.call : tone.sign;
                ctx.fillText(part[0], left, (row + 0.5) * step);
                left += ctx.measureText(part[0]).width;
            }
            ends[row] = line ? left / size : 0;
        });
        return ctx;
    }

    /* Write a phrase white on black and tell its shape, in two lines where the screen is narrow */
    function getWordInk(phrase, font, split) {
        const words = phrase.split(' ');
        let rows = [phrase];
        if (split && words.length > 1 && phrase.length > 24) {
            const cut = words.map((word, i) => Math.abs(words.slice(0, i + 1).join(' ').length - phrase.length / 2));
            const at = cut.indexOf(Math.min(...cut)) + 1;
            if (at < words.length) rows = [words.slice(0, at).join(' '), words.slice(at).join(' ')];
        }
        const step = 160;
        const size = 118;
        const probe = getBoard(1, 1);
        probe.font = size + 'px ' + font;
        const text = Math.max(...rows.map((row) => probe.measureText(row).width));
        const fit = Math.min(1, 1960 / (text + 96));
        const ctx = getBoard(Math.ceil((text + 96) * fit), Math.ceil((rows.length * step + 64) * fit));
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.scale(fit, fit);
        ctx.font = size + 'px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        rows.forEach((row, i) => ctx.fillText(row, (text + 96) / 2, 32 + step * (i + 0.5) + 6));
        return {board: ctx.canvas, wide: (text + 96) / step, high: rows.length + 64 / step};
    }

    /* Write four lines of which each fills a quarter of the ring round a lens */
    function getRimInk(list, font) {
        const ctx = getBoard(2048, 512);
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 2048, 512);
        ctx.font = '86px ' + font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.letterSpacing = '9px';
        ctx.fillStyle = '#fff';
        list.forEach((line, i) => ctx.fillText(line, 1024, 128 * i + 69, 1950));
        return ctx.canvas;
    }

    /* Read the outline of the painted bird from the end of its tail round to it again */
    function getBirdLine(image) {
        const wide = 384;
        const high = 256;
        const ctx = getBoard(wide, high);
        ctx.drawImage(image, 0, 0, wide, high);
        const pix = ctx.getImageData(0, 0, wide, high).data;
        const body = new Uint8Array(wide * high);
        const pile = [104 * wide + 200];
        let low = pile[0];
        while (pile.length) {
            const cell = pile.pop();
            if (body[cell] || pix[cell * 4 + 3] < 90) continue;
            body[cell] = 1;
            if (cell > low) low = cell;
            const col = cell % wide;
            if (col > 0) pile.push(cell - 1);
            if (col < wide - 1) pile.push(cell + 1);
            if (cell >= wide) pile.push(cell - wide);
            if (cell < wide * (high - 1)) pile.push(cell + wide);
        }
        const steps = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
        const path = [low];
        let spot = [low % wide, low / wide | 0];
        let way = 4;
        for (let i = 0; i < 9000; i++) {
            let next = null;
            for (let k = 0; k < 8 && !next; k++) {
                const turn = (way + 6 + k) % 8;
                const [x, y] = [spot[0] + steps[turn][0], spot[1] + steps[turn][1]];
                if (x < 0 || y < 0 || x >= wide || y >= high || !body[y * wide + x]) continue;
                next = [x, y];
                way = turn;
            }
            if (!next) break;
            spot = next;
            const cell = spot[1] * wide + spot[0];
            if (cell === low && path.length > 200) break;
            path.push(cell);
        }
        const order = new Uint8Array(wide * high);
        const seen = new Uint8Array(wide * high);
        let ring = [];
        path.forEach((cell, i) => {
            if (seen[cell]) return;
            seen[cell] = 1;
            order[cell] = i / path.length * 255;
            ring.push(cell);
        });
        while (ring.length) {
            const next = [];
            for (const cell of ring) {
                const col = cell % wide;
                for (const near of [col > 0 ? cell - 1 : -1, col < wide - 1 ? cell + 1 : -1, cell - wide, cell + wide]) {
                    if (near < 0 || near >= wide * high || seen[near]) continue;
                    seen[near] = 1;
                    order[near] = order[cell];
                    next.push(near);
                }
            }
            ring = next;
        }
        return {order, wide, high, path: path.map((cell) => [(cell % wide + 0.5) * 4, ((cell / wide | 0) + 0.5) * 4])};
    }

    /* Collect the places of every shape the sparks take */
    async function getSeatData(ink, rest) {
        const dice = getDice(20270102);
        const data = new Uint16Array(1024 * 272 * 2);
        for (let i = 0; i < 10; i++) setSeats(data, i * 8, digit, ink.digits, [i * 256, 0, 256, 384], dice, 0.5);
        await rest();
        setSeats(data, 80, many, ink.code, [0, 0, ink.code.canvas.width, ink.code.canvas.height], dice, 0.4);
        await rest();
        for (let i = 0; i < many; i++) {
            const spot = ink.line.path[i / many * ink.line.path.length | 0];
            data[(128 * 1024 + i) * 2] = (spot[0] + (dice() - 0.5) * 5) / 1536 * 65535;
            data[(128 * 1024 + i) * 2 + 1] = (spot[1] + (dice() - 0.5) * 5) / 1024 * 65535;
        }
        const {width: wide, height: high} = ink.land.canvas;
        const soil = ink.land.getImageData(0, 0, wide, high).data;
        for (let i = 0, most = many * 40; i < many && most > 0; most--) {
            const col = dice() * wide;
            const row = dice() * high;
            if (soil[((row | 0) * wide + (col | 0)) * 4] < 128 || dice() > Math.cos((0.5 - row / high) * Math.PI)) continue;
            data[(176 * 1024 + i) * 2] = col / wide * 65535;
            data[(176 * 1024 + i) * 2 + 1] = row / high * 65535;
            i++;
        }
        await rest();
        setSeats(data, 224, many, ink.logo, [0, 0, ink.logo.canvas.width, ink.logo.canvas.height], dice, 0.55);
        return data;
    }

    /* Tell whether an element or a colour of the page is seen at all */
    function isSeen(look) {
        return look.visibility !== 'hidden' && look.display !== 'none' && +look.opacity >= 0.1;
    }

    /* Tell whether a colour covers what is under it */
    function isPaint(tone) {
        return !/, 0\)$|transparent|\/ 0\)$/.test(tone);
    }

    /* Take a small impression of the page in its real colours, nothing is copied from the screen */
    function getPageMap(skip, wide, high) {
        const by = 4;
        const ctx = getBoard(Math.ceil(wide / by), Math.ceil(high / by));
        const probe = getBoard(1, 1);
        const inks = [];
        const range = document.createRange();
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        ctx.scale(1 / by, 1 / by);
        ctx.fillStyle = [document.body, document.documentElement].map((node) => getComputedStyle(node).backgroundColor).find(isPaint) || '#fff';
        ctx.fillRect(0, 0, wide, high);
        for (let i = 0; i < 6000 && walk.nextNode(); i++) {
            const node = walk.currentNode;
            const host = node.nodeType === 3 ? node.parentElement : node;
            if (skip.contains(host)) continue;
            if (node.nodeType === 3) {
                if (!node.data.trim()) continue;
                range.selectNodeContents(node);
                const list = [...range.getClientRects()].filter((box) => box.width > 2 && box.bottom > 0 && box.top < high);
                const look = list.length ? getComputedStyle(host) : null;
                if (!look || !isSeen(look)) continue;
                ctx.fillStyle = look.color;
                ctx.globalAlpha = 0.62;
                for (const box of list) {
                    ctx.fillRect(box.left, box.top + box.height * 0.22, box.width, box.height * 0.56);
                    inks.push([box.left, box.top + box.height * 0.2, box.width, box.height * 0.6]);
                }
                ctx.globalAlpha = 1;
                continue;
            }
            const box = node.getBoundingClientRect();
            if (box.width < 3 || box.height < 3 || box.bottom < 0 || box.top > high || box.right < 0 || box.left > wide) continue;
            const look = getComputedStyle(node);
            if (!isSeen(look)) continue;
            if (isPaint(look.backgroundColor)) {
                ctx.fillStyle = look.backgroundColor;
                ctx.fillRect(box.left, box.top, box.width, box.height);
            }
            if (['IMG', 'CANVAS', 'VIDEO'].includes(node.tagName)) {
                if (isOpenImage(probe, node)) ctx.drawImage(node, box.left, box.top, box.width, box.height);
                else {
                    ctx.fillStyle = '#5b7f99';
                    ctx.fillRect(box.left, box.top, box.width, box.height);
                }
                inks.push([box.left, box.top, box.width, box.height]);
            } else if (node.tagName === 'svg') {
                ctx.globalAlpha = 0.7;
                ctx.fillStyle = look.color;
                ctx.fillRect(box.left + box.width * 0.15, box.top + box.height * 0.15, box.width * 0.7, box.height * 0.7);
                ctx.globalAlpha = 1;
            }
        }
        const map = ctx.canvas;
        return {data: ctx.getImageData(0, 0, map.width, map.height).data, wide: map.width, high: map.height, by, inks};
    }

    /* Tell whether the page is light round a place, so that the sign of the brand fits its ground */
    function isLight(map, spot, size) {
        const [col, row, span] = [...spot, size * 0.4].map((num) => Math.floor(num / map.by));
        let [sum, count] = [0, 0];
        for (let y = Math.max(0, row - span); y < Math.min(map.high, row + span); y += 3) {
            for (let x = Math.max(0, col - span); x < Math.min(map.wide, col + span); x += 3) {
                sum += map.data[(y * map.wide + x) * 4 + 1];
                count++;
            }
        }
        return sum > count * 118;
    }

    /* Try on a spare pixel whether the browser lets a picture be read */
    function isOpenImage(probe, node) {
        probe.canvas.width = 1;
        try {
            probe.drawImage(node, 0, 0, 1, 1);
            probe.getImageData(0, 0, 1, 1);
            return true;
        } catch (error) {
            probe.canvas.height = 1;
            return false;
        }
    }

    /* Read the painted bird once: where its bright feathers and the tips of its wings are */
    function getBirdSpots(image) {
        const dice = getDice(20270103);
        const ctx = getBoard(768, 512);
        ctx.drawImage(image, 0, 0, 768, 512);
        const pix = ctx.getImageData(0, 0, 768, 512).data;
        const spots = [];
        const tips = [];
        for (let i = 0; i < 768 * 512; i++) {
            if (pix[i * 4 + 3] < 110) continue;
            const bright = (pix[i * 4] * 0.3 + pix[i * 4 + 1] * 0.55 + pix[i * 4 + 2] * 0.15) / 255;
            if (dice() < 0.10 + bright * 1.25) spots.push(i);
            const col = i % 768;
            const out = Math.max(352 - col, col - 425);
            const rim = pix[(i + 6) * 4 + 3] < 60 || pix[(i - 6) * 4 + 3] < 60 || pix[(i + 768 * 6) * 4 + 3] < 60;
            if (i < 325 * 768 && out > 120 && rim && dice() < 0.02 + out / 1500) tips.push(i);
        }
        return {pix, spots, tips};
    }

    /* Deal every spark its place on the page and on the bird */
    function getSparkData(count, map, bird, wide, high) {
        const dice = getDice(20270101);
        const getSums = (list, call) => {
            let sum = 0;
            return list.map((one) => sum += call(one));
        };
        const getPick = (sums) => {
            const goal = dice() * sums[sums.length - 1];
            let low = 0;
            let top = sums.length - 1;
            while (low < top) {
                const mid = low + top >> 1;
                if (sums[mid] < goal) low = mid + 1;
                else top = mid;
            }
            return low;
        };
        const inks = map.inks.filter((one) => one[2] * one[3] > 6);
        const text = getSums(inks, (one) => Math.min(one[2] * one[3], wide * high * 0.03));
        const data = new ArrayBuffer(count * 32);
        const nums = new Float32Array(data);
        const tint = new Uint8Array(data);
        for (let i = 0; i < count; i++) {
            const line = inks.length && dice() < 0.52 ? inks[getPick(text)] : [0, 0, wide, high];
            const left = Math.max(0, Math.min(wide - 1, line[0] + dice() * line[2]));
            const top = Math.max(0, Math.min(high - 1, line[1] + dice() * line[3]));
            const cell = ((top / map.by | 0) * map.wide + (left / map.by | 0)) * 4;
            const spot = bird.spots[dice() * bird.spots.length | 0];
            nums.set([left, top, dice(), dice(), (spot % 768 + dice()) * 2, ((spot / 768 | 0) + dice()) * 2], i * 8);
            tint.set([map.data[cell], map.data[cell + 1], map.data[cell + 2], dice() * 255], i * 32 + 24);
            tint.set([bird.pix[spot * 4], bird.pix[spot * 4 + 1], bird.pix[spot * 4 + 2], dice() * 255], i * 32 + 28);
        }
        return data;
    }

    /* Choose the feathers that let embers go, each with its own two random numbers */
    function getFeatherData(count, bird) {
        const dice = getDice(20270104);
        const data = new Float32Array(count * 4);
        for (let i = 0; i < count; i++) {
            const tip = bird.tips[dice() * bird.tips.length | 0];
            data.set([(tip % 768) * 2, (tip / 768 | 0) * 2, dice(), dice()], i * 4);
        }
        return data;
    }

    window.PhoenixStage = Object.freeze({
        rows: lines.length, ends, getBoard, getMarkField, getDigitInk, getCodeInk, getWordInk, getRimInk, getBirdLine, getBirdSpots, getSeatData,
        getPageMap, isLight, getSparkData, getFeatherData
    });
})();
