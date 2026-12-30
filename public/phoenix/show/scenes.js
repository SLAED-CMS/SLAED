(function () {
    'use strict';
    const beats = window.PhoenixTimeline.beats;
    const film = Object.freeze({
        flee: 3.2, spread: 3.67, shock: 7.355, bare: 10.5, born: 11.047, code: 14.721, spark: 18.86, ease: 22.21, build: 25.983, guard: 27.835, sign: 29.3,
        speed: 31.475, panes: 33.315, whirl: 36.989, hush: 42.4, drop: 44.321, whole: 46.155, rise: 52.1, name: 59.95, globe: 61.2, logo: 66.3, wake: 69.9, burst: 71.866,
        back: 72.5, stroke: 75.018, clear: 79.093, land: 80.898, end: 83.1
    });
    const first = beats.indexOf(film.drop);
    const years = [2005, 2007, 2010, 2013, 2017, 2021, 2024, 2026, 2027];
    const count = beats.indexOf(film.shock);
    const tides = [9.9, 8.9, 7.8, 6.7, 5.5, 4.3, 3.2, 2.3, 1.92, 0.35, 0];
    const core = [935.4, 579.5];
    const hub = [810, 500];
    const owl = [0.4255, 0.181];
    const none = [0, 0, 0, 0];

    /* Hold a number between two others */
    function getClamp(num, low = 0, top = 1) {
        return Math.max(low, Math.min(top, num));
    }

    /* Move from nought to one between two moments, softly at both ends */
    function getEase(from, unto, time) {
        const part = getClamp((time - from) / (unto - from));
        return part * part * (3 - 2 * part);
    }

    /* Blend two numbers */
    function getMix(from, unto, part) {
        return from + (unto - from) * part;
    }

    /* Rise at one pair of moments and fall at another */
    function getSpan(time, rise, full, leave, gone) {
        return getEase(rise, full, time) * (1 - getEase(leave, gone, time));
    }

    /* Follow a row of moments and values with soft turns */
    function getTrack(time, list) {
        for (let i = 1; i < list.length; i++) {
            if (time < list[i][0]) return getMix(list[i - 1][1], list[i][1], getEase(list[i - 1][0], list[i][0], time));
        }
        return list[list.length - 1][1];
    }

    /* Count the beats of the music from the drop, with the part of the current one */
    function getBeat(time) {
        let low = 0;
        let top = beats.length - 2;
        while (low < top) {
            const mid = Math.ceil((low + top) / 2);
            if (beats[mid] <= time) low = mid;
            else top = mid - 1;
        }
        return low - first + getClamp((time - beats[low]) / (beats[low + 1] - beats[low]), 0, 1.5);
    }

    /* Place a flat thing in the room: where it stands, how it is turned and how big it is */
    function getRoom(spot, turn, size) {
        const [sx, sy, sz] = turn.map(Math.sin);
        const [cx, cy, cz] = turn.map(Math.cos);
        const one = [cy, 0, sy];
        const two = [sx * sy, cx, -sx * cy];
        const low = [-cx * sy, sx, cx * cy];
        const top = one.map((num, i) => cz * num - sz * two[i]);
        const mid = one.map((num, i) => sz * num + cz * two[i]);
        const room = new Float32Array(16);
        for (let i = 0; i < 3; i++) room.set([top[i] * size[i], mid[i] * size[i], low[i] * size[i], 0], i * 4);
        room.set([spot[0], spot[1], spot[2], 1], 12);
        return room;
    }

    /* Tell which year stands on the screen */
    function getYear(time) {
        if (time < film.shock) return years[0];
        const beat = getBeat(time) + first - count;
        const step = getClamp(Math.floor(beat), 0, years.length - 1);
        return Math.floor(getMix(years[step], years[Math.min(step + 1, years.length - 1)], getClamp(beat - step)) + 0.001);
    }

    /* Tell the time of the fire: it goes with the show at first and runs home at the end, pushed by every beat */
    function getTide(time) {
        if (time < film.stroke) return time;
        const step = getBeat(time) - getBeat(film.stroke);
        const from = Math.min(Math.floor(step + 0.0001), tides.length - 2);
        const part = getClamp(step - from);
        return getMix(tides[from], tides[from + 1], part + 0.7 * part * (1 - part));
    }

    /* Tell how far the fire has come, as a part of the way to the farthest corner */
    function getFront(tide) {
        if (tide < film.spread) return 0.02 * getClamp((tide - film.flee) / 0.47);
        if (tide < 7.36) return 0.02 + 0.40 * ((tide - film.spread) / 3.69) ** (1 / 0.62);
        return 0.42 + 0.58 * ((tide - 7.36) / 2.3) ** (1 / 0.85);
    }

    /* Describe the fire that eats the page from the click, and gives it back the same way at the end */
    function getFire(time, tide) {
        const home = time > film.stroke;
        if (!home && time > 10.65 || time > film.clear + 0.5) return null;
        return {
            front: getFront(tide), art: home ? getEase(77.45, 78.0, time) : 1 - getEase(3.35, 4.3, time),
            dusk: home ? getTrack(time, [[75.0, 0.82], [76.1, 0.58], [77.3, 0.28], [78.6, 0.08], [79.1, 0]]) : 0.60 * getEase(0, 1.7, time) + 0.12 * getEase(3.4, 7, time),
            grow: getTrack(tide, [[0, 0.42], [0.25, 0.60], [1.45, 0.70], [1.95, 1]]) * (home ? 1 - getEase(film.clear - 0.05, film.clear + 0.4, time) : 1)
        };
    }

    /* Tell the digits of the year, those it had before and how long ago it changed */
    function getYearState(time, view) {
        const year = getYear(time);
        let from = Math.max(0, time - 0.9);
        let unto = time;
        if (getYear(from) === year) unto = from;
        for (let i = 0; i < 12 && unto > from; i++) {
            const mid = (from + unto) / 2;
            if (getYear(mid) === year) unto = mid;
            else from = mid;
        }
        const digits = [...String(year)].map(Number);
        const olds = [...String(getYear(unto - 0.004))].map(Number);
        const since = time - unto;
        const wide = Math.min(view.unit * 0.235, view.wide * 0.225);
        const slam = time > film.born ? Math.exp(-(time - film.born) * 5.5) : 0;
        const size = wide * (0.84 + 0.05 * getEase(film.shock, film.born, time) + 0.20 * getEase(film.born - 0.06, film.born + 0.05, time) + 0.16 * slam);
        const spot = getEase(3.8, film.shock, time);
        const beat = Math.exp(-Math.max(0, time - film.shock) * 5) * (time > film.shock ? 1 : 0);
        return {
            digits, olds, tick: getClamp(since / 0.10), slam: beat + slam * 0.7,
            plate: [getMix(view.click[0], view.mid[0], spot), getMix(view.click[1], view.mid[1], spot), size, size * 1.5],
            warmth: digits.map((num, i) => num === olds[i] ? slam * 0.6 : Math.exp(-since * 10) * 0.85 + slam * 0.6),
            show: getEase(6.5, 7.25, time), full: getEase(6.7, 7.4, time), gone: getEase(14.35, 14.95, time),
            shade: getEase(film.born - 0.05, film.born + 0.35, time), leave: time < 14.25 ? 0 : 1
        };
    }

    /* Tell how far the flight has risen, in heights of the stage */
    function getClimb(time) {
        const past = getClamp(time - film.rise, 0, 9.4);
        const calm = Math.max(0, past - 6.6);
        const way = past < 2.4 ? 0.42 * past * past : 2.4192 + 2.016 * (past - 2.4);
        return way - 0.36 * calm * calm;
    }

    /* Move the embers of the air with the scene: up, past the runner, towards the eye or down */
    function getAir(time) {
        const run = Math.max(0, time - film.speed);
        const pass = Math.min(run, film.panes - film.speed);
        const push = getClamp(time - film.panes, 0, 4);
        return [-(time * 0.012 + pass * 0.62), getClimb(time) * 0.42 - Math.min(time, film.drop) * 0.030, -(push * 0.10 + getClamp(time - film.whole, 0, 6) * 0.03), 0];
    }

    /* Describe the plane of code: it runs away while it is written, then the eye dives along it */
    function getCodeRoom(time, view, rows) {
        const wide = view.tall ? 1.45 : Math.min(1.95, view.wide / view.unit * 1.02);
        const side = Math.max(0, wide - view.wide / view.unit * 1.02) / 2;
        const line = getClamp((time - film.code) / 0.115 / rows, 0, 1.02);
        const dive = Math.max(0, time - 16.75);
        const tilt = -0.98 - 0.16 * getEase(16.6, 18.6, time);
        const back = (0.06 - line + dive * dive * 0.42) * wide * 1.35;
        const down = 0.21 + Math.cos(tilt) * back - 0.05 * getEase(16.7, 18.4, time);
        return getRoom([side, down, Math.sin(tilt) * back], [tilt, 0, 0.02 * Math.sin(time * 0.7)], [wide, wide * 1.35, 1]);
    }

    /* Turn the disc of sparks from its edge to its face while it falls into the ember */
    function getWhirlRoom(time) {
        return getRoom([0, 0, 0.12 - 0.12 * getEase(38, 42, time)],
            [getTrack(time, [[36.9, 0.34], [39.0, 0.66], [42.3, 1.34]]), 0, getTrack(time, [[36.9, -0.30], [42.3, 0.08]])], [1, 1, 1]);
    }

    /* Tell where the Earth stands and how it is turned */
    function getGlobeState(time, view) {
        const part = getEase(film.globe, 62.8, time);
        const full = view.tall ? 0.36 : 0.30;
        const size = Math.exp(getMix(Math.log(2.3), Math.log(full), part)) * view.unit;
        const rim = getMix(view.high + view.unit * (0.10 - (view.tall ? 0.26 : 0.235) * getEase(58.3, 60.6, time)), view.mid[1] - full * view.unit, part);
        const spin = getTrack(time, [[58, 0.55], [63.4, -0.62], [66.8, -1.75]]);
        const spot = [view.mid[0], rim + size, size];
        const room = getRoom([(spot[0] - view.mid[0]) / view.unit, (spot[1] - view.mid[1]) / view.unit, 0], [-0.42, spin, 0],
            [size / view.unit, size / view.unit, size / view.unit]);
        const lon = 0.60;
        const lat = 0.90;
        const way = [Math.cos(lat) * Math.sin(lon), -Math.sin(lat), -Math.cos(lat) * Math.cos(lon)];
        const home = new Float32Array(16);
        const turn = getRoom([0, 0, 0], [-0.42, spin, 0], [1, 1, 1]);
        for (let i = 0; i < 3; i++) home[8 + i] = -(turn[i] * way[0] + turn[4 + i] * way[1] + turn[8 + i] * way[2]);
        return {
            ball: spot, rest: [...view.mid, full * view.unit], room, home, show: getSpan(time, 58.1, 58.9, 66.25, 66.8),
            orbit: [0.30, getOrbit(time), view.tall ? 1.26 : 1.52, -0.30], trail: getClamp(getOrbit(time) - getOrbit(62.75), 0, 5.4) * (1 - getEase(66.0, 66.7, time)),
            wave: Math.max(0, time - 63.3) * 1.25
        };
    }

    /* Tell the angle of the bird on its way round the Earth */
    function getOrbit(time) {
        return 2.75 + Math.max(0, time - 62.2) * 2.55;
    }

    /* Tell the place of the logo made of sparks */
    function getLogoState(time, view) {
        const wide = Math.min(1.22 * view.unit, view.wide * 0.86) * (1 + 0.035 * getEase(film.logo, film.burst, time));
        const spot = [view.mid[0], view.mid[1] - view.unit * 0.055];
        return {frame: [spot[0], spot[1], wide / 2, wide / 2 / view.logo], room: getRoom([0, -0.055, 0], [0, 0, 0], [wide / view.unit, wide / view.logo / view.unit, 1])};
    }

    /* Describe the bird: its place, the strength of its wings, how it was made and how it leaves */
    function getBirdState(time, view, plan, look) {
        const line = time < 30;
        if (time < 18.4 || time > 22.5 && time < film.drop || time > 66.75 && time < film.burst || time > 78) return time > 78.9 ? getGuestState(time, view, plan) : null;
        const whole = Math.min(view.high * (view.tall ? 0.62 : 0.80), view.wide * (view.tall ? 1.16 : 0.90) / 1.5) / 1024;
        const again = time > film.burst;
        const beat = getBeat(time) + (again ? 1 : 0);
        const since = time - (again ? film.burst : film.drop);
        const born = again ? 73.0 : film.whole;
        if (line) {
            const lift = getEase(21.35, 22.5, time);
            return {
                box: [view.wide / 2 - hub[0] * whole * (1 + lift * 0.5), view.high * (0.455 - 0.34 * lift) - hub[1] * whole * (1 + lift * 0.5), whole * (1 + lift * 0.5), 0],
                amp: getEase(20.9, 21.5, time) * 0.95, fold: 0, near: 0, yaw: 0, show: 1, gone: 0, blaze: 0, look, beat,
                drawn: Math.max(0.0001, (time - film.spark) / 2.5 / 1.06), wane: getEase(21.75, 22.4, time)
            };
        }
        const giant = Math.exp(-(((time - film.stroke - 0.22) / 0.42) ** 2)) + Math.exp(-(((time - film.rise - 0.35) / 0.5) ** 2)) * 0.9;
        const fold = (getSpan(time, film.stroke - 0.62, film.stroke - 0.08, film.stroke - 0.02, film.stroke + 0.30)
            + getSpan(time, film.rise - 0.6, film.rise - 0.06, film.rise, film.rise + 0.32)) * 0.62 - 1.5 * getEase(77.0, 77.7, time);
        const fly = getSpan(time, film.rise, 54.0, 58.8, 60.1);
        const away = getEase(61.25, 62.55, time);
        const amp = getEase(0.35, born - (again ? film.burst : film.drop) + 0.3, since) * (0.62 + 0.24 * getEase(film.whole, 50, time) + 0.55 * giant + 0.16 * fly);
        const near = 420 * getSpan(time, film.stroke - 0.05, film.stroke + 0.30, film.stroke + 0.5, film.stroke + 1.3);
        const shake = since > 0 ? Math.exp(-since * 4.2) * 0.012 * view.unit : 0;
        const push = 1 + (again ? 0.04 : 0.05 * getEase(film.whole, film.rise, time)) - 0.24 * fly;
        const hand = look.used ? 1 : 0;
        const auto = [Math.sin((time - film.rise) * 0.95) * (0.13 - 0.09 * hand), Math.sin((time - film.rise) * 1.7 + 0.6) * 0.045];
        const slide = [(auto[0] * view.wide + look[0] * 0.17 * view.wide) * fly, (auto[1] * view.high + look[1] * 0.10 * view.high - 0.02 * view.high) * fly];
        const roll = (Math.cos((time - film.rise) * 0.95) * 0.16 * (1 - 0.6 * hand) + look[0] * 0.16) * fly;
        const tell = view.tall || again ? 0 : getEase(58.9, 60.0, time);
        const duck = getSpan(time, 50.3, 51.2, 52.2, 53.2);
        const close = getSpan(time, 47.9, 48.8, 49.6, 50.5);
        const pass = getSpan(time, 55.2, 56.4, 56.7, 58.0);
        let size = whole * push * (1 - 0.18 * tell - (view.tall ? 0.10 : 0.22) * duck) * (1 + 0.85 * close + 0.80 * pass);
        let spot = [
            view.wide / 2 + Math.sin(since * 61) * shake - look[0] * 10 + slide[0],
            view.high * ((view.tall ? 0.44 : 0.445) - 0.085 * tell - (view.tall ? 0.05 : 0.082) * duck + 0.03 * pass) + Math.cos(since * 53) * shake - look[1] * 7 + slide[1]
        ];
        spot = spot.map((num, i) => getMix(num, i ? view.high * 0.46 + 80 * size : view.mid[0] - 115 * size, close));
        let turn = roll;
        let rear = false;
        if (away > 0 && !again) {
            const globe = getGlobeState(time, view);
            const angle = globe.orbit[1];
            const [flat, high] = [Math.cos(angle) * globe.orbit[2], Math.sin(angle) * globe.orbit[2] * globe.orbit[0]];
            const lean = [Math.cos(globe.orbit[3]), Math.sin(globe.orbit[3])];
            const goal = [globe.rest[0] + (lean[0] * flat - lean[1] * high) * globe.rest[2], globe.rest[1] + (lean[1] * flat + lean[0] * high) * globe.rest[2]];
            const home = getEase(66.05, 66.5, time);
            const small = view.unit * 0.00023 * (1 + 0.28 * Math.sin(angle));
            size = Math.exp(getMix(Math.log(size), Math.log(small), away)) * (1 + home * 1.2);
            spot = spot.map((num, i) => getMix(getMix(num, goal[i], away), view.mid[i] - (i ? view.unit * 0.05 : 0), home));
            turn = getMix(roll, -Math.sin(angle) * 0.34, away);
            rear = away > 0.98 && Math.sin(angle) < 0 && home < 0.1;
        }
        if (again) {
            const back = getEase(film.stroke + 0.7, 77.65, time);
            size = getMix(size, view.unit * 0.00030, back);
            spot = spot.map((num, i) => getMix(num, view.click[i] - (i ? view.unit * 0.03 : 0), back));
            turn = Math.sin(back * Math.PI) * 0.22;
        }
        return {
            box: [spot[0] - hub[0] * size, spot[1] - hub[1] * size, size, turn], amp, fold, near, beat, look, rear, drawn: 0, wane: 0,
            yaw: (look[0] * 0.42 + Math.cos((time - film.rise) * 0.95) * 0.30 * (1 - hand * 0.6)) * fly + 0.34 * Math.sin((time - 47.9) * 1.21) * close,
            show: again ? getClamp((time - film.burst - 0.45) / 1.15) : getClamp((time - film.drop - 0.70) / 1.55),
            gone: again ? getEase(77.45, 77.95, time) : getEase(66.35, 66.7, time),
            blaze: getTrack(time, [[film.whole, 0], [50.4, 0.15], [51.9, 0.95], [58, 0.8], [60.5, 0.35], [62, 0.8], [66, 0.9], [71.8, 0.9], [73.6, 0.5], [79, 0.35]])
        };
    }

    /* Lead the ember of the visitor on: onto the button, into the ice, into the eye, past the runner and home at the end */
    function getWay(time, view, plan) {
        if (time < 33.6) return time < 22.4 ? [0, 0, 0] : getLead(time, view);
        const from = film.clear - 0.1;
        const part = getEase(from, film.land, time);
        const lift = Math.sin(part * Math.PI) * view.high * 0.16;
        const show = getEase(from, from + 0.2, time) * (1 - 0.86 * getSpan(time, film.clear + 0.1, film.clear + 0.4, film.land - 0.4, film.land - 0.05))
            * (1 - getEase(film.land + 0.02, film.land + 0.34, time)) * (0.8 + 0.2 * Math.sin(time * 23));
        return [getMix(view.click[0], plan.goal[0], part) + Math.sin(part * 9) * 26 * (1 - part), getMix(view.click[1], plan.goal[1], part) - lift, show];
    }

    /* Tell where the ember is among the pictures of the four principles, it is the cause of what happens there */
    function getLead(time, view) {
        const crops = [getCrops(time, view, true)[0], ...getCrops(time, view, false).slice(1)];
        const [knob, ice, eye] = [[0.529, 0.606], [0.43, 0.45], owl].map((spot, i) => getSpot(view, crops[i], spot));
        const legs = [
            [22.45, 24.76, [-0.05 * view.wide, view.high * 0.34], knob, 0.24], [26.0, 27.4, knob, ice, -0.17], [27.95, 29.3, ice, eye, -0.12],
            [31.36, 31.98, eye, [1.15 * view.wide, view.high * 0.36], 0.03], [32.82, film.panes, [1.1 * view.wide, view.high * 0.16], view.mid, 0.12]
        ];
        const [from, unto, start, goal, wide] = legs[Math.max(1, legs.filter((leg) => time >= leg[0]).length) - 1];
        const part = getEase(from, unto, time);
        const swing = Math.sin(part * Math.PI) * wide * view.unit;
        const show = getSpan(time, 22.5, 22.9, 29.22, 29.4) + getSpan(time, 31.36, 31.44, 31.95, 31.99) + getSpan(time, 32.84, 32.94, film.panes, film.panes + 0.06);
        const throb = 0.85 + 0.15 * Math.sin(time * 23);
        return [getMix(start[0], goal[0], part) + swing * Math.sin(part * 8), getMix(start[1], goal[1], part) + swing * Math.cos(part * 8), show * throb];
    }

    /* Tell where a ring runs out and since when: under the first window, and round the button at the end */
    function getRing(time, view, plan) {
        const [from, spot] = time > film.land ? [film.land, plan.goal] : [film.panes, view.mid];
        return [...spot, time > from && time < from + 2 ? time - from : 0];
    }

    /* Describe the small bird that carries the last ember over the living page */
    function getGuestState(time, view, plan) {
        if (time > film.land + 0.1) return null;
        const spot = getWay(time, view, plan);
        const last = getWay(time - 0.03, view, plan);
        const grow = getSpan(time, film.clear - 0.15, film.clear + 0.45, film.land - 0.5, film.land + 0.02);
        const size = Math.max(view.unit * 0.00016, 0.09) * (0.12 + 0.88 * grow);
        const turn = getClamp((spot[0] - last[0]) * 0.03, -0.5, 0.5);
        return {
            box: [spot[0] - core[0] * size, spot[1] - core[1] * size, size, turn], amp: 0.9, fold: 0, near: 0, beat: getBeat(time) * 2, look: [0, 0], rear: false,
            drawn: 0, wane: 0, yaw: 0, show: getEase(film.clear - 0.1, film.clear + 0.35, time), gone: getEase(film.land - 0.28, film.land + 0.05, time), blaze: 0.3,
            rush: [(spot[0] - last[0]) / 0.03, (spot[1] - last[1]) / 0.03]
        };
    }

    /* Tell where the heart of the bird beats on the screen */
    function getHeart(bird) {
        const lean = bird.amp * 0.035 * Math.sin(bird.beat * Math.PI - 0.5);
        const [left, top] = [core[0] - 870, core[1] - 560];
        const far = [870 + Math.cos(lean) * left - Math.sin(lean) * top - hub[0], 560 + Math.sin(lean) * left + Math.cos(lean) * top - hub[1]];
        far[1] -= bird.amp * 20 * Math.sin(bird.beat * Math.PI - 0.9);
        const zoom = 2300 / (2300 - bird.near);
        const [side, down] = [Math.sin(bird.box[3]), Math.cos(bird.box[3])];
        return [bird.box[0] + (hub[0] + (down * far[0] - side * far[1]) * zoom) * bird.box[2], bird.box[1] + (hub[1] + (side * far[0] + down * far[1]) * zoom) * bird.box[2]];
    }

    /* Fit a picture over the whole screen round the place that matters, or the ground behind it */
    function getCrop(view, back, near, spot) {
        const zoom = back ? 2 / (1 + 1 / near) : near;
        const shape = view.wide / view.high / (16 / 9);
        const wide = Math.min(1, shape) / zoom;
        const high = Math.min(1, 1 / shape) / zoom;
        return [getClamp(spot[0], wide / 2, 1 - wide / 2), getClamp(spot[1], high / 2, 1 - high / 2), wide, high];
    }

    /* Find a place of a picture on the screen */
    function getSpot(view, crop, spot) {
        return [((spot[0] - crop[0]) / crop[2] + 0.5) * view.wide, ((spot[1] - crop[1]) / crop[3] + 0.5) * view.high];
    }

    /* Tell how close the eye of the owl has come */
    function getEyeZoom(time, view) {
        return Math.exp(getTrack(time, view.tall ? [[27.8, 0.03], [28.7, 0.10], [29.70, 1.44], [31.6, 1.60]] : [[27.8, 0.03], [28.7, 0.10], [29.70, 2.12], [31.6, 2.34]]));
    }

    /* Tell how wide the lens in the eye of the owl is open, as a part of its glass */
    function getIris(time) {
        return getTrack(time, [[29.25, 0.12], [29.74, 0.66], [31.08, 0.69], [31.42, 0.015]]);
    }

    /* Tell which part of each picture of the four principles the camera sees: the ground is twice as far away as the hero and grows less */
    function getCrops(time, view, back) {
        const near = getEase(28.5, 29.1, time);
        return [
            getCrop(view, back, getTrack(time, [[22.2, 1.30], [24.6, 1.10], [26.2, 1.16]]), [getMix(0.50, 0.53, getEase(24, 26, time)), 0.46]),
            getCrop(view, back, getTrack(time, [[25.9, 1.02], [27.9, 1.12]]), [0.43, 0.46]),
            getCrop(view, back, getEyeZoom(time, view), [getMix(0.47, owl[0], near), getMix(0.42, owl[1], near)]),
            getCrop(view, back, view.tall ? 1 : getTrack(time, [[31.4, 1.42], [33.4, 1.16]]),
                [getTrack(time, view.tall ? [[31.4, 0.46], [32.2, 0.79], [33.4, 0.83]] : [[31.4, 0.40], [32.3, 0.60], [33.4, 0.66]]), 0.42])
        ];
    }

    /* Describe the pictures of the four principles that stand on the screen now, the older one first */
    function getPictures(time, view, look) {
        if (time < film.ease || time > 33.75) return [];
        const list = [];
        const crops = getCrops(time, view, false);
        const rears = getCrops(time, view, true);
        const plain = {drift: [look[0] * 0.008 + Math.sin(time * 0.5) * 0.004, look[1] * 0.006], grade: 0, veil: 0, lens: [0, 1, 0]};
        if (time < 26.9) {
            const press = getSpan(time, 24.72, 24.84, 25.2, 25.5);
            list.push({...plain, name: 'simplicity', kind: 0, crop: crops[0], rear: rears[0], gate: [...view.mid, getEase(film.ease, 23.25, time), 0.15],
                act: [press, Math.max(0, time - 24.8)]});
        }
        if (time > film.build && time < 28.5) {
            list.push({...plain, name: 'functionality', kind: 1, crop: crops[1], rear: rears[1],
                gate: [...getSpot(view, rears[0], [0.529, 0.618]), getEase(film.build - 0.02, 26.85, time), 0], act: [(time - film.build) * 0.95, 0]});
        }
        if (time > film.guard && time < 32.1) {
            const rush = getSpan(time, 28.75, 29.2, 29.4, 29.8);
            const open = getIris(time);
            list.push({...plain, name: 'security', kind: 2, crop: crops[2], rear: rears[2],
                gate: [...getSpot(view, crops[1], [0.43, 0.45]), getEase(film.guard - 0.02, 28.35, time), 0.9],
                act: [getEase(film.guard, 28.55, time), rush], grade: 0.1, lens: [getEase(29.0, 29.35, time), open, open * 1.3 + time * 0.07]});
        }
        if (time > film.speed) {
            list.push({...plain, name: 'efficiency', kind: 3, crop: crops[3], rear: rears[3],
                gate: [-0.12 * view.wide, view.high * 0.42, getEase(film.speed - 0.03, 32.15, time), 0.35],
                act: [0, 0.10 - 0.05 * getEase(31.5, 33, time)], grade: 0.72, veil: getEase(33.24, 33.7, time)});
        }
        return list;
    }

    /* Describe the windows of the system: on its beat each stands big in the middle, then it takes its seat */
    function getPanes(time, view) {
        if (time < 33.1 || time > 39.2) return [];
        const list = [];
        const start = beats.indexOf(film.panes);
        const swing = getTrack(time, [[33.2, 0.10], [35.9, 0.01], [37.4, -0.03]]);
        const push = 0.07 * getEase(33.4, 37, time);
        const [wide, big] = view.tall ? [0.19, 0.405] : [0.235, 0.46];
        for (let i = 0; i < 6; i++) {
            const seat = [1, 3, 5, 4, 0, 2].indexOf(i);
            const from = beats[start + seat] - 0.10;
            const come = getEase(from, from + 0.30, time);
            if (come <= 0) continue;
            const sit = getEase(from + 0.44, from + 0.92, time);
            const pull = getClamp((time - 36.75 - seat * 0.13) / 1.55);
            const fall = pull * pull;
            const [col, row] = view.tall ? [i % 2 * 2 - 1, (i / 2 | 0) - 1] : [i % 3 - 1, (i / 3 | 0) * 2 - 1];
            const home = [
                col * (view.tall ? 0.205 : 0.53) + swing * 0.9, row * (view.tall ? 0.295 : 0.172) - 0.02, 0.06 - push - Math.abs(col) * (view.tall ? 0.027 : 0.09)
            ];
            const spot = [0, -0.02, (1 - come) ** 2 * 2.6 - 0.10 - 0.05 * getClamp((time - from) / 0.6)].map((num, at) => getMix(num, home[at], sit));
            const spin = fall * 5.2;
            const left = (1 - fall) ** 1.4;
            const place = [(Math.cos(spin) * spot[0] - Math.sin(spin) * spot[1]) * left, (Math.sin(spin) * spot[0] + Math.cos(spin) * spot[1]) * left, spot[2] * left + fall * 0.5];
            const side = seat % 2 ? 1 : -1;
            const turn = [(1 - come) * 0.5, getMix(0.07 * side, col * (view.tall ? 0.14 : 0.33) + swing, sit) + (1 - come) * 1.1 * side, spin * 0.8 + (1 - come) * 0.16 * side];
            const size = getMix(big, wide, sit) * Math.max(0.0001, left);
            list.push({pic: i, deep: place[2], room: getRoom(place, turn, [size, size * 0.672, size]), show: getEase(from + 0.02, from + 0.34, time), heat: getEase(0, 0.5, pull)});
        }
        return list.sort((one, two) => two.deep - one.deep);
    }

    /* List the words that stand on the screen: they come with the voice of the song */
    function getWords(time, view, year) {
        const low = view.tall ? 0.86 : 0.885;
        const [title, note, small] = view.tall ? [0.785, 0.875, 0.068] : [0.855, 0.945, 0.050];
        const sink = getClimb(time);
        const most = view.high / view.wide;
        const loud = view.tall ? 0.94 : Math.min(0.70, 1.45 * most);
        const list = [
            {key: 'release', at: 0.5, size: 0.078, on: [11.85, 12.7], off: [14.2, 14.7], shade: 0, wipe: 0, down: (year.plate[1] + year.plate[3] * 0.74) / view.high},
            {key: 'line', at: 0.5, size: 0.074, on: [14.8, 16.5], off: [16.55, 16.85], shade: 0, wipe: 1, down: low},
            {key: 'ahead', at: 0.5, size: 0.074, on: [16.75, 18.3], off: [18.35, 18.7], shade: 0.5, wipe: 1, down: low},
            {key: 'spark', at: 0.5, size: 0.066, on: [18.8, 22.0], off: [21.95, 22.35], shade: 0.75, wipe: 1, down: low + 0.02},
            {key: 'simple', at: 0.5, size: 0.180, on: [22.75, 23.7], off: [25.75, 26.1], shade: 0, wipe: 0, down: title},
            {key: 'hard', at: 0.5, size: small, on: [22.6, 24.1], off: [24.05, 24.25], shade: 0, wipe: 1, down: note},
            {key: 'easy', at: 0.5, size: small, on: [24.2, 25.5], off: [25.75, 26.1], shade: 1, wipe: 1, down: note},
            {key: 'build', at: 0.5, size: 0.170, on: [26.05, 26.75], off: [27.6, 27.95], shade: 0, wipe: 0, down: title},
            {key: 'make', at: 0.5, size: small, on: [26.2, 27.4], off: [27.6, 27.95], shade: 1, wipe: 1, down: note},
            {key: 'safe', at: 0.5, size: 0.180, on: [27.95, 28.5], off: [28.85, 29.2], shade: 0, wipe: 0, down: title},
            {key: 'guard', at: 0.5, size: small, on: [27.95, 28.7], off: [28.85, 29.2], shade: 1, wipe: 1, down: note},
            {key: 'speed', at: 0.5, size: 0.180, on: [31.75, 32.3], off: [33.05, 33.4], shade: 0, wipe: 1, down: title},
            {key: 'move', at: 0.5, size: small, on: [31.7, 32.9], off: [33.05, 33.4], shade: 1, wipe: 1, down: note},
            {key: 'born', at: 0.5, size: 0.084, on: [35.4, 36.5], off: [36.75, 37.1], shade: 0.6, wipe: 1, down: low + 0.01},
            {key: 'hear', at: 0.5, size: view.tall ? 0.076 : 0.058, on: [42.7, 44.3], off: [44.18, 44.32], shade: 0.7, wipe: 1, down: view.tall ? 0.60 : 0.66},
            {key: 'ash', mate: 'high', loud, size: view.tall ? 0.080 : 0.084, on: [50.45, 51.7], off: [52.3, 52.9], shade: 0.8, wipe: 1, down: 0.655 + sink},
            {key: 'high', back: 0.35, at: 0.5, span: loud * (1 + 0.10 * Math.exp(-Math.max(0, time - 51.62) * 9)),
                on: [51.60, 51.85], off: [52.9, 53.6], shade: 1, wipe: 0, down: (view.tall ? 0.735 : 0.815) + sink * 0.9},
            {key: 'lead', at: 0.5, size: view.tall ? 0.062 : 0.054, on: [53.4, 54.2], off: [55.3, 55.7], shade: 0, wipe: 0, down: low + 0.03},
            {key: 'name', back: 1, at: 0.5, span: (view.tall ? 0.92 : Math.min(0.66, 1.18 * most)) * (1 + 0.05 * getEase(59.9, 62, time)),
                on: [59.92, 60.3], off: [61.35, 61.8], shade: 0, wipe: 0, down: view.tall ? 0.74 : 0.79},
            {key: 'world', at: 0.5, size: 0.066, on: [62.2, 65.9], off: [66.0, 66.4], shade: 0, wipe: 1, down: low + 0.01},
            {key: 'motto', at: 0.5, size: 0.072, on: [66.5, 69.6], off: [71.84, 71.98], shade: 0, wipe: 1, down: view.tall ? 0.66 : 0.735},
            {key: 'twist', at: 0.5, size: 0.072, on: [70.25, 71.55], off: [71.84, 71.98], shade: 0.9, wipe: 1, down: view.tall ? 0.755 : 0.835}
        ];
        return list.filter((one) => time > one.on[0] && time < one.off[1]).map((one) => ({
            ...one, show: getClamp((time - one.on[0]) / (one.on[1] - one.on[0])), gone: getEase(one.off[0], one.off[1], time), sweep: (time - one.on[1]) * 0.9 - 0.2
        }));
    }

    /* Describe the shape the sparks take now and the one they come from */
    function getSwarm(time, view, rows) {
        const past = time - 0.011;
        const flow = getAir(time);
        const flowp = getAir(past);
        const plain = {pace: none, flow, flowp, mood: none, middle: view.mid, eye: 1.9, room: null, prev: null, home: null, homep: null};
        if (time < 14.25) return null;
        if (time < 18.75) {
            return {
                ...plain, mode: 1, eye: 1.6, pace: [film.code, 0.115, rows, 0.42], room: getCodeRoom(time, view, rows), prev: getCodeRoom(past, view, rows),
                mood: [getEase(14.5, 14.95, time), 0, 0, 0]
            };
        }
        if (time < 22.45) return {...plain, mode: 2, pace: [film.spark, 2.5, 0, 0], mood: [getEase(21.7, 22.4, time), 0, 0, 0]};
        if (time < film.whirl - 0.1) {
            const run = getSpan(time, 31.5, 31.8, 33.2, 33.6);
            return {...plain, mode: 3, mood: [0.012 + 0.10 * run + 0.05 * getEase(33.3, 34, time), 0.42, getEase(22.3, 23, time) * (0.7 + run * 0.5), 0.05 + run * 0.32]};
        }
        if (time < 42.7) {
            const fall = getTrack(time, [[36.9, 0], [39, 0.10], [41, 0.42], [42.45, 1]]);
            const back = getTrack(past, [[36.9, 0], [39, 0.10], [41, 0.42], [42.45, 1]]);
            const spin = (num) => num * num * 0.062 + num * 0.16;
            return {
                ...plain, mode: 4, eye: 2.2, flow: [spin(time - 36.9), fall, 0, 0], flowp: [spin(past - 36.9), back, 0, 0], room: getWhirlRoom(time), prev: getWhirlRoom(past),
                mood: [getEase(36.85, 37.6, time) * (1 - getEase(42.35, 42.65, time)), getBeat(time) - Math.floor(getBeat(time)), 1 - getEase(36.9, 38.5, time), 0]
            };
        }
        if (time < film.whole - 0.3) return null;
        if (time < 60.8) {
            const fly = getSpan(time, film.rise, 53.4, 57.8, 59.8);
            const pull = getTrack(time, [[45.8, 0.02], [52.1, 0.05], [53.6, 0.34], [57.6, 0.26], [59.6, 0.10]]);
            const warm = getTrack(time, [[50, 0.5], [57, 0.34], [59.5, 0.0]]);
            return {...plain, mode: 3, mood: [pull, warm, getEase(45.9, 47, time) * (0.62 + 0.35 * fly), 0.05 + 0.13 * fly]};
        }
        if (time < film.logo) {
            const globe = getGlobeState(time, view);
            const old = getGlobeState(past, view);
            return {...plain, mode: 5, pace: [60.85, 0.75, 1.25, 0], room: globe.room, prev: old.room, home: globe.home, homep: old.home, mood: [globe.wave, 0, 0, 0]};
        }
        if (time > film.burst) return null;
        return {
            ...plain, mode: 6, pace: [film.logo, 0.55, 0.95, 0], room: getLogoState(time, view).room, prev: getLogoState(past, view).room,
            home: getGlobeState(time, view).room, homep: getGlobeState(past, view).room, mood: [1 - 0.86 * getEase(67.8, 68.7, time) - 0.14 * getEase(68.7, 69.6, time), 0, 0, 0]
        };
    }

    /* Tell where the light of the scene is */
    function getLamp(time, view, plan, bird) {
        if (bird && !bird.drawn) return getHeart(bird);
        if (time > film.stroke) return view.click;
        if (time < film.shock) return view.click.map((num, i) => getMix(num, view.mid[i], getEase(film.spread, film.shock, time)));
        if (time > 17 && time < 22.5) {
            const step = getClamp((time - film.spark) / 2.5) * (plan.line.length - 1);
            const spot = plan.line[Math.round(step)];
            const box = bird ? bird.box : null;
            const far = [view.mid[0], view.high * 0.30];
            if (!box || time < 18.5) return view.mid.map((num, i) => getMix(num, far[i], getEase(17, 18.2, time)));
            const head = [box[0] + spot[0] * box[2], box[1] + spot[1] * box[2]];
            const come = getEase(18.45, film.spark, time);
            const rest = getEase(21.3, 21.9, time);
            return head.map((num, i) => getMix(getMix(far[i], num, come), view.mid[i], rest));
        }
        return view.mid;
    }

    /* Gather all one frame needs, it depends on its second alone and can be drawn in any order */
    function getState(time, view, plan, look) {
        const beat = getBeat(time);
        const tide = getTide(time);
        const part = beat - Math.floor(beat);
        const four = ((Math.floor(beat) % 4) + 4) % 4;
        const quiet = getTrack(time, [[1.4, 0.3], [2.2, 1], [41.6, 1], [42.6, 0.42], [44.3, 0.42], [44.33, 1], [80, 1], [83, 0.4]]);
        const pulse = Math.exp(-part / 0.24) * (four === 0 ? 1 : 0.62) * quiet;
        const bird = getBirdState(time, view, plan, look);
        const heart = getLamp(time, view, plan, bird);
        const year = getYearState(time, view);
        const since = time - film.drop;
        const again = time - film.burst;
        const climb = getClimb(time);
        const glow = Math.max(since > 0 ? 1.6 * Math.exp(-since * 2.6) : 0, again > 0 ? 1.5 * Math.exp(-again * 2.6) : 0);
        const globe = time > 58 && time < 66.9 ? getGlobeState(time, view) : null;
        const hit = (moment, size, fade) => time > moment ? Math.exp(-(time - moment) * fade) * size : 0;
        return {
            time, beat, pulse, heart, bird, year, globe,
            light: getTrack(time, [
                [3, 0], [7, 0.25], [film.shock + 0.05, 0.9], [9, 0.45], [film.born, 0.55], [film.born + 0.12, 1.5], [12.4, 0.75], [15, 0.5], [18, 0.75], [21, 0.8], [22.3, 0.8],
                [33.3, 0.6], [33.5, 1.0], [36.9, 0.8], [41.8, 1.5], [42.6, 0.20], [44.3, 0.16], [44.33, 0.5], [46.2, 1.0], [51.8, 1.0], [53, 1.35], [58, 1.0],
                [61, 0.75], [63, 0.35], [66.2, 0.45], [68, 0.95], [71.8, 1.1], [73.7, 1.0], [74.9, 0.55], [75.1, 1.6], [76.6, 1.15], [78, 0.9]
            ]) + glow,
            night: {
                climb: climb * 0.55, glide: Math.max(0, time - film.panes) * 0.02,
                floors: getTrack(time, [[29, 1], [30, 0.35], [37, 0.35], [38, 0], [42.6, 0], [43.6, 0.8], [52.1, 0.8], [53.7, 0], [71.8, 0], [72.6, 0.8]]),
                deck: getTrack(time, [[52.2, 0], [53.9, 0.9], [56.4, 0.85], [58.4, 0]]), space: getTrack(time, [[56.6, 0], [58.8, 1], [71.8, 1], [72.2, 0]]),
                warm: getTrack(time, [
                    [3, 0.7], [film.shock, 0.5], [film.born, 0], [18.4, 0.1], [19, 0.7], [21.6, 0.6], [22.3, 0], [36.9, 0.1], [40, 0.75], [44.2, 0.8], [44.5, 0]
                ])
            },
            tide, cold: time > film.stroke ? 1 : 0, burn: getFire(time, tide), bare: time > film.clear + 0.5,
            ash: time < 14.25 ? {gather: 1, stride: 0.011, leave: 0} : time > film.stroke + 0.2 && time < film.clear ? {gather: 0, stride: tide - getTide(time - 0.011), leave: 0}
                : null,
            ember: getTrack(time, [[17.1, 0], [18.3, 0.75], [21.4, 0.8], [21.9, 0], [37.2, 0], [39, 0.30], [42.2, 1.25], [43, 0.95], [44.3, 1.05], [44.36, 0]]),
            blast: time > film.stroke ? [time - film.stroke, 1, ...view.mid] : again > 0 ? [again, 0.85, ...view.mid] : since > 0 ? [since, 1, ...(bird ? heart : view.mid)]
                : time > film.born ? [time - film.born, 0.42, ...view.mid] : [time - film.shock, 0.55, ...heart],
            pictures: getPictures(time, view, look), panes: getPanes(time, view), words: getWords(time, view, year), swarm: getSwarm(time, view, plan.rows),
            code: time > film.code - 0.02 && time < 18.75 ? {
                room: getCodeRoom(time, view, plan.rows), pace: [film.code, 0.115, plan.rows, 0.42], gone: getEase(18.3, 18.7, time)
            } : null,
            sign: time > 29.3 && time < 31.5 ? {
                show: getEase(29.42, 29.86, time), gone: getEase(31.16, 31.40, time), sweep: (time - 29.95) * 1.3 - 0.2,
                size: 0.0138 * getEyeZoom(time, view) * Math.max(view.wide, view.high * 16 / 9) / view.unit * Math.min(1, getIris(time) / 0.66)
            } : null,
            ring: getRing(time, view, plan),
            dust: since > 0 && time < 48.5 ? {drop: film.drop, whole: film.whole, origin: 0}
                : again > 0 && time < film.stroke + 0.3 ? {drop: film.burst, whole: 73.0, origin: 1} : null,
            flake: bird && !bird.drawn && time > film.whole - 0.3 ? {
                span: [
                    again > 0 ? 73.0 : film.whole - 0.25, again > 0 ? film.land : 66.2, time > 78 ? 0.6 : 1,
                    getTrack(time, [[61.5, 1], [62.6, 0.55], [71, 0.55], [71.9, 1], [77.9, 1], [78, 0.6]])
                ],
                fall: 0.55 * getSpan(time, film.rise, 53.5, 58, 60), solid: getEase(film.stroke + 0.3, film.stroke + 1, time)
            } : null,
            logo: time > 67.3 && time < film.burst + 0.2 ? {
                ...getLogoState(time, view), show: getEase(67.6, 68.9, time), gone: getEase(film.burst, film.burst + 0.16, time), sweep: (time - 68.6) * 1.1 - 0.2
            } : null,
            frame: getLogoState(Math.min(time, film.burst), view).frame,
            split: hit(film.shock, 0.010, 6) + hit(film.born, 0.012, 7) + hit(film.drop, 0.022, 5) + hit(film.name, 0.007, 6) + hit(film.burst, 0.020, 5)
                + hit(film.rise, 0.010, 4) + hit(film.stroke, 0.018, 5),
            punch: hit(film.shock, 0.030, 7) + hit(film.born, 0.050, 7) + hit(film.drop, 0.075, 4.5) + hit(film.whole, 0.030, 6) + hit(film.name, 0.030, 6)
                + hit(film.burst, 0.060, 5) + hit(film.stroke, 0.060, 5),
            jolt: [Math.sin(time * 73) * hit(film.drop, 0.006, 4.5), Math.cos(time * 61) * hit(film.drop, 0.008, 4.5)],
            flare: getTrack(time, [
                [7.2, 0], [7.4, 0.30], [22.2, 0.30], [22.6, 0.10], [33.3, 0.10], [33.6, 0.28], [44.2, 0.28], [44.33, 0.9], [46.4, 0.34], [71.8, 0.34], [71.9, 0.8],
                [73.2, 0.30], [74.95, 0.24], [75.05, 0.8], [76.2, 0.30], [78.6, 0.24], [79.4, 0]
            ]),
            bloom: getTrack(time, [[22.2, 0.66], [23, 0.42], [33.3, 0.36], [33.8, 0.60], [42.4, 0.66], [43, 0.9], [44.3, 0.9], [44.6, 0.66]]),
            fade: 1 - getEase(film.end - 1.1, film.end - 0.1, time)
        };
    }

    window.PhoenixScenes = Object.freeze({film, getState, getWay});
})();
