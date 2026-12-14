/**
 * @file 개인정보처리방침 MD 파서
 * @description privacy-policy.md → 렌더 블록 (표·목록·제목)
 * @see ../privacy-policy.md
 */

export type PrivacyPolicyBlock =
  | { kind: 'effective'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'sectionTitle'; text: string }
  | { kind: 'subTitle'; text: string }
  | { kind: 'subSubTitle'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; headers: string[]; rows: string[][] };

export type PrivacyPolicyContentBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'subTitle'; text: string }
  | { kind: 'subSubTitle'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; headers: string[]; rows: string[][] };

export type PrivacyPolicySection = {
  id: string;
  number: string;
  title: string;
  blocks: PrivacyPolicyContentBlock[];
};

export type PrivacyPolicyDocument = {
  introParagraphs: string[];
  effectiveDate: string;
  sections: PrivacyPolicySection[];
};

const parseSectionHeader = (text: string) => {
  const matched = text.match(/^(\d+)\.\s*(.+)$/);
  if (!matched) {
    return { number: '', title: text };
  }
  return { number: matched[1], title: matched[2] };
};

const isTableSeparator = (line: string) =>
  /^\|\s*[-:]+/.test(line.trim());

const parseTableRow = (line: string): string[] =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

const flushList = (
  listItems: string[],
  blocks: PrivacyPolicyBlock[],
) => {
  if (!listItems.length) return;
  blocks.push({ kind: 'list', items: [...listItems] });
  listItems.length = 0;
};

const flushParagraph = (
  paragraphLines: string[],
  blocks: PrivacyPolicyBlock[],
) => {
  const text = paragraphLines.join(' ').trim();
  paragraphLines.length = 0;
  if (!text) return;

  if (text.startsWith('**시행일자:**')) {
    blocks.push({
      kind: 'effective',
      text: text.replace(/^\*\*시행일자:\*\*\s*/, ''),
    });
    return;
  }

  blocks.push({ kind: 'paragraph', text });
};

/** privacy-policy.md 본문 파서 — 문서 제목(# 개인정보처리방침)은 제외 */
export const parsePrivacyPolicyMarkdown = (
  markdown: string,
): PrivacyPolicyBlock[] => {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: PrivacyPolicyBlock[] = [];
  const listItems: string[] = [];
  const paragraphLines: string[] = [];
  let tableHeaders: string[] | null = null;
  const tableRows: string[][] = [];

  const flushTable = () => {
    if (!tableHeaders?.length) {
      tableHeaders = null;
      tableRows.length = 0;
      return;
    }
    blocks.push({
      kind: 'table',
      headers: tableHeaders,
      rows: [...tableRows],
    });
    tableHeaders = null;
    tableRows.length = 0;
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (trimmed === '---') {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);
      flushTable();
      return;
    }

    if (trimmed.startsWith('|')) {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);

      if (isTableSeparator(trimmed)) return;

      const cells = parseTableRow(trimmed);
      if (!tableHeaders) {
        tableHeaders = cells;
        return;
      }
      tableRows.push(cells);
      return;
    }

    flushTable();

    if (trimmed.startsWith('### ')) {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);
      blocks.push({ kind: 'subSubTitle', text: trimmed.slice(4).trim() });
      return;
    }

    if (trimmed.startsWith('## ')) {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);
      blocks.push({ kind: 'subTitle', text: trimmed.slice(3).trim() });
      return;
    }

    if (trimmed.startsWith('# ')) {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);
      const title = trimmed.slice(2).trim();
      if (title === '개인정보처리방침') return;
      blocks.push({ kind: 'sectionTitle', text: title });
      return;
    }

    if (trimmed.startsWith('- ')) {
      flushParagraph(paragraphLines, blocks);
      listItems.push(trimmed.slice(2).trim());
      return;
    }

    // 목록 항목 줄바꿈(들여쓰기 연속 줄)을 이전 항목에 이어 붙임
    if (listItems.length > 0 && /^\s{2,}\S/.test(line)) {
      const lastIndex = listItems.length - 1;
      listItems[lastIndex] = `${listItems[lastIndex]} ${trimmed}`;
      return;
    }

    if (!trimmed) {
      flushList(listItems, blocks);
      flushParagraph(paragraphLines, blocks);
      return;
    }

    flushList(listItems, blocks);
    paragraphLines.push(trimmed);
  });

  flushList(listItems, blocks);
  flushParagraph(paragraphLines, blocks);
  flushTable();

  return blocks;
};

/** flat 블록 → 히어로·조항 섹션 문서 구조 */
export const buildPrivacyPolicyDocument = (
  markdown: string,
): PrivacyPolicyDocument => {
  const blocks = parsePrivacyPolicyMarkdown(markdown);
  const introParagraphs: string[] = [];
  let effectiveDate = '';
  const sections: PrivacyPolicySection[] = [];
  let currentSection: PrivacyPolicySection | null = null;

  blocks.forEach((block) => {
    if (block.kind === 'effective') {
      effectiveDate = block.text;
      return;
    }

    if (block.kind === 'paragraph') {
      if (!currentSection) {
        introParagraphs.push(block.text);
        return;
      }
      currentSection.blocks.push(block);
      return;
    }

    if (block.kind === 'sectionTitle') {
      if (currentSection) {
        sections.push(currentSection);
      }

      const { number, title } = parseSectionHeader(block.text);
      currentSection = {
        id: `privacy-section-${number || sections.length + 1}`,
        number: number || String(sections.length + 1),
        title,
        blocks: [],
      };
      return;
    }

    if (!currentSection) return;

    if (
      block.kind === 'subTitle' ||
      block.kind === 'subSubTitle' ||
      block.kind === 'list' ||
      block.kind === 'table'
    ) {
      currentSection.blocks.push(block);
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  return { introParagraphs, effectiveDate, sections };
};

/** 빠른 이동 앵커 목록 — MD 섹션 제목 그대로 사용 */
export const buildPrivacyNavItems = (sections: PrivacyPolicySection[]) =>
  sections.map((section) => ({
    id: section.id,
    label: `${section.number}. ${section.title}`,
  }));
