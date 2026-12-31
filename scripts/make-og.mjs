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
const contour = readFileSync(join(root, 'src', 'assets', 'contour.svg'), 'utf8')
  .replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')
  .replace(/ (pathLength|style)="[^"]*"/g, '');
const bg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <style>path{fill:none;stroke:#e8d523;stroke-width:1.6}.c-low{opacity:.28}.c-line{opacity:.75}.c-base{stroke-width:4}.c-peak{stroke:#f4f1e6;stroke-width:2}</style>
    <rect width="${W}" height="${H}" fill="#11110f"/>
    <g transform="translate(610 -5)">${contour}</g>
  </svg>`,
);

const text = async (t, font, size, color, width) =>
  sharp({
    text: {
      text: `<span foreground="${color}" weight="${font === fontBold ? 'bold' : 'normal'}" size="${size * 1024}">${t.replace(/&/g, '&amp;')}</span>`,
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
  { input: await text('popcorn lab', fontBold, 40, '#e8d523', 500), left: 80, top: 80 },
  { input: await text(name, fontBold, 104, '#f4f1e6', 560), left: 80, top: 250 },
  { input: await text(tagline, fontRegular, 27, '#aba899', 560), left: 80, top: 410 },
];

await sharp(bg).composite(layers).png({ compressionLevel: 9 }).toFile(join(root, 'public', 'og.png'));
console.log('✓ public/og.png');
