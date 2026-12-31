// popcorn lab 심볼·히어로 그래픽·파비콘 생성: node scripts/make-brand.mjs
// 팝콘 한 알을 높이값 지형으로 보고 등고선을 뽑는다. 봉우리(PEAKS)를 바꾸면 모양이 바뀐다.
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MIN = -240; // 등고선이 끊기지 않게 화면(0~640)보다 넓게 계산한다
const MAX = 880;
// [x, y, 반지름, 높이]
const PEAKS = [
  [235, 215, 138, 1],
  [405, 190, 122, 0.92],
  [478, 335, 116, 0.86],
  [345, 370, 128, 1.05],
  [185, 370, 112, 0.84],
  [300, 492, 92, 0.72],
];

// 봉우리들을 부드러운 최댓값으로 합친다. 0이 팝콘의 바깥 윤곽이다.
const height = (k) => (x, y) => {
  let s = 0;
  for (const [px, py, r, h] of PEAKS) s += Math.exp(k * h * (1 - Math.hypot(x - px, y - py) / r));
  return Math.log(s) / k;
};

// marching squares: 선분을 구해 이어 붙인다
function contour(f, level, step) {
  const n = Math.round((MAX - MIN) / step);
  const v = Array.from({ length: n + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => f(MIN + i * step, MIN + j * step) - level));
  const next = new Map();
  const pts = new Map();
  const link = (a, b) => {
    if (!next.has(a)) next.set(a, []);
    next.get(a).push(b);
  };
  const cut = (i1, j1, i2, j2) => {
    const key = `${i1},${j1},${i2},${j2}`;
    if (!pts.has(key)) {
      const t = v[j1][i1] / (v[j1][i1] - v[j2][i2]);
      pts.set(key, [MIN + (i1 + (i2 - i1) * t) * step, MIN + (j1 + (j2 - j1) * t) * step]);
    }
    return key;
  };
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const a = v[j][i] > 0, b = v[j][i + 1] > 0, c = v[j + 1][i + 1] > 0, d = v[j + 1][i] > 0;
      const e = [];
      if (a !== b) e.push(cut(i, j, i + 1, j));
      if (b !== c) e.push(cut(i + 1, j, i + 1, j + 1));
      if (d !== c) e.push(cut(i, j + 1, i + 1, j + 1));
      if (a !== d) e.push(cut(i, j, i, j + 1));
      for (let k = 0; k + 1 < e.length; k += 2) {
        link(e[k], e[k + 1]);
        link(e[k + 1], e[k]);
      }
    }
  const seen = new Set();
  const out = [];
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop = [];
    let cur = start;
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      loop.push(pts.get(cur));
      cur = next.get(cur).find((x) => !seen.has(x));
    }
    if (loop.length > 5) out.push(`M${loop.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}Z`);
  }
  return out.join('');
}

// 작은 크기용: 면 + 봉우리 등고선 한 겹
const f = height(9);
const [outline, ring] = [0, 0.5].map((l) => contour(f, l, 8));
const solid = (fill, line) =>
  `<path d="${outline}" fill="${fill}"/><path d="${ring}" fill="none" stroke="${line}" stroke-width="24" stroke-linejoin="round"/>`;
writeFileSync(
  join(root, 'src/assets/symbol.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 60 550 540" aria-hidden="true">${solid('var(--symbol, #e8d523)', 'var(--symbol-line, #11110f)')}</svg>\n`,
);
writeFileSync(
  join(root, 'public/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><rect width="640" height="640" rx="120" fill="#11110f"/>${solid('#e8d523', '#11110f')}</svg>\n`,
);

// 히어로용: 촘촘한 등고선, 바깥으로 퍼지는 저지대, 봉우리 표시
const g = height(6);
let lines = '';
let n = 0;
for (let l = -0.6; l < 1; l += 0.1) {
  const d = contour(g, l + 1e-6, 6);
  if (!d) continue;
  const base = Math.abs(l) < 0.01;
  const cls = base ? 'c-base' : l < 0 ? 'c-low' : 'c-line';
  lines += `<path class="${cls}" pathLength="1" style="--i:${n++}" d="${d}"/>`;
}
const marks = PEAKS.map(([x, y]) => `<path class="c-peak" d="M${x - 7} ${y}h14M${x} ${y - 7}v14"/>`).join('');
writeFileSync(
  join(root, 'src/assets/contour.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="none" aria-hidden="true">${lines}${marks}</svg>\n`,
);
console.log('✓ src/assets/symbol.svg, src/assets/contour.svg, public/favicon.svg');
