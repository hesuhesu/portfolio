#!/usr/bin/env node
/**
 * phrases-seed-raw.txt → stt-phrase-boost.txt (레거시 SEO seed용)
 * Haiku 보정 사전(풍부판)을 stt-phrase-boost.txt 에 직접 편집 중이면 이 스크립트를 실행하지 마세요.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawPath = join(root, 'scripts/phrases-seed-raw.txt');
const outPath = join(root, 'src/main/resources/stt/stt-phrase-boost.txt');

/** yml google.cloud.stt-phrase-boost.max-phrases 와 맞춤 (Google PhraseSet 상한) */
const MAX_PHRASES = 1200;

const HEADER = `# Google STT Phrase Boost — 하나히어링 상담·도메인 phrase
# 형식: phrase  또는  phrase|boost(0~20, 미지정 시 yml default-boost)
# 수정 후 백엔드 재기동. 상한: google.cloud.stt-phrase-boost.max-phrases (${MAX_PHRASES})

`;

const SKIP = new Set(['이걸로해줘']);

const raw = readFileSync(rawPath, 'utf8');
const seen = new Set();
const allLines = [];

for (const rawLine of raw.split(/\r?\n/)) {
  const phrase = rawLine.trim();
  if (!phrase || phrase.startsWith('#') || SKIP.has(phrase)) continue;
  if (seen.has(phrase)) continue;
  seen.add(phrase);
  allLines.push(phrase);
}

const lines = allLines.slice(0, MAX_PHRASES);
const truncated = allLines.length - lines.length;

writeFileSync(outPath, HEADER + lines.join('\n') + '\n', 'utf8');
console.log(
  `wrote ${lines.length} phrases -> ${outPath}` +
    (truncated > 0 ? ` (truncated ${truncated} over max ${MAX_PHRASES})` : ''),
);
