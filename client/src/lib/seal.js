// Turns any text into the parameters of an engraved rosette. The same text
// always gives the same seal; similar text gives a very different one.
const LOBES = [3, 4, 5, 6, 7, 8, 9];
const WEAVES = [6, 8, 10, 12, 15, 18];

export function hashText(text) {
  let h = 2166136261;
  for (const char of text.trim().toLowerCase()) {
    h = Math.imul(h ^ char.codePointAt(0), 16777619);
  }
  return h >>> 0;
}

function randomFrom(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A flat list of numbers, so moving between two seals is a plain interpolation
// and every in-between shape is still a closed curve.
export function sealParams(text) {
  const random = randomFrom(hashText(text));
  const lobes = LOBES.map(() => 0);
  const weaves = WEAVES.map(() => 0);
  const innerWeaves = WEAVES.map(() => 0);
  lobes[Math.floor(random() * LOBES.length)] += 0.07 + random() * 0.05;
  lobes[Math.floor(random() * LOBES.length)] += 0.03 + random() * 0.04;
  weaves[Math.floor(random() * WEAVES.length)] = 0.12 + random() * 0.07;
  innerWeaves[Math.floor(random() * WEAVES.length)] = 0.1 + random() * 0.07;
  return [...lobes, ...weaves, ...innerWeaves, random() * Math.PI];
}

const STEPS = 420;

function drawBand(ctx, size, { mid, strands, lobes, lobeScale, weaves, turn }) {
  const centre = size / 2;
  for (let s = 0; s < strands; s++) {
    const phase = (s / strands) * Math.PI * 2;
    ctx.beginPath();
    for (let i = 0; i <= STEPS; i++) {
      const angle = (i / STEPS) * Math.PI * 2;
      let r = mid;
      lobes.forEach((amp, k) => {
        if (amp) r += amp * lobeScale * Math.cos(LOBES[k] * angle);
      });
      weaves.forEach((amp, k) => {
        if (amp) r += amp * Math.sin(WEAVES[k] * angle + phase);
      });
      const x = centre + r * centre * Math.cos(angle + turn);
      const y = centre + r * centre * Math.sin(angle + turn);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export function drawSeal(ctx, size, params, { ink, stamp }) {
  const a = LOBES.length;
  const b = a + WEAVES.length;
  const c = b + WEAVES.length;
  const lobes = params.slice(0, a);
  const turn = params[c];
  ctx.clearRect(0, 0, size, size);
  ctx.lineWidth = Math.max(0.6, size / 620);
  ctx.strokeStyle = ink;
  drawBand(ctx, size, { mid: 0.68, strands: 16, lobes, lobeScale: 1, weaves: params.slice(a, b), turn });
  ctx.strokeStyle = stamp;
  drawBand(ctx, size, { mid: 0.3, strands: 10, lobes, lobeScale: 0.6, weaves: params.slice(b, c), turn: -turn });
}
