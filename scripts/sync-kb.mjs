// 원고 원천 폴더 → src/content 동기화 + 공개 금지 표현 검사
// 사용: npm run sync   (원천 경로는 .env의 KB_PUBLIC=<경로>, .env는 레포에 포함하지 않음)
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const blogRoot = resolve(here, '..');
if (!process.env.KB_PUBLIC) {
  console.error('KB_PUBLIC(원고 원천 경로)이 없습니다. .env에 KB_PUBLIC=<경로>를 적어 주세요.');
  process.exit(1);
}
const src = resolve(blogRoot, process.env.KB_PUBLIC);
const dest = join(blogRoot, 'src', 'content');

if (!existsSync(join(src, 'site.md'))) {
  console.error(`원천을 찾을 수 없습니다: ${src}`);
  process.exit(1);
}

// 공개 전 검사할 표현. 일반 항목만 여기에 두고, 그 밖의 목록은 원천 폴더의 .blocklist.json에서 읽는다(레포에 포함하지 않음).
const BLOCK = [
  [/\[(비공개|확인필요|추정|제안|미확인)[^\]]*\]|`(추정|확인필요|제안)`/, '내부 표식'],
  [/학번/, '학번'],
  [/\b01[016789][- ]?\d{3,4}[- ]?\d{4}\b/, '전화번호'],
];
const blocklistPath = join(src, '.blocklist.json');
if (existsSync(blocklistPath)) {
  for (const [pattern, label] of JSON.parse(readFileSync(blocklistPath, 'utf8')).patterns) {
    BLOCK.push([new RegExp(pattern), label]);
  }
} else {
  console.warn(`⚠ ${blocklistPath} 없음: 추가 금지 표현 검사를 건너뜁니다.`);
}
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;

const files = [{ from: join(src, 'site.md'), to: join(dest, 'site', 'site.md') }];
for (const f of readdirSync(join(src, 'projects')).filter((n) => n.endsWith('.md'))) {
  files.push({ from: join(src, 'projects', f), to: join(dest, 'projects', f) });
}

let bad = 0;
for (const { from } of files) {
  const text = readFileSync(from, 'utf8');
  for (const [re, label] of BLOCK) {
    const m = text.match(re);
    if (m) {
      console.error(`✗ ${label}: "${m[0]}" in ${from}`);
      bad++;
    }
  }
  // 이메일은 site.md의 links.email 줄에서만 허용
  const noEmailLine = text
    .split('\n')
    .filter((l) => !/^\s+email:/.test(l))
    .join('\n');
  const em = noEmailLine.match(EMAIL);
  if (em) {
    console.error(`✗ 이메일 노출: "${em[0]}" in ${from}`);
    bad++;
  }
}
if (bad) {
  console.error(`\n동기화 중단: 금지 표현 ${bad}건. 원천 원고를 고친 뒤 다시 실행하세요.`);
  process.exit(1);
}

// 문체 경고 (중단하지 않음): AI티 나는 패턴. 규칙은 프로젝트 루트 CLAUDE.md "쓰지 않는 것"
const STYLE = [
  [/\((팀 구현|팀이 구현|제 담당|팀 설계|팀 공동|발표 자료|제 기억|직접 실행|AI 도구가[^)]*)\)/, '담당·출처 괄호 메모'],
  [/^##+ (출발|재료)\s*:/m, '풀어 쓴 제목'],
  [/배웠습니다|알게 됐습니다/, '교훈형 마무리'],
  [/(라고 (합니다|부릅니다)|기록하지 않았습니다|재 보지 않았습니다|눈대중|임의로 정한)/, '용어 풀이·자기비하'],
  [/AI 도구와[^.]*다시 읽|지적받/, '메타 서술'],
];
for (const { from } of files) {
  const text = readFileSync(from, 'utf8');
  for (const [re, label] of STYLE) {
    const m = text.match(re);
    if (m) console.warn(`⚠ 문체(${label}): "${m[0]}" in ${from.split(/[\\/]/).pop()}`);
  }
}

// 이미지: 원고가 참조하는 /images/... 파일이 assets에 있는지, alt가 비어 있지 않은지 검사
const assetsSrc = join(src, 'assets');
let imgBad = 0;
for (const { from } of files) {
  const text = readFileSync(from, 'utf8');
  // frontmatter covers의 src도 같은 규칙으로 검사 (alt는 스키마에서 필수)
  for (const m of text.matchAll(/^\s+- src:\s*(\S+)/gm)) {
    if (!m[1].startsWith('/images/') || !existsSync(join(assetsSrc, m[1].replace('/images/', '')))) {
      console.error(`✗ 표지 이미지 파일 없음: ${m[1]} in ${from}`);
      imgBad++;
    }
  }
  for (const m of text.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const alt = tag.match(/\balt="([^"]*)"/);
    const srcAttr = tag.match(/\bsrc="([^"]*)"/);
    if (!alt || !alt[1].trim()) {
      console.error(`✗ alt 없음: ${tag.slice(0, 80)} in ${from}`);
      imgBad++;
    }
    if (!srcAttr || !srcAttr[1].startsWith('/images/') || !existsSync(join(assetsSrc, srcAttr[1].replace('/images/', '')))) {
      console.error(`✗ 이미지 파일 없음: ${srcAttr ? srcAttr[1] : tag.slice(0, 80)} in ${from}`);
      imgBad++;
    }
  }
}
if (imgBad) {
  console.error(`\n동기화 중단: 이미지 문제 ${imgBad}건.`);
  process.exit(1);
}

rmSync(join(dest, 'site'), { recursive: true, force: true });
rmSync(join(dest, 'projects'), { recursive: true, force: true });
for (const { from, to } of files) {
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to);
}
// 이미지 복사 (원천 assets → public/images). public/images는 복사본
const imgDest = join(blogRoot, 'public', 'images');
rmSync(imgDest, { recursive: true, force: true });
if (existsSync(assetsSrc)) cpSync(assetsSrc, imgDest, { recursive: true });
console.log(`✓ ${files.length}개 파일 동기화 (${src} → src/content), 이미지 → public/images`);
