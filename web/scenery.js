/* ============================================================================
   Turtle — Scenery for the Sahara, Winter Snowfall and Living Grove worlds
   Still parts are painted once per window size and reused; only the moving
   parts (stars, smoke, camels, leaves in the wind) are drawn every frame.
   ============================================================================ */
window.TurtleScenery = (() => {
  'use strict';

  const TAU = Math.PI * 2;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => { const k = clamp01(v); return k * k * (3 - 2 * k); };

  function rng(seed) {
    return () => {
      let t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeLayer(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const el = document.createElement('canvas');
    el.width = Math.max(1, Math.floor(w * dpr));
    el.height = Math.max(1, Math.floor(h * dpr));
    const c = el.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { el, c };
  }

  // Rebuild cached art only when the window size changes
  const cache = {};
  function cached(name, w, h, build) {
    const key = `${w}x${h}`;
    if (!cache[name] || cache[name].key !== key) cache[name] = { key, art: build(w, h) };
    return cache[name].art;
  }

  function disc(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
  }

  function glowDisc(c, x, y, r, inner, outer) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    disc(c, x, y, r, g);
  }

  function makeStars(count, seed) {
    const rand = rng(seed);
    return Array.from({ length: count }, () => ({
      u: rand(), v: Math.pow(rand(), 1.5) * 0.55, r: 0.4 + rand() * 1.1,
      phase: rand() * TAU, speed: 0.4 + rand() * 1.4,
    }));
  }

  function drawStars(c, stars, w, h, t, color, strength) {
    c.fillStyle = color;
    for (const s of stars) {
      c.globalAlpha = strength * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase)));
      c.beginPath();
      c.arc(s.u * w, s.v * h, s.r, 0, TAU);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------- Desert -- */
  const desertStars = makeStars(90, 7);

  // One dune band: peaks are [x, y] in screen fractions; each casts a shadow face
  function paintDunes(c, w, h, peaks, lit, deep, shade) {
    const pts = peaks.map(([u, v]) => [u * w, v * h]);
    const trace = () => {
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const [px, py] = pts[i - 1];
        const [x, y] = pts[i];
        const mx = (px + x) / 2;
        c.bezierCurveTo(mx, py, mx, y, x, y);
      }
    };
    const top = Math.min(...pts.map((p) => p[1]));
    const fill = c.createLinearGradient(0, top, 0, h);
    fill.addColorStop(0, lit);
    fill.addColorStop(1, deep);
    trace();
    c.lineTo(w * 1.1, h);
    c.lineTo(-w * 0.1, h);
    c.closePath();
    c.fillStyle = fill;
    c.fill();

    c.save();
    c.clip();
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i];
      if (y > pts[i - 1][1] || y > pts[i + 1][1]) continue; // crests only
      const reach = (x - pts[i - 1][0]) * 0.8;
      const g = c.createLinearGradient(x - reach, 0, x, 0);
      g.addColorStop(0, 'rgba(36, 14, 6, 0)');
      g.addColorStop(1, shade);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x - w * 0.02, y + h * 0.07, x + w * 0.03, y + h * 0.13, x - w * 0.04, h);
      c.lineTo(x - reach, h);
      c.quadraticCurveTo(x - reach * 0.55, y + h * 0.04, x, y);
      c.fill();
    }
    c.restore();

    trace();
    c.strokeStyle = 'rgba(255, 214, 150, 0.34)';
    c.lineWidth = 1.4;
    c.stroke();
  }

  function paintDesert(w, h) {
    const far = makeLayer(w, h);
    paintDunes(far.c, w, h, [[-0.05, 0.73], [0.12, 0.66], [0.27, 0.74], [0.46, 0.69], [0.62, 0.75], [0.8, 0.64], [1.05, 0.73]],
      'rgba(170, 96, 52, 0.72)', 'rgba(92, 46, 24, 0.85)', 'rgba(52, 22, 16, 0.34)');
    const mid = makeLayer(w, h);
    paintDunes(mid.c, w, h, [[-0.05, 0.79], [0.2, 0.75], [0.38, 0.83], [0.55, 0.8], [0.74, 0.77], [0.9, 0.83], [1.05, 0.76]],
      'rgba(196, 116, 56, 0.86)', 'rgba(94, 46, 20, 0.95)', 'rgba(60, 24, 12, 0.4)');
    const near = makeLayer(w, h);
    paintDunes(near.c, w, h, [[-0.05, 0.9], [0.1, 0.85], [0.32, 0.94], [0.52, 0.91], [0.72, 0.95], [0.9, 0.86], [1.05, 0.91]],
      '#a8622c', '#3a1c0c', 'rgba(36, 14, 6, 0.42)');
    return { far: far.el, mid: mid.el, near: near.el };
  }

  // Height of the middle dune ridge, so the caravan walks on it
  function midRidgeY(u, h) {
    const pts = [[-0.05, 0.79], [0.2, 0.75], [0.38, 0.83], [0.55, 0.8], [0.74, 0.77], [0.9, 0.83], [1.05, 0.76]];
    for (let i = 1; i < pts.length; i++) {
      if (u <= pts[i][0]) {
        const k = ease((u - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
        return (pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k) * h;
      }
    }
    return pts[pts.length - 1][1] * h;
  }

  function drawCamel(c, x, y, s, t) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.strokeStyle = c.fillStyle = 'rgba(38, 18, 10, 0.92)';
    c.lineCap = 'round';
    c.lineWidth = 2.6;
    [[-11, 0], [-6, Math.PI], [8, Math.PI * 0.5], [13, Math.PI * 1.5]].forEach(([lx, ph]) => {
      const swing = Math.sin(t * 3.2 + ph) * 4;
      c.beginPath();
      c.moveTo(lx, -17);
      c.lineTo(lx + swing * 0.4, -9);
      c.lineTo(lx + swing, 0);
      c.stroke();
    });
    c.beginPath();
    c.ellipse(1, -20, 16, 8, 0, 0, TAU);
    c.ellipse(-1, -27, 7.5, 7, 0, 0, TAU);
    c.fill();
    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(13, -21);
    c.quadraticCurveTo(22, -20, 22, -35);
    c.stroke();
    c.beginPath();
    c.ellipse(25.5, -36, 6, 3.2, 0.15, 0, TAU);
    c.fill();
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-14, -22);
    c.quadraticCurveTo(-19, -18, -18, -12);
    c.stroke();
    c.restore();
  }

  function desertBack(c, w, h, t, finale) {
    const art = cached('desert', w, h, paintDesert);
    const day = 1 - finale;
    drawStars(c, desertStars, w, h, t, '#ffe9c4', 0.75 * day);
    if (day > 0.02) {
      const sx = w * 0.86;
      const sy = h * 0.2;
      const r = Math.max(18, Math.min(w, h) * 0.05);
      c.globalAlpha = day;
      glowDisc(c, sx, sy, r * 5.5, 'rgba(255, 176, 90, 0.34)', 'rgba(255, 140, 60, 0)');
      glowDisc(c, sx, sy, r * 1.25, 'rgba(255, 232, 186, 1)', 'rgba(255, 190, 110, 0)');
      disc(c, sx, sy, r * 0.8, '#ffdfa6');
      c.globalAlpha = 1;
    }
    c.drawImage(art.far, 0, 0, w, h);
    c.drawImage(art.mid, 0, 0, w, h);
    const span = w + 260;
    const lead = (t * 9 + w * 0.16) % span - 100;
    const s = Math.max(0.6, Math.min(1.15, w / 1200));
    for (let i = 0; i < 3; i++) {
      const x = lead - i * 58 * s;
      drawCamel(c, x, midRidgeY(x / w, h) + 2, s * (1 - i * 0.07), t + i * 0.7);
    }
    c.drawImage(art.near, 0, 0, w, h);
  }

  function drawPalm(c, x, baseY, height, lean, t, phase) {
    const sway = Math.sin(t * 0.9 + phase) * height * 0.018;
    const tx = x + lean * height * 0.28 + sway;
    const ty = baseY - height;
    c.strokeStyle = '#3a2412';
    c.lineCap = 'round';
    c.lineWidth = Math.max(3, height * 0.055);
    c.beginPath();
    c.moveTo(x, baseY);
    c.quadraticCurveTo(x + lean * height * 0.04, baseY - height * 0.62, tx, ty);
    c.stroke();
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * 0.98 + (i / 6) * Math.PI * 0.96;
      const len = height * (0.42 + (i % 3) * 0.05);
      const ex = tx + Math.cos(a) * len + sway * 1.6;
      const ey = ty + Math.sin(a) * len * 0.55 + len * 0.34;
      const qx = tx + Math.cos(a) * len * 0.55;
      const qy = ty + Math.sin(a) * len * 0.85 - len * 0.12;
      c.fillStyle = i % 2 ? '#2f4a22' : '#486428';
      c.beginPath();
      c.moveTo(tx, ty);
      c.quadraticCurveTo(qx, qy - len * 0.16, ex, ey);
      c.quadraticCurveTo(qx, qy + len * 0.1, tx, ty);
      c.fill();
    }
    disc(c, tx - 3, ty + 4, height * 0.028, '#6b3f16');
    disc(c, tx + 4, ty + 5, height * 0.028, '#80501e');
  }

  // Oasis grows in during the last part of a session; drifting sand always blows
  function desertFront(c, w, h, t, progress, wind) {
    const grow = ease((progress - 0.7) / 0.28);
    if (grow > 0.01) {
      const size = Math.min(h * 0.36, w * 0.24) * grow;
      const px = w * 0.085;
      const py = h * 0.93;
      c.save();
      c.globalAlpha = grow;
      c.fillStyle = 'rgba(96, 166, 168, 0.75)';
      c.beginPath();
      c.ellipse(px + size * 0.2, py + 8, size * 0.62, size * 0.085, 0, 0, TAU);
      c.fill();
      c.strokeStyle = 'rgba(214, 244, 232, 0.6)';
      c.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        const x = px - size * 0.15 + i * size * 0.2 + Math.sin(t * 1.4 + i) * 5;
        c.beginPath();
        c.moveTo(x, py + 5 + (i % 2) * 6);
        c.lineTo(x + size * 0.1, py + 5 + (i % 2) * 6);
        c.stroke();
      }
      drawPalm(c, px, py, size, 0.6, t, 0);
      drawPalm(c, px - size * 0.2, py + 4, size * 0.72, -0.5, t, 1.7);
      drawPalm(c, w * 0.93, h * 0.92, size * 0.85, -0.55, t, 3.1);
      c.restore();
    }
    c.strokeStyle = '#ffe2b0';
    c.lineWidth = 1;
    for (let i = 0; i < 16; i++) {
      const x = ((i * 173.3 + t * wind * (1.4 + (i % 4) * 0.35)) % (w + 120)) - 60;
      const y = h * (0.82 + ((i * 37) % 17) * 0.01) + Math.sin(t * 1.7 + i) * 4;
      c.globalAlpha = 0.1 + (i % 3) * 0.06;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 16, y - 3, x + 30 + (i % 5) * 6, y - 1);
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  // Loose grains tumbling along the pouring strand
  function sandStream(c, t, x, apexY, sway) {
    if (apexY < 20) return;
    c.fillStyle = '#ffe9bd';
    for (let i = 0; i < 110; i++) {
      const u = ((i * 0.6180339 + t * (0.55 + (i % 5) * 0.05)) % 1);
      const y = u * u * 0.6 * apexY + u * 0.4 * apexY;
      const spread = 1.5 + u * 8;
      const px = x + sway(y, u) + Math.sin(i * 12.9) * spread;
      c.globalAlpha = 0.35 + (i % 4) * 0.15;
      const size = 1 + (i % 3) * 0.7;
      c.fillRect(px, y, size, size * 1.8);
    }
    c.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------- Winter -- */
  const winterStars = makeStars(110, 19);

  function paintMountains(c, w, h, peaks, fill, cap) {
    const pts = peaks.map(([u, v]) => [u * w, v * h]);
    c.beginPath();
    c.moveTo(pts[0][0], h);
    pts.forEach(([x, y]) => c.lineTo(x, y));
    c.lineTo(pts[pts.length - 1][0], h);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.fillStyle = cap;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i];
      const [lx, ly] = pts[i - 1];
      const [rx, ry] = pts[i + 1];
      if (y > ly || y > ry) continue;
      const k = 0.34;
      const a = [x + (lx - x) * k, y + (ly - y) * k];
      const b = [x + (rx - x) * k, y + (ry - y) * k];
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(b[0], b[1]);
      for (let j = 1; j <= 4; j++) {
        const u = j / 5;
        c.lineTo(b[0] + (a[0] - b[0]) * u, b[1] + (a[1] - b[1]) * u + (j % 2 ? h * 0.022 : -h * 0.004));
      }
      c.lineTo(a[0], a[1]);
      c.closePath();
      c.fill();
    }
  }

  function paintPine(c, x, baseY, height, body, snow) {
    c.fillStyle = '#132233';
    c.fillRect(x - height * 0.03, baseY - height * 0.14, height * 0.06, height * 0.16);
    for (let i = 0; i < 4; i++) {
      const top = baseY - height + i * height * 0.2;
      const bottom = top + height * 0.34;
      const half = height * (0.13 + i * 0.058);
      c.fillStyle = body;
      c.beginPath();
      c.moveTo(x, top);
      c.quadraticCurveTo(x + half * 0.35, bottom - height * 0.08, x + half, bottom);
      c.quadraticCurveTo(x, bottom - height * 0.055, x - half, bottom);
      c.quadraticCurveTo(x - half * 0.35, bottom - height * 0.08, x, top);
      c.fill();
      c.fillStyle = snow;
      c.beginPath();
      c.moveTo(x, top);
      c.quadraticCurveTo(x + half * 0.2, top + height * 0.13, x + half * 0.55, bottom - height * 0.1);
      c.quadraticCurveTo(x + half * 0.15, bottom - height * 0.14, x, bottom - height * 0.11);
      c.quadraticCurveTo(x - half * 0.2, bottom - height * 0.16, x - half * 0.55, bottom - height * 0.1);
      c.quadraticCurveTo(x - half * 0.2, top + height * 0.13, x, top);
      c.fill();
    }
  }

  function snowHill(c, w, h, baseV, amp, freq, shift, color) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, h);
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      c.lineTo(u * w, h * baseV - Math.sin(u * Math.PI * freq + shift) * h * amp);
    }
    c.lineTo(w, h);
    c.closePath();
    c.fill();
  }

  function cabinSpot(w, h) {
    const s = Math.max(0.55, Math.min(1.25, Math.min(w, h) / 700));
    return { x: w * 0.855, y: h * 0.868, s };
  }

  function paintWinter(w, h) {
    const back = makeLayer(w, h);
    const c = back.c;
    paintMountains(c, w, h, [[-0.05, 0.76], [0.14, 0.52], [0.27, 0.68], [0.42, 0.59], [0.58, 0.72], [0.76, 0.49], [0.9, 0.67], [1.05, 0.58]],
      'rgba(58, 92, 134, 0.55)', 'rgba(208, 229, 252, 0.6)');
    paintMountains(c, w, h, [[-0.05, 0.8], [0.06, 0.68], [0.2, 0.8], [0.34, 0.72], [0.5, 0.82], [0.66, 0.71], [0.85, 0.79], [1.05, 0.7]],
      'rgba(32, 58, 92, 0.85)', 'rgba(176, 206, 238, 0.55)');
    snowHill(c, w, h, 0.8, 0.018, 3.2, 0.6, '#4a6e98');
    const rand = rng(91);
    const count = Math.round(w / 34);
    for (let i = 0; i < count; i++) {
      const u = (i + rand()) / count;
      const th = h * (0.045 + rand() * 0.055);
      if (Math.abs(u - 0.855) < 0.07) continue; // clearing for the cabin
      paintPine(c, u * w, h * 0.815 - Math.sin(u * Math.PI * 3.2 + 0.6) * h * 0.018, th, '#1b3452', 'rgba(188, 214, 242, 0.75)');
    }

    const front = makeLayer(w, h);
    const f = front.c;
    snowHill(f, w, h, 0.875, 0.022, 2.4, 2.4, '#7598c2');
    // Tall pines framing both sides
    [[0.025, 0.36, 0.93], [0.085, 0.26, 0.9], [0.14, 0.17, 0.885], [0.975, 0.33, 0.93], [0.935, 0.2, 0.89]].forEach(([u, th, base]) => {
      paintPine(f, u * w, h * base, Math.min(h * th, w * th * 0.9), '#122a44', '#dcebfb');
    });

    // Cabin
    const { x, y, s } = cabinSpot(w, h);
    f.save();
    f.translate(x, y);
    f.scale(s, s);
    f.fillStyle = '#3b271c';
    f.fillRect(-42, -42, 84, 46);
    f.fillStyle = '#2a1b13';
    for (let i = 1; i < 6; i++) f.fillRect(-42, -42 + i * 8, 84, 1.5);
    f.fillRect(20, -76, 13, 30);
    f.beginPath();
    f.moveTo(-52, -40); f.lineTo(0, -76); f.lineTo(52, -40); f.closePath();
    f.fill();
    f.fillStyle = '#eef6ff';
    f.beginPath();
    f.moveTo(-56, -39); f.lineTo(0, -81); f.lineTo(56, -39);
    f.quadraticCurveTo(40, -42, 32, -48);
    f.lineTo(0, -71);
    f.lineTo(-32, -48);
    f.quadraticCurveTo(-42, -40, -56, -39);
    f.fill();
    f.fillRect(18, -79, 17, 5);
    f.fillStyle = '#1d120c';
    f.fillRect(-7, -24, 15, 28);
    [-30, 17].forEach((wx) => {
      f.fillStyle = '#ffc56b';
      f.fillRect(wx, -28, 14, 14);
      f.fillStyle = '#3b271c';
      f.fillRect(wx + 6, -28, 2, 14);
      f.fillRect(wx, -22, 14, 2);
    });
    f.restore();
    return { back: back.el, front: front.el };
  }

  function drawAurora(c, w, h, t) {
    for (let band = 0; band < 2; band++) {
      const baseY = h * (0.16 + band * 0.1);
      const g = c.createLinearGradient(0, baseY - h * 0.1, 0, baseY + h * 0.16);
      g.addColorStop(0, 'rgba(120, 150, 255, 0)');
      g.addColorStop(0.55, band ? 'rgba(110, 170, 255, 0.1)' : 'rgba(96, 240, 196, 0.13)');
      g.addColorStop(1, 'rgba(96, 240, 196, 0)');
      c.fillStyle = g;
      c.beginPath();
      const wave = (u) => Math.sin(u * 7 + t * 0.22 + band * 2) * h * 0.035 + Math.sin(u * 3.1 - t * 0.13) * h * 0.03;
      for (let i = 0; i <= 36; i++) c.lineTo((i / 36) * w, baseY - h * 0.1 + wave(i / 36));
      for (let i = 36; i >= 0; i--) c.lineTo((i / 36) * w, baseY + h * 0.16 + wave(i / 36 + 0.08));
      c.closePath();
      c.fill();
    }
  }

  function winterBack(c, w, h, t) {
    const art = cached('winter', w, h, paintWinter);
    drawStars(c, winterStars, w, h, t, '#eaf5ff', 0.85);
    drawAurora(c, w, h, t);

    const mx = w * 0.87;
    const my = h * 0.17;
    const r = Math.max(16, Math.min(w, h) * 0.045);
    glowDisc(c, mx, my, r * 4.5, 'rgba(190, 220, 255, 0.3)', 'rgba(150, 200, 255, 0)');
    disc(c, mx, my, r, '#eef6ff');
    disc(c, mx - r * 0.3, my - r * 0.2, r * 0.22, 'rgba(150, 178, 214, 0.45)');
    disc(c, mx + r * 0.25, my + r * 0.3, r * 0.16, 'rgba(150, 178, 214, 0.4)');
    disc(c, mx + r * 0.36, my - r * 0.32, r * 0.11, 'rgba(150, 178, 214, 0.4)');

    c.drawImage(art.back, 0, 0, w, h);
    c.drawImage(art.front, 0, 0, w, h);

    // Flickering window light and chimney smoke
    const { x, y, s } = cabinSpot(w, h);
    const flicker = 0.24 + Math.sin(t * 7.3) * 0.025 + Math.sin(t * 3.1) * 0.025;
    [-23, 24].forEach((wx) => glowDisc(c, x + wx * s, y - 21 * s, 34 * s, `rgba(255, 190, 96, ${flicker})`, 'rgba(255, 170, 80, 0)'));
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.11 + i / 7) % 1;
      const px = x + (26.5 + u * u * 46 + Math.sin(t + i * 2) * 4 * u) * s;
      const py = y - (82 + u * 72) * s;
      disc(c, px, py, (3 + u * 10) * s, `rgba(204, 220, 240, ${0.3 * (1 - u)})`);
    }
  }

  let flakeSprite = null;
  function crystalFlake(c, x, y, r, rot, alpha) {
    if (!flakeSprite) {
      const layer = makeLayer(48, 48);
      const f = layer.c;
      f.translate(24, 24);
      f.strokeStyle = '#f4faff';
      f.lineWidth = 2.6;
      f.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        f.rotate(TAU / 6);
        f.beginPath();
        f.moveTo(0, 0); f.lineTo(0, -21);
        f.moveTo(0, -11); f.lineTo(5.5, -16);
        f.moveTo(0, -11); f.lineTo(-5.5, -16);
        f.stroke();
      }
      flakeSprite = layer.el;
    }
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.rotate(rot);
    c.drawImage(flakeSprite, -r, -r, r * 2, r * 2);
    c.restore();
  }

  /* ---------------------------------------------------------------- Forest -- */
  // Soft clump of many small leaves, painted once and stamped across the canopy
  function makeClump(colors, seed) {
    const layer = makeLayer(96, 96);
    const c = layer.c;
    const rand = rng(seed);
    for (let i = 0; i < 95; i++) {
      const a = rand() * TAU;
      const d = Math.sqrt(rand()) * 38;
      c.fillStyle = colors[Math.floor(rand() * colors.length)];
      c.beginPath();
      c.ellipse(48 + Math.cos(a) * d, 48 + Math.sin(a) * d * 0.82, 7 + rand() * 4, 3.4 + rand() * 2, rand() * TAU, 0, TAU);
      c.fill();
    }
    return layer.el;
  }

  function makeBlossom() {
    const layer = makeLayer(32, 32);
    const c = layer.c;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * TAU;
      disc(c, 16 + Math.cos(a) * 7, 16 + Math.sin(a) * 7, 6, '#ffe3ee');
    }
    disc(c, 16, 16, 4.5, '#ffc94d');
    return layer.el;
  }

  // Branch skeleton in units of tree height; `born` is the growth value it starts at
  function growSkeleton() {
    const rand = rng(1234);
    const branches = [];
    (function branch(x, y, angle, len, width, depth, born) {
      const x1 = x + Math.sin(angle) * len;
      const y1 = y - Math.cos(angle) * len;
      const span = depth === 0 ? 0.24 : 0.17;
      const b = {
        x, y, x1, y1, width, depth, born, span,
        cx: (x + x1) / 2 + (rand() - 0.5) * len * 0.3,
        cy: (y + y1) / 2 + (rand() - 0.5) * len * 0.15,
        phase: rand() * TAU,
      };
      branches.push(b);
      if (depth >= 4) return;
      const kids = depth < 2 ? 3 : 2;
      for (let i = 0; i < kids; i++) {
        const spread = kids === 3 ? (i - 1) * 0.82 : (i ? 0.56 : -0.56);
        let next = angle * 0.82 + spread + (rand() - 0.5) * 0.3;
        next = Math.max(-1.45, Math.min(1.45, next));
        const nextLen = len * (depth === 0 ? 0.86 : 0.74) * (0.88 + rand() * 0.24);
        branch(x1, y1, next, nextLen, width * 0.6, depth + 1, born + span * 0.7);
      }
    })(0, 0, 0, 0.27, 0.062, 0, 0);
    return branches;
  }

  let forestKit = null;
  function getForestKit() {
    if (!forestKit) {
      forestKit = {
        skeleton: growSkeleton(),
        dark: makeClump(['#14391f', '#1b4a2a', '#22582f'], 3),
        mid: makeClump(['#2f7a3b', '#3d8f44', '#4c9f49'], 5),
        light: makeClump(['#66b84f', '#86d25c', '#a9e36c'], 11),
        blossom: makeBlossom(),
      };
    }
    return forestKit;
  }

  function paintRoundTree(c, x, baseY, height, rand, color, hi) {
    c.fillStyle = color;
    c.fillRect(x - height * 0.035, baseY - height * 0.4, height * 0.07, height * 0.45);
    for (let i = 0; i < 16; i++) {
      const a = rand() * TAU;
      const d = Math.sqrt(rand());
      disc(c, x + Math.cos(a) * d * height * 0.24, baseY - height * 0.66 + Math.sin(a) * d * height * 0.22, height * (0.1 + rand() * 0.07), color);
    }
    for (let i = 0; i < 7; i++) {
      disc(c, x + (rand() - 0.2) * height * 0.26, baseY - height * (0.66 + rand() * 0.22), height * (0.045 + rand() * 0.05), hi);
    }
  }

  function paintFirTree(c, x, baseY, height, color) {
    c.fillStyle = color;
    for (let i = 0; i < 4; i++) {
      const top = baseY - height + i * height * 0.2;
      c.beginPath();
      c.moveTo(x, top);
      c.lineTo(x + height * (0.1 + i * 0.05), top + height * 0.36);
      c.lineTo(x - height * (0.1 + i * 0.05), top + height * 0.36);
      c.closePath();
      c.fill();
    }
  }

  function paintWoods(w, h) {
    const rand = rng(555);
    const far = makeLayer(w, h);
    const near = makeLayer(w, h);
    const farCount = Math.round(w / 42);
    for (let i = 0; i < farCount; i++) {
      const u = (i + rand()) / farCount;
      const edge = Math.abs(u - 0.5) * 2; // taller towards the sides
      const th = h * (0.1 + edge * 0.13 + rand() * 0.06);
      const baseY = h * 0.86;
      if (rand() < 0.6) paintFirTree(far.c, u * w, baseY, th, '#173f34');
      else paintRoundTree(far.c, u * w, baseY, th, rand, '#1a4637', '#215441');
    }
    [[0.03, 0.56], [0.11, 0.38], [0.19, 0.24], [0.82, 0.27], [0.9, 0.42], [0.975, 0.58]].forEach(([u, th], i) => {
      const height = Math.min(h * th, w * th * 0.8);
      paintRoundTree(near.c, u * w, h * 0.9, height, rand, i % 2 ? '#1f5138' : '#23593c', '#2f7048');
    });
    return { far: far.el, near: near.el };
  }

  function forestBack(c, w, h, g) {
    const art = cached('woods', w, h, paintWoods);
    const farIn = ease(g / 0.45);
    const nearIn = ease((g - 0.3) / 0.5);
    c.globalAlpha = 0.3 + 0.55 * farIn;
    c.drawImage(art.far, 0, (1 - farIn) * h * 0.07, w, h);
    if (nearIn > 0.01) {
      c.globalAlpha = 0.9 * nearIn;
      c.drawImage(art.near, 0, (1 - nearIn) * h * 0.12, w, h);
    }
    c.globalAlpha = 1;
  }

  function heroTree(c, x, baseY, w, h, g, t) {
    if (g < 0.1) return;
    const kit = getForestKit();
    const age = (g - 0.1) / 0.9; // 0 = sapling, 1 = full tree
    const size = Math.min(h * 0.74, w * 0.72) * (0.56 + 0.44 * ease(age));
    const growth = 0.16 + age * 0.84;
    const wind = Math.sin(t * 0.85) * 0.006 + Math.sin(t * 1.9) * 0.003;
    const leaves = [];

    c.save();
    c.lineCap = 'round';
    // Root flare
    c.fillStyle = '#4a3020';
    const trunkW = Math.max(3, size * 0.062 * (0.3 + 0.7 * ease(age)));
    c.beginPath();
    c.moveTo(x - trunkW * 1.5, baseY + 5);
    c.quadraticCurveTo(x - trunkW * 0.5, baseY - 2, x - trunkW * 0.45, baseY - trunkW * 1.6);
    c.lineTo(x + trunkW * 0.45, baseY - trunkW * 1.6);
    c.quadraticCurveTo(x + trunkW * 0.5, baseY - 2, x + trunkW * 1.5, baseY + 5);
    c.closePath();
    c.fill();

    for (const b of kit.skeleton) {
      const p = clamp01((growth - b.born) / b.span);
      if (p <= 0) continue;
      // Quadratic curve cut at p, so a young branch is the start of the old one
      const bend = wind * b.depth * b.depth * size * 0.12 * (1 + Math.sin(b.phase) * 0.5);
      const bend0 = wind * (b.depth - 1) * (b.depth - 1) * size * 0.12;
      const sx = x + b.x * size + (b.depth ? bend0 : 0);
      const sy = baseY + b.y * size;
      const qx = sx + (b.cx - b.x) * size * p;
      const qy = sy + (b.cy - b.y) * size * p;
      const rx = x + (b.cx + (b.x1 - b.cx) * p) * size;
      const ry = baseY + (b.cy + (b.y1 - b.cy) * p) * size;
      const ex = qx + (rx - qx) * p + bend * p;
      const ey = qy + (ry - qy) * p;
      const width = Math.max(1.2, b.width * size * (0.3 + 0.7 * ease(age)));
      c.strokeStyle = b.depth < 2 ? '#4a3020' : '#5d3f28';
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(sx, sy);
      c.quadraticCurveTo(qx, qy, ex, ey);
      c.stroke();
      if (b.depth < 2) {
        c.strokeStyle = 'rgba(178, 134, 90, 0.35)';
        c.lineWidth = width * 0.22;
        c.beginPath();
        c.moveTo(sx + width * 0.26, sy);
        c.quadraticCurveTo(qx + width * 0.24, qy, ex + width * 0.16, ey);
        c.stroke();
      }
      // Leaves sit on fine branches, and on any tip that has not forked yet
      const forked = b.depth < 4 && growth > b.born + b.span * 0.7;
      if (b.depth >= 2 || !forked) {
        leaves.push({ x: ex, y: ey, p, b });
        if (b.depth === 4) leaves.push({ x: (sx + ex) / 2, y: (sy + ey) / 2, p, b });
      }
    }

    const leafR = size * 0.064 * (0.55 + 0.45 * ease(age));
    const stamp = (sprite, dx, dy, scale, alpha) => {
      c.globalAlpha = alpha;
      for (let i = 0; i < leaves.length; i++) {
        const l = leaves[i];
        const r = leafR * scale * (0.5 + 0.5 * l.p) * (0.85 + 0.3 * Math.abs(Math.sin(l.b.phase * 3)));
        const sway = Math.sin(t * 1.5 + l.b.phase + i) * r * 0.07;
        c.drawImage(sprite, l.x + dx * r + sway - r, l.y + dy * r - r, r * 2, r * 2);
      }
    };
    stamp(kit.dark, -0.18, 0.28, 1.3, 0.92);
    stamp(kit.mid, 0, 0, 1.05, 0.95);
    stamp(kit.light, 0.2, -0.26, 0.66, 0.9);

    const bloom = ease((g - 0.76) / 0.24);
    if (bloom > 0.01) {
      c.globalAlpha = bloom;
      const r = leafR * 0.2 * bloom;
      for (let i = 0; i < leaves.length; i += 2) {
        const l = leaves[i];
        c.drawImage(kit.blossom, l.x + Math.sin(i * 7.7) * leafR - r, l.y + Math.cos(i * 4.3) * leafR * 0.7 - r, r * 2, r * 2);
      }
    }
    c.restore();
  }

  return { desertBack, desertFront, sandStream, winterBack, crystalFlake, forestBack, heroTree };
})();
