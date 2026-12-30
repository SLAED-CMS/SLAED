(function () {
    'use strict';
    const shaders = window.PhoenixShaders;
    const stage = window.PhoenixStage;
    const {film, getState, getWay} = window.PhoenixScenes;
    const wings = window.PhoenixWings;
    const base = new URL('../', document.currentScript.src);
    const tail = new URL(document.currentScript.src).search;
    const seats = {corner: 0, from: 1, unto: 2, ink: 3, tone: 4, feather: 1};
    const slots = {noisemap: 0, nightmap: 1, markmap: 2, seatmap: 3, inkmap: 4, birdmap: 5, ordermap: 6, picmap: 7, logomap: 8, scene: 9, close: 10, wide: 11,
        streak: 12, rimmap: 13, plumemap: 14, rigmap: 16, seedmap: 17, heromap: 18};
    const ideas = ['simplicity', 'functionality', 'security', 'efficiency'];
    const shots = ['panel-home', 'site-home', 'site-builder', 'statistics', 'monitoring', 'file-manager'];
    const trial = [2, 5, 9, 12.5, 16, 20, 23, 25, 26.3, 28.3, 29.8, 32, 35, 38, 43, 44.6, 47, 53, 57, 60.6, 64, 65.2, 67, 69, 72.6, 75.5, 77.4, 78.7, 79.4];
    let gl = null;
    let canvas = null;
    let view = null;
    let plan = null;
    let size = null;
    let progs = {};
    let maps = {};
    let sets = {};
    let words = new Map();
    let bird = null;
    let line = null;
    let hand = [0, 0];
    let look = [0, 0];
    let slow = 0;
    let calm = false;

    /* Give the page a moment to breathe between two pieces of work */
    function getBreak() {
        return new Promise((done) => { if (window.requestIdleCallback) requestIdleCallback(done, {timeout: 120}); else setTimeout(done, 16); });
    }

    /* Start building a program without waiting for it */
    function addProgram(name) {
        const prog = gl.createProgram();
        shaders[name].forEach((text, i) => {
            const part = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
            gl.shaderSource(part, text);
            gl.compileShader(part);
            gl.attachShader(prog, part);
        });
        Object.entries(seats).forEach(([key, seat]) => gl.bindAttribLocation(prog, seat, key));
        gl.linkProgram(prog);
        progs[name] = {prog, props: {}};
    }

    /* Build all programs without holding the page, Firefox tells only the end of the queue */
    async function setPrograms() {
        const quick = gl.getExtension('KHR_parallel_shader_compile');
        Object.keys(shaders).forEach(addProgram);
        const sync = quick ? null : gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        const isBuilt = (name) => quick ? gl.getProgramParameter(progs[name].prog, quick.COMPLETION_STATUS_KHR) : gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.SIGNALED;
        if (sync) gl.flush();
        for (const name of Object.keys(shaders)) while (!gl.isContextLost() && !isBuilt(name)) await new Promise((done) => { setTimeout(done, 50); });
        for (const name of Object.keys(shaders)) {
            setProgramReady(name);
            await getBreak();
        }
    }

    /* Finish a program and learn the names of its values */
    function setProgramReady(name) {
        const {prog, props} = progs[name];
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            const logs = gl.getAttachedShaders(prog).map((part) => gl.getShaderInfoLog(part)).join(' ');
            throw new Error('The scene ' + name + ' cannot be drawn: ' + (logs.trim() || gl.getProgramInfoLog(prog)));
        }
        gl.useProgram(prog);
        for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) {
            const info = gl.getActiveUniform(prog, i);
            const key = info.name.replace('[0]', '');
            props[key] = {spot: gl.getUniformLocation(prog, info.name), type: info.type, many: info.size > 1};
            if (slots[key] !== undefined) gl.uniform1i(props[key].spot, slots[key]);
        }
    }

    /* Hand the values of a frame to a program, those it does not know are left out */
    function setValues(prog, data) {
        for (const key in data) {
            const prop = prog.props[key];
            const val = data[key];
            if (!prop || val === null || val === undefined) continue;
            if (prop.type === gl.FLOAT) prop.many ? gl.uniform1fv(prop.spot, val) : gl.uniform1f(prop.spot, val);
            else if (prop.type === gl.FLOAT_VEC2) gl.uniform2f(prop.spot, val[0], val[1]);
            else if (prop.type === gl.FLOAT_VEC3) gl.uniform3fv(prop.spot, val);
            else if (prop.type === gl.FLOAT_VEC4) gl.uniform4fv(prop.spot, val);
            else if (prop.type === gl.FLOAT_MAT4) gl.uniformMatrix4fv(prop.spot, false, val);
            else if (prop.type === gl.INT) gl.uniform1i(prop.spot, val);
        }
    }

    /* Take a program for the frame with the values that every scene shares */
    function setProgram(name, now, data) {
        const prog = progs[name];
        gl.useProgram(prog.prog);
        setValues(prog, now.shared);
        if (data) setValues(prog, data);
    }

    /* Put a texture on the seat of its name */
    function setMap(name, map) {
        gl.activeTexture(gl.TEXTURE0 + slots[name]);
        gl.bindTexture(gl.TEXTURE_2D, map);
    }

    /* Create a texture with its manner of reading between the points */
    function getMap(call, soft, wrap, sharp) {
        const map = gl.createTexture();
        gl.activeTexture(gl.TEXTURE15);
        gl.bindTexture(gl.TEXTURE_2D, map);
        call();
        if (soft === 'mips') gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, soft === 'mips' ? gl.LINEAR_MIPMAP_LINEAR : soft ? gl.LINEAR : gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, soft ? gl.LINEAR : gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        const fine = sharp && gl.getExtension('EXT_texture_filter_anisotropic');
        if (fine) gl.texParameterf(gl.TEXTURE_2D, fine.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        return map;
    }

    /* Turn a picture or a drawing board into a texture */
    function getImageMap(image, kind, sharp) {
        return getMap(() => {
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, kind === 'clear');
            const [inner, outer] = kind === 'ink' ? [gl.R8, gl.RED] : kind === 'clear' ? [gl.RGBA, gl.RGBA] : kind === 'sheet' ? [gl.RGBA, gl.RGBA] : [gl.RGB, gl.RGB];
            gl.texImage2D(gl.TEXTURE_2D, 0, inner, outer, gl.UNSIGNED_BYTE, image);
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        }, 'mips', false, sharp);
    }

    /* Load a picture of the package and decode it away from the page */
    async function getPicture(path, raw) {
        const reply = await fetch(new URL(path + tail, base));
        if (!reply.ok) throw new Error('A picture of the show is missing: ' + path);
        return createImageBitmap(await reply.blob(), {premultiplyAlpha: raw ? 'none' : 'premultiply', colorSpaceConversion: 'none'});
    }

    /* Load a drawing of the package in lines */
    async function getDrawing(path) {
        const image = new Image();
        image.src = new URL(path + tail, base).href;
        await image.decode();
        return image;
    }

    /* Draw a sign in its own colours on a clear ground */
    function getSign(image, wide) {
        const ctx = stage.getBoard(wide, Math.round(wide * image.naturalHeight / image.naturalWidth));
        ctx.drawImage(image, 0, 0, ctx.canvas.width, ctx.canvas.height);
        return ctx;
    }

    /* Create a surface to draw on instead of the screen */
    function getSurface(wide, high, kind) {
        const map = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, kind.inner, wide, high, 0, gl.RGBA, kind.type, null), true, false);
        const frame = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, map, 0);
        return {map, frame, wide, high};
    }

    /* Remember one set of points under a name */
    function setPoints(name, list, order) {
        if (sets[name]) {
            gl.deleteVertexArray(sets[name].vao);
            gl.deleteBuffer(sets[name].own);
        }
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        let own = null;
        for (const [buffer, step, share, parts] of list) {
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            for (const [key, num, type, norm, off] of parts) {
                gl.enableVertexAttribArray(seats[key]);
                gl.vertexAttribPointer(seats[key], num, type, norm, step, off);
                gl.vertexAttribDivisor(seats[key], share);
            }
            if (share) own = buffer;
        }
        if (order) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, order);
        sets[name] = {vao, own, count: 0};
        gl.bindVertexArray(null);
        return sets[name];
    }

    /* Keep numbers on the side of the graphics */
    function getBuffer(data, kind = gl.ARRAY_BUFFER) {
        const buffer = gl.createBuffer();
        gl.bindVertexArray(null);
        gl.bindBuffer(kind, buffer);
        gl.bufferData(kind, data, gl.STATIC_DRAW);
        return buffer;
    }

    /* Build the plain square for whole scenes and the small net that lets every plate of the bird bend */
    function setShapes() {
        const quad = getBuffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
        const corner = ['corner', 2, gl.FLOAT, false, 0];
        setPoints('flat', [[quad, 0, 0, [corner]]]);
        sets.quad = quad;
        const [cols, rows] = [16, 4];
        const net = [];
        const order = [];
        for (let i = 0; i < (cols + 1) * (rows + 1); i++) net.push(i % (cols + 1) / cols, (i / (cols + 1) | 0) / rows);
        for (let i = 0; i < cols * rows; i++) {
            const seat = (i / cols | 0) * (cols + 1) + i % cols;
            order.push(seat, seat + 1, seat + cols + 1, seat + 1, seat + cols + 2, seat + cols + 1);
        }
        setPoints('bird', [[getBuffer(new Float32Array(net)), 0, 0, [corner]]], getBuffer(new Uint32Array(order), gl.ELEMENT_ARRAY_BUFFER)).count = order.length;
    }

    /* Put the bird together once at rest: what it looks like for the sparks, and which plate lies where */
    function getRest() {
        const kind = {inner: gl.RGBA8, type: gl.UNSIGNED_BYTE};
        const [look, seed] = [getSurface(768, 512, kind), getSurface(768, 512, kind)];
        const list = wings.plates.map(([sort, side, num, left, top, turn, tall, late, ...sheet]) => [left, top, turn, side, sort, num, tall, late, ...sheet, 0, 0]);
        maps.rig = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 4, list.length, 0, gl.RGBA, gl.FLOAT, new Float32Array(list.flat())), false);
        setMap('birdmap', maps.bird);
        setMap('rigmap', maps.rig);
        gl.viewport(0, 0, 768, 512);
        gl.disable(gl.BLEND);
        gl.useProgram(progs.bird.prog);
        gl.bindVertexArray(sets.bird.vao);
        for (const [one, still, reach] of [[look, 1, 0], [seed, 2, 8], [seed, 2, 0]]) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, one.frame);
            if (reach || one === look) gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]);
            setValues(progs.bird, {still, reach, fine: wings.fine, show: 1});
            gl.drawElementsInstanced(gl.TRIANGLES, sets.bird.count, gl.UNSIGNED_INT, 0, list.length);
        }
        setValues(progs.bird, {still: 0});
        const pix = new Uint8ClampedArray(768 * 512 * 4);
        gl.bindFramebuffer(gl.FRAMEBUFFER, look.frame);
        gl.readPixels(0, 0, 768, 512, gl.RGBA, gl.UNSIGNED_BYTE, pix);
        gl.deleteFramebuffer(look.frame);
        gl.deleteFramebuffer(seed.frame);
        gl.deleteTexture(look.map);
        maps.seed = seed.map;
        setMap('seedmap', maps.seed);
        const ctx = stage.getBoard(768, 512);
        ctx.putImageData(new ImageData(pix, 768, 512), 0, 0);
        return ctx.canvas;
    }

    /* Hand all sparks and feathers over to the graphics */
    function setSparks(count, map) {
        const corner = [sets.quad, 0, 0, [['corner', 2, gl.FLOAT, false, 0]]];
        const data = getBuffer(stage.getSparkData(count, map, bird, view.wide, view.high));
        setPoints('spark', [corner, [data, 32, 1, [['from', 4, gl.FLOAT, false, 0], ['unto', 2, gl.FLOAT, false, 16], ['ink', 4, gl.UNSIGNED_BYTE, true, 24],
            ['tone', 4, gl.UNSIGNED_BYTE, true, 28]]]]).count = count;
        const many = Math.round(Math.max(1600, Math.min(7000, count / 14)));
        setPoints('flake', [corner, [getBuffer(stage.getFeatherData(many, bird)), 16, 1, [['feather', 4, gl.FLOAT, false, 0]]]]).count = many;
    }

    /* Draw the soft noise that fire, smoke and clouds are made of, once for the whole show */
    function setNoise() {
        const deep = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
        const kind = deep ? {inner: gl.RGBA16F, type: gl.HALF_FLOAT} : {inner: gl.RGBA8, type: gl.UNSIGNED_BYTE};
        maps.noise = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, kind.inner, 512, 512, 0, gl.RGBA, kind.type, null), true, true);
        const frame = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, maps.noise, 0);
        gl.viewport(0, 0, 512, 512);
        gl.disable(gl.BLEND);
        gl.useProgram(progs.noise.prog);
        gl.bindVertexArray(sets.flat.vao);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.deleteFramebuffer(frame);
        setMap('noisemap', maps.noise);
    }

    /* Draw one of the sixteen tiles of the feathers round the eye of the owl, all of them once for the whole show */
    function setPlume(side, tile) {
        if (!tile) {
            if (maps.plume) gl.deleteTexture(maps.plume);
            maps.plume = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, side, side, 0, gl.RGBA, gl.UNSIGNED_BYTE, null), 'mips');
        }
        const step = side / 4;
        const frame = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, maps.plume, 0);
        gl.viewport(0, 0, side, side);
        gl.disable(gl.BLEND);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(tile % 4 * step, (tile / 4 | 0) * step, step, step);
        setMap('picmap', maps['hero-security']);
        gl.useProgram(progs.plume.prog);
        setValues(progs.plume, {side});
        gl.bindVertexArray(sets.flat.vao);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.disable(gl.SCISSOR_TEST);
        gl.deleteFramebuffer(frame);
        if (tile < 15) return;
        setMap('plumemap', maps.plume);
        gl.generateMipmap(gl.TEXTURE_2D);
    }

    /* Write the phrases of the show for the shape of the screen, and what is engraved round the lens in the eye of the owl */
    function setWords(text, font, split) {
        words.forEach((one) => gl.deleteTexture(one.map));
        if (maps.rim) gl.deleteTexture(maps.rim);
        const pair = (one, two) => (one + ' \u00b7 ' + two).toUpperCase();
        const list = ['SLAED CMS 8.0 PHOENIX', pair(text.safe, text.speed), 'f/8  \u00b7  2005 \u2013 2027', pair(text.simple, text.build)];
        maps.rim = getImageMap(stage.getRimInk(list, font), 'ink');
        setMap('rimmap', maps.rim);
        words = new Map();
        for (const [key, phrase] of Object.entries({...text, name: 'SLAED CMS 8'})) {
            const ink = stage.getWordInk(key === 'high' ? phrase.toUpperCase() : phrase, font, split && !['name', 'release'].includes(key));
            words.set(key, {map: getImageMap(ink.board, 'ink'), wide: ink.wide, high: ink.high});
        }
    }

    /* Set the size of all surfaces, a scale above one lifts the cap of the density */
    function setSize(scale = size ? size.scale : 1) {
        const ratio = Math.min(window.devicePixelRatio || 1, scale > 1 ? scale : view.wide > 900 ? 1.25 : 1.5) * Math.min(1, scale);
        const [wide, high] = [Math.max(2, Math.round(view.wide * ratio)), Math.max(2, Math.round(view.high * ratio))];
        canvas.width = wide;
        canvas.height = high;
        if (scale > 1 && wide > 2600) for (let i = 0; i < 16; i++) setPlume(6144, i);
        const deep = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
        const kind = deep ? {inner: gl.RGBA16F, type: gl.HALF_FLOAT} : {inner: gl.RGBA8, type: gl.UNSIGNED_BYTE};
        if (size) {
            for (const one of [size.scene, size.night, ...size.close, ...size.far]) {
                gl.deleteTexture(one.map);
                gl.deleteFramebuffer(one.frame);
            }
        }
        const getPart = (by) => getSurface(Math.ceil(wide / by), Math.ceil(high / by), kind);
        size = {wide, high, scale, scene: getPart(1), night: getPart(2.5), close: [getPart(4), getPart(4)], far: [getPart(12), getPart(12), getPart(12)]};
    }

    /* Learn the window: its size, its middle and the unit all scenes are measured in */
    function setView(wide, high) {
        const tall = wide / high < 0.85;
        view = {wide, high, tall, unit: Math.min(high, wide * (tall ? 1.15 : 0.6)), mid: [wide / 2, high * 0.46], click: view?.click || [wide / 2, high / 2],
            logo: 8832.5 / 2736.17};
    }

    /* Load and build everything in small steps while the page stays quick */
    async function setReady(setup) {
        canvas = setup.canvas;
        calm = Boolean(setup.calm);
        gl = canvas.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance',
            preserveDrawingBuffer: Boolean(setup.keep)});
        if (!gl) throw new Error('This browser cannot draw the show');
        const pics = Promise.all([
            getPicture('show/images/bird.webp', true), getPicture('show/images/land.png'),
            ...['mark-gradient', 'mark-duotone', 'wordmark-outline'].map((name) => getDrawing('logos/slaed-logo-' + name + '-blue.svg')),
            ...['idea-', 'hero-'].flatMap((kind) => ideas.map((name) => getPicture('show/images/' + kind + name + '.webp'))),
            ...shots.map((name) => getPicture('show/images/shot-' + name + '.webp'))
        ]);
        await Promise.allSettled([setPrograms(), pics]).then((list) => list.forEach((one) => { if (one.reason) throw one.reason; }));
        const [sheet, land, day, dark, brand, ...rest] = await pics;
        setShapes();
        setNoise();
        await getBreak();
        maps.bird = getImageMap(sheet, 'sheet');
        sheet.close();
        await getBreak();
        const whole = getRest();
        bird = stage.getBirdSpots(whole);
        await getBreak();
        line = stage.getBirdLine(whole);
        maps.order = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, line.wide, line.high, 0, gl.RED, gl.UNSIGNED_BYTE, line.order), true);
        await getBreak();
        maps.signs = [];
        for (const mark of [day, dark]) {
            const field = stage.getMarkField(mark, 384);
            maps.signs.push({
                field: getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, 384, 384, 0, gl.RED, gl.FLOAT, field), true),
                paint: getImageMap(getSign(mark, 768).canvas, 'clear'), shape: mark.naturalWidth / mark.naturalHeight, pale: Number(mark === day)
            });
            await getBreak();
        }
        const logo = getSign(brand, 2048);
        maps.logo = getImageMap(logo.canvas, 'clear');
        await getBreak();
        for (const [i, image] of rest.entries()) {
            maps[i < 4 ? ideas[i] : i < 8 ? 'hero-' + ideas[i - 4] : 'shot' + (i - 8)] = getImageMap(image, i > 3 && i < 8 ? 'clear' : 'plain', i > 7);
            image.close();
            await getBreak();
        }
        const side = screen.width * (window.devicePixelRatio || 1) > 1200 ? 2048 : 1024;
        for (let i = 0; i < 16; i++) {
            setPlume(side, i);
            await getBreak();
        }
        const code = stage.getCodeInk(side);
        maps.code = getImageMap(code.canvas, 'clear', true);
        const digits = stage.getDigitInk(setup.font);
        await getBreak();
        const globe = stage.getBoard(land.width, land.height);
        globe.drawImage(land, 0, 0);
        const clear = digits.getImageData(0, 0, 2560, 384);
        const data = await stage.getSeatData({digits, code, line, land: globe, logo: getSign(brand, 1024)}, getBreak);
        maps.seat = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16UI, 1024, 272, 0, gl.RG_INTEGER, gl.UNSIGNED_SHORT, data), false);
        for (let i = 0; i < clear.data.length; i += 4) clear.data[i] = clear.data[i + 3];
        maps.digit = getMap(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, clear), 'mips');
        land.close();
        await getBreak();
        await setTrial(setup);
    }

    /* Draw one small frame of every scene so that the first real one does not stumble */
    async function setTrial(setup) {
        setView(320, 180);
        setWords(setup.words, setup.font, false);
        setSize(1);
        await getBreak();
        setPlan({map: {data: new Uint8ClampedArray(4), wide: 1, high: 1, by: 400, inks: []}, click: [160, 90], goal: null, count: 64});
        for (const time of trial) {
            setFrame(time);
            await getBreak();
        }
        plan = null;
    }

    /* Read what the fire will eat, and where it begins */
    function setPlan(data) {
        if (gl.isContextLost()) throw new Error('The graphics of the show are gone');
        const high = 0.46 * view.unit;
        const [wide, tall] = [high * 0.42 + 10, high * 0.54 + 10];
        view.click = [Math.max(wide, Math.min(view.wide - wide, data.click[0])), Math.max(tall, Math.min(view.high - tall, data.click[1]))];
        const far = [[0, 0], [view.wide, 0], [0, view.high], [view.wide, view.high]].map(([x, y]) => Math.hypot(x - view.click[0], y - view.click[1]));
        const sign = maps.signs[stage.isLight(data.map, view.click, high) ? 0 : 1];
        plan = {rows: stage.rows, line: line.path, reach: Math.max(...far), field: high * 2.2, home: data.click, sign};
        setSparks(data.count, data.map);
        setGoal(data.goal);
    }

    /* Learn where the button for the last ember stands, without one it goes back to where it lay */
    function setGoal(goal) {
        plan.goal = goal || plan.home;
    }

    /* Draw a whole-screen scene */
    function setFlat(name, now, data) {
        setProgram(name, now, data);
        gl.bindVertexArray(sets.flat.vao);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    /* Draw the plates of the bird or their outlines */
    function setBird(now) {
        const data = now.bird;
        if (!data || data.show <= 0 || data.gone >= 1 && !data.drawn) return;
        setMap('birdmap', maps.bird);
        setMap('ordermap', maps.order);
        setProgram('bird', now, {...data, fine: wings.fine});
        gl.bindVertexArray(sets.bird.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, sets.bird.count, gl.UNSIGNED_INT, 0, wings.plates.length);
    }

    /* Draw a crowd of sparks as small shining strokes */
    function setCrowd(name, now, data, crowd) {
        setProgram(name, now, data);
        gl.bindVertexArray(sets[crowd].vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.round(sets[crowd].count * Math.min(1, size.scale + 0.15)));
    }

    /* Draw a sign of the brand: alpha above one tells the last pass to leave its colours alone */
    function setBrand(now, map, data) {
        setMap('inkmap', map);
        gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
        setFlat('text', now, {...data, shade: 0, own: 1, wipe: 0, faint: 0});
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }

    /* Draw one phrase, no wider than the screen, in full light or fainter */
    function setPhrase(now, one, faint = 0) {
        const ink = words.get(one.key);
        if (!ink) return;
        const step = one.span ? one.span * view.wide / ink.wide : Math.min(one.size * view.unit, view.wide * 0.95 / ink.wide);
        setMap('inkmap', ink.map);
        const half = ink.wide * step / 2;
        const from = one.mate ? view.wide * (0.5 - one.loud / 2 + 0.3 * one.loud / words.get(one.mate).wide) - 0.3 * step + half : one.at * view.wide;
        setFlat('text', now, {frame: [from, one.down * view.high, half, ink.high * step / 2], show: one.show, gone: one.gone, shade: one.shade,
            glow: 0.55, sweep: one.sweep, own: 0, wipe: one.wipe, faint});
    }

    /* Let the words behind the bird shine through its feathers, so that every letter can be read */
    function setShine(now) {
        gl.blendEquation(gl.MAX);
        now.words.forEach((one) => one.back && one.back < 1 && setPhrase(now, one, one.back));
        gl.blendEquation(gl.FUNC_ADD);
    }

    /* Draw the bird, the Earth with its burning trail and the order in which they cover each other */
    function setSky(now) {
        const {globe, bird: data} = now;
        if (!globe) { setBird(now); return; }
        const part = {ball: [...globe.ball, 0], orbit: globe.orbit, trail: globe.trail, show: globe.show};
        if (data && data.rear) setBird(now);
        setFlat('globe', now, {...part, side: -1});
        setFlat('globe', now, {...part, side: 1});
        if (data && !data.rear) setBird(now);
    }

    /* Draw the scenes with depth: code, pictures, windows and the sign between them */
    function setRooms(now) {
        const room = {middle: view.mid};
        if (now.code) {
            setMap('inkmap', maps.code);
            setFlat('code', now, {...room, eye: 1.6, ends: stage.ends, screen: [size.wide, size.high], ...now.code});
        }
        for (const one of now.pictures) {
            setMap('picmap', maps[one.name]);
            setMap('heromap', maps['hero-' + one.name]);
            setFlat('picture', now, {...one, screen: [size.wide, size.high]});
        }
        if (now.sign) {
            const [high, {paint, shape}] = [now.sign.size * view.unit, maps.signs[1]];
            setBrand(now, paint, {...now.sign, frame: [view.wide / 2, view.high / 2, high * shape, high], glow: 0.5});
        }
        for (const one of now.panes) {
            setMap('picmap', maps['shot' + one.pic]);
            setFlat('pane', now, {...room, eye: 1.9, ...one});
        }
    }

    /* Spread the light of the brightest places over the frame */
    function setBloom() {
        const setBlur = (from, unto, left, top, cut) => {
            gl.bindFramebuffer(gl.FRAMEBUFFER, unto.frame);
            gl.viewport(0, 0, unto.wide, unto.high);
            setMap('scene', from.map);
            setValues(progs.blur, {stride: [left / unto.wide, top / unto.high], cut});
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        gl.useProgram(progs.blur.prog);
        gl.bindVertexArray(sets.flat.vao);
        setBlur(size.scene, size.close[0], 1.2, 0, 0.42);
        setBlur(size.close[0], size.close[1], 0, 1.2, 0);
        setBlur(size.close[1], size.far[0], 1.5, 0, 0);
        setBlur(size.far[0], size.far[1], 0, 1.5, 0);
        setBlur(size.far[0], size.far[2], 5.5, 0, 0.30);
    }

    /* Draw the frame of one second, with a hole for the page when the visitor leaves early */
    function setFrame(time, hole = 0) {
        look = look.map((num, i) => num + (hand[i] - num) * 0.06);
        look.used = hand.used;
        const now = getState(time, view, plan, look);
        const shared = {clock: time, tide: now.tide, cold: now.cold, beat: now.beat, pulse: now.pulse, light: now.light, unit: view.unit, view: [view.wide, view.high],
            heart: now.heart, click: view.click, reach: plan.reach, field: plan.field, shape: plan.sign.shape};
        now.shared = shared;
        gl.disable(gl.BLEND);
        gl.bindFramebuffer(gl.FRAMEBUFFER, size.night.frame);
        gl.viewport(0, 0, size.night.wide, size.night.high);
        setFlat('night', now, now.night);
        gl.bindFramebuffer(gl.FRAMEBUFFER, size.scene.frame);
        gl.viewport(0, 0, size.wide, size.high);
        setMap('nightmap', size.night.map);
        setMap('markmap', plan.sign.field);
        setMap('seatmap', maps.seat);
        setMap('logomap', maps.logo);
        if (now.burn) {
            setMap('inkmap', plan.sign.paint);
            setFlat('burn', now, {...now.burn, blast: now.blast, pale: plan.sign.pale});
        } else if (now.bare) gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]);
        else setFlat('stage', now, {ember: now.ember, blast: now.blast});
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        setRooms(now);
        if (time > 6.4 && now.year.gone < 1) {
            setMap('inkmap', maps.digit);
            setFlat('year', now, now.year);
        }
        now.words.forEach((one) => one.back && setPhrase(now, one));
        if (now.ash && now.cold) setCrowd('ash', now, {...now.year, ...now.ash}, 'spark');
        setSky(now);
        setShine(now);
        if (now.logo) setBrand(now, maps.logo, {...now.logo, glow: 0.5});
        now.words.forEach((one) => one.back || setPhrase(now, one));
        if (now.ash && !now.cold) setCrowd('ash', now, {...now.year, ...now.ash}, 'spark');
        if (now.swarm) setCrowd('swarm', now, {...now.bird, ...now.swarm, digits: now.year.digits, plate: now.year.plate}, 'spark');
        if (now.dust) setCrowd('dust', now, {...now.bird, ...now.dust, frame: now.frame}, 'spark');
        if (now.flake) setCrowd('flake', now, {rush: [0, 0], ...now.bird, ...now.flake}, 'flake');
        gl.disable(gl.BLEND);
        setBloom();
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, size.wide, size.high);
        setMap('scene', size.scene.map);
        setMap('close', size.close[1].map);
        setMap('wide', size.far[1].map);
        setMap('streak', size.far[2].map);
        const tail = new Float32Array(36);
        for (let i = 0; i < 12; i++) tail.set(getWay(time - i * 0.026, view, plan), i * 3);
        setFlat('last', now, {bloom: now.bloom, split: calm ? 0 : now.split, punch: calm ? 0 : now.punch, jolt: calm ? [0, 0] : now.jolt, flare: now.flare, hole,
            fade: now.fade, tail, ring: now.ring});
        return now;
    }

    /* Take less work in hand when the machine does not keep up */
    function setPace(gap) {
        slow = gap > 0.0215 ? slow + 1 : Math.max(0, slow - 0.25);
        if (slow < 24 || size.scale < 0.5) return;
        setSize(size.scale * 0.78);
        slow = 0;
    }

    /* Follow the pointer or the finger of the visitor */
    function setHand(left, top) {
        hand = [(left / view.wide - 0.5) * 2, (top / view.high - 0.5) * 2];
        hand.used = true;
    }

    /* Give the memory of the graphics back */
    function setRelease() {
        if (!gl) return;
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        gl = null;
        size = null;
        plan = null;
        [progs, maps, sets] = [{}, {}, {}];
        words = new Map();
    }

    window.PhoenixEngine = Object.freeze({
        setReady, setView, setSize, setWords, setPlan, setGoal, setFrame, setPace, setHand, setRelease, getView: () => view,
        getInfo: () => ({count: sets.spark?.count, scale: size?.scale, wide: size?.wide, high: size?.high})
    });
})();
