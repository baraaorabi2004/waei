/* ==========================================================================
   WAEI — Premium Cinematic Pixel Art engine
   Procedural Jordanian landmark scenes rendered at low resolution and
   upscaled with crisp pixels. Static layer is rasterised once per theme;
   light, dust, clouds, stars and candles animate on top.
   ========================================================================== */
(function () {
  'use strict';

  const W = 384, H = 216;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  const hex = (h) => { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function noise1(seed) {
    const r = rng(seed), v = []; for (let i = 0; i < 512; i++) v.push(r());
    return (x) => { const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f); return v[i & 511] * (1 - s) + v[(i + 1) & 511] * s; };
  }
  function fbm(n, x, oct = 3) { let a = 0, amp = 1, f = 1, sum = 0; for (let i = 0; i < oct; i++) { a += n(x * f) * amp; sum += amp; amp *= 0.5; f *= 2; } return a / sum; }

  /* ---------- raster ---------- */
  function Raster(w, h) {
    const d = new Uint8ClampedArray(w * h * 4);
    const R = {
      w, h, d,
      px(x, y, c) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; },
      get(x, y) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return [0, 0, 0]; const i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2]]; },
      blend(x, y, c, a) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; d[i] += (c[0] - d[i]) * a; d[i + 1] += (c[1] - d[i + 1]) * a; d[i + 2] += (c[2] - d[i + 2]) * a; d[i + 3] = 255; },
      rect(x, y, ww, hh, c) { for (let j = Math.max(0, Math.round(y)); j < Math.min(h, Math.round(y + hh)); j++) for (let i = Math.max(0, Math.round(x)); i < Math.min(w, Math.round(x + ww)); i++) R.px(i, j, c); },
      dith(x, y, t) { return t * 16 > BAYER[(x & 3) + (y & 3) * 4] + 0.5; },
      ditherRect(x, y, ww, hh, c1, c2, t) { for (let j = Math.round(y); j < Math.round(y + hh); j++) for (let i = Math.round(x); i < Math.round(x + ww); i++) R.px(i, j, R.dith(i, j, t) ? c2 : c1); },
      grad(stops, y0, y1) {
        const cs = stops.map(hex);
        for (let y = y0; y < y1; y++) {
          const p = ((y - y0) / (y1 - y0)) * (cs.length - 1), k = Math.min(cs.length - 2, Math.floor(p)), f = p - k;
          for (let x = 0; x < w; x++) R.px(x, y, R.dith(x, y, f) ? cs[k + 1] : cs[k]);
        }
      },
      circle(cx, cy, r, c) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) R.px(cx + x, cy + y, c); },
      glow(cx, cy, r, c, a) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const q = Math.sqrt(x * x + y * y) / r; if (q < 1) { const t = (1 - q) * (1 - q) * a; if (R.dith(cx + x, cy + y, Math.min(1, t * 2.2))) R.blend(cx + x, cy + y, c, Math.min(.85, t + .15)); } } },
      poly(pts, c) {
        let minY = Infinity, maxY = -Infinity; pts.forEach(p => { minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
        for (let y = Math.max(0, Math.floor(minY)); y <= Math.min(h - 1, Math.ceil(maxY)); y++) {
          const xs = [];
          for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
          xs.sort((a, b) => a - b);
          for (let k = 0; k < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) R.px(x, y, c);
        }
      }
    };
    return R;
  }

  /* ---------- shared pieces ---------- */
  function stars(R, seed, yMax, dens = 0.012) {
    const r = rng(seed), out = [];
    for (let y = 0; y < yMax; y++) for (let x = 0; x < W; x++) if (r() < dens * (1 - y / yMax)) { const b = r(); R.px(x, y, mix(hex('#8d86a8'), hex('#fff6dd'), b)); if (b > .93) out.push([x, y, r() * 6.28]); }
    return out;
  }
  function person(R, x, y, c, robe) { R.px(x, y - 4, hex('#2a1a14')); R.rect(x, y - 3, 1, 3, robe || c); R.px(x, y - 1, c); }
  function camel(R, x, y, c, dir = 1) {
    const s = (dx, dy, w, h) => R.rect(x + dx * dir - (dir < 0 ? w - 1 : 0), y + dy, w, h, c);
    s(0, -5, 8, 3); s(2, -7, 3, 2); s(7, -9, 2, 5); s(8, -10, 3, 2); s(0, -2, 1, 3); s(2, -2, 1, 3); s(6, -2, 1, 3); s(7, -2, 1, 3);
  }
  function makeClouds(seed, n, yMin, yMax, tint) {
    const r = rng(seed), cl = [];
    for (let i = 0; i < n; i++) { const parts = []; const pw = 18 + r() * 40; for (let k = 0; k < 5; k++) parts.push([r() * pw, r() * 5, 6 + r() * 14, 3 + r() * 3]); cl.push({ x: r() * W, y: yMin + r() * (yMax - yMin), v: .04 + r() * .08, parts, tint }); }
    return cl;
  }
  function drawClouds(ctx, cl, t, light, shade) {
    cl.forEach(c => {
      const x = ((c.x + t * c.v * 60) % (W + 80)) - 60;
      c.parts.forEach(p => { ctx.fillStyle = shade; ctx.fillRect(Math.round(x + p[0]), Math.round(c.y + p[1] + 1), Math.round(p[2]), Math.round(p[3])); });
      c.parts.forEach(p => { ctx.fillStyle = light; ctx.fillRect(Math.round(x + p[0]), Math.round(c.y + p[1]), Math.round(p[2]), Math.round(p[3] - 1)); });
    });
  }
  function makeDust(seed, n, y0, y1) { const r = rng(seed), a = []; for (let i = 0; i < n; i++) a.push({ x: r() * W, y: y0 + r() * (y1 - y0), v: .2 + r() * .6, p: r() * 6.28, s: r() < .2 ? 2 : 1 }); return a; }
  function drawDust(ctx, dust, t, col) {
    ctx.fillStyle = col;
    dust.forEach(d => { const x = (d.x + t * d.v * 18) % W, y = d.y + Math.sin(t * 1.3 + d.p) * 2.2; ctx.fillRect(x | 0, y | 0, d.s, 1); });
  }
  function drawTwinkle(ctx, list, t) { list.forEach(s => { const a = .5 + .5 * Math.sin(t * 2.4 + s[2]); ctx.fillStyle = `rgba(255,246,221,${.35 + .65 * a})`; ctx.fillRect(s[0], s[1], 1, 1); if (a > .85) { ctx.fillStyle = `rgba(255,246,221,${(a - .85) * 2.5})`; ctx.fillRect(s[0] - 1, s[1], 1, 1); ctx.fillRect(s[0] + 1, s[1], 1, 1); ctx.fillRect(s[0], s[1] - 1, 1, 1); ctx.fillRect(s[0], s[1] + 1, 1, 1); } }); }

  /* rock strata colouring shared by cliffs / mesas */
  function strataCol(pal, x, y, n, lit) {
    const wob = n(x * 0.03) * 5 + n(y * 0.09 + x * 0.012 + 17) * 3;
    const b = (y + wob) / 5.2, i = Math.floor(b), f = b - i, L = pal.length;
    let c = mix(pal[((i % L) + L) % L], pal[(((i + 1) % L) + L) % L], f * f * f);
    const tx = n(x * 0.37 + y * 0.61 + 90) * .6 + n(x * 1.3 + y * 2.1 + 300) * .4;
    c = mix(c, [20, 8, 6], (tx - .5) * .34);
    if (n(x * 0.42 + Math.floor((y + n(x) * 20) / 34) * 9.1 + 500) > .87) c = mix(c, [30, 10, 8], .32);
    return lit != null ? mix(c, lit[0], lit[1]) : c;
  }

  /* ================== SCENES ================== */
  const scenes = {};

  /* --- PETRA · Al-Khazneh --- */
  scenes.petra = function (night) {
    const R = Raster(W, H), n = noise1(11), n2 = noise1(23);
    R.grad(night ? ['#0b0a19', '#16132b', '#261d3b', '#3a2741'] : ['#3c2a4b', '#77394d', '#c25f48', '#e89a57', '#f5cf8a'], 0, 120);
    const st = night ? stars(R, 5, 90, .02) : [];
    if (night) { R.glow(300, 26, 16, hex('#fff1cf'), .5); R.circle(300, 26, 5, hex('#f7ecd2')); R.circle(302, 25, 4, hex('#d9cfb8')); }
    else { R.glow(196, 56, 70, hex('#ffd98a'), .55); }
    const rockPal = night ? ['#4a2a2c', '#5e3530', '#3a2125', '#6a3c36', '#462a2a', '#55302f'].map(hex) : ['#9a4030', '#c0603f', '#dd8a5a', '#b4583c', '#eaa06a', '#a84a34', '#cf7448', '#8a3628'].map(hex);
    const shadowC = night ? hex('#1d1218') : hex('#5c2620');
    /* back cliff behind the Treasury */
    for (let x = 96; x < 290; x++) { const top = 6 + fbm(n2, x * .05) * 22; for (let y = top; y < 196; y++) { let c = strataCol(rockPal, x, y, n2); c = mix(c, shadowC, .18 + (y / H) * .2); R.px(x, y, c); } }
    /* --- the Treasury facade (sunlit focal point) --- */
    const F = night ? { b: '#a8644a', l: '#d18d66', d: '#5c3127', k: '#1f0e0b', g: '#e0a878' } : { b: '#e8ab79', l: '#fbd4a0', d: '#a65d3f', k: '#3b1b14', g: '#fff0cf' };
    const fb = hex(F.b), fl = hex(F.l), fd = hex(F.d), fk = hex(F.k), fg = hex(F.g), deep = mix(fd, fk, .45);
    const cx = 192;
    for (let x = cx - 58; x < cx + 58; x++) for (let y = 22; y < 196; y++) { const e = Math.min(x - (cx - 58), cx + 58 - x); if (e < 4) R.px(x, y, mix(strataCol(rockPal, x, y, n2), shadowC, .55 - e * .08)); else R.px(x, y, mix(mix(strataCol(rockPal, x, y, n2), fb, .45), fd, .15)); }
    for (let x = cx - 58; x < cx + 58; x++) for (let y = 18; y < 24; y++) R.px(x, y, mix(strataCol(rockPal, x, y, n2), shadowC, .5));
    const col = (x, y, w, h) => { R.rect(x, y, w, h, fl); R.rect(x + w - 2, y, 2, h, fd); R.rect(x, y, 1, h, fg); R.rect(x - 1, y - 3, w + 2, 3, fg); R.rect(x - 1, y - 1, w + 2, 1, fd); R.rect(x - 1, y + h, w + 2, 2, fd); };
    /* lower storey: deep porch + six columns */
    R.rect(cx - 52, 120, 104, 68, deep);
    for (let i = 0; i < 6; i++) col(cx - 49 + i * 18.6 | 0, 124, 6, 60);
    R.rect(cx - 7, 142, 14, 44, fk); R.rect(cx - 8, 140, 16, 2, fl); R.rect(cx - 9, 141, 1, 45, fd); R.rect(cx + 8, 141, 1, 45, fd);
    R.rect(cx - 54, 111, 108, 10, fl); R.rect(cx - 54, 111, 108, 1, fg); R.rect(cx - 54, 119, 108, 2, fd);
    for (let k = 0; k < 13; k++) R.px(cx - 50 + k * 8.3, 115, fd);                           // frieze rosettes
    R.poly([[cx - 28, 111], [cx + 28, 111], [cx, 98]], fl); R.poly([[cx - 22, 110], [cx + 22, 110], [cx, 101]], deep); R.rect(cx - 2, 103, 4, 5, fl);
    R.rect(cx - 58, 186, 116, 3, fl); R.rect(cx - 60, 189, 120, 4, fd);
    /* upper storey: tholos + broken pediments */
    R.rect(cx - 52, 89, 104, 9, fd); R.rect(cx - 52, 88, 104, 2, fg);
    [[cx - 50, 30], [cx + 20, 30]].forEach(([x, w]) => { R.rect(x, 52, w, 36, deep); for (let k = 0; k < 3; k++) col(x + 3 + k * 10, 55, 4, 33); R.rect(x - 1, 48, w + 2, 4, fl); R.rect(x - 1, 48, w + 2, 1, fg); });
    R.poly([[cx - 51, 48], [cx - 24, 48], [cx - 24, 40]], fl); R.poly([[cx + 24, 48], [cx + 51, 48], [cx + 24, 40]], fl);
    R.rect(cx - 16, 52, 32, 36, deep); for (let k = 0; k < 4; k++) col(cx - 14 + k * 8, 55, 4, 33);
    R.rect(cx - 4, 64, 8, 22, mix(fb, fd, .2));                                                 // relief figure
    R.poly([[cx - 17, 51], [cx + 17, 51], [cx, 37]], fl); R.poly([[cx - 12, 50], [cx + 12, 50], [cx, 41]], mix(fl, fd, .3));
    R.rect(cx - 3, 29, 6, 8, fl); R.rect(cx - 4, 27, 8, 2, fd); R.rect(cx - 2, 23, 4, 4, fg); R.rect(cx + 2, 29, 1, 8, fd);  // urn
    /* sunlight wash across facade */
    if (!night) for (let x = cx - 54; x < cx + 54; x++) for (let y = 30; y < 192; y++) { const t = Math.max(0, 1 - Math.abs((x - cx) * .9 - (y - 110) * .5) / 70); if (t > 0) R.blend(x, y, fg, t * .18); }
    for (let x = cx - 54; x < cx + 54; x++) for (let y = 30; y < 192; y++) if ((x * 7 + y * 13) % 23 === 0 && n(x * .5 + y * .3) > .6) R.blend(x, y, fd, .4);
    /* Siq walls framing the view */
    const wall = (side, off, dark, seed) => {
      for (let y = 0; y < H; y++) {
        const edge = off + fbm(n, y * .04 + seed) * 40 - Math.max(0, 40 - y) * .9 + (y > 165 ? (y - 165) * .5 : 0);
        const x0 = side ? W - edge : 0, x1 = side ? W : edge;
        for (let x = Math.max(0, x0 | 0); x < Math.min(W, x1); x++) {
          const d = side ? x - x0 : x1 - x;
          let c = strataCol(rockPal, x + seed * 7, y, n);
          if (d < 2.5) c = mix(c, night ? hex('#a06a58') : hex('#ffc88e'), side ? .7 : .45);
          else if (d < 6) c = mix(c, night ? hex('#7a4a44') : hex('#f2a26a'), side ? .25 : .12);
          c = mix(c, shadowC, Math.min(.9, dark + (d / 60) * .55 + (y / H) * .2));
          R.px(x, y, c);
        }
      }
    };
    wall(0, 104, .3, 0); wall(1, 104, .2, 30);
    wall(0, 74, .55, 60); wall(1, 70, .46, 90);
    /* sand floor */
    for (let y = 192; y < H; y++) for (let x = 0; x < W; x++) { const t = (y - 192) / 24, c1 = night ? hex('#3a2a2a') : hex('#d99a64'), c2 = night ? hex('#2b1f20') : hex('#b9774b'); R.px(x, y, R.dith(x, y, t + n(x * .2) * .3) ? c2 : c1); }
    if (!night) { [[150, 201], [158, 203], [161, 203], [228, 200], [236, 205]].forEach(([x, y], i) => person(R, x, y, hex('#3a2218'), i % 2 ? hex('#e9e1cf') : hex('#7a2430'))); camel(R, 250, 210, hex('#5e3a24')); }
    const candles = []; if (night) { for (let row = 0; row < 4; row++) for (let i = 0; i < 26 - row * 2; i++) candles.push([120 + i * (144 / (26 - row * 2)) + (row % 2) * 3, 197 + row * 5, Math.random() * 6]); }
    const clouds = makeClouds(7, night ? 2 : 4, 4, 30), dust = makeDust(3, 70, 120, 214);
    return {
      R, anim(ctx, t) {
        drawClouds(ctx, clouds, t, night ? 'rgba(120,100,150,.28)' : 'rgba(255,230,190,.75)', night ? 'rgba(60,40,80,.25)' : 'rgba(205,120,90,.6)');
        if (!night) { ctx.fillStyle = `rgba(255,214,150,${.07 + .03 * Math.sin(t * .6)})`; ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(196, 0); ctx.lineTo(240, 196); ctx.lineTo(178, 196); ctx.fill(); }
        drawTwinkle(ctx, st, t);
        candles.forEach(c => { const f = .6 + .4 * Math.sin(t * 9 + c[2]) * Math.sin(t * 5.3 + c[2] * 2); ctx.fillStyle = `rgba(255,170,70,${.18 * f})`; ctx.fillRect((c[0] | 0) - 2, (c[1] | 0) - 2, 5, 4); ctx.fillStyle = `rgba(255,220,140,${.7 + .3 * f})`; ctx.fillRect(c[0] | 0, c[1] | 0, 1, 1); });
        if (night) { ctx.fillStyle = 'rgba(255,170,80,.08)'; ctx.fillRect(120, 140, 144, 76); }
        drawDust(ctx, dust, t, night ? 'rgba(230,200,170,.22)' : 'rgba(255,226,180,.55)');
      }
    };
  };

  /* --- WADI RUM --- */
  scenes.wadirum = function (night) {
    const R = Raster(W, H), n = noise1(41), n2 = noise1(77);
    R.grad(night ? ['#070816', '#0e1230', '#1b1d43', '#2f2547', '#4a2c45'] : ['#3f2a53', '#7e3d63', '#c85a6b', '#ec8f6a', '#f6c48c'], 0, 150);
    let st = [];
    if (night) {
      st = stars(R, 9, 140, .03);
      for (let i = 0; i < 1600; i++) { const t = Math.random(); const x = t * W, y = 10 + t * 110 + (Math.random() - .5) * 26 * Math.sin(t * 3.1); R.blend(x, y, hex('#e8dcff'), .25 + Math.random() * .35); }
    } else { R.glow(250, 118, 56, hex('#ffcf8a'), .6); R.circle(250, 118, 11, hex('#ffe2a6')); }
    const layer = (seed, base, hz, top, col, dark, haze) => {
      const nn = noise1(seed); let x = -20;
      const pal = [col, mix(col, dark, .25), mix(col, hex('#ffcf9a'), .12), mix(col, dark, .45), col].map(c => c.map(v => v));
      while (x < W + 20) {
        const w = 44 + nn(x * .13) * 80, h = hz * (.6 + nn(x * .07 + 3) * .5), gap = nn(x * .2 + 9) > .55 ? 4 + nn(x) * 26 : 0;
        const y0 = base - h;
        for (let xx = Math.floor(x); xx < x + w; xx++) {
          const sh = Math.min(xx - x, x + w - xx), u = (xx - x) / w;
          const tt = y0 + Math.pow(Math.max(0, 18 - sh), 1.35) * 1.1 + nn(xx * .33) * 7 + nn(xx * 1.9) * 2 - Math.sin(u * Math.PI) * 6;
          for (let y = Math.floor(tt); y < base; y++) {
            let c = strataCol(pal, xx * 1.0, y * 0.8, nn);
            const lit = u < .18 ? (.18 - u) * 1.6 : 0;
            if (y - tt < 2) c = mix(c, hex(night ? '#7a6080' : '#ffb88a'), .45);
            c = mix(c, dark, Math.max(0, Math.min(.8, (y - tt) / (h * 2.2) + u * .35 - lit)));
            c = mix(c, hex(night ? '#1c1a3a' : '#d27a6e'), haze);
            R.px(xx, y, c);
          }
        }
        x += w * .82 + gap;
      }
    };
    R.rect(0, 140, W, H - 140, hex(night ? '#2e1c1e' : '#b85a36'));
    layer(5, 150, 60, 0, hex(night ? '#4a3346' : '#a8505a'), hex(night ? '#251a2c' : '#6d2f3a'), .45);
    layer(12, 172, 100, 0, hex(night ? '#5a3330' : '#b14e35'), hex(night ? '#2a1618' : '#6a2620'), .12);
    for (let y = 150; y < H; y++) for (let x = 0; x < W; x++) {
      const d1 = 168 + Math.sin(x * .025) * 7 + Math.sin(x * .061 + 1) * 4, d2 = 186 + Math.sin(x * .018 + 2) * 9, d3 = 202 + Math.sin(x * .03 + 4) * 6;
      let c = null;
      if (y > d3) c = night ? hex('#4a2a28') : hex('#e88c5a');
      else if (y > d2) c = night ? hex('#3e2424') : hex('#d6733f');
      else if (y > d1) c = night ? hex('#352021') : hex('#c4643a');
      if (c) { const ridge = (y > d3 && y < d3 + 1.2) || (y > d2 && y < d2 + 1.2) || (y > d1 && y < d1 + 1.2); if (ridge) c = mix(c, hex(night ? '#8a6a70' : '#ffd0a0'), .5); if (R.dith(x, y, n2(x * .3 + y) * .35)) c = mix(c, hex('#000000'), .08); R.px(x, y, c); }
    }
    /* Bedouin tent + camel */
    const tc = night ? hex('#3a2c2c') : hex('#2d1b16'), tl = night ? hex('#5a4648') : hex('#5a3b2e');
    R.poly([[70, 184], [112, 184], [106, 172], [76, 172]], tc); R.rect(76, 171, 30, 2, tl); for (let i = 0; i < 5; i++) R.rect(80 + i * 6, 174, 1, 10, tl);
    if (night) { R.glow(91, 182, 14, hex('#ffb060'), .7); }
    camel(R, 278, 196, night ? hex('#20141a') : hex('#4a2a1d'), -1);
    const clouds = makeClouds(19, night ? 0 : 5, 10, 70), dust = makeDust(8, 90, 150, 214);
    return { R, anim(ctx, t) { drawClouds(ctx, clouds, t, 'rgba(255,200,180,.55)', 'rgba(150,60,90,.5)'); drawTwinkle(ctx, st, t); drawDust(ctx, dust, t, night ? 'rgba(220,190,200,.2)' : 'rgba(255,210,170,.6)'); if (night) { const f = .5 + .5 * Math.sin(t * 7); ctx.fillStyle = `rgba(255,170,80,${.1 + .08 * f})`; ctx.fillRect(84, 178, 14, 6); } } };
  };

  /* --- AMMAN --- */
  function houses(R, n, yTop, yBot, surf, night, seed, dens = 1) {
    const r = rng(seed), lit = [];
    const pal = (night ? ['#4a4250', '#3d3644', '#564c58', '#423a44'] : ['#efe4cf', '#e3d3b6', '#d7c3a0', '#f6eedd', '#cdb894', '#e8d9bd']).map(hex);
    for (let y = yTop; y < yBot; y += 3 + r() * 2) {
      for (let x = -6; x < W; x += 5 + r() * 6) {
        if (y < surf(x)) continue; if (r() > .92 * dens) continue;
        const w = 5 + r() * 9 | 0, h = 4 + r() * 6 | 0, c = pal[r() * pal.length | 0];
        R.rect(x, y - h, w, h, c); R.rect(x + w - 2, y - h, 2, h, mix(c, hex('#000'), .18)); R.rect(x, y - h, w, 1, mix(c, hex('#fff'), .15));
        for (let wy = y - h + 2; wy < y - 1; wy += 3) for (let wx = x + 1; wx < x + w - 2; wx += 3) { if (r() < .55) { if (night && r() < .55) { R.px(wx, wy, hex('#ffcf7a')); lit.push([wx, wy, r() * 6]); } else R.px(wx, wy, night ? hex('#221c26') : hex('#6d5a46')); } }
        if (!night && r() < .08) R.rect(x + 1, y - h - 2, 2, 2, hex('#7f8f9c'));
      }
    }
    return lit;
  }
  scenes.amman = function (night) {
    const R = Raster(W, H), n = noise1(51);
    R.grad(night ? ['#0b0f22', '#18203d', '#2c2d4a', '#4a3a4e'] : ['#86b6d0', '#b8d3dc', '#e8dcc6', '#f3d4a8'], 0, 140);
    const st = night ? stars(R, 13, 90, .012) : [];
    if (!night) R.glow(70, 60, 40, hex('#fff0c8'), .5);
    const s1 = x => 96 + fbm(n, x * .02) * 30, s2 = x => 128 + fbm(n, x * .03 + 20) * 26, s3 = x => 162 + fbm(n, x * .025 + 50) * 20;
    const hill = (s, c) => { for (let x = 0; x < W; x++) for (let y = s(x) | 0; y < H; y++) R.px(x, y, c); };
    hill(s1, hex(night ? '#2a2638' : '#cbb79a'));
    const l1 = houses(R, n, 90, 140, s1, night, 3, .7);
    /* Citadel on the far hill + Raghadan flag */
    const cx = 120, cy = s1(cx) | 0, col = hex(night ? '#7a6a64' : '#c89a64');
    for (let i = 0; i < 3; i++) R.rect(cx + i * 7, cy - 22, 3, 22, col); R.rect(cx - 1, cy - 24, 18, 2, col);
    hill(s2, hex(night ? '#262230' : '#d6c4a6'));
    const l2 = houses(R, n, 120, 175, s2, night, 7, .85);
    hill(s3, hex(night ? '#211d2a' : '#e0d0b2'));
    const l3 = houses(R, n, 156, 222, s3, night, 9, 1);
    const fx = 300, fy = (s2(fx) | 0) - 2; R.rect(fx, fy - 62, 1, 62, hex(night ? '#9a96a4' : '#6b6460'));
    const lit = l1.concat(l2, l3).filter((_, i) => i % 3 === 0);
    const clouds = makeClouds(31, night ? 1 : 5, 8, 60);
    return {
      R, anim(ctx, t) {
        drawClouds(ctx, clouds, t, night ? 'rgba(140,140,180,.2)' : 'rgba(255,255,255,.85)', night ? 'rgba(80,80,120,.2)' : 'rgba(190,200,210,.8)');
        drawTwinkle(ctx, st, t);
        /* Jordanian flag waving */
        const y0 = fy - 62;
        for (let i = 0; i < 22; i++) { const wv = Math.round(Math.sin(t * 3 + i * .45) * 1.4); const x = fx + 1 + i;
          ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x, y0 + wv, 1, 4); ctx.fillStyle = '#f5f1e8'; ctx.fillRect(x, y0 + 4 + wv, 1, 4); ctx.fillStyle = '#1f7a45'; ctx.fillRect(x, y0 + 8 + wv, 1, 4);
          if (i < 11) { const th = Math.round(12 * (1 - i / 11)); if (th > 0) { ctx.fillStyle = '#c8102e'; ctx.fillRect(x, y0 + wv + Math.round((12 - th) / 2), 1, th); } }
          if (i === 3) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y0 + wv + 5, 1, 2); } }
        lit.forEach(l => { if (Math.sin(t * .7 + l[2] * 3) > .96) { ctx.fillStyle = 'rgba(40,30,40,.9)'; ctx.fillRect(l[0], l[1], 1, 1); } });
      }
    };
  };

  /* --- AJLOUN CASTLE --- */
  scenes.ajloun = function (night) {
    const R = Raster(W, H), n = noise1(61), r = rng(4);
    R.grad(night ? ['#080b1a', '#141c33', '#22304a', '#3a3c52'] : ['#6fa3c6', '#a9cbd8', '#e2e2cc', '#f1d9a8'], 0, 150);
    const st = night ? stars(R, 17, 110, .02) : [];
    if (night) { R.circle(70, 34, 6, hex('#f2ead6')); R.glow(70, 34, 20, hex('#e6e2ff'), .35); }
    const sF = x => 120 + fbm(n, x * .015 + 80) * 50, sM = x => 92 + Math.pow(Math.abs(x - 200) / 190, 1.6) * 90 + n(x * .1) * 4, sN = x => 176 + fbm(n, x * .03) * 20;
    for (let x = 0; x < W; x++) for (let y = sF(x) | 0; y < H; y++) R.px(x, y, mix(hex(night ? '#24303a' : '#7f9a7a'), hex(night ? '#1a2630' : '#9fb4a0'), .5));
    for (let x = 0; x < W; x++) for (let y = sM(x) | 0; y < H; y++) { let c = hex(night ? '#1f2d22' : '#5f7a3c'); if (R.dith(x, y, n(x * .3 + y * .2) * .5)) c = hex(night ? '#18241c' : '#4d6732'); R.px(x, y, c); }
    for (let i = 0; i < 260; i++) { const x = r() * W, y = sM(x) + 4 + r() * 70; const rr = 2 + r() * 3 | 0; const c = [hex(night ? '#16241a' : '#3f5a2a'), hex(night ? '#1c2d1f' : '#557336'), hex(night ? '#22351f' : '#6c8a40')][r() * 3 | 0]; R.circle(x, y, rr, c); R.px(x - 1, y - rr + 1, mix(c, hex('#fff'), .2)); }
    /* castle */
    const cx = 200, base = sM(cx) | 0, sc = hex(night ? '#6a5e54' : '#b89c74'), sl = hex(night ? '#857868' : '#d6bd92'), sd = hex(night ? '#3e352f' : '#7e6648');
    const block = (x, y, w, h) => { R.rect(x, y, w, h, sc); R.rect(x, y, 2, h, sl); R.rect(x + w - 2, y, 2, h, sd); for (let k = 0; k < w; k += 4) R.rect(x + k, y - 3, 2, 3, sc); for (let yy = y + 3; yy < y + h; yy += 4) for (let xx = x + 2 + ((yy / 4) % 2) * 3; xx < x + w - 2; xx += 6) R.px(xx, yy, sd); };
    block(cx - 46, base - 30, 92, 30); block(cx - 54, base - 46, 22, 46); block(cx + 30, base - 50, 24, 50); block(cx - 18, base - 58, 34, 30); block(cx - 32, base - 40, 16, 12);
    const wins = [[cx - 46, base - 36], [cx + 38, base - 40], [cx - 4, base - 48], [cx + 6, base - 48], [cx - 22, base - 18], [cx + 18, base - 18]];
    wins.forEach(([x, y]) => R.rect(x, y, 2, 4, night ? hex('#ffcc70') : hex('#2b2218')));
    if (night) wins.forEach(([x, y]) => R.glow(x + 1, y + 2, 6, hex('#ffb050'), .4));
    for (let x = 0; x < W; x++) for (let y = sN(x) | 0; y < H; y++) R.px(x, y, R.dith(x, y, .35) ? hex(night ? '#141f17' : '#3d5427') : hex(night ? '#1a281c' : '#4b6630'));
    const clouds = makeClouds(43, night ? 2 : 6, 8, 70);
    return { R, anim(ctx, t) { drawClouds(ctx, clouds, t, night ? 'rgba(150,160,190,.22)' : 'rgba(255,255,255,.9)', night ? 'rgba(80,90,120,.2)' : 'rgba(170,190,205,.85)'); drawTwinkle(ctx, st, t); if (!night) { ctx.fillStyle = 'rgba(40,30,20,.85)'; for (let i = 0; i < 3; i++) { const x = (t * 14 + i * 40) % (W + 40) - 20, y = 40 + i * 9 + Math.sin(t * 2 + i) * 3; ctx.fillRect(x, y, 1, 1); ctx.fillRect(x - 1, y - (Math.sin(t * 12 + i) > 0 ? 1 : 0), 1, 1); ctx.fillRect(x + 1, y - (Math.sin(t * 12 + i) > 0 ? 1 : 0), 1, 1); } } } };
  };

  /* --- JERASH --- */
  scenes.jerash = function (night) {
    const R = Raster(W, H), n = noise1(71);
    R.grad(night ? ['#0a0a1c', '#1a1838', '#33284a', '#55384a'] : ['#5f86b0', '#a7b7c4', '#ead2a6', '#f2b878'], 0, 130);
    const st = night ? stars(R, 21, 100, .02) : [];
    if (!night) R.glow(320, 96, 44, hex('#ffd590'), .6);
    const sH = x => 104 + fbm(n, x * .02) * 22;
    for (let x = 0; x < W; x++) for (let y = sH(x) | 0; y < H; y++) R.px(x, y, hex(night ? '#2c2534' : '#c7ae86'));
    houses(R, n, 100, 128, sH, night, 31, .55);
    for (let y = 126; y < H; y++) for (let x = 0; x < W; x++) R.px(x, y, R.dith(x, y, (y - 126) / 90) ? hex(night ? '#3b2e2c' : '#c99b63') : hex(night ? '#4a3a34' : '#dcb17a'));
    /* oval plaza paving */
    const ex = 192, ey = 178, rx = 150, ry = 30;
    for (let y = ey - ry; y < ey + ry; y++) for (let x = ex - rx; x < ex + rx; x++) { const q = ((x - ex) / rx) ** 2 + ((y - ey) / ry) ** 2; if (q < 1) { const ring = Math.floor(Math.sqrt(q) * 9); R.px(x, y, (ring + Math.floor((Math.atan2(y - ey, x - ex) * 30))) % 2 ? hex(night ? '#5a4a44' : '#e7c695') : hex(night ? '#4d3f3a' : '#d8b47e')); } }
    const colC = hex(night ? '#8a7466' : '#efcf9c'), colS = hex(night ? '#4e3e38' : '#a8794d'), colL = hex(night ? '#a99282' : '#fbe3b8');
    const cols = []; for (let a = Math.PI; a <= Math.PI * 2.0001; a += Math.PI / 26) cols.push([ex + Math.cos(a) * rx, ey + Math.sin(a) * ry, 0]);
    for (let a = 0.1; a < Math.PI - .1; a += Math.PI / 20) if (Math.abs(Math.cos(a)) > .62) cols.push([ex + Math.cos(a) * (rx + 8), ey + Math.sin(a) * (ry + 6), 1]);
    cols.sort((a, b) => a[1] - b[1]).forEach(([x, y, f]) => { const depth = (y - (ey - ry)) / (2 * ry), h = f ? 50 : 24 + depth * 22, w = f ? 5 : 3 + (depth > .5 ? 1 : 0); R.rect(x, y - h, w, h, colC); R.rect(x + w - 1, y - h, 1, h, colS); R.rect(x - 1, y - h - 2, w + 2, 2, colL); R.rect(x - 1, y - 1, w + 2, 2, colS); });
    for (let i = 0; i < cols.length - 1; i++) { const a = cols[i], b = cols[i + 1]; if (!a[2] && !b[2] && Math.abs(a[0] - b[0]) < 20 && (i % 5 < 3)) R.rect(Math.min(a[0], b[0]) - 1, Math.min(a[1], b[1]) - 35, Math.abs(a[0] - b[0]) + 4, 2, colL); }
    const clouds = makeClouds(53, night ? 1 : 4, 8, 60), dust = makeDust(13, 40, 140, 214);
    return { R, anim(ctx, t) { drawClouds(ctx, clouds, t, night ? 'rgba(150,140,180,.2)' : 'rgba(255,240,220,.85)', night ? 'rgba(80,60,100,.2)' : 'rgba(200,160,140,.7)'); drawTwinkle(ctx, st, t); drawDust(ctx, dust, t, night ? 'rgba(255,220,180,.15)' : 'rgba(255,235,200,.5)'); if (night) { ctx.fillStyle = `rgba(255,190,110,${.06 + .02 * Math.sin(t)})`; ctx.fillRect(40, 140, 304, 76); } } };
  };

  /* --- AMMAN CITADEL · Temple of Hercules --- */
  scenes.citadel = function (night) {
    const R = Raster(W, H), n = noise1(81);
    R.grad(night ? ['#090b1c', '#141a36', '#2a2646', '#4c3446'] : ['#4f7fb4', '#8fb3cf', '#e8d3a8', '#f0a868'], 0, 176);
    const st = night ? stars(R, 25, 120, .02) : [];
    if (!night) R.glow(80, 120, 50, hex('#ffcf88'), .55);
    const sC = x => 150 + fbm(n, x * .02 + 9) * 20;
    for (let x = 0; x < W; x++) for (let y = sC(x) | 0; y < H; y++) R.px(x, y, hex(night ? '#2a2434' : '#cdb48e'));
    houses(R, n, 146, 222, sC, night, 41, .9);
    /* platform */
    const P = hex(night ? '#6e5a50' : '#d9a86c'), Pd = hex(night ? '#43352f' : '#a56f3f'), Pl = hex(night ? '#8f786a' : '#f2c58a');
    R.poly([[150, 162], [360, 152], [384, 170], [384, 190], [130, 190]], Pd); R.rect(150, 150, 210, 12, P); R.rect(150, 150, 210, 2, Pl);
    for (let i = 0; i < 14; i++) R.rect(150 + i * 15, 152, 1, 10, Pd);
    /* the two standing columns + entablature */
    const colm = (x, h) => { R.rect(x, 150 - h, 12, h, P); R.rect(x, 150 - h, 3, h, Pl); R.rect(x + 9, 150 - h, 3, h, Pd); for (let y = 150 - h + 8; y < 150; y += 11) R.rect(x, y, 12, 1, Pd); R.rect(x - 3, 150 - h - 5, 18, 5, Pl); R.rect(x - 2, 150 - h - 2, 16, 2, Pd); };
    colm(222, 92); colm(250, 92); R.rect(216, 37, 50, 9, P); R.rect(216, 37, 50, 2, Pl); R.rect(216, 44, 50, 2, Pd);
    colm(300, 40); colm(176, 22); R.rect(318, 144, 20, 6, P); R.rect(192, 143, 14, 7, Pl);
    const clouds = makeClouds(63, night ? 1 : 5, 10, 80), dust = makeDust(17, 30, 120, 214);
    return { R, anim(ctx, t) { drawClouds(ctx, clouds, t, night ? 'rgba(150,140,180,.2)' : 'rgba(255,250,240,.9)', night ? 'rgba(80,60,100,.2)' : 'rgba(180,195,215,.8)'); drawTwinkle(ctx, st, t); drawDust(ctx, dust, t, night ? 'rgba(255,220,180,.15)' : 'rgba(255,240,210,.55)'); if (night) { const g = ctx.createRadialGradient(244, 100, 4, 244, 100, 90); g.addColorStop(0, 'rgba(255,200,120,.22)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(150, 20, 190, 160); } } };
  };

  /* ================== runtime ================== */
  const instances = new Set();
  const cache = new Map();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function build(name, night) {
    const key = name + (night ? ':n' : ':d');
    if (cache.has(key)) return cache.get(key);
    const s = scenes[name](night), off = document.createElement('canvas');
    off.width = W; off.height = H; off.getContext('2d').putImageData(new ImageData(s.R.d, W, H), 0, 0);
    const v = { off, anim: s.anim }; cache.set(key, v); return v;
  }

  class PixelScene {
    constructor(canvas, name) {
      this.c = canvas; this.ctx = canvas.getContext('2d'); canvas.width = W; canvas.height = H;
      this.ctx.imageSmoothingEnabled = false; this.name = name; this.visible = false; this.t = Math.random() * 10;
      this.setTheme(); instances.add(this);
      this.io = new IntersectionObserver((e) => { this.visible = e[0].isIntersecting; }, { rootMargin: '80px' }); this.io.observe(canvas);
      this.drawFrame();
    }
    setTheme() { const f = this.c.dataset.night; this.night = f === '1' ? true : f === '0' ? false : document.documentElement.dataset.theme === 'dark'; this.scene = build(this.name, this.night); this.drawFrame(); }
    setScene(name) { this.name = name; this.setTheme(); }
    drawFrame() { if (!this.scene) return; const c = this.ctx; c.drawImage(this.scene.off, 0, 0); this.scene.anim(c, this.t); }
  }
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!reduce.matches) instances.forEach(s => { if (s.visible) { s.t += dt; s.drawFrame(); } });
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.WaeiScenes = {
    mount(canvas, name) { return new PixelScene(canvas, name); },
    retheme() { instances.forEach(s => s.setTheme()); },
    list: Object.keys(scenes)
  };
})();
