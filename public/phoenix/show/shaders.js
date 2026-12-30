(function () {
    'use strict';
    const base = `#version 300 es
        precision highp float;
        precision highp int;
        precision highp sampler2D;
        uniform float clock, beat, pulse, light, unit;
        uniform vec2 view, heart;
        uniform sampler2D noisemap;
        const float PI = 3.14159265;
        const vec3 FIRE = vec3(1.0, .43, .10), HOT = vec3(1.0, .88, .62), BLUE = vec3(.16, .56, 1.0), ICE = vec3(.62, .88, 1.0);
        vec4 noise(vec2 p) { return textureLod(noisemap, p, 0.0); }
        mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
        float ease(float a, float b, float x) { x = clamp((x - a) / (b - a), 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
        vec4 over(vec4 top, vec4 low) { return top + low * (1.0 - top.a); }
        vec3 hazy(sampler2D map, vec2 at, float wide) { return textureLod(map, at, log2(float(textureSize(map, 0).x) * wide)).rgb; }
    `;
    const fire = `
        uniform vec2 click;
        uniform float reach, field, tide, cold;
        uniform sampler2D markmap;
        float markfar(vec2 p) {
            vec2 q = (p - click) / field + .5;
            vec2 e = abs(q - .5);
            float away = smoothstep(.34, .48, max(e.x, e.y));
            return mix(textureLod(markmap, clamp(q, 0.0, 1.0), 0.0).r * field, length(p - click) - field * .2, away);
        }
        float burnat(vec2 p) {
            float d = markfar(p);
            if (d < 0.0) return 1.92 + d * 12.0 / field;
            vec2 g = p / unit;
            float r = d / reach;
            float free = smoothstep(.015, .20, r);
            r = max(r * .5, r + ((noise(g * .5).r - .5) * .36 + (noise(g * 2.6 + .37).g - .5) * .08) * free);
            return 3.20 + .47 * min(r / .02, 1.0) + 3.69 * pow(clamp((r - .02) / .40, 0.0, 1.0), .62) + 2.3 * pow(max(0.0, (r - .42) / .58), .85);
        }
    `;
    const flare = `
        float flare(float a, float b) {
            vec2 x = vec2(a, b) - .05, f = sign(x) * (1.0 - exp(-abs(x) * 13.0)) / 13.0;
            return abs(b - a) < .004 ? exp(-abs(x.x + x.y) * 6.5) : (f.y - f.x) / (b - a);
        }
        vec2 crack(vec2 p) {
            vec2 g = p / unit, way = p - click;
            float base = length(way) / unit;
            float turn = atan(way.y, way.x) / 6.2831853 + (noise(g * 1.15).g - .5) * .30 * ease(.0, .16, base) + (noise(g * 3.1).b - .5) * .05 * ease(.0, .10, base);
            return vec2(noise(vec2(turn * 2.0, base * .85 + .3)).g, noise(vec2(turn * 3.0 + .2, base * 1.7 + .6)).r) - .5;
        }
    `;
    const blow = `
        uniform vec4 blast;
        vec3 burst(vec2 p) {
            float since = blast.x;
            if (since <= 0.0 || since >= 3.0) return vec3(0.0);
            vec2 d = (p - blast.zw) / unit;
            float r = length(d), front = 1.9 * (1.0 - exp(-since * 2.1)), slow = .9 * (1.0 - exp(-since * 1.5));
            float wave = exp(-abs(r - front) * (34.0 - 16.0 * min(since, 1.0))) * exp(-since * 2.4);
            float rough = .55 + .9 * noise(vec2(atan(d.y, d.x) * .8, front * .3)).a;
            vec3 add = (ICE * 1.25 + BLUE * .7) * wave * rough;
            add += FIRE * exp(-abs(r - slow) * 20.0) * exp(-since * 2.9) * .75 * rough;
            add += (HOT * .45 + ICE * .45) * exp(-since * 11.0) * (.30 + exp(-r * 3.2));
            add += (ICE * .8 + HOT * .3) * exp(-abs(d.y) * (70.0 + 300.0 * since)) * exp(-abs(d.x) * 1.3) * exp(-since * 5.0);
            return add * blast.y;
        }
    `;
    const wings = `
        uniform float amp, fold, near, yaw, show;
        uniform vec2 look;
        uniform vec4 box;
        uniform sampler2D rigmap, seedmap;
        const vec2 MID = vec2(810.0, 500.0), HUB = vec2(870.0, 560.0), HEART = vec2(935.4, 579.5);
        float sized(float wide, float deep) { return (2300.0 - near) / max(300.0, 2300.0 - near - (wide - MID.x) * sin(yaw) - deep); }
        float bent(float s, float ph, float num) { return (.06 + .10 * amp) * ease(0.0, .85, s) * sin(ph * .5 - min(s, .85) * 2.2 - num * .8); }
        vec3 pose(int n, vec2 p, float beat) {
            vec4 seat = texelFetch(rigmap, ivec2(0, n), 0), kind = texelFetch(rigmap, ivec2(1, n), 0);
            float ph = beat * PI, side = seat.w, num = kind.y, open = 1.0 - ease(0.0, .34, show * 1.34 - kind.w), turn = 0.0, size = 1.0, lit = 0.0;
            vec2 at = seat.xy, own = p - at, along = vec2(cos(seat.z), sin(seat.z));
            if (side != 0.0) {
                bool left = side < 0.0, outer = kind.x == 5.0 || kind.x == 7.0;
                vec2 arm = texelFetch(rigmap, ivec2(0, left ? 47 : 17), 0).xy, hand = texelFetch(rigmap, ivec2(0, left ? 48 : 18), 0).xy, bone = hand - arm;
                float swing = amp * (.08 + .33 * sin(ph) + .06 * sin(2.0 * ph + .4)) - fold * .40, wrist = amp * (.10 - .26 * cos(ph - .25)) + fold * .36;
                float down = amp * .22 * sin(ph - .3), upper = sized(arm.x + bone.x * .5, length(bone) * .5 * down), lower = sized(hand.x + bone.x * .4, length(bone) * 1.4 * down);
                turn = outer ? swing + wrist : swing;
                size = outer ? lower : upper;
                at = arm + rot(swing * side) * (outer ? bone : seat.xy - arm) * upper;
                if (outer) at += rot(turn * side) * (seat.xy - hand) * lower;
                if (kind.x > 5.5) {
                    float late = outer ? (8.0 - num) * .075 : .05, fan = outer ? (4.5 - num) / 3.5 : -.5, wide = amp * .11 * cos(ph - .2) - max(fold, 0.0) * .22;
                    float give = -fan * wide - amp * .14 * cos(ph - .65 - late);
                    if (outer) give *= .5 + .5 * ease(.5, 3.0, num);
                    turn += give + wrist * (outer ? -.45 * ease(3.0, 8.5, num) : .45 * (1.0 - ease(.5, 6.0, num)));
                    vec2 mid = seat.xy + along * kind.z * .5;
                    size = sized(mid.x, length(mid - arm) * down);
                    lit = give * 1.2;
                }
                turn *= side;
                lit += .8 * sin(amp * (.10 - .40 * cos(ph + .3)) + fold * .25);
            } else if (kind.x == 1.0) {
                turn = look.y * .10 + look.x * .05 + amp * .03 * sin(ph - 1.3);
                at += look * vec2(7.0, 5.0);
            } else if (kind.x == 2.0) {
                turn = amp * .09 * sin(ph - 1.5 - at.x * .01);
            } else if (kind.x == 3.0) {
                turn = (.035 + .045 * amp) * sin(ph * .5 - num * .7) + amp * .05 * sin(ph - 2.0 - num * .2);
                size = sized(at.x + along.x * kind.z * .5, 0.0);
                if (n < 23) {
                    float a = dot(own, along), b = dot(own, vec2(-along.y, along.x)), part = a / 6.0, k = bent(a / kind.z, ph, num);
                    vec2 line = vec2(-sin(k), cos(k)) * b;
                    for (int i = 0; i < 6; i++) { float t = bent((float(i) + .5) * part / kind.z, ph, num); line += vec2(cos(t), sin(t)) * part; }
                    own = along * line.x + vec2(-along.y, along.x) * line.y;
                }
            }
            turn += open * open * (fract(num * .37 + kind.x * .21) - .5) * 2.4;
            at += normalize(seat.xy - HEART + vec2(.1, 9.0)) * open * open * 210.0;
            vec2 q = HUB + rot(amp * .035 * sin(ph - .5)) * (at + rot(turn) * own * size - HUB);
            q.y -= amp * 20.0 * sin(ph - .9);
            return vec3(box.xy + (MID + rot(box.w) * (q - MID) * 2300.0 / max(300.0, 2300.0 - near - open * open * 260.0)) * box.z, lit);
        }
        int plateat(vec2 p) { return int(texelFetch(seedmap, ivec2(clamp(p * .5, vec2(0.0), vec2(767.0, 511.0))), 0).r * 255.0 + .5) - 1; }
        vec3 bird(vec2 p, float beat) { return pose(max(plateat(p), 0), p, beat); }
    `;
    const seats = `
        uniform highp usampler2D seatmap;
        uniform vec4 digits, plate;
        vec2 seat(int row, int many, int id) { int k = id % many; return vec2(texelFetch(seatmap, ivec2(k & 1023, row + (k >> 10)), 0).rg) / 65535.0; }
        vec2 digitat(int id, vec4 set) {
            int slot = id & 3;
            vec2 q = seat(int(set[slot] + .5) * 8, 8192, id >> 2);
            return plate.xy + vec2((float(slot) + q.x - 2.0) * plate.z, (q.y - .5) * plate.w);
        }
    `;
    const spark = `
        in vec2 corner;
        in vec4 from, ink, tone;
        in vec2 unto;
        out vec4 tint; out vec2 spot; out float soft;
        vec2 aim(float seed) { float a = seed * 6.2831853; return vec2(cos(a), sin(a)); }
        void hide() { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); tint = vec4(0.0); spot = vec2(0.0); soft = 0.0; }
        void draw(vec2 at, vec2 was, vec4 col, float size, float most) {
            vec2 v = at - was;
            float len = min(length(v), most * unit);
            vec2 ax = len > .05 ? v / max(length(v), .001) : vec2(1.0, 0.0);
            float tall = size + len * .85;
            vec2 px = at + ax * corner.x * tall - vec2(-ax.y, ax.x) * corner.y * size;
            tint = col * pow(size / tall, .72);
            spot = corner;
            gl_Position = vec4(px.x / view.x * 2.0 - 1.0, 1.0 - px.y / view.y * 2.0, 0.0, 1.0);
        }
    `;
    const flat = `#version 300 es
        in vec2 corner; out vec2 uv;
        void main() { uv = corner * .5 + .5; gl_Position = vec4(corner, 0.0, 1.0); }`;
    const noisy = `#version 300 es
        precision highp float; in vec2 uv; out vec4 color;
        float hash(vec2 p, float k) { p = mod(p, k); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float cell(vec2 p, float k) {
            vec2 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i, k), hash(i + vec2(1, 0), k), f.x), mix(hash(i + vec2(0, 1), k), hash(i + vec2(1, 1), k), f.x), f.y);
        }
        float cloud(vec2 p, float k, float seed) {
            float v = 0.0, a = .5;
            for (int i = 0; i < 6; i++) { v += a * cell(p * k + seed * 17.0, k); k *= 2.0; a *= .52; }
            return clamp((v - .5) * 1.75 + .5, 0.0, 1.0);
        }
        void main() { color = vec4(cloud(uv, 5.0, 1.0), cloud(uv, 7.0, 5.0), cloud(uv, 4.0, 9.0), cloud(uv, 16.0, 13.0)); }`;
    const night = base + `
        in vec2 uv; out vec4 color;
        uniform float climb, floors, deck, space, warm, glide;
        void main() {
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view, g = p / unit;
            vec2 c = (p - heart) / unit;
            float d2 = dot(c, c);
            vec2 up = vec2(0.0, climb);
            vec4 a = noise(g * .56 - up * .30 + vec2(clock * .006, clock * .013));
            vec4 b = noise(g * 1.3 - up * .62 + vec2(-clock * .009, clock * .023) + a.r * .22);
            float smoke = smoothstep(.30, .92, a.r * .55 + b.g * .55);
            float halo = exp(-d2 * 3.0);
            vec3 col = mix(vec3(.007, .021, .037), vec3(.014, .050, .080), ease(1.1, .1, length(c * vec2(.75, 1.0)))) * (1.0 - space * .55);
            col += vec3(.016, .085, .150) * smoke * (.30 + 2.1 * halo * light) * (1.0 - space * .75);
            float an = atan(c.y, c.x);
            float ray = noise(vec2(an * .32 + clock * .006, .13 + clock * .010)).b * noise(vec2(an * .95 - clock * .012, .61)).r;
            vec3 beam = mix(vec3(.06, .30, .62), vec3(.62, .24, .05), warm);
            col += beam * pow(ray, 1.6) * exp(-d2 * 1.6) * light * (.7 + .9 * pulse);
            col += beam * 1.15 * exp(-d2 * 9.0) * light * (.16 + .20 * pulse);
            if (deck > 0.0) {
                float thick = 0.0;
                for (int i = 0; i < 3; i++) {
                    float k = float(i);
                    vec2 q = g * (.42 + k * .30) - up * (.34 + k * .36) + vec2(k * .37, 0.0);
                    thick += smoothstep(.40, .86, noise(q).r * .72 + noise(q * 2.7 + .2).g * .34) * (.34 + k * .16);
                }
                vec3 lit = mix(vec3(.035, .13, .22), vec3(.30, .58, .82), halo * (.45 + .55 * pulse)) + FIRE * .10 * smoothstep(.35, 1.0, uv.y < .5 ? 1.0 - uv.y : 0.0);
                col = mix(col, lit, clamp(thick * deck, 0.0, .94));
            }
            if (space > 0.0) {
                float band = exp(-pow((g.y * .8 - g.x * .42 - .05) * 2.0, 2.0));
                col += vec3(.030, .055, .11) * band * (a.g + b.r * .6) * space;
            }
            float floory = (p.y / view.y - .83 - (1.0 - floors) * .24) / .17;
            if (floory > 0.0 && floors > 0.0) {
                float z = 1.0 / (floory * .92 + .08);
                vec2 q = vec2((p.x - view.x * .5) / unit * z * .42, z * .30 + clock * .004 + glide);
                vec4 k = noise(q * .55);
                float crack = pow(clamp(1.0 - abs(k.a * 2.0 - 1.0) * 1.05, 0.0, 1.0), 7.0) * smoothstep(.35, .75, k.r);
                float close = smoothstep(0.0, .5, floory) * floors;
                col += mix(FIRE, BLUE, smoothstep(.45, .8, k.b)) * crack * close * (.10 + min(light, 1.6) * (.55 + .75 * pulse));
                col += FIRE * .030 * close * light;
            }
            color = vec4(col, 1.0);
        }`;
    const burn = base + fire + flare + blow + `
        in vec2 uv; out vec4 color;
        uniform sampler2D nightmap, inkmap;
        uniform float dusk, grow, front, art, shape, pale;
        void main() {
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view, g = p / unit;
            vec3 warm = mix(FIRE, BLUE, cold), white = mix(HOT, ICE, cold);
            float born = burnat(p), age = tide - born, sign = markfar(p);
            float edge = tide < 1.92 ? (tide - 1.92) * field / 12.0 : front * reach, gap = max(sign - edge, 0.0) / unit;
            vec2 side = vec2(unit * .006, 0.0), rise = vec2(burnat(p + side) - burnat(p - side), burnat(p + side.yx) - burnat(p - side.yx)) / side.x * .5;
            float slope = sign < reach * .016 ? 23.5 / reach : max(length(rise), .0004);
            float far = (tide < 3.2 || sign < 0.0 ? edge - sign : clamp(age / slope, -900.0, 900.0)) / unit, rest = ease(1.75, 2.1, tide) * ease(3.35, 3.1, tide);
            float shut = smoothstep(0.0, .0018, far);
            float grain = noise(g * 11.0).a, slow = noise(g * 2.2 + vec2(0.0, clock * .05)).r;
            float base = length(p - click) / unit;
            float flick = .84 + .16 * sin(clock * 19.0) * sin(clock * 7.3 + 1.0);
            float lamp = exp(-base * 4.2) * grow * flick;
            float lit = exp(-gap * 6.0) * smoothstep(1.55, 2.2, tide);
            float bird = exp(-dot(p - heart, p - heart) / unit / unit * 9.0) * cold;
            float shade = dusk * (1.0 - .72 * max(max(lit, lamp), bird));
            vec4 o = vec4(vec3(.004, .008, .014) * shade, shade);
            o.rgb += warm * (lit * .15 + lamp * .22 + bird * .16) * (.45 + .75 * dusk) * mix(1.0, dusk * 1.6, cold);
            float mist = ease(.16, .02, gap * (1.25 - slow * .7)) * ease(1.35, 2.0, tide) * ease(4.3, 3.3, tide) * .94;
            vec3 haze = mix(mix(vec3(.026, .016, .013), vec3(.008, .026, .056), cold), mix(vec3(1.0, .93, .85), vec3(.86, .93, 1.0), cold) * (1.0 - dusk * .35), pale);
            o = over(vec4(haze * mist, mist), o);
            float heat = smoothstep(.0, 1.0, grow * 1.35 - base * 5.2 - (slow - .5) * .45) * ease(2.6, 1.9, tide);
            float scar = max(exp(min(far, 0.0) * mix(34.0, 80.0, rest)) * (.35 + .75 * grain) * smoothstep(1.2, 1.9, tide) * exp(-gap * 5.0), heat * (.45 + .5 * grain));
            scar *= mix(.94, .40, cold);
            o = over(vec4(mix(vec3(.075, .036, .018), vec3(.016, .050, .105), cold) * scar, scar), o);
            if (tide < 2.6) {
                vec2 way = p - click;
                float run = .36 * (1.0 - exp(-tide * 2.3)), soot = noise(g * 1.6 + .4).r - .5, veil = ease(mix(2.6, 1.95, cold), 1.6, tide);
                float turn = atan(way.y, way.x) / 6.2831853 + (noise(g * 1.15).g - .5) * .30 * ease(.0, .16, base) + (noise(g * 3.1).b - .5) * .05 * ease(.0, .10, base);
                float len = max(run * (.55 + .62 * noise(vec2(turn * 3.0, .71)).a), .001);
                float thin = mix(2.3, .55, clamp(base / len, 0.0, 1.0)) * unit / 900.0;
                float one = 99.0, two = 99.0;
                if (base < len * 1.02) {
                    vec2 step = vec2(unit * .0012, 0.0), line = crack(p), across = crack(p + step) - crack(p - step), down = crack(p + step.yx) - crack(p - step.yx);
                    one = abs(line.x) / max(length(vec2(across.x, down.x)) / step.x * .5, .00001) / thin;
                    two = abs(line.y) / max(length(vec2(across.y, down.y)) / step.x * .5, .00001) / thin / .6;
                }
                float live = ease(len * 1.02, len * .72, base) * veil, tip = exp(-abs(base - len * .90) * 60.0);
                float line = (exp(-one * one) + .75 * exp(-two * two) * ease(.02, .07, base)) * live, aura = (exp(-one * .8) + .5 * exp(-two * 1.1)) * live;
                float beat = .62 + .38 * noise(vec2(base * 1.3 - clock * .55, turn * 4.0)).b;
                float coat = ease(run * .92, run * .10, base + soot * .26 + (grain - .5) * .11);
                float char = clamp(aura * .5 + coat * (.45 + .6 * grain), 0.0, .94) * ease(.0, .5, tide) * veil * (1.0 - .65 * cold);
                o = over(vec4(mix(vec3(.060, .026, .014), vec3(.012, .040, .085), cold) * char, char), o);
                vec3 burnt = mix(warm, white, clamp(line * .55 + tip * .7 + exp(-base * 30.0), 0.0, 1.0)) * line * 1.75 * beat + warm * aura * .42 * beat + BLUE * exp(-one * .16)
                    * live * .10;
                float ring = exp(-abs(base - .55 * (1.0 - exp(-tide * 3.4))) * 46.0) * exp(-tide * 4.6);
                burnt += mix(warm, white, .5) * ring * 1.5 + white * exp(-tide * 9.0) * exp(-base * 7.0) * 1.2 * (1.0 - cold);
                float mask = clamp(max(burnt.r, max(burnt.g, burnt.b)), 0.0, 1.0);
                o = vec4(burnt + o.rgb * (1.0 - mask), mask + o.a * (1.0 - mask));
            }
            vec4 dark = vec4(texture(nightmap, uv).rgb, 1.0);
            float coal = pow(clamp(1.0 - abs(noise(g * 8.0).a * 2.0 - 1.0), 0.0, 1.0), 6.0);
            float bed = exp(-max(far, 0.0) * 16.0) * exp(-max(age, 0.0) * .8);
            dark.rgb += (warm * coal * bed * .85 + BLUE * bed * .10) * (1.0 - rest);
            vec2 q = (p - click) / field * vec2(2.2 / shape, 2.2) + .5;
            vec4 own = texture(inkmap, q) * step(max(abs(q.x - .5), abs(q.y - .5)), .5);
            float wear = art * 1.5 - noise(q * vec2(.5, .67) + .3).r * .8 - length(q - .5) * .5, keep = smoothstep(0.0, .06, wear) * own.a;
            float hot = exp(-max(age, 0.0) * mix(4.6, 9.0, cold)), seam = exp(-abs(wear) * 13.0) * step(.001, art) * step(art, .999) * own.a;
            dark = over(vec4(mix(own.rgb / max(own.a, .001), white, hot), 1.0) * keep, dark);
            dark.rgb += mix(warm, white, .4) * seam * 1.3;
            o = mix(o, dark, shut);
            float thin = far > 0.0 ? 1.0 + rest * 5.0 : 1.0;
            vec3 blaze = white * exp(-abs(far - .0012 * (1.0 - rest)) * 420.0 * thin) * 1.3 + warm * exp(-abs(far) * 90.0 * thin) * .95
                + warm * exp(-abs(far) * 20.0 * thin) * .20;
            blaze *= mix(exp(-max(age - .45, 0.0) * 2.4) * smoothstep(-1.5, -.6, age), 1.0, tide < 3.2 ? 1.0 : 0.0) * exp(-gap * 9.0) * smoothstep(.84, 1.05, tide)
                * (1.0 - .45 * rest) * (.72 + .5 * noise(g * 3.1 + vec2(clock * .4, -clock * .3)).b);
            if (tide > .9 && age > -1.3 && age < 1.5) {
                float flame = 0.0, last = age, lean = noise(vec2(g.x * 1.7, g.y * 1.2 + clock * .32)).g - .5;
                for (int i = 1; i <= 8; i++) {
                    float h = float(i) * .0165 * unit;
                    float fa = tide - burnat(p + vec2(lean * h * 1.5, h));
                    flame += flare(last, fa) * (1.0 - float(i) / 9.0);
                    last = fa;
                }
                float lick = noise(vec2(g.x * 4.5, g.y * 2.3 + clock * .62)).r;
                flame *= smoothstep(.34, .80, lick) * ease(-1.3, -.8, age);
                vec3 tone = mix(mix(BLUE * .95, vec3(.05, .24, .80), cold), warm * 1.05, smoothstep(.30, 1.05, flame));
                tone = mix(tone, white, smoothstep(1.5, 2.9, flame) * .75);
                blaze += tone * min(flame, 1.6) * .62;
            }
            float puff = tide - burnat(p + vec2(0.0, unit * .10));
            float smoke = exp(-abs(puff - .25) * 2.2) * smoothstep(.42, .85, noise(g * vec2(1.5, 1.0) + vec2(slow * .1, clock * .30)).g) * smoothstep(2.2, 4.2, tide)
                * (1.0 - cold * .7) * (1.0 - shut);
            o = over(vec4(vec3(.050, .044, .042) * smoke, smoke * .62), o);
            float cover = clamp(max(blaze.r, max(blaze.g, blaze.b)) * 1.05, 0.0, 1.0);
            o = vec4(blaze + o.rgb * (1.0 - cover), cover + o.a * (1.0 - cover));
            float coreon = grow * ease(1.75, 1.25, tide);
            vec3 core = white * exp(-base * mix(190.0, 60.0, grow)) * 2.4 + warm * exp(-base * mix(46.0, 15.0, grow)) * .85;
            float mass = clamp(max(core.r, core.g) * coreon, 0.0, 1.0);
            color = vec4(core * coreon * flick + o.rgb * (1.0 - mass * .8) + burst(p), mass + o.a * (1.0 - mass) + keep * shut * (1.0 - hot) * (1.0 - cover) * (1.0 - mass));
        }`;
    const stage = base + blow + `
        in vec2 uv; out vec4 color;
        uniform sampler2D nightmap;
        uniform float ember;
        void main() {
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view;
            vec4 o = vec4(texture(nightmap, uv).rgb, 1.0);
            vec2 hc = (p - heart) / unit;
            float hr = length(hc), throb = .72 + .55 * pulse;
            o.rgb += ember * (HOT * exp(-hr * 250.0 / throb) * 2.6 + FIRE * exp(-hr * 62.0 / throb) * .72 + BLUE * exp(-hr * 9.5) * .10 * throb);
            o.rgb += ember * mix(FIRE, HOT, .3) * exp(-abs(hc.y) * 420.0) * exp(-abs(hc.x) * 7.0) * .34 * throb;
            o.rgb += burst(p);
            color = o;
        }`;
    const yearvert = base + `
        in vec2 corner; out vec2 uv;
        uniform vec4 plate;
        void main() {
            uv = corner * .5 + .5;
            uv.y = 1.0 - uv.y;
            vec2 px = plate.xy + corner * vec2(2.0, -.5) * plate.zw;
            gl_Position = vec4(px.x / view.x * 2.0 - 1.0, 1.0 - px.y / view.y * 2.0, 0.0, 1.0);
        }`;
    const year = base + `
        in vec2 uv; out vec4 color;
        uniform sampler2D inkmap;
        uniform vec4 digits, warmth;
        uniform float show, gone, shade;
        void main() {
            int slot = int(clamp(floor(uv.x * 4.0), 0.0, 3.0));
            vec2 q = vec2((digits[slot] + fract(uv.x * 4.0)) / 10.0, uv.y);
            float a = textureGrad(inkmap, q, dFdx(uv) * vec2(.4, 1.0), dFdy(uv) * vec2(.4, 1.0)).r;
            float mist = textureLod(inkmap, q, 4.6).r;
            float n = noise(uv * vec2(1.5, .5) + vec2(0.0, clock * .11)).r, m = noise(uv * vec2(5.0, 1.7) + vec2(0.0, clock * .4)).a;
            float on = smoothstep(0.0, .16, show * 1.5 - n - .12) * smoothstep(0.0, .16, (1.0 - gone) * 1.5 - n - .12);
            float rim = (1.0 - on) * smoothstep(0.0, .10, show * 1.5 - n) * step(gone, .99);
            vec3 burnt = mix(FIRE * .9, HOT, smoothstep(.25, .9, m * .7 + (1.0 - uv.y) * .15 + uv.y * .35));
            vec3 frost = mix(ICE * 1.02, BLUE * .92, smoothstep(.15, .95, uv.y + (m - .5) * .35));
            vec3 col = mix(burnt, frost, shade) * (.74 + .20 * pulse);
            col = mix(col, mix(HOT, vec3(.92, .98, 1.0), shade) * 1.15, warmth[slot] * .72);
            col *= 1.0 - .34 * smoothstep(.55, .95, m) * (1.0 - warmth[slot]);
            vec3 halo = mix(FIRE, BLUE, shade) * mist * (.18 + .20 * pulse + warmth[slot] * .30);
            color = vec4(col * a * on + HOT * a * rim * .9 + halo * on, a * on);
        }`;
    const textvert = base + `
        in vec2 corner; out vec2 uv;
        uniform vec4 frame;
        void main() {
            uv = corner * .5 + .5;
            uv.y = 1.0 - uv.y;
            vec2 px = frame.xy + vec2(corner.x, -corner.y) * frame.zw;
            gl_Position = vec4(px.x / view.x * 2.0 - 1.0, 1.0 - px.y / view.y * 2.0, 0.0, 1.0);
        }`;
    const text = base + `
        in vec2 uv; out vec4 color;
        uniform sampler2D inkmap;
        uniform vec4 frame;
        uniform float show, gone, shade, glow, sweep, own, wipe, faint;
        void main() {
            vec4 pix = texture(inkmap, uv);
            float a = own > .5 ? pix.a : pix.r;
            float mist = own > .5 ? textureLod(inkmap, uv, 5.0).a : textureLod(inkmap, uv, 4.6).r;
            vec2 q = uv * frame.zw / unit;
            float n = noise(q * 1.1 + frame.x * .001).r;
            float run = mix(abs(uv.x - .5) * 2.0, uv.x, wipe);
            float key = show * 1.75 - run - n * .38 - .06;
            float left = (1.0 - gone) * 1.75 - (1.0 - uv.y) * .35 - n * .95 - .14;
            float on = smoothstep(0.0, .10, key) * smoothstep(0.0, .06, left);
            float edge = exp(-abs(key) * 9.0) * step(.001, show) * step(show, .999) + exp(-abs(left) * 14.0) * step(.001, gone);
            float shine = exp(-pow((uv.x - sweep) * 7.0 + (uv.y - .5) * .5, 2.0));
            vec3 frost = mix(vec3(.90, .97, 1.0), mix(ICE, BLUE, .42), smoothstep(.12, .92, uv.y));
            vec3 burnt = mix(HOT, FIRE, smoothstep(.10, .88, uv.y + (noise(q * 3.0 + vec2(0.0, clock * .3)).a - .5) * .5));
            vec3 col = own > .5 ? pix.rgb / max(pix.a, .001) : mix(frost, burnt, shade) * (.90 + .14 * pulse);
            col += shine * mix(ICE, HOT, shade) * .75;
            vec2 brim = min(uv, 1.0 - uv) * frame.zw / unit;
            vec3 halo = mix(BLUE, FIRE, shade) * mist * glow * (.55 + .45 * pulse) * smoothstep(0.0, .4, key) * smoothstep(0.0, .3, left);
            halo *= mix(1.0, smoothstep(0.0, .05, min(brim.x, brim.y)) * (1.0 - a * on), own);
            color = vec4(col * a * on + mix(HOT, ICE, .25) * a * edge * .85 + halo, a * on) * (1.0 - faint);
        }`;
    const codevert = base + `
        in vec2 corner; out vec2 uv; out float deep;
        uniform mat4 room;
        uniform vec2 middle;
        uniform float eye;
        void main() {
            uv = corner * .5 + .5;
            vec4 w = room * vec4(uv.x - .5, uv.y, 0.0, 1.0);
            float k = (eye + w.z) / eye;
            deep = w.z;
            vec2 px = middle * k + w.xy * unit;
            gl_Position = vec4(px.x / view.x * 2.0 - k, k - px.y / view.y * 2.0, 0.0, k);
        }`;
    const code = base + `
        in vec2 uv; in float deep; out vec4 color;
        uniform sampler2D inkmap;
        uniform vec2 screen;
        uniform vec4 pace;
        uniform float gone, ends[32];
        void main() {
            vec4 pix = texture(inkmap, uv);
            float high = 1.0 - gl_FragCoord.y / screen.y;
            float row = floor(uv.y * pace.z), t = clock - pace.x - row * pace.y;
            float run = min(t / pace.w, ends[int(clamp(row, 0.0, 31.0))] + .012), stop = ends[int(clamp(row, 0.0, 31.0))] * pace.w;
            float back = run - uv.x;
            float on = step(0.0, back);
            float hot = exp(-max(back, 0.0) * 9.0) * on * exp(-max(t - stop, 0.0) * 5.0);
            float band = abs(fract(uv.y * pace.z) - .5);
            float caret = exp(-abs(back) * 420.0) * ease(.40, .30, band) * step(0.0, t) * exp(-max(t - stop, 0.0) * 7.0) * step(.03, ends[int(clamp(row, 0.0, 31.0))]);
            float fog = exp(-max(deep, 0.0) * .34) * smoothstep(-1.55, -.9, deep) * (1.0 - gone) * ease(.84, .70, high);
            vec3 col = pix.rgb * (.95 + .25 * pulse);
            col = mix(col, HOT * 1.5, hot * .9) + mix(HOT, FIRE, .3) * hot * textureLod(inkmap, uv, 3.0).a * .8;
            color = vec4((col * pix.a * on + (HOT * 1.6 + FIRE * .6) * caret) * fog, pix.a * on * fog);
        }`;
    const birdvert = base + wings + `
        in vec2 corner; out vec2 spot, own; out float turn; flat out int plate; flat out vec4 kind, sheet;
        uniform float fine, still;
        void main() {
            plate = gl_InstanceID;
            vec4 seat = texelFetch(rigmap, ivec2(0, plate), 0), low = texelFetch(rigmap, ivec2(3, plate), 0);
            kind = texelFetch(rigmap, ivec2(1, plate), 0);
            sheet = texelFetch(rigmap, ivec2(2, plate), 0);
            own = low.xy + corner * sheet.zw / fine;
            sheet.xy -= low.xy * fine;
            spot = seat.xy + rot(seat.z) * own;
            vec3 q = pose(plate, spot, beat);
            turn = q.z;
            gl_Position = still > .5 ? vec4(spot / vec2(768.0, 512.0) - 1.0, 0.0, 1.0) : vec4(q.x / view.x * 2.0 - 1.0, 1.0 - q.y / view.y * 2.0, 0.0, 1.0);
        }`;
    const birdfrag = base + `
        in vec2 spot, own; in float turn; flat in int plate; flat in vec4 kind, sheet; out vec4 color;
        uniform sampler2D birdmap, ordermap, seedmap;
        uniform float show, gone, blaze, drawn, wane, amp, fine, still, reach;
        vec4 steel(vec2 at, float lod) {
            vec2 size = vec2(textureSize(birdmap, 0));
            if (lod > 0.0) return textureLod(birdmap, at / size, lod);
            vec2 mid = floor(at - .5) + .5, f = at - mid;
            vec2 a = f * (-.5 + f * (1.0 - .5 * f)), b = 1.0 + f * f * (-2.5 + 1.5 * f), c = f * (.5 + f * (2.0 - 1.5 * f)), d = f * f * (-.5 + .5 * f), e = b + c;
            vec2 low = (mid - 1.0) / size, top = (mid + 2.0) / size, own = (mid + c / e) / size;
            vec4 sum = textureLod(birdmap, own, 0.0) * e.x * e.y;
            sum += textureLod(birdmap, vec2(own.x, low.y), 0.0) * e.x * a.y + textureLod(birdmap, vec2(own.x, top.y), 0.0) * e.x * d.y;
            sum += textureLod(birdmap, vec2(low.x, own.y), 0.0) * a.x * e.y + textureLod(birdmap, vec2(top.x, own.y), 0.0) * d.x * e.y;
            return sum / (e.x * e.y + e.x * (a.y + d.y) + e.y * (a.x + d.x));
        }
        float lum(vec2 at) { vec4 c = steel(at, .01); return dot(c.rgb, vec3(.30, .55, .15)); }
        bool seen(vec2 at) { return abs(int(texelFetch(seedmap, ivec2(at * .5), 0).r * 255.0 + .5) - 1 - plate) == 0; }
        void main() {
            float px = min(.5 * (length(dFdx(own)) + length(dFdy(own))), 14.0);
            vec2 at = sheet.xy + own * fine, h = spot - vec2(935.4, 579.5);
            vec4 c = steel(at, log2(px * fine));
            float dist = (c.a - .5) * 16.0, cover = clamp(dist / px + .5, 0.0, 1.0), bright = dot(c.rgb, vec3(.30, .55, .15));
            vec2 edge = -vec2(dFdx(dist), dFdy(dist));
            if (still > .5) {
                if (dist < -reach) discard;
                color = still > 1.5 ? vec4(vec3(float(plate + 1) / 255.0), 1.0) : vec4(c.rgb, 1.0);
                return;
            }
            if (drawn > 0.0) {
                vec2 e = vec2(max(px, 1.3) * fine, 0.0);
                float line = smoothstep(.07, .30, length(vec2(lum(at + e) - lum(at - e), lum(at + e.yx) - lum(at - e.yx)))) * cover * .75;
                line = max(line, exp(-pow(dist / (px * .7 + .55), 2.0)));
                bool top = seen(spot) || seen(spot + vec2(3.0, 0.0)) || seen(spot - vec2(3.0, 0.0)) || seen(spot + vec2(0.0, 3.0)) || seen(spot - vec2(0.0, 3.0));
                if (!top) line = cover = 0.0;
                float order = texture(ordermap, spot / vec2(1536.0, 1024.0)).r;
                float since = drawn * 1.06 - order - (noise(spot * .0042).g - .5) * .05 * smoothstep(0.0, .05, order);
                float on = smoothstep(0.0, .012, since) * (1.0 - wane);
                vec3 ink = mix(HOT * 1.6, mix(ICE, BLUE, .30) * 1.25, smoothstep(0.0, .20, since));
                color = vec4(ink * line * on * (.85 + .55 * pulse) + BLUE * cover * on * .10, 0.0);
                return;
            }
            float far = length(h * vec2(1.0, 1.15)) / 900.0, n = noise(spot * .0021).r - .5, s = clamp(own.x / kind.z, 0.0, 1.0);
            float join = ease(0.0, .34, show * 1.34 - kind.w), left = (1.0 - gone) * 1.55 - far - n * .5 - .16;
            float alive = smoothstep(0.0, .5, join) * smoothstep(0.0, .06, left) * cover;
            if (alive < .003) discard;
            float cold = smoothstep(.16, .46, c.b - c.r) * smoothstep(.55, .92, c.b), warm = smoothstep(.08, .40, c.r - c.b), wave = exp(-fract(beat - far * .55) * 4.2);
            vec3 col = c.rgb * mix(mix(vec3(.40, .50, .66), vec3(.86, .92, 1.0), ease(.12, .80, bright)), vec3(.98, .84, .72), warm) * (1.0 + turn * .55) * (.84 + .16 * light);
            col += c.rgb * cold * (.45 + .40 * pulse + 1.20 * wave) + BLUE * cold * wave * .25;
            col += FIRE * warm * bright * (.12 + .50 * pulse);
            edge *= exp(-max(dist, 0.0) / 1.8) / max(length(edge), 1e-4);
            col += ((ICE * .45 + BLUE * .55) * max(edge.y, 0.0) * .42 + FIRE * max(-edge.y, 0.0) * .34) * (.25 + bright);
            col += FIRE * bright * ease(520.0, 800.0, spot.y + .22 * abs(spot.x - 880.0)) * (.16 + .20 * pulse);
            if (kind.x < .5) col += (ICE * .5 + BLUE) * exp(-dot(h, h) / 5200.0) * (.06 + .60 * pulse) * (.10 + bright);
            vec2 e = spot - vec2(937.3, 275.9);
            if (kind.x == 1.0) col += c.rgb * exp(-dot(e, e) / 90.0) * (.30 + .90 * pulse) + BLUE * exp(-dot(e, e) / 420.0) * (.05 + .22 * pulse);
            float run = .5 + .95 * sin(beat * PI - .6 - kind.y * .10 - kind.x * .15);
            col += vec3(.70, .86, 1.0) * exp(-pow((s - run) * 4.5, 2.0)) * bright * bright * 1.2 * min(amp, 1.0) * step(2.5, kind.x);
            float lick = noise(vec2(own.x * .0016 - clock * .35, own.y * .006 + kind.y * .17)).g;
            float heat = blaze * smoothstep(.40, 1.02, s) * step(2.5, kind.x) * (kind.x == 4.0 || kind.x == 5.0 ? .35 : 1.0) * (.45 + .75 * lick);
            vec3 glow = mix(mix(vec3(.45, .04, .01), FIRE * 1.2, smoothstep(.2, .7, heat)), HOT * 1.25, smoothstep(.62, 1.05, heat));
            col = mix(col, glow * (.35 + bright * 1.7), min(heat * 1.1, .92));
            col += (FIRE * 1.3 + HOT * .5 * heat) * exp(-max(dist, 0.0) / 1.6) * heat * .8;
            float lock = join * (1.0 - join) * 4.0;
            col += mix(FIRE * 1.4, HOT, .4) * (exp(-max(dist, 0.0) * .45) * 1.1 + .22) * lock;
            col += mix(FIRE, ICE, .35 + .5 * n) * exp(-abs(left) * 20.0) * step(.001, gone) * 1.2;
            color = vec4(col, 1.0) * alive;
        }`;
    const plume = base + `
        uniform sampler2D picmap;
        uniform float side;
        out vec4 color;
        const vec2 EYE = vec2(.4255, .181), PER = vec2(.0245, .0245 / .5625);
        const float STEP = 1.085, MANY = 86.0;
        vec4 dice(float id, float seed) {
            uvec4 v = uvec4(uint(id), uint(seed), uint(id * 7.0 + seed), 7u) * 1664525u + 1013904223u;
            v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
            v ^= v >> 16u;
            v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
            return vec4(v >> 8u) / 16777216.0;
        }
        vec4 feather(vec2 w, vec2 root, vec2 way, float size, float wide, vec4 h, vec3 skin, float soft, inout float shade) {
            vec2 d = (w - root) / size, cross = vec2(-way.y, way.x);
            float s = dot(d, way), x = dot(d, cross);
            if (s < -.02 || s > 1.25 || abs(x) > .55) return vec4(0.0);
            x -= (h.z - .5) * .34 * s * s;
            float hand = step(0.0, x), ax = abs(x), from = s - ax * 1.12 + ax * ax * .9;
            if (from < 0.0 || from > 1.0) return vec4(0.0);
            float form = wide * smoothstep(-.12, .36, from) * pow(1.0 - from * from, .62), k = from * 92.0 + hand * 26.0, f = abs(fract(k) - .5) * 2.0;
            vec4 b = dice(floor(k) + floor(h.x * 911.0), 6.0 + hand);
            float tie = dice(floor(k * .16 + h.y * 9.0), 23.0 + hand + floor(h.x * 31.0) * 2.0).x;
            float even = ax / max(form, .0005), u = min(ax / max(form * (.84 + .22 * b.x - .30 * smoothstep(.72, 1.0, tie)), .0005), 4.0);
            shade = max(shade, ease(1.75, .75, even) * smoothstep(0.0, .12, from) * ease(1.0, .93, from));
            float gap = mix(.04, .66, u * u * u) * (.6 + .8 * b.y), edge = .20 + soft * 2.0;
            float hair = mix(ease(1.0 - gap + edge, 1.0 - gap - edge, f), 1.0 - gap * .55, min(soft * 1.6, 1.0));
            float solid = hair * ease(1.0 + soft * .5, .72 - soft * .5, u) * ease(1.0, .985, from);
            float shaft = exp(-ax * ax / (.00003 + .00022 * soft)) * ease(.98, .55, s);
            float bars = smoothstep(.15, .75, sin(from * (15.0 + 7.0 * h.y) + h.w * 6.3) * .5 + .5);
            float lit = mix(.22, 1.10, smoothstep(.05, .85, s)) * (.68 + .60 * h.y) * mix(1.0, .55 + .55 * bars, .30 + .60 * h.x);
            lit *= (.84 + .32 * b.z) * (.86 + .28 * tie) * (1.10 - .34 * f * f * (1.0 - soft)) * (1.0 + .26 * (hand * 2.0 - 1.0) * dot(cross, vec2(-.522, -.853)));
            lit *= mix(.80, 1.04, smoothstep(0.0, .6, u)) + .22 * smoothstep(.70, 1.0, max(s, u * .92));
            vec3 ink = mix(skin * lit, skin * 1.25 + vec3(.05, .06, .075), shaft * .65);
            return vec4(ink, 1.0) * max(solid, shaft * step(s, .97) * .95);
        }
        vec3 plumage(vec2 w, float texel) {
            float r = length(w), a = atan(w.y, w.x), last = floor(log(max(r, .9) / .90) / log(STEP));
            if (r < .97) return vec3(0.0);
            vec3 all = hazy(picmap, EYE + w * PER, .005) * (.18 + .30 * noise(vec2(a / PI * 9.0, r * .22)).r);
            for (int j = 0; j < 7; j++) {
                float row = last - float(j);
                if (row < 0.0) break;
                float at = .90 * pow(STEP, row), big = smoothstep(.9, 2.3, at), size = mix(.30, .80, big), wide = mix(.150, .235, big), odd = mod(row, 2.0) * .5;
                float cell = floor((a / (2.0 * PI) + .5) * MANY + odd), soft = max(smoothstep(1.7, 2.9, r) * .5, smoothstep(.30, .75, 92.0 * texel / size));
                float shade = 0.0;
                vec4 sum = vec4(0.0);
                for (int i = -4; i <= 4; i++) {
                    float id = mod(cell + float(i), MANY) + row * 131.0;
                    vec4 h = dice(id, 3.0), g = dice(id, 11.0);
                    float turn = ((cell + float(i) + .5 + (h.w - .5) * .8 - odd) / MANY - .5) * 2.0 * PI, tall = size * (.78 + .44 * g.z);
                    float lean = (g.y - .5) * .42 + sin(turn * 2.0 + 1.3) * .22 + sin(turn * 5.0 - .6) * .10;
                    vec2 ray = vec2(cos(turn), sin(turn)), root = ray * at * (1.0 + (g.x - .5) * .10), way = ray * cos(lean) + vec2(-ray.y, ray.x) * sin(lean);
                    vec2 spot = EYE + (root + way * tall * .55) * PER;
                    vec3 skin = mix(hazy(picmap, spot, .0025), hazy(picmap, spot, .007071), .4) * 1.75 + vec3(.010, .012, .016);
                    skin += BLUE * exp(-(at - .9) * 5.5) * .10;
                    sum = over(feather(w, root, way, tall, wide * (.85 + .3 * g.w), h, skin, soft, shade), sum);
                }
                all = all * (1.0 - .58 * shade) * (1.0 - sum.a) + sum.rgb;
            }
            return all * smoothstep(.99, 1.16, r);
        }
        void main() {
            float texel = 5.6 / side;
            vec2 w = gl_FragCoord.xy * texel - 2.8;
            vec3 all = vec3(0.0);
            for (int i = 0; i < 4; i++) all += plumage(w + (vec2(i & 1, i >> 1) - .5) * texel * .5, texel * .5) * .25;
            color = vec4(all, 1.0);
        }`;
    const picture = base + `
        in vec2 uv; out vec4 color;
        uniform sampler2D picmap, heromap, plumemap, rimmap;
        uniform vec4 crop, rear, gate;
        uniform vec3 lens;
        uniform vec2 drift, act, screen;
        uniform float grade, kind, veil;
        const vec2 KNOB = vec2(.529, .618), LEFT = vec2(.4255, .181), RIGHT = vec2(.5125, .181);
        vec3 pick(vec2 q) { return texture(picmap, q).rgb; }
        vec2 aim(vec3 ray, vec3 at) {
            vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), at));
            float d = dot(ray, at);
            return d > .05 ? vec2(dot(ray, side), dot(ray, cross(at, side))) / d : vec2(9.0);
        }
        float slab(vec2 h, vec2 size, float soft) { vec2 e = 1.0 - smoothstep(size - soft, size + soft, abs(h)); return e.x * e.y; }
        float studio(vec2 n) {
            float up = sqrt(max(0.0, 1.0 - dot(n, n)));
            vec3 ray = vec3(2.0 * up * n, 2.0 * up * up - 1.0);
            vec2 h = aim(ray, normalize(vec3(-.72, -.67, .16))), k = aim(ray, normalize(vec3(.98, .20, -.02)));
            float bars = max(ease(.026, .012, abs(h.x)), ease(.030, .014, abs(h.y)));
            return slab(h, vec2(.36, .46), .025) * (1.0 - .9 * bars) * (.45 + .55 * ease(.5, -.5, h.y)) + slab(k, vec2(.05, .72), .04) * .55;
        }
        vec3 optics(vec2 w, float r, float px) {
            const vec2 SUN = vec2(-.522, -.853), MOON = vec2(.971, -.239);
            const float TURN = PI / 4.0, BOW = 1.30;
            float thin = px * .9, a = atan(w.y, w.x), open = lens.y, hole = -9.0, lip = 9.0, near = -9.0, id = 0.0, along = 0.0;
            vec2 n = w / max(r, .001), v = w * (1.0 + .10 * r * r) + drift * 1.6, way = SUN, seat = vec2(cos(lens.z - TURN), sin(lens.z - TURN));
            float sun = dot(n, SUN), high = max(0.0, sun), low = max(0.0, -sun), moon = max(0.0, dot(n, MOON)), prev = length(v + seat * (BOW - open)) - BOW;
            for (int i = 0; i < 8; i++) {
                float b = lens.z + float(i) * TURN;
                seat = vec2(cos(b), sin(b));
                vec2 from = v + seat * (BOW - open);
                float s = length(from) - BOW;
                if (s > 0.0 && prev <= 0.0) { lip = s; near = prev; id = float(i); way = from / (s + BOW); along = atan(seat.x * from.y - seat.y * from.x, dot(seat, from)); }
                hole = max(hole, s);
                prev = s;
            }
            if (hole < 0.0) { lip = 0.0; near = -9.0; }
            float brush = noise(vec2(lip * 1.9 + id * .31, along * .045 + id * .17)).a - .5, face = dot(way, SUN);
            float satin = pow(abs(face), 5.0) * .75 + pow(abs(face), 26.0) * .8 + pow(abs(dot(way, MOON)), 14.0) * .40;
            vec3 steel = mix(vec3(.004, .034, .110), vec3(.020, .360, .860), .16 + .80 * satin) + ICE * satin * satin * .20;
            steel *= (.82 + .55 * brush + .30 * pulse) * (1.0 - .72 * exp(near * 11.0) - .22 * exp(near * 70.0)) * (1.0 - .70 * smoothstep(.76, .848, r));
            steel += BLUE * exp(-lip * 9.0) * (.20 + .26 * pulse) * ease(1.0, .4, r);
            steel = mix(vec3(.004, .010, .024), steel, smoothstep(0.0, thin * 1.6 + .001, lip));
            steel += ICE * exp(-abs(lip - thin * 1.6 - .001) / (thin + .0012)) * (.27 + .63 * smoothstep(-.2, 1.0, -face));
            vec3 deep = vec3(.002, .007, .020) + BLUE * (.10 * exp(-r * r * 3.0) + .20 * exp(min(hole, 0.0) * 12.0)) * (.6 + .6 * pulse);
            for (int i = 0; i < 4; i++) {
                float at = .66 - float(i) * .115, rr = length(w * (1.0 + .05 * float(i)) - drift * (3.0 + 2.5 * float(i)));
                deep += mix(BLUE, ICE, .35) * exp(-abs(rr - at) / (.004 + thin)) * (.10 + .55 * pow(low, 5.0) + .30 * pow(high, 12.0)) * (.55 - .09 * float(i));
                deep += BLUE * ease(at + .03, at, rr) * smoothstep(at - .09, at, rr) * .035;
            }
            vec3 all = mix(steel, deep, ease(thin, -thin, hole));
            float glass = ease(.848, .838, r), rim = pow(min(r / .846, 1.0), 5.0);
            all += (vec3(.80, .92, 1.0) * studio(w * .93) * (.34 + .50 * rim) + mix(BLUE, vec3(.45, .25, 1.0), .45) * rim * (.05 + .16 * pow(low, 3.0))) * glass;
            all += (vec3(.52, .22, 1.0) * studio(-w * 1.22) * .20 + vec3(.10, .85, .70) * studio(w * 1.75) * .15 + vec3(1.0, .55, .18) * studio(-w * 2.3) * .11) * glass;
            float tooth = fract(clamp((r - .848) / .036, 0.0, 1.0) * 3.0), fine = noise(vec2(r * 1.7, .37)).a;
            float shine = pow(abs(sun), 9.0 + 16.0 * fine) * .85 + pow(abs(dot(n, MOON)), 26.0) * .40;
            vec3 ribs = vec3(.006, .010, .018) + vec3(.34, .50, .70) * smoothstep(.55, .95, tooth) * ease(1.0, .97, tooth) * (.05 + .8 * pow(low, 4.0) + .35 * pow(high, 9.0));
            vec3 front = vec3(.012, .017, .027) + vec3(.34, .47, .64) * shine * (.31 + 1.1 * noise(vec2(r * 5.1, .71)).a);
            vec3 outer = vec3(.008, .012, .020) + vec3(.42, .58, .80) * (pow(high, 3.0) * .75 + pow(moon, 6.0) * .55);
            all = mix(mix(mix(all, ribs, smoothstep(.848 - thin, .848 + thin, r)), front, smoothstep(.884 - thin, .884 + thin, r)), outer, smoothstep(.984 - thin, .984 + thin, r));
            float upper = pow(high, 2.0) * .9 + pow(moon, 5.0) * .6 + .05, lower = pow(low, 2.5) * .8 + pow(high, 10.0) * .5 + .06;
            all += vec3(.62, .80, 1.0) * exp(-abs(r - .845) / (.0016 + thin)) * lower * .7;
            all += vec3(.62, .80, 1.0) * (exp(-abs(r - .884) / (.0016 + thin)) * .8 + exp(-abs(r - .984) / (.0014 + thin)) * .7) * upper;
            float turned = a + PI * .75 - (open - .66) * 1.15, part = turned / (PI * .5), mark = turned / PI * 60.0, lod = max(0.0, log2(px * 1399.0));
            vec2 spot = vec2(fract(part), (mod(floor(part), 4.0) + clamp(.5 - (r - .934) / .0915, .02, .98)) / 4.0);
            vec2 rise = vec2(dot(SUN, vec2(-n.y, n.x)) / 1.464, -sun / .366) * .0022;
            float ink = textureLod(rimmap, spot, lod).r, dent = ink - textureLod(rimmap, spot + rise, lod).r;
            all = mix(all, vec3(.60, .74, .90) * (.34 + .75 * shine), ink * .92) + vec3(.70, .85, 1.0) * max(0.0, -dent) * .35;
            all *= 1.0 - .5 * max(0.0, dent) * (1.0 - ink);
            float tick = smoothstep(.44, .46, abs(fract(mark) - .5)) * smoothstep(.888, .890, r) * ease(mod(floor(mark + .5), 5.0) < .5 ? .905 : .898, .896, r);
            return all + vec3(.75, .88, 1.0) * tick * (.12 + .5 * shine);
        }
        vec4 hero(vec2 q) { return texture(heromap, q); }
        vec3 both(vec2 q, vec2 low) { vec4 body = hero(q); return body.rgb + pick(low) * (1.0 - body.a); }
        void main() {
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view, g = p / unit, at = p / view - .5;
            vec2 q = crop.xy + at * crop.zw + drift * .55, low = rear.xy + at * rear.zw - drift * .45;
            vec2 to = (p - gate.xy) / unit;
            float far = length(to), n = noise(g * .9 + .3).r - .5, fine = noise(g * 3.4).a - .5;
            float edge = gate.z * 2.4 - far - n * .34 - fine * .06 + .02;
            float on = smoothstep(0.0, .012, edge);
            vec3 col; float lit = 0.0, keep = 0.0, front = 0.0;
            if (kind < .5) {
                float wing = ease(.40, .30, q.y) * smoothstep(.10, .24, abs(q.x - .535)) * ease(.46, .36, abs(q.x - .50));
                float sway = sin(clock * 77.0) * .0045 * wing;
                float press = act.x * exp(-pow(length((low - KNOB) * vec2(1.0, 1.5)) / .085, 4.0));
                low.y -= press * .013;
                vec2 flow = (low - KNOB) * vec2(1.0, 2.6);
                float ring = length(flow), wave = act.y * .95;
                float rip = exp(-pow((ring - wave) * 24.0, 2.0)) * exp(-act.y * 1.3) * step(.001, act.y);
                low += normalize(flow + .0001) * rip * .010;
                q.y -= act.x * .012 + sin(clock * 2.1) * .003;
                vec4 body = (hero(q + vec2(0.0, sway)) + hero(q - vec2(0.0, sway * .6))) * .5;
                col = body.rgb + pick(low) * (1.0 - body.a);
                lit = (rip * smoothstep(.45, .56, low.y) * 1.5 + act.x * exp(-ring * 15.0) * .85) * (1.0 - body.a) + rip * .30;
            } else if (kind < 1.5) {
                vec2 e = vec2(1.0 / 1600.0, 0.0) * 1.25, f = vec2(0.0, 1.0 / 900.0) * 1.25;
                vec3 side = both(q + e, low + e) - both(q - e, low - e), down = both(q + f, low + f) - both(q - f, low - f);
                float line = smoothstep(.05, .36, length(side) + length(down)), rise = act.x * 1.72 - .58 - (1.0 - q.y) - n * .24 - fine * .05;
                vec3 plan = vec3(.004, .018, .042) + (BLUE * line * .55 + ICE * line * line * (.45 + .35 * pulse)) * mix(1.0, .22, ease(.70, .80, p.y / view.y));
                col = mix(plan, both(q, low), smoothstep(0.0, .14, rise));
                lit = exp(-abs(rise - .03) * 30.0) * (.40 + 1.1 * line) * step(act.x, 1.35);
                float scan = fract(clock * .55) * 1.5 - .25;
                lit += exp(-pow((q.y - 1.0 + scan) * 26.0, 2.0)) * ease(.16, .05, abs(q.x - .43)) * .32;
            } else if (kind < 2.5) {
                vec2 eye = q.x < .469 ? LEFT : RIGHT, w = (q - LEFT) * vec2(1.0, .5625) / .0245, back = rear.xy + (LEFT - crop.xy) / crop.zw * rear.zw;
                float d = length((q - eye) * vec2(1.0, .5625)), r = length(w), open = act.x, blur = max(0.0, act.y), close = ease(.32, .16, crop.z), px = crop.z / screen.x / .0245;
                float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
                float full = ease(mix(1.7, 4.2, close), mix(1.0, 3.0, close), r) * ease(2.78, 2.50, pow(dot(w * w, w * w), .25)) * close;
                vec3 down = vec3(0.0);
                col = vec3(0.0);
                for (int i = 0; i < 8; i++) {
                    float by = 1.0 - (float(i) + grain) * .0115 * blur;
                    col += both(LEFT + (q - LEFT) * by, back + (low - back) * by) / 8.0;
                    if (close > 0.0) down += texture(plumemap, w * by / 5.6 + .5).rgb / 8.0;
                }
                col = mix(col, down * (1.0 + (.35 + .9 * pulse) * vec3(.10, .55, 1.0) * exp(-(r - 1.0) * 4.0)), full);
                float iris = ease(.0245, .017, d) * (1.0 - close);
                col = mix(col * mix(.015, 1.0, ease(.18, .95, open)), hero(q).rgb * (1.25 + 1.0 * pulse) + BLUE * .10, iris * ease(0.0, .22, open));
                col += BLUE * exp(-d * 40.0) * .34 * ease(0.0, .3, open) * (.5 + .8 * pulse) * (1.0 - blur) * (1.0 - .8 * full);
                if (lens.x > 0.0 && r < 1.02) col = mix(col, optics(w, r, px), lens.x * ease(1.0 + px, 1.0 - px, r));
            } else {
                vec4 body = hero(q);
                keep = body.a;
                front = ease(.36, .60, q.x);
                float calm = ease(.56, .40, length((q - vec2(.585, .370)) * vec2(1.0, 1.75))) * .9, run = act.y * (1.0 - calm);
                col = vec3(0.0);
                for (int i = 0; i < 16; i++) col += hazy(picmap, low + vec2((float(i) - 7.5) / 16.0 * run, 0.0), max(run / 16.0, rear.z / screen.x)) / 16.0;
                col = mix(col, hazy(picmap, low, .03), ease(.085, .062, length((low - vec2(.806, .578)) * vec2(1.0, .62))));
                col = body.rgb + col * (1.0 - body.a);
                float line = noise(vec2(q.x * .10 + clock * .9, q.y * 5.0)).a;
                float glow = smoothstep(.40, .95, dot(body.rgb, vec3(.3, .55, .15))) * ease(.10, -.02, body.r - body.b) * ease(.54, .36, q.x);
                lit = pow(line, 5.0) * (1.0 - calm) * (1.0 - keep * .92) * 1.35 + glow * .55;
            }
            float cold = smoothstep(.10, .55, col.b - col.r * .9);
            col += col * cold * pulse * .75;
            float mean = dot(col, vec3(.3, .55, .15));
            float own = keep * max(front, smoothstep(-.02, .14, col.r - col.b));
            col = mix(col, vec3(mean) * vec3(.30, .66, 1.05), grade * .85 * (1.0 - own)) * mix(1.0, mix(.50, 1.05, own), grade);
            col = min(col, 1.0);
            col = mix(col, col * col * (3.0 - 2.0 * col), .35);
            col += mix(ICE, BLUE, .4) * lit;
            col *= 1.0 - .55 * smoothstep(.45, 1.05, length((uv - .5) * vec2(1.05, 1.1)));
            col *= view.y > view.x ? 1.0 - .90 * smoothstep(.62, .80, p.y / view.y) : 1.0 - .66 * smoothstep(.62, .96, p.y / view.y);
            float rim = exp(-abs(edge) * 46.0) * step(.001, gate.z) * step(gate.z, .995), burnt = exp(-max(edge, 0.0) * 13.0) * step(gate.z, .995);
            col = mix(col, col * vec3(.35, .20, .14), burnt * gate.w * .8);
            vec3 seam = mix(ICE * 1.1 + BLUE * .3, HOT * .8 + FIRE * .9, gate.w) * rim * (.7 + fine);
            float away = smoothstep(0.0, .14, (1.0 - veil) * 1.5 - (n + .5) * .8 - .30);
            color = vec4(col * on + seam * 1.25, on) * away;
        }`;
    const panevert = base + `
        in vec2 corner; out vec2 uv; out float deep;
        uniform mat4 room;
        uniform vec2 middle;
        uniform float eye;
        void main() {
            uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
            vec4 w = room * vec4(corner.x, -corner.y, 0.0, 1.0);
            float k = max((eye + w.z) / eye, .02);
            deep = w.z;
            vec2 px = middle * k + w.xy * unit;
            gl_Position = vec4(px.x / view.x * 2.0 - k, k - px.y / view.y * 2.0, 0.0, k);
        }`;
    const pane = base + `
        in vec2 uv; in float deep; out vec4 color;
        uniform sampler2D picmap;
        uniform float show, heat;
        void main() {
            vec2 half2 = vec2(1.0, .672), c = (uv * 2.0 - 1.0) * half2;
            vec2 e = abs(c) - half2 + .045;
            float d = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - .045;
            float w = max(fwidth(d), .0005);
            float in1 = ease(w, -w, d);
            float scan = show * 1.25 - (1.0 - uv.y) - .10;
            float on = smoothstep(0.0, .02, scan);
            vec3 col = texture(picmap, uv).rgb * 1.06, mass = hazy(picmap, uv, .025);
            col *= mix(1.0, .42, smoothstep(.32, .70, max(mass.r, max(mass.g, mass.b))));
            col += BLUE * .05 + ICE * exp(-pow((uv.x + uv.y * .55 - fract(clock * .22 + deep * .3) * 2.6 + .5) * 5.0, 2.0)) * .16;
            float line = exp(-abs(d + .006) / (w + .0035)) * (.55 + .35 * pulse);
            col += mix(ICE, HOT, heat) * line + mix(BLUE, FIRE, heat) * exp(d * 26.0) * .30;
            float grid = max(smoothstep(.94, 1.0, abs(fract(uv.x * 16.0) * 2.0 - 1.0)), smoothstep(.94, 1.0, abs(fract(uv.y * 11.0) * 2.0 - 1.0)));
            vec3 bare = BLUE * (.10 + grid * .42) * step(scan, 0.0) * smoothstep(-.55, 0.0, scan);
            vec3 beam = ICE * exp(-abs(scan) * 60.0) * step(show, .995) * 1.4;
            float fade = smoothstep(-1.75, -1.25, deep), a = in1 * on * .97;
            color = vec4((col * on + bare + beam) * in1 * fade, a * fade);
        }`;
    const globe = base + `
        in vec2 uv; out vec4 color;
        uniform vec4 ball, orbit;
        uniform float side, trail, show;
        void main() {
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view, q = (p - ball.xy) / ball.z;
            float r = length(q);
            if (r > 3.4) { color = vec4(0.0); return; }
            vec4 o = vec4(0.0);
            if (side > 0.0) {
                float z = sqrt(max(0.0, 1.0 - r * r)), w = fwidth(r);
                float disc = ease(1.0 + w, 1.0 - w, r);
                float sun = clamp(dot(vec3(q, z), normalize(vec3(-.55, -.62, .56))), 0.0, 1.0);
                vec3 sea = vec3(.006, .022, .046) + vec3(.012, .070, .140) * sun + BLUE * pow(1.0 - z, 3.2) * (.55 + .35 * pulse);
                sea += ICE * pow(sun, 28.0) * .16;
                o = vec4(sea, 1.0) * disc;
                float air = exp(-max(r - 1.0, 0.0) * 8.5) * (1.0 - disc);
                float day = .45 + .55 * clamp(dot(q / max(r, .001), normalize(vec2(-.55, -.62))) * .5 + .5, 0.0, 1.0);
                o.rgb += (BLUE * .62 + ICE * .10) * air * day * (.75 + .30 * pulse);
                o *= show;
            }
            if (trail > 0.0) {
                vec2 t = rot(-orbit.w) * q;
                vec2 f = vec2(t.x, t.y / orbit.x);
                float rad = length(f), ang = atan(f.y, f.x);
                float back = mod(orbit.y - ang, 2.0 * PI);
                float on = step(0.0, f.y * side) * (side < 0.0 ? smoothstep(.985, 1.0, r) : 1.0);
                float age = back / max(trail, .01);
                float n = noise(vec2(ang * .8 - clock * .25, rad * .5)).a - .5;
                float wide = .010 + .030 * min(age, 1.0) + .010 * pulse;
                float band = exp(-pow((rad - orbit.z - n * .11 * min(age * 1.4, 1.0)) / wide, 2.0)) * step(age, 1.0) * pow(max(1.0 - age, 0.0), .8);
                float veil = exp(-abs(rad - orbit.z - n * .16) * 11.0) * max(1.0 - age, 0.0) * .34;
                vec3 heat = mix(HOT * 1.5, FIRE * 1.15, smoothstep(0.0, .30, age));
                heat = mix(heat, BLUE * .9, smoothstep(.45, 1.0, age));
                o.rgb += (heat * band * 1.15 + mix(FIRE, BLUE, smoothstep(.2, .8, age)) * veil) * on;
            }
            color = o;
        }`;
    const ash = base + fire + seats + spark + `
        uniform vec4 olds;
        uniform float tick, leave, shade, slam, full, gather, stride;
        vec2 path(float t, float tb, vec2 goal, float m) {
            float s1 = from.z, s2 = from.w, age = max(0.0, t - tb), k = unit / 1000.0;
            vec4 n = noise(from.xy / unit * .86 + vec2(t * .030, t * .045) + s1 * .06);
            float up = age * (30.0 + 170.0 * s1 * s1) * (1.0 + age * .30) * k;
            vec2 pos = from.xy + vec2((n.r - .5) * 330.0 * min(age, 2.4), (n.g - .5) * 210.0 * min(age, 2.0)) * k - vec2(0.0, up);
            vec2 off = rot((1.0 - m) * 1.9 * (s1 - .3) * step(.001, m) * m * 4.0) * (pos - goal);
            vec2 at = goal + off * (1.0 - m);
            vec4 e = noise(goal / unit * 2.3 + vec2(t * .21, -t * .17) + s2);
            return at + (e.rg - .5) * unit * m * (.010 + .10 * step(.93, s1) + slam * (.25 + s2 * 1.1));
        }
        vec2 fling(float t, float s1, float s2) {
            vec2 way = aim(fract(s1 * 57.0) + tone.a);
            way.y = way.y * .75 - .55;
            float pace = (.12 + .95 * pow(fract(s2 * 23.0), 2.0)) * unit * 1.5;
            vec4 n = noise(vec2(s1, s2) * 3.0 + t * .22);
            return click + way * pace * (1.0 - exp(-t * 2.4)) / 2.4 + vec2((n.r - .5) * .18 * t, .26 * t * t) * unit;
        }
        void main() {
            float s1 = from.z, s2 = from.w;
            if (tide < 3.2 && gl_InstanceID % 24 == 5) {
                float t = tide - pow(s2, 1.7) * 2.1, life = .45 + s1 * .85;
                if (t > 0.0 && t < life) {
                    float left = 1.0 - t / life;
                    vec3 col = fract(s1 * 9.0) > mix(.86, .14, cold) ? mix(BLUE, ICE, left) : mix(FIRE * .8, HOT * 1.3, left * left);
                    soft = 0.0;
                    draw(fling(t, s1, s2), fling(max(0.0, t - stride * 1.45), s1, s2), vec4(col, .85) * smoothstep(0.0, .3, left), mix(.9, 2.2, s2) * unit / 900.0, .06);
                    return;
                }
            }
            float tb = burnat(from.xy), age = tide - tb;
            if (age <= 0.0 || leave >= 1.0 || cold > .5 && tb < 3.2) { hide(); return; }
            float go = max(tb + .30 + s2 * .55, 4.75 + s2 * .85), m = ease(go, go + .95 + s1 * .35, tide) * gather;
            vec2 now = digitat(gl_InstanceID, digits), old = digitat(gl_InstanceID, olds);
            vec2 at = path(tide, tb, mix(old, now, tick), m);
            vec2 was = path(tide - stride, tb, mix(old, now, max(0.0, tick - .10)), ease(go, go + .95 + s1 * .35, tide - stride) * gather);
            float heat = max(exp(-age * 2.6), m * .92), solid = (1.0 - heat) * .88;
            vec3 glow = fract(s2 * 7.7) > mix(.62, .16, cold) ? mix(BLUE, ICE, heat) * (.7 + .7 * heat) : mix(FIRE, HOT, heat * heat) * (.55 + .8 * heat);
            glow = mix(glow, mix(BLUE * 1.1, ICE * 1.2, fract(s2 * 13.1)), shade * step(.12, fract(s1 * 23.0)));
            vec4 col = vec4(mix(ink.rgb * (.62 + .30 * s2), glow, max(heat * .92, m)), solid * (1.0 - m));
            float tired = mix(1.0, .16 + .5 * step(.72, s1), smoothstep(.7, 2.3, age) * (1.0 - m));
            if (tb < 3.2) tired *= mix(exp(-age * 4.0), 1.0, smoothstep(3.5, 4.3, tide));
            col *= smoothstep(0.0, .05, age) * tired * mix(1.0, (.40 + .20 * pulse) * (1.0 - .58 * full), m) * (1.0 - leave);
            float size = mix(.9, 2.7, s1 * s1) * unit / 1000.0 * mix(1.55, .92, m);
            soft = 0.0;
            if (fract(s1 * 41.0) > .986) { size *= mix(5.5, 1.0, m); soft = 1.0 - m; col *= mix(.30, 1.0, m); }
            if (dot(col.rgb, vec3(1.0)) + col.a < .003) { hide(); return; }
            draw(at, was, col, size, .046);
        }`;
    const swarm = base + wings + seats + spark + `
        uniform int mode;
        uniform mat4 room, prev, home, homep;
        uniform vec4 pace, flow, flowp, mood;
        uniform vec2 middle;
        uniform float eye;
        uniform sampler2D logomap;
        vec3 shown(vec3 w) { float k = eye / max(eye + w.z, .001); return vec3(middle + w.xy * unit * k, eye + w.z < .06 ? 0.0 : k); }
        vec3 ball(vec2 q, mat4 turn) { float lon = (q.x - .5) * 2.0 * PI,
            lat = (.5 - q.y) * PI; return (turn * vec4(cos(lat) * sin(lon), -sin(lat), -cos(lat) * cos(lon), 1.0)).xyz; }
        vec3 mist(vec4 way) {
            vec3 w = vec3(from.z, from.w, ink.a) + vec3(tone.a, fract(from.z * 91.7), fract(from.w * 57.3)) * .13;
            w = fract(w + way.xyz) - .5;
            return w * vec3(4.4, 3.0, 4.2) + vec3(0.0, 0.0, 1.3);
        }
        float core() { return step(fract(from.z * 97.3), .20); }
        float ringat() { return mix(.10 + 1.02 * pow(from.z, .72), .015 + .27 * pow(from.z, 1.5), core()); }
        vec3 whirl(vec4 way) {
            float s1 = from.z, s2 = from.w, arm = floor(s2 * 2.0) * PI, r = ringat(), left = 1.0 - way.y;
            float d = fract(s2 * 47.0) * 2.0 - 1.0, stray = d * d * d * 1.5 + (fract(s1 * 83.0) - .5) * .34;
            float a = arm + mix(stray, d * PI, core()) + log(r + .10) * 2.3 + way.x / (.34 + r) + way.y * way.y * 9.0;
            float now = r * pow(left, 1.35 + .7 * fract(s2 * 31.0)), high = (ink.a - .5) * mix(.09, .20, core()) * exp(-r * 1.2) * left + (tone.a - .5) * 1.1 * mood.z * left;
            return vec3(cos(a) * now, high, sin(a) * now);
        }
        vec3 place(float t, mat4 one, mat4 two, vec4 way) {
            float s1 = from.z, s2 = from.w;
            vec3 side = vec3(aim(ink.a), s1 * 2.0 - 1.0);
            if (mode == 1) {
                vec2 q = seat(80, 49152, gl_InstanceID);
                float go = pace.x + floor(q.y * pace.z) * pace.y - .46 - s2 * .22, m = ease(go, go + .52 + q.x * pace.w, t);
                vec2 d = digitat(gl_InstanceID, digits);
                vec3 goal = shown((one * vec4(q.x - .5, q.y, 0.0, 1.0)).xyz);
                vec2 at = mix(d, goal.xy, m * m * (1.6 - .6 * m)) + side.xy * unit * .11 * sin(m * PI);
                return vec3(at, mix(1.0, goal.z, m));
            }
            if (mode == 2) {
                vec2 q = seat(128, 49152, gl_InstanceID);
                float late = max(0.0, t - pace.x - float(gl_InstanceID % 49152) / 49152.0 * pace.y);
                vec2 at = bird(q * vec2(1536.0, 1024.0), beat).xy;
                vec4 n = noise(q * 1.7 + vec2(t * .05, t * .09) + s2 * .2);
                return vec3(at + (side.xy * (.03 + .15 * s1 * s1) * (1.0 - exp(-late * 1.6)) + (n.rg - .5) * .20 * late + vec2(0.0, -.03) * late) * unit, 1.0);
            }
            if (mode == 3) return shown(mist(way));
            if (mode == 4) return shown((one * vec4(whirl(way), 1.0)).xyz);
            vec2 q = seat(176, 49152, gl_InstanceID);
            vec3 earth = ball(q, mode == 5 ? one : two);
            float m = ease(pace.x + s2 * pace.y, pace.x + s2 * pace.y + pace.z, t);
            vec2 soil = middle + earth.xy * unit, bend = side.xy * unit * sin(m * PI);
            if (mode == 5) {
                vec3 star = shown(mist(way));
                return vec3(mix(star.xy, soil, m) + bend * .22, mix(star.z, 1.0, m));
            }
            vec2 goal = middle + (one * vec4(seat(224, 49152, gl_InstanceID) - .5, 0.0, 1.0)).xy * unit;
            return vec3(goal + rot(m * 2.6 * (s1 - .2)) * (soil - goal) * (1.0 - m) + bend * .16, 1.0);
        }
        void main() {
            float s1 = from.z, s2 = from.w, dt = .011;
            vec3 at = place(clock, room, home, flow), was = place(clock - dt, prev, homep, flowp);
            if (at.z <= 0.0 || was.z <= 0.0) { hide(); return; }
            vec3 col = vec3(0.0);
            float size = mix(.9, 2.6, s1 * s1) * unit / 1000.0, most = .05, cool = fract(s2 * 7.7);
            soft = 0.0;
            if (mode == 1) {
                vec2 q = seat(80, 49152, gl_InstanceID);
                float go = pace.x + floor(q.y * pace.z) * pace.y - .46 - s2 * .22, m = ease(go, go + .52 + q.x * pace.w, clock), late = max(0.0, clock - go - .52 - q.x * pace.w);
                vec3 calm = mix(BLUE * 1.1, ICE * 1.2, fract(s2 * 13.1));
                col = mix(calm * (.40 + .20 * pulse) * .42 * (1.0 - mood.x), mix(HOT * 1.5, FIRE * 1.4, cool), smoothstep(0.0, .12, m));
                col *= m > 0.0 ? .16 + .84 * smoothstep(.25, .85, m) : 1.0;
                col = mix(col, calm, smoothstep(.75, 1.0, m)) * mix(1.0, .50 * exp(-late * 2.6) + .10 * step(.8, s1), smoothstep(.8, 1.0, m));
                col *= mix(1.0, ease(.84, .70, at.y / view.y), smoothstep(.5, 1.0, m));
                size *= mix(1.0, clamp(at.z, .45, 2.4) * .85, m);
            } else if (mode == 2) {
                float late = clock - pace.x - float(gl_InstanceID % 49152) / 49152.0 * pace.y;
                if (late < 0.0) { hide(); return; }
                col = mix(mix(HOT * 1.7, FIRE * 1.4, smoothstep(0.0, .5, late)), BLUE * .9, smoothstep(.35, 1.2, late))
                    * (exp(-late * 2.6) * .30 * smoothstep(0.0, .10, late) + .05) * (1.0 - mood.x);
                size *= 1.05 * exp(-late * .5);
                if (s1 > .985) size *= 2.6;
            } else if (mode == 3) {
                if (fract(s1 * 311.0) > mood.x) { hide(); return; }
                float big = step(.94, fract(s1 * 41.0)), fog = ease(3.6, 2.2, at.z > 0.0 ? eye / at.z - eye : 9.0) * smoothstep(0.0, .5, eye / at.z);
                col = mix(mix(BLUE, ICE, s1), mix(FIRE, HOT, s1), step(cool, mood.y)) * fog * (.35 + .65 * pow(.5 + .5 * sin(clock * (1.0 + s1 * 4.0) + s2 * 80.0), 2.0)) * mood.z;
                size *= at.z * (1.1 + big * 7.0);
                col *= mix(1.0, .16, big);
                soft = big;
                most = mood.w;
            } else if (mode == 4) {
                float now = ringat() * (1.0 - flow.y);
                col = mix(HOT * 1.35, FIRE * 1.2, smoothstep(.04, .30, now));
                col = mix(col, mix(BLUE * 1.2, ICE * 1.1, step(.80, cool)), smoothstep(.16, .60, now) * step(.13, cool));
                float ring = exp(-pow((now - 1.1 + mood.y * 1.3) * 8.0, 2.0));
                col *= (.62 + .55 * exp(-now * 6.0) + ring * 1.5 * pulse) * mood.x * mix(1.0, .50, core()) * mix(1.0, .10, smoothstep(0.0, .75, flow.y));
                size *= clamp(at.z, .5, 2.2) * 1.12;
                most = .07;
            } else if (mode == 5) {
                float m = ease(pace.x + s2 * pace.y, pace.x + s2 * pace.y + pace.z, clock);
                vec2 q = seat(176, 49152, gl_InstanceID);
                vec3 w = ball(q, room), spot = normalize(w - room[3].xyz);
                float face = ease(.10, -.55, spot.z) * (.35 + .65 * smoothstep(.0, .8, -spot.z)) * mix(.30, 1.0, ease(.93, .80, q.y));
                float gap = acos(clamp(dot(spot, normalize((home * vec4(0.0, 0.0, -1.0, 0.0)).xyz)), -1.0, 1.0));
                float ring = exp(-pow((gap - mood.x) * 9.0, 2.0)) + exp(-pow((gap - mood.x + .75) * 9.0, 2.0)) * .7, lit = smoothstep(gap, gap + .25, mood.x);
                vec3 calm = mix(BLUE * .62, ICE * .85, fract(s2 * 13.1) * .8) * (.20 + .30 * lit) + HOT * ring * .62;
                if (fract(s1 * 57.0) > .975) calm += (HOT * 1.2) * lit * (.6 + .6 * sin(clock * 5.0 + s2 * 70.0));
                vec3 far = mix(ICE, BLUE, cool) * .42 * step(fract(s1 * 311.0), .10);
                col = mix(far, calm * mix(.05, 1.0, face), m) + mix(BLUE, HOT, step(.8, cool)) * sin(m * PI) * .45;
                size *= mix(.9, 1.12, m) * clamp(at.z, .5, 1.6);
            } else {
                float m = ease(pace.x + s2 * pace.y, pace.x + s2 * pace.y + pace.z, clock);
                vec2 q = seat(224, 49152, gl_InstanceID);
                vec4 own = textureLod(logomap, q, 0.0);
                vec3 brand = own.rgb / max(own.a, .2) * 1.05 + BLUE * .06;
                col = mix(mix(BLUE * .62, ICE * .85, fract(s2 * 13.1)) * .40, brand * (.26 + .12 * pulse), m) + mix(BLUE, HOT, step(.72, cool)) * sin(m * PI) * .55;
                col *= mix(1.0, mood.x, m);
                size *= mix(1.0, .92, m) * clamp(at.z, .5, 1.6);
            }
            if (dot(col, vec3(1.0)) < .004) { hide(); return; }
            draw(at.xy, was.xy, vec4(col, 0.0), size, most);
        }`;
    const dust = base + wings + seats + spark + `
        uniform float drop, whole, origin;
        uniform vec4 frame;
        vec2 path(float t, float beat) {
            float s1 = from.z, s2 = from.w, b = t - drop;
            vec2 dir = aim(ink.a + tone.a / 255.0);
            float speed = .10 + 1.02 * sqrt(fract(s1 * 57.31 + s2 * 19.7));
            vec2 start = heart;
            if (origin > .5) { start = frame.xy + (seat(224, 49152, gl_InstanceID) - .5) * frame.zw * 2.0; dir = normalize(start - heart + dir * unit * .12); }
            vec2 away = start + dir * unit * .92 * speed * (1.0 - exp(-b * 4.4));
            away += (noise(away / unit * 1.2 + s2 * .05 + t * .045).rg - .5) * .46 * unit * min(b, 1.4) * smoothstep(.05, .5, speed);
            float quick = origin > .5 ? .72 : 1.0, m = ease((.16 + s2 * .50) * quick, (.98 + s2 * .46) * quick, b);
            vec2 goal = bird(unto, beat).xy;
            return goal + rot(m * 2.2 * (s1 - .35)) * (away - goal) * (1.0 - m);
        }
        void main() {
            float s1 = from.z, s2 = from.w, b = clock - drop, cool = fract(s2 * 7.7);
            if (b < 0.0) { hide(); return; }
            float quick = origin > .5 ? .72 : 1.0, m = ease((.16 + s2 * .50) * quick, (.98 + s2 * .46) * quick, b);
            vec3 col = mix(mix(HOT * 1.3, cool > .58 ? FIRE * 1.5 : BLUE * 1.7, ease(0.0, .30, b)), tone.rgb * 1.25 + BLUE * .10, m);
            float hold = 1.0 - ease(whole - .10, whole + .75, clock);
            float keep = s1 > .90 ? .35 + .65 * pow(.5 + .5 * sin(clock * 6.0 + s2 * 90.0), 4.0) : 0.0;
            col *= max(hold, keep * 1.5) * mix(mix(.16, .60, ease(0.0, .42, b)), .30, m);
            float size = mix(.9, 2.7, s1 * s1) * unit / 1000.0 * mix(1.15, .95, m);
            soft = 0.0;
            if (fract(s1 * 41.0) > .986 && m < 1.0) { size *= mix(6.0, 1.0, m); soft = 1.0 - m; col *= mix(.22, 1.0, m); }
            if (dot(col, vec3(1.0)) < .003) { hide(); return; }
            draw(path(clock, beat), path(clock - .011, beat - .024), vec4(col, 0.0), size, .046);
        }`;
    const grain = `#version 300 es
        precision highp float;
        in vec4 tint; in vec2 spot; in float soft; out vec4 color;
        void main() {
            float d = dot(spot, spot);
            color = tint * mix(1.0 - smoothstep(.35, 1.0, d), (1.0 - smoothstep(.62, 1.0, d)) * (.55 + .45 * smoothstep(.2, .85, d)), soft);
        }`;
    const flake = base + wings + `
        in vec2 corner; in vec4 feather;
        out vec4 tint; out vec2 spot; out float soft;
        uniform vec4 span;
        uniform vec2 rush;
        uniform float fall, solid;
        vec2 fly(float t, float tb, float beat) {
            float age = t - tb, b0 = beat - age / .4582;
            vec2 from = bird(feather.xy, b0).xy, was = bird(feather.xy, b0 - .05).xy;
            vec2 v = (from - was) / (.05 * .4582);
            vec4 n = noise(from / unit * .97 + vec2(t * .04, t * .06) + feather.z * .3);
            return from - rush * (1.0 - exp(-age * 1.6)) / 1.6 + v * .42 * (1.0 - exp(-age * 2.4))
                + vec2((n.r - .5) * .26, (n.g - .5) * .20 - .046 * feather.w + fall * (.5 + feather.z)) * unit * age;
        }
        void main() {
            float life = 1.1 + 1.5 * feather.z, shift = feather.w * 31.7;
            float tb = floor((clock + shift) / life) * life - shift, age = clock - tb, k = age / life;
            float on = step(span.x, tb) * step(tb, span.y) * span.z;
            if (on < .01) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); tint = vec4(0.0); spot = vec2(0.0); soft = 0.0; return; }
            vec2 at = fly(clock, tb, beat), was = fly(clock - .012, tb, beat - .0262), v = at - was;
            float len = min(length(v), .04 * unit), big = step(.965, fract(feather.w * 13.3));
            vec2 ax = len > .05 ? normalize(v) : vec2(1.0, 0.0);
            float size = mix(1.0, 2.6, fract(feather.w * 7.1)) * unit / 1000.0 * (1.0 - .55 * k) * (1.0 + big * 5.0) * span.w;
            vec3 warm = mix(HOT * 1.5, FIRE * 1.35, smoothstep(0.0, .4, k)), cold = mix(ICE * 1.4, BLUE * 1.4, smoothstep(0.0, .5, k));
            float a = smoothstep(0.0, .06, k) * pow(1.0 - k, 1.4) * (.7 + .3 * sin(clock * 21.0 + feather.w * 60.0));
            a *= on * mix(1.0, .16, big) * pow(size / (size + len * .8), .55);
            tint = vec4((fract(feather.z * 9.7) > .46 ? warm : cold) * a, a * solid);
            spot = corner; soft = big;
            vec2 px = at + ax * corner.x * (size + len * .8) - vec2(-ax.y, ax.x) * corner.y * size;
            gl_Position = vec4(px.x / view.x * 2.0 - 1.0, 1.0 - px.y / view.y * 2.0, 0.0, 1.0);
        }`;
    const blur = `#version 300 es
        precision highp float; in vec2 uv; out vec4 color;
        uniform sampler2D scene; uniform vec2 stride; uniform float cut;
        void main() {
            vec3 sum = vec3(0.0);
            float mass[5] = float[5](.227, .1945, .1216, .054, .0162);
            for (int i = -4; i <= 4; i++) {
                vec3 c = texture(scene, uv + stride * float(i)).rgb;
                if (cut > 0.0) { float top = max(c.r, max(c.g, c.b)); c *= smoothstep(cut, cut + .55, top) * min(1.0, 3.0 / max(top, .001)); }
                sum += c * mass[abs(i)];
            }
            color = vec4(sum, 0.0);
        }`;
    const last = base + `
        in vec2 uv; out vec4 color;
        uniform sampler2D scene, close, wide, streak;
        uniform float bloom, split, hole, fade, punch, flare;
        uniform vec2 jolt;
        uniform vec3 tail[12], ring;
        void main() {
            vec2 off = (uv - .5) * split, at = (uv - .5) * (1.0 - punch) + .5 + jolt;
            vec4 c = texture(scene, at);
            if (split > .0002) { c.r = texture(scene, at + off).r; c.b = texture(scene, at - off).b; }
            vec3 rgb = c.rgb + (texture(close, at).rgb * .55 + texture(wide, at).rgb * .85) * bloom + texture(streak, at).rgb * vec3(.22, .58, 1.0) * flare;
            float top = max(rgb.r, max(rgb.g, rgb.b));
            float fit = top > .72 ? (.72 + .28 * (1.0 - exp(-(top - .72) / .55))) / top : 1.0;
            rgb = rgb * fit + max(0.0, top - 1.05) * .16;
            rgb += (texture(noisemap, uv * vec2(3.7, 2.1) + fract(clock * 7.31)).a - .5) * .018 * min(c.a, 1.0);
            color = vec4(mix(rgb, c.rgb, clamp(c.a - 1.0, 0.0, 1.0)), min(c.a, 1.0)) * fade;
            vec2 p = vec2(uv.x, 1.0 - uv.y) * view;
            if (hole > 0.0) {
                float edge = hole * 2.6 - length((p - view * .5) / unit) - (noise(p / unit * 1.2).r - .5) * .30;
                float open = smoothstep(0.0, .05, edge);
                color = color * (1.0 - open) + vec4(ICE * exp(-abs(edge) * 50.0) + BLUE * .7 * exp(-abs(edge) * 13.0), 0.0) * (1.0 - open * .6) * smoothstep(0.0, .08, hole)
                    * (1.0 - smoothstep(.75, 1.0, hole));
            }
            if (tail[0].z <= 0.0 && ring.z <= 0.0) return;
            float size = max(unit, 620.0), near = length(p - tail[0].xy) / size;
            float aura = tail[0].z * (exp(-near * 46.0) * .62 + exp(-near * 13.0) * .16);
            vec4 sign = vec4(vec3(1.0, .47, .10) * aura, aura * .82);
            float body = 0.0, heat = 0.0;
            for (int i = 0; i < 11; i++) {
                vec2 a = tail[i].xy, ab = tail[i + 1].xy - a;
                float h = clamp(dot(p - a, ab) / max(dot(ab, ab), .01), 0.0, 1.0), part = 1.0 - (float(i) + h) / 11.0;
                float d = length(p - a - ab * h) / size, one = exp(-pow(d * mix(760.0, 150.0, part * part), 2.0)) * part * tail[i].z;
                if (one > body) { body = one; heat = part; }
            }
            sign = sign * (1.0 - body) + vec4(mix(vec3(.96, .36, .04), vec3(1.0, .93, .70), body * heat * heat), 1.0) * body;
            if (ring.z > 0.0) {
                float far = length(p - ring.xy) / size;
                float wave = exp(-abs(far - (1.0 - exp(-ring.z * 2.6)) * .30) * 120.0) * exp(-ring.z * 2.7);
                float lit = exp(-far * 17.0) * exp(-ring.z * 3.4) * .7;
                sign = sign * (1.0 - wave * .8) + vec4(vec3(.25, .62, .98), .8) * wave;
                sign = sign * (1.0 - lit) + vec4(1.0, .58, .18, 1.0) * lit;
            }
            color = over(sign, color);
        }`;

    window.PhoenixShaders = Object.freeze({
        noise: [flat, noisy], night: [flat, night], burn: [flat, burn], stage: [flat, stage], year: [yearvert, year], text: [textvert, text], code: [codevert, code],
        bird: [birdvert, birdfrag], plume: [flat, plume], picture: [flat, picture], pane: [panevert, pane], globe: [flat, globe], ash: [ash, grain], swarm: [swarm, grain],
        dust: [dust, grain], flake: [flake, grain], blur: [flat, blur], last: [flat, last]
    });
})();
