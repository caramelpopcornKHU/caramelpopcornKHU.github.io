// OG 이미지(1200x630) 생성: node scripts/make-og.mjs
// Windows 맑은 고딕을 쓴다. 다른 OS에서는 FONT_REGULAR / FONT_BOLD 환경변수로 한글 TTF 경로를 지정한다.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const fontBold = process.env.FONT_BOLD ?? 'C:\\Windows\\Fonts\\malgunbd.ttf';
const fontRegular = process.env.FONT_REGULAR ?? 'C:\\Windows\\Fonts\\malgun.ttf';

// site.md의 name과 about 첫 문장을 읽는다 (단순 파싱)
const md = readFileSync(join(root, 'src', 'content', 'site', 'site.md'), 'utf8');
const pick = (k) => (md.match(new RegExp(`^${k}: (.+)$`, 'm')) ?? [])[1]?.trim() ?? '';
const name = pick('name');
const tagline = ((md.match(/^about:\r?\n  - (.+?)\r?$/m) ?? [])[1] ?? '').split('. ')[0].trim().replace(/\.?$/, '.');

const W = 1200;
const H = 630;
const bg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#101018"/>
    <rect x="0" y="0" width="14" height="${H}" fill="#f0f0f9"/>
    <circle cx="1040" cy="150" r="260" fill="#1b1b21"/>
    <circle cx="1100" cy="560" r="170" fill="#16161d"/>
    <path d="M1040 70c-33 0-60 26-60 58 0 43 60 118 60 118s60-75 60-118c0-32-27-58-60-58z" fill="#ababb3"/>
    <circle cx="1040" cy="128" r="24" fill="#1b1b21"/>
  </svg>`,
);

const text = async (t, font, size, color, width) =>
  sharp({
    text: {
      text: `<span foreground="${color}" size="${size * 1024}">${t.replace(/&/g, '&amp;')}</span>`,
      fontfile: font,
      font: 'Malgun Gothic',
      rgba: true,
      width,
      wrap: 'word',
      dpi: 72,
    },
  })
    .png()
    .toBuffer();

const layers = [
  { input: await text(name, fontBold, 92, '#f0f0f9', 900), left: 90, top: 150 },
  { input: await text(tagline, fontRegular, 34, '#ababb3', 880), left: 90, top: 290 },
];

await sharp(bg).composite(layers).png({ compressionLevel: 9 }).toFile(join(root, 'public', 'og.png'));
console.log('✓ public/og.png');
