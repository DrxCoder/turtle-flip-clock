// Study Buddy character: a small jointed puppet drawn on canvas.
// app.js decides where the buddy is and what it is doing; this file decides how that looks.
(() => {
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const LOOKS = {
    fox: {
      fur: '#f28a3c', furLight: '#ffb069', furDark: '#c25a1c', belly: '#fff3e3',
      inner: '#ffd9c2', line: '#5a2410', nose: '#3a1c18', iris: '#3f8f52',
      top: '#4e9a52', topDark: '#326b39', trim: '#e8503f', legs: '#35503a',
      ears: 'point', tail: 'bushy',
    },
    bunny: {
      fur: '#b9b4cc', furLight: '#dcd8ea', furDark: '#8a84a3', belly: '#fbf8ff',
      inner: '#f7b4c8', line: '#423d58', nose: '#ee86a8', iris: '#7d5bb5',
      top: '#f4c04e', topDark: '#c8922a', trim: '#fff6da', legs: '#4a4f78',
      ears: 'long', tail: 'puff',
    },
    sloth: {
      fur: '#a88f74', furLight: '#c8b298', furDark: '#7a6450', belly: '#f0e4d2',
      inner: '#8a705a', line: '#3b2c20', nose: '#3b2c20', iris: '#4a3020',
      top: '#79b0d6', topDark: '#4d82aa', trim: '#eaf6ff', legs: '#9c845e',
      ears: 'none', tail: 'stub',
    },
    lynx: {
      fur: '#aab6c2', furLight: '#cfd9e2', furDark: '#7a8794', belly: '#f6f9fc',
      inner: '#f0c4d0', line: '#333c47', nose: '#4a3a44', iris: '#c98a32',
      top: '#3f8d89', topDark: '#2a625f', trim: '#c9ecea', legs: '#41464f',
      ears: 'tuft', tail: 'short',
    },
    cheetah: {
      fur: '#f6b83f', furLight: '#ffd877', furDark: '#c98a18', belly: '#fff3d6',
      inner: '#ffdcae', line: '#4a2a0e', nose: '#3a2414', iris: '#8a5a1e',
      top: '#e2665a', topDark: '#ab423a', trim: '#fff0d0', legs: '#3f5d7a',
      ears: 'round', tail: 'long', tailSpots: true,
    },
    panda: {
      fur: '#f3f1f6', furLight: '#ffffff', furDark: '#c7c2d2', belly: '#ffffff',
      inner: '#8d8798', line: '#1d1a24', nose: '#1d1a24', iris: '#4a3426',
      top: '#e2565a', topDark: '#a9383f', trim: '#fff0d0', legs: '#2c2835',
      paw: '#2c2835', ears: 'panda', tail: 'stub',
    },
    koala: {
      fur: '#9fa3b0', furLight: '#c3c7d2', furDark: '#6f7381', belly: '#eef0f5',
      inner: '#f4d3dc', line: '#33333f', nose: '#2e2b36', iris: '#5a3a28',
      top: '#8a6bc4', topDark: '#5f4593', trim: '#e9ddff', legs: '#40465a',
      ears: 'fluffy', tail: 'none',
    },
    cat: {
      fur: '#f4e3cc', furLight: '#fff6e8', furDark: '#cfb491', belly: '#fffaf2',
      inner: '#ffb7c2', line: '#4b3326', nose: '#e8788f', iris: '#3f9a8c',
      top: '#5b8fd8', topDark: '#3a65a6', trim: '#eaf3ff', legs: '#44506e',
      patch: '#e0913f', ears: 'point', tail: 'long',
    },
    puppy: {
      fur: '#d9a066', furLight: '#f0c592', furDark: '#a9723d', belly: '#fff1dc',
      inner: '#8a5530', line: '#4a2a14', nose: '#2e1a10', iris: '#5a3418',
      top: '#46a59a', topDark: '#2c736b', trim: '#e2fbf6', legs: '#5a4a72',
      patch: '#9a6334', ears: 'flop', tail: 'short',
    },
    penguin: {
      fur: '#3b4a6b', furLight: '#5d7099', furDark: '#232d45', belly: '#ffffff',
      inner: '#ffd08a', line: '#141a2b', nose: '#f5a02c', iris: '#2b2b3a',
      top: '#e8605f', topDark: '#ad3f45', trim: '#ffe3a3', legs: '#2b3652',
      foot: '#f5a02c', ears: 'none', tail: 'stub',
    },
  };

  // Every pose is the same set of numbers, so one pose can flow into the next.
  // Arm angles: a = shoulder (0 hangs down, PI points up, positive swings outward), b = elbow bend.
  const REST = {
    hip: -26, lean: 0, headY: 0, tilt: 0,
    aL: 0.32, bL: -0.25, aR: 0.32, bR: -0.25,
    fLx: -11, fLy: -3, fRx: 11, fRy: -3,
    happy: 0, mouth: 0, droop: 0, lid: 0,
  };
  const pose = (over) => Object.assign({}, REST, over);
  const HOLD = { aL: 0.15, bL: -1.65, aR: 0.15, bR: -1.65 };
  const SIT = { hip: -13, fLx: -23, fLy: -5, fRx: 23, fRy: -5 };

  function poseFor(mode, t) {
    const wave = Math.sin(t * 10);
    switch (mode) {
      case 'walk': return pose({ lean: 0.07 });
      case 'carry': return pose({ lean: 0.05, aL: 0.7, bL: -1.9, aR: 0.7, bR: -1.9 });
      case 'wave': return pose({ aR: 2.45 + wave * 0.12, bR: 0.35 + wave * 0.45, tilt: 0.12, happy: 1, mouth: 0.7 });
      case 'climb': return pose({ aL: 2.5 + Math.sin(t * 9) * 0.4, bL: -0.3, aR: 2.5 - Math.sin(t * 9) * 0.4, bR: -0.3,
        fLx: -9, fLy: -6 - Math.max(0, Math.sin(t * 9)) * 9, fRx: 9, fRy: -6 - Math.max(0, -Math.sin(t * 9)) * 9 });
      case 'perch': return pose({ hip: -9, fLx: -12, fLy: 16, fRx: 12, fRy: 16, aL: 0.7, bL: -0.5, aR: 0.7, bR: -0.5, happy: 0.6, mouth: 0.3 });
      case 'perchRead': return pose({ hip: -9, fLx: -12, fLy: 16, fRx: 12, fRy: 16, ...HOLD, tilt: 0.05, headY: 3, lid: 0.25 });
      case 'sit': return pose({ ...SIT, aL: 0.55, bL: -0.6, aR: 0.55, bR: -0.6, mouth: 0.2 });
      case 'read': return pose({ ...SIT, ...HOLD, headY: 4, lid: 0.28 });
      case 'write': return pose({ ...SIT, aL: 0.2, bL: -1.5, aR: 0.25 + Math.sin(t * 13) * 0.05, bR: -1.6 + Math.sin(t * 17) * 0.12, headY: 5, tilt: -0.08, lid: 0.3 });
      case 'sip': {
        const up = Math.sin(t * 0.9) > 0.35 ? 1 : 0;
        return pose({ ...SIT, aL: 0.6, bL: -0.7, aR: 0.35 + up * 0.55, bR: -1.7 - up * 1.0, tilt: up * -0.1, happy: up, lid: 0.2 });
      }
      case 'nap': return pose({ ...SIT, tilt: 0.24 + Math.sin(t * 1.4) * 0.02, headY: 6 + Math.sin(t * 1.4) * 1.5, lid: 1, droop: 0.8, aL: 0.3, bL: -1.0, aR: 0.3, bR: -1.0 });
      case 'dance': {
        const s = Math.sin(t * 7);
        return pose({ hip: -26 + Math.abs(s) * 4, lean: s * 0.14, tilt: -s * 0.18, aL: 1.7 + s * 0.8, bL: 0.6, aR: 1.7 - s * 0.8, bR: 0.6,
          fLx: -13, fRx: 13, fLy: -3 - Math.max(0, s) * 7, fRy: -3 - Math.max(0, -s) * 7, happy: 1, mouth: 0.8 });
      }
      case 'stretch': return pose({ hip: -28, aL: 2.75, bL: 0.2, aR: 2.75, bR: 0.2, headY: -3, tilt: Math.sin(t * 1.6) * 0.14, happy: 1, mouth: 1 });
      case 'cheer': return pose({ aL: 2.55 + wave * 0.18, bL: 0.3, aR: 2.55 - wave * 0.18, bR: 0.3, happy: 1, mouth: 1 });
      case 'air': return pose({ hip: -28, aL: 2.0, bL: 0.4, aR: 2.0, bR: 0.4, fLx: -14, fLy: -10, fRx: 14, fRy: -10, mouth: 0.8 });
      default: return pose({ tilt: Math.sin(t * 0.8) * 0.05 });
    }
  }

  const state = {
    pose: pose(), turn: 0, walk: 0, lastX: null,
    blink: 2.5, shut: 0, squash: 0, squashV: 0, ear: 0, earV: 0, wasAir: false,
  };

  function reset() {
    state.pose = pose();
    state.lastX = null;
    state.squash = state.squashV = state.ear = state.earV = 0;
  }

  // Stroke a jointed limb twice: a wider dark pass first gives a clean outline
  function limb(c, points, width, fill, line) {
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const [w, col] of [[width + 2.6, line], [width, fill]]) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(points[0][0], points[0][1]);
      c.quadraticCurveTo(points[1][0], points[1][1], points[2][0], points[2][1]);
      c.stroke();
    }
  }

  function blob(c, x, y, rx, ry, fill, line, rot = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, TAU);
    c.fillStyle = fill;
    c.fill();
    if (line) {
      c.strokeStyle = line;
      c.lineWidth = 1.4;
      c.stroke();
    }
  }

  function shade(c, cx, cy, r, look) {
    const g = c.createRadialGradient(cx - r * 0.35, cy - r * 0.45, r * 0.1, cx, cy, r * 1.25);
    g.addColorStop(0, look.furLight);
    g.addColorStop(0.55, look.fur);
    g.addColorStop(1, look.furDark);
    return g;
  }

  function drawTail(c, look, dir, t, sway) {
    const side = -dir;
    const s = Math.sin(t * 2.4) * 0.14 + sway;
    c.save();
    c.translate(side * 15, -8);
    c.scale(side, 1);
    c.rotate(-s);
    if (look.tail === 'bushy') {
      c.beginPath();
      c.moveTo(-2, 2);
      c.bezierCurveTo(20, 14, 46, -4, 34, -36);
      c.bezierCurveTo(28, -22, 10, -20, -2, -8);
      c.closePath();
      c.fillStyle = shade(c, 22, -12, 26, look);
      c.fill();
      c.strokeStyle = look.line; c.lineWidth = 1.4; c.stroke();
      c.beginPath();
      c.moveTo(34, -36);
      c.bezierCurveTo(41, -24, 40, -16, 38, -11);
      c.bezierCurveTo(33, -16, 31, -20, 25, -21);
      c.quadraticCurveTo(31, -26, 34, -36);
      c.fillStyle = look.belly;
      c.fill();
    } else if (look.tail === 'long') {
      limb(c, [[0, 0], [38, 10], [31, -26]], 8, look.fur, look.line);
      if (look.tailSpots) for (const [x, y] of [[20, 2], [28, -5], [32, -15]]) blob(c, x, y, 2.2, 2.2, look.line);
      blob(c, 31, -27, 4.6, 4.6, look.tailSpots ? look.line : look.patch);
    } else if (look.tail === 'short') {
      limb(c, [[0, 0], [18, 2], [20, -12]], 9, look.fur, look.line);
      blob(c, 20, -13, 4.8, 4.8, look.line);
    } else if (look.tail !== 'none') {
      const r = look.tail === 'puff' ? 9 : 6;
      blob(c, 7, 0, r, r, look.tail === 'puff' ? look.belly : look.fur, look.line);
    }
    c.restore();
  }

  function drawEars(c, look, swing, droop) {
    for (const s of [-1, 1]) {
      c.save();
      if (look.ears === 'long') {
        c.translate(s * 12, -22);
        // One ear flops a little more than the other
        c.rotate(s * (0.16 + droop * 0.7 + (s > 0 ? 0.18 : 0)) + swing);
        blob(c, 0, -22, 8.5, 25, shade(c, 0, -22, 22, look), look.line);
        blob(c, 0, -20, 4, 18, look.inner);
      } else if (look.ears === 'round') {
        c.translate(s * 22, -20);
        c.rotate(swing * 0.5);
        blob(c, 0, 0, 10, 10, look.fur, look.line);
        blob(c, 0, 1, 5.5, 5.5, look.line);
      } else if (look.ears === 'panda') {
        c.translate(s * 22, -21);
        c.rotate(swing * 0.5);
        blob(c, 0, 0, 11, 11, look.paw, look.line);
      } else if (look.ears === 'fluffy') {
        c.translate(s * 29, -12);
        c.rotate(swing * 0.6);
        blob(c, 0, 0, 15, 15, look.fur, look.line);
        blob(c, s * 1, 1, 9, 9, look.inner);
        for (const d of [-5, 0, 5]) blob(c, s * 12, d, 3.2, 3.2, look.furLight);
      } else if (look.ears !== 'none' && look.ears !== 'flop') {
        c.translate(s * 17, -16);
        c.rotate(s * droop * 0.5 + swing * 0.6);
        c.beginPath();
        c.moveTo(-s * 11, -4);
        c.quadraticCurveTo(s * 1, -32, s * 12, -29);
        c.quadraticCurveTo(s * 17, -12, s * 10, 6);
        c.closePath();
        c.fillStyle = shade(c, s * 4, -12, 20, look);
        c.fill();
        c.strokeStyle = look.line; c.lineWidth = 1.4; c.stroke();
        c.beginPath();
        c.moveTo(-s * 4, -6);
        c.quadraticCurveTo(s * 3, -23, s * 9, -22);
        c.quadraticCurveTo(s * 11, -10, s * 7, 0);
        c.closePath();
        c.fillStyle = look.inner;
        c.fill();
        if (look.ears === 'tuft') limb(c, [[s * 11, -28], [s * 14, -35], [s * 18, -40]], 2.2, look.line, look.line);
      }
      c.restore();
    }
  }

  function drawHead(c, kind, look, p, turn, lookX, lookY, swing) {
    drawEars(c, look, swing, p.droop);

    // Head with soft cheek points
    c.beginPath();
    c.moveTo(0, -29);
    c.bezierCurveTo(22, -29, 32, -13, 31, 1);
    c.quadraticCurveTo(look.ears === 'point' || look.ears === 'tuft' ? 39 : 31, 12, 24, 16);
    c.bezierCurveTo(16, 27, -16, 27, -24, 16);
    c.quadraticCurveTo(look.ears === 'point' || look.ears === 'tuft' ? -39 : -31, 12, -31, 1);
    c.bezierCurveTo(-32, -13, -22, -29, 0, -29);
    c.closePath();
    c.fillStyle = shade(c, 0, -4, 34, look);
    c.fill();
    c.strokeStyle = look.line;
    c.lineWidth = 1.5;
    c.stroke();

    const fx = turn * 8; // features slide across the head to suggest a turn

    if (kind === 'fox' || kind === 'lynx') {
      for (const s of [-1, 1]) blob(c, s * 17 + fx * 0.5, 10, 12, 9, look.belly, null, s * -0.35);
    }
    if (kind === 'sloth') {
      blob(c, fx, 3, 24, 19, look.belly);
      for (const s of [-1, 1]) blob(c, s * 13 + fx, -1, 11, 7.5, look.furDark, null, s * 0.45);
    }
    if (kind === 'cheetah') {
      for (const [x, y] of [[-9, -22], [1, -24], [10, -21], [-24, -8], [24, -8], [-26, 4], [26, 4]]) blob(c, x + fx * 0.4, y, 2, 2.4, look.line);
      for (const s of [-1, 1]) limb(c, [[s * 9 + fx, 3], [s * 8 + fx, 10], [s * 12 + fx, 15]], 1.6, look.line, look.line);
    }
    if (kind === 'fox') blob(c, fx * 0.6, -20, 5, 7, look.furLight);
    if (kind === 'panda') for (const s of [-1, 1]) blob(c, s * 13 + fx, -1, 10, 11, look.paw, null, s * 0.5);
    if (kind === 'cat') {
      blob(c, -15 + fx * 0.4, -18, 12, 9, look.patch, null, -0.5);
      blob(c, 19 + fx * 0.4, -12, 9, 11, '#6b4a3a', null, 0.6);
    }
    if (kind === 'puppy') blob(c, 12 + fx, -4, 11, 12, look.patch, null, 0.3);
    if (kind === 'penguin') {
      for (const s of [-1, 1]) blob(c, s * 10 + fx, -1, 13, 14, look.belly);
      blob(c, fx, 9, 18, 13, look.belly);
    } else {
      blob(c, fx * 1.1, 11, 13, 10, look.belly);
    }

    // Blush
    c.globalAlpha = 0.32 + p.happy * 0.25;
    for (const s of [-1, 1]) blob(c, s * 21 + fx * 0.7, 8, 5.5, 3.4, '#ff6f7d');
    c.globalAlpha = 1;

    // Eyes: open, smiling arcs, or closed lids
    const lid = clamp(Math.max(p.lid, state.shut), 0, 1);
    for (const s of [-1, 1]) {
      const ex = s * 12 + fx;
      const ey = -3;
      c.strokeStyle = look.line;
      c.lineCap = 'round';
      c.lineWidth = 2.6;
      if (p.happy > 0.55) {
        c.beginPath(); c.arc(ex, ey + 3, 5.4, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      } else if (lid > 0.8) {
        c.beginPath(); c.arc(ex, ey - 2, 5.4, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
      } else {
        const h = 8 * (1 - lid);
        blob(c, ex, ey, 6.4, h, '#ffffff', look.line);
        c.save();
        c.beginPath(); c.ellipse(ex, ey, 6.4, h, 0, 0, TAU); c.clip();
        const px = ex + lookX * 2.2;
        const py = ey + lookY * 2.4 + 0.6;
        blob(c, px, py, 4.9, 5.6, look.iris);
        blob(c, px, py + 0.3, 3, 3.6, '#17121a');
        blob(c, px - 1.8, py - 2.4, 1.9, 1.9, '#ffffff');
        blob(c, px + 1.7, py + 2, 0.9, 0.9, '#ffffff');
        c.restore();
      }
    }

    // Nose and mouth
    const nx = fx * 1.2;
    if (kind === 'penguin') {
      const open = p.mouth > 0.45 ? p.mouth * 5 : 0;
      if (open) blob(c, nx, 11 + open * 0.5, 5.5, open, '#c9701c', look.line);
      c.beginPath();
      c.moveTo(nx - 9, 7); c.quadraticCurveTo(nx, 1, nx + 9, 7); c.quadraticCurveTo(nx, 16, nx - 9, 7);
      c.fillStyle = look.nose; c.fill();
      c.strokeStyle = look.line; c.lineWidth = 1.3; c.stroke();
      return;
    }
    if (kind === 'cat') {
      c.strokeStyle = 'rgba(75,51,38,0.6)'; c.lineWidth = 1.1;
      for (const s of [-1, 1]) for (const d of [-3, 3]) {
        c.beginPath(); c.moveTo(nx + s * 14, 10 + d * 0.5); c.quadraticCurveTo(nx + s * 24, 9 + d, nx + s * 36, 8 + d * 2.2); c.stroke();
      }
    }
    if (kind === 'koala') {
      blob(c, nx, 6, 7.5, 10, look.nose, look.line);
      blob(c, nx - 2, 1, 2.4, 3, 'rgba(255,255,255,0.35)');
      if (p.mouth > 0.45) blob(c, nx, 19, 4.5, 3, '#8c2f3c', look.line);
      return;
    }
    c.beginPath();
    c.moveTo(nx - 4.2, 6); c.quadraticCurveTo(nx, 3.6, nx + 4.2, 6); c.quadraticCurveTo(nx, 11.5, nx - 4.2, 6);
    c.fillStyle = look.nose;
    c.fill();
    c.strokeStyle = look.line;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    if (p.mouth > 0.45) {
      c.beginPath();
      c.moveTo(nx - 5, 12.5); c.quadraticCurveTo(nx, 12 + p.mouth * 11, nx + 5, 12.5); c.closePath();
      c.fillStyle = '#8c2f3c'; c.fill(); c.stroke();
      blob(c, nx, 13.5 + p.mouth * 3.4, 2.8, 1.8, '#ff8d97');
    } else {
      c.beginPath();
      c.moveTo(nx - 5, 13); c.quadraticCurveTo(nx - 2.4, 16, nx, 12.6); c.quadraticCurveTo(nx + 2.4, 16, nx + 5, 13);
      c.stroke();
    }
  }

  function drawBook(c, y) {
    c.save();
    c.translate(0, y);
    c.beginPath();
    c.moveTo(0, 3); c.lineTo(-19, -4); c.lineTo(-19, 14); c.lineTo(0, 20); c.lineTo(19, 14); c.lineTo(19, -4); c.closePath();
    c.fillStyle = '#b4485a'; c.fill();
    c.strokeStyle = '#5a1f2c'; c.lineWidth = 1.4; c.stroke();
    c.beginPath(); c.moveTo(0, 3); c.lineTo(0, 20); c.stroke();
    c.beginPath(); c.arc(0, 8, 3, 0, TAU); c.fillStyle = '#ffd98a'; c.fill();
    // Page edges peeking over the covers
    c.strokeStyle = '#fff5e2'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-17, -5); c.quadraticCurveTo(-8, -7, 0, 0); c.quadraticCurveTo(8, -7, 17, -5); c.stroke();
    c.restore();
  }

  function drawNotebook(c, hip, hand, t) {
    c.save();
    c.translate(0, hip - 3);
    c.beginPath(); c.roundRect(-19, -6, 36, 15, 2.5);
    c.fillStyle = '#fdf6e6'; c.fill();
    c.strokeStyle = '#7b6a52'; c.lineWidth = 1.2; c.stroke();
    c.strokeStyle = '#9db4d8'; c.lineWidth = 1;
    const written = (t * 0.25) % 1;
    for (let i = 0; i < 3; i++) {
      const w = 30 * clamp(written * 3 - i, 0, 1);
      if (w <= 0) continue;
      c.beginPath(); c.moveTo(-16, -2 + i * 4); c.lineTo(-16 + w, -2 + i * 4); c.stroke();
    }
    c.restore();
    limb(c, [[hand[0] - 1, hand[1] + 6], [hand[0] + 3, hand[1] - 2], [hand[0] + 7, hand[1] - 11]], 3, '#ffcb47', '#6b4a10');
  }

  function drawMug(c, hand, t) {
    c.save();
    c.translate(hand[0], hand[1] - 3);
    c.strokeStyle = '#e9e4f2'; c.lineWidth = 3;
    c.beginPath(); c.arc(7, 0, 4.5, -Math.PI / 2, Math.PI / 2); c.stroke();
    c.beginPath(); c.roundRect(-7.5, -8, 15, 16, 3);
    c.fillStyle = '#fbf8ff'; c.fill();
    c.strokeStyle = '#6a617e'; c.lineWidth = 1.2; c.stroke();
    blob(c, 0, 1, 3, 3, '#ff8fab');
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const rise = (t * 0.5 + i * 0.5) % 1;
      c.globalAlpha = Math.sin(rise * Math.PI) * 0.8;
      const x = -3 + i * 6;
      c.beginPath(); c.moveTo(x, -11 - rise * 8); c.quadraticCurveTo(x + 4, -16 - rise * 8, x, -21 - rise * 8); c.stroke();
    }
    c.restore();
  }

  function drawCushion(c, amount) {
    if (amount < 0.02) return;
    c.save();
    c.globalAlpha = amount;
    c.beginPath(); c.roundRect(-38, -8, 76, 14, 7);
    const g = c.createLinearGradient(0, -8, 0, 6);
    g.addColorStop(0, '#8b6fc4'); g.addColorStop(1, '#4f3d78');
    c.fillStyle = g; c.fill();
    c.strokeStyle = '#33264f'; c.lineWidth = 1.3; c.stroke();
    c.setLineDash([3, 4]);
    c.strokeStyle = 'rgba(255,255,255,0.35)';
    c.beginPath(); c.moveTo(-31, -2); c.lineTo(31, -2); c.stroke();
    c.restore();
  }

  function draw(c, o) {
    const look = LOOKS[o.kind] || LOOKS.fox;
    const { t, dt, x, y, scale, hopY, dir } = o;
    const airborne = hopY < -3 && !o.perched;
    let mode = o.mode;
    if (airborne && mode !== 'cheer' && mode !== 'dance' && mode !== 'perch' && mode !== 'perchRead') mode = 'air';

    // Flow toward the target pose
    const target = poseFor(mode, t);
    const k = 1 - Math.exp(-dt * 14);
    const p = state.pose;
    for (const key in target) p[key] += (target[key] - p[key]) * k;

    const walking = o.mode === 'walk' || o.mode === 'carry';
    const moved = state.lastX === null ? 0 : Math.abs(x - state.lastX);
    state.lastX = x;
    if (walking) state.walk += Math.min(moved, 12) / (11 * scale); // steps follow distance, so feet do not slide
    const turnTarget = walking ? dir * 0.9 : clamp(o.lookX, -1, 1) * (mode === 'read' || mode === 'write' ? 0.1 : 0.5);
    state.turn += (turnTarget - state.turn) * (1 - Math.exp(-dt * 8));

    // Squash on landing, then let it wobble out
    if (state.wasAir && !airborne) state.squashV -= 3.2;
    state.wasAir = airborne;
    state.squashV += (-state.squash * 260 - state.squashV * 17) * dt;
    state.squash += state.squashV * dt;
    const earTarget = airborne ? 0.3 : walking ? Math.sin(state.walk * 2) * 0.09 : Math.sin(t * 1.7) * 0.03;
    state.earV += ((earTarget - state.ear) * 140 - state.earV * 9) * dt;
    state.ear += state.earV * dt;

    state.blink -= dt;
    if (state.blink <= 0) state.blink = 2 + Math.random() * 3.5;
    state.shut = state.blink < 0.13 ? 1 : 0;

    const step = walking ? state.walk : 0;
    const bob = walking ? -Math.abs(Math.sin(step)) * 4 : 0;
    const breathe = Math.sin(t * 2.3) * 0.7;
    const hip = p.hip + bob;
    const sitting = /sit|read|write|sip|nap/.test(mode);

    c.save();
    c.translate(x, y);

    if (mode !== 'climb' && !o.perched) {
      const s = clamp(1 + hopY / 220, 0.5, 1) * scale;
      blob(c, 0, 3, (sitting ? 40 : 28) * s, 6.5 * s, 'rgba(0,0,0,0.33)');
    }

    c.scale(scale, scale);
    state.cushion = (state.cushion || 0) + ((sitting && mode !== 'perchRead' ? 1 : 0) - (state.cushion || 0)) * k;
    drawCushion(c, state.cushion);
    c.translate(0, hopY / scale);

    const spin = o.spin > 0 ? Math.cos((1 - o.spin / 0.65) * TAU) : 1;
    const flip = Math.abs(spin) < 0.16 ? (spin < 0 ? -0.16 : 0.16) : spin;
    c.scale(flip * (1 - state.squash * 0.5), 1 + state.squash);
    c.rotate(p.lean * (walking ? dir : 1));

    c.translate(0, hip + 26);
    drawTail(c, look, walking ? dir : (o.lookX >= 0 ? 1 : -1), t, state.ear * 0.8);
    c.translate(0, -(hip + 26));

    // Legs
    const stride = walking ? 9 : 0;
    [[-1, p.fLx, p.fLy, 0], [1, p.fRx, p.fRy, Math.PI]].forEach(([side, fx, fy, offset]) => {
      const sw = Math.sin(step + offset);
      const footX = walking ? side * 7 + sw * stride * dir : fx;
      const footY = walking ? -3 - Math.max(0, Math.cos(step + offset) * dir) * 7 : fy;
      const dangle = o.perched ? Math.sin(t * 2.6 + side) * 3.5 : 0;
      const hx = side * 8;
      const knee = [(hx + footX) / 2 + side * 3 + (walking ? dir * 3 : 0), (hip + footY) / 2 + (o.perched ? -8 : 0)];
      limb(c, [[hx, hip], knee, [footX + dangle, footY]], 11, look.legs, look.line);
      blob(c, footX + dangle + (walking ? dir * 3 : side * 2), footY + 1, 9.5, 6.4, look.foot || look.paw || look.fur, look.line);
      if ((sitting || o.perched) && !look.foot) {
        blob(c, footX + dangle + side * 2, footY + 2, 4, 2.9, look.inner);
        for (const d of [-3.6, 0, 3.6]) blob(c, footX + dangle + side * 2 + d, footY - 2.2, 1.4, 1.4, look.inner);
      }
    });

    // Arms: shoulder, elbow, hand
    const chest = hip - 26;
    const arm = (side, a, b) => {
      const sh = [side * 15, chest];
      const el = [sh[0] + side * Math.sin(a) * 15, sh[1] + Math.cos(a) * 15];
      const hand = [el[0] + side * Math.sin(a + b) * 14, el[1] + Math.cos(a + b) * 14];
      return [sh, el, hand];
    };
    const swingArm = walking && o.mode === 'walk' ? Math.sin(step) * 0.55 : 0;
    const left = arm(-1, p.aL + swingArm, p.bL);
    const right = arm(1, p.aR - swingArm, p.bR);
    const paint = (pts) => {
      limb(c, pts, 9.5, look.top, look.line);
      blob(c, pts[2][0], pts[2][1], 6, 6, look.paw || look.fur, look.line);
    };
    const back = walking ? (dir > 0 ? left : right) : null;
    if (back) paint(back);

    // Body: hoodie with pocket and drawstrings
    c.beginPath();
    c.moveTo(-13, chest - 8 - breathe);
    c.bezierCurveTo(-19, chest - 4, -21 - breathe * 0.4, hip - 6, -18, hip + 2);
    c.quadraticCurveTo(0, hip + 9, 18, hip + 2);
    c.bezierCurveTo(21 + breathe * 0.4, hip - 6, 19, chest - 4, 13, chest - 8 - breathe);
    c.closePath();
    const g = c.createLinearGradient(-18, chest - 6, 16, hip + 6);
    g.addColorStop(0, look.top);
    g.addColorStop(1, look.topDark);
    c.fillStyle = g; c.fill();
    c.strokeStyle = look.line; c.lineWidth = 1.5; c.stroke();
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-11, hip + 1); c.quadraticCurveTo(0, hip - 10, 11, hip + 1); c.stroke();
    c.strokeStyle = look.trim; c.lineWidth = 1.8; c.lineCap = 'round';
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(s * 4, chest - 4); c.lineTo(s * (5 + state.ear * 6), chest + 8); c.stroke();
      blob(c, s * (5 + state.ear * 6), chest + 9.5, 1.8, 1.8, look.trim);
    }

    const raised = [p.aL > 1.6 && left, p.aR > 1.6 && right];
    for (const pts of [left, right]) if (pts !== back && !raised.includes(pts)) paint(pts);

    if (mode === 'read' || mode === 'perchRead') drawBook(c, chest + 8);
    if (mode === 'write') drawNotebook(c, hip, right[2], t);
    if (mode === 'sip') drawMug(c, right[2], t);
    if (mode === 'read' || mode === 'perchRead') { blob(c, -15, chest + 17, 5, 5, look.paw || look.fur, look.line); blob(c, 15, chest + 17, 5, 5, look.paw || look.fur, look.line); }

    c.save();
    c.translate(state.turn * 3, chest - 30 + p.headY - breathe);
    c.rotate(p.tilt);
    const lookDown = mode === 'read' || mode === 'write' || mode === 'perchRead';
    const lookX = lookDown ? Math.sin(t * 1.6) * 0.7 : clamp(o.lookX, -1, 1);
    const lookY = lookDown ? 1 : clamp(o.lookY, -1, 1);
    drawHead(c, o.kind, look, p, state.turn, lookX, lookY, state.ear);
    if (look.ears === 'flop') {
      for (const s of [-1, 1]) {
        c.save();
        c.translate(s * 24, -19);
        c.rotate(-s * (0.28 + p.droop * -0.2) - state.ear * 1.4);
        blob(c, 0, 17, 10, 21, look.inner, look.line);
        c.restore();
      }
    }
    c.restore();
    for (const pts of raised) if (pts && pts !== back) paint(pts);

    c.restore();
  }

  function heart(c, r) {
    c.beginPath();
    c.moveTo(0, r * 0.9);
    c.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.6, -r * 1.3, 0, -r * 0.35);
    c.bezierCurveTo(r * 0.6, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9);
    c.fill();
  }

  function sparkle(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(0, 0, r, 0); c.quadraticCurveTo(0, 0, 0, r);
    c.quadraticCurveTo(0, 0, -r, 0); c.quadraticCurveTo(0, 0, 0, -r);
    c.fill();
  }

  const WORDS = { hi: 'hi!', whee: 'whee!', yay: 'yay!', focus: "let's study", done: 'great work!' };

  // Little reactions that float up from the buddy
  function drawPop(c, p) {
    const u = p.age / p.life;
    const grow = Math.min(1, p.age * 7);
    c.save();
    c.globalAlpha = Math.min(1, (1 - u) * 2.5);
    if (p.kind === 'confetti') {
      c.translate(p.x + p.vx * p.age, p.y + p.vy * p.age + 210 * p.age * p.age);
      c.rotate(p.age * p.spin);
      c.fillStyle = p.color;
      c.fillRect(-3.5, -2, 7, 4);
    } else if (WORDS[p.kind]) {
      c.translate(p.x, Math.max(22, p.y - p.age * 9));
      c.scale(grow, grow);
      c.font = '700 13px system-ui, sans-serif';
      const w = c.measureText(WORDS[p.kind]).width + 18;
      c.fillStyle = '#fff8f0';
      c.beginPath(); c.roundRect(-w / 2, -13, w, 25, 12.5); c.fill();
      c.beginPath(); c.moveTo(-5, 11); c.lineTo(0, 18); c.lineTo(5, 11); c.fill();
      c.fillStyle = '#3a2b4a';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(WORDS[p.kind], 0, 0);
    } else {
      c.translate(p.x + Math.sin(p.age * 4) * 5, Math.max(14, p.y - p.age * 34));
      c.scale(grow, grow);
      if (p.kind === 'heart') { c.fillStyle = '#ff8fab'; heart(c, 8); }
      else if (p.kind === 'note' || p.kind === 'z') {
        c.fillStyle = p.kind === 'z' ? '#d6e2ff' : '#c8b6ff';
        c.font = `700 ${p.kind === 'z' ? 13 + u * 8 : 18}px system-ui, sans-serif`;
        c.fillText(p.kind === 'z' ? 'z' : '♪', 0, 0);
      } else { c.fillStyle = '#ffe599'; c.rotate(p.age * 2); sparkle(c, 9); }
    }
    c.restore();
  }

  function drawBall(c, b) {
    c.save();
    c.translate(b.x, b.y);
    c.rotate(b.x / 11);
    blob(c, 0, 0, 11, 11, '#ff8a6b', '#8c3524');
    c.strokeStyle = '#fff2dc'; c.lineWidth = 3;
    c.beginPath(); c.arc(-9, 0, 11, -0.85, 0.85); c.stroke();
    c.restore();
    blob(c, b.x - 3.5, b.y - 4, 3, 2.4, 'rgba(255,255,255,0.55)');
  }

  // A quick dip before a jump
  const crouch = () => { state.squashV -= 2.6; };

  window.TurtleBuddy = { draw, drawPop, drawBall, reset, crouch };
})();
