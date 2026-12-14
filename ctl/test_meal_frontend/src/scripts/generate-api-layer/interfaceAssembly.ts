/**
 * @file interface 생성물 조립 — 참조 타입 인라인 배치·@preserve 병합
 * @description 응답 Form과 중첩 interface를 한 덩어리로 붙여 preserve 블록으로 묶을 수 있게 함
 */

export type PendingInterfaceDecl = {
  name: string;
  code: string;
};

const PRESERVE_BLOCK_REGEX =
  /\/\/\s*@preserve-start(?:\s+([A-Za-z0-9_]+))?[\r\n]+([\s\S]*?)[\r\n]+\/\/\s*@preserve-end;?/g;

const INTERFACE_TYPE_REF_REGEX = /:\s*([A-Z][A-Za-z0-9_]*)(\[\])?/g;

type ParsedPreserveBlock = {
  label?: string;
  full: string;
  inner: string;
  interfaceNames: string[];
  defaultNames: string[];
};

/** preserve 블록 파싱 — 라벨·내부 export interface·default 목록 */
function parsePreserveBlocks(code: string): ParsedPreserveBlock[] {
  const blocks: ParsedPreserveBlock[] = [];
  const re = new RegExp(PRESERVE_BLOCK_REGEX.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = re.exec(code)) !== null) {
    const inner = match[2].trim();
    blocks.push({
      label: match[1]?.trim(),
      full: match[0],
      inner,
      interfaceNames: extractExportInterfaceNames(inner),
      defaultNames: extractDefaultConstNames(inner),
    });
  }

  return blocks;
}

/** export const defaultXxx 이름 추출 */
export function extractDefaultConstNames(code: string): string[] {
  return [...code.matchAll(/export const (default[A-Za-z0-9_]+)/g)].map(
    (match) => match[1],
  );
}

/** preserve 블록에 포함된 심볼(interface·default) 집합 */
export function getNamesInsidePreserveBlocks(code: string): Set<string> {
  const names = new Set<string>();
  parsePreserveBlocks(code).forEach((block) => {
    block.interfaceNames.forEach((name) => names.add(name));
    block.defaultNames.forEach((name) => names.add(name));
  });
  return names;
}

/** 코드에서 export interface 이름 순서 추출 */
export function extractExportInterfaceNames(code: string): string[] {
  return [...code.matchAll(/export interface ([A-Za-z0-9_]+)/g)].map(
    (match) => match[1],
  );
}

/** export const defaultXxx 블록의 시작·끝 인덱스 */
function findExportConstDefaultRange(
  code: string,
  constName: string,
): { start: number; end: number } | null {
  const re = new RegExp(`export const ${constName}\\s*:\\s*[A-Za-z0-9_]+\\s*=`);
  const match = re.exec(code);
  if (!match) return null;

  const start = match.index;
  const braceStart = code.indexOf('{', start);
  if (braceStart === -1) return null;

  let depth = 0;
  for (let i = braceStart; i < code.length; i++) {
    if (code[i] === '{') depth++;
    if (code[i] === '}') depth--;
    if (depth === 0) return { start, end: i + 1 };
  }

  return null;
}

/** 심볼 export 구간 (interface 또는 default const) */
function findExportSymbolRange(
  code: string,
  symbolName: string,
): { start: number; end: number } | null {
  if (symbolName.startsWith('default')) {
    return findExportConstDefaultRange(code, symbolName);
  }
  return findExportInterfaceBlockRange(code, symbolName);
}

// export 직전 인접 JSDoc 만 확장 (파일 첫 JSDoc~끝 오매칭 방지)
function expandRangeToLeadingJSDoc(code: string, start: number): number {
  const before = code.slice(0, start);
  const trimmedEnd = before.replace(/[\t \r\n]+$/, '');
  const closeIdx = trimmedEnd.lastIndexOf('*/');
  if (closeIdx === -1) return start;

  const openIdx = trimmedEnd.lastIndexOf('/**', closeIdx);
  if (openIdx === -1) return start;

  const afterComment = before.slice(closeIdx + 2);
  if (afterComment.trim() !== '') return start;

  return openIdx;
}

/**
 * preserve 블록이 새 코드에서 덮어쓸 구간 — interface + default const + 직전 JSDoc
 */
function findPreserveReplacementRange(
  code: string,
  block: ParsedPreserveBlock,
): { start: number; end: number } | null {
  const symbols = [...block.interfaceNames, ...block.defaultNames];
  if (!symbols.length) {
    const anchor = block.label;
    if (!anchor) return null;
    const iface =
      findExportInterfaceBlockRange(code, anchor) ??
      findExportConstDefaultRange(code, anchor);
    if (!iface) return null;
    return {
      start: expandRangeToLeadingJSDoc(code, iface.start),
      end: iface.end,
    };
  }

  let clusterStart: number | null = null;
  let clusterEnd: number | null = null;

  for (const symbol of symbols) {
    const range = findExportSymbolRange(code, symbol);
    if (!range) continue;
    clusterStart =
      clusterStart === null ? range.start : Math.min(clusterStart, range.start);
    clusterEnd =
      clusterEnd === null ? range.end : Math.max(clusterEnd, range.end);
  }

  if (clusterStart === null || clusterEnd === null) return null;

  return {
    start: expandRangeToLeadingJSDoc(code, clusterStart),
    end: clusterEnd,
  };
}

/** preserve 블록 밖 중복 export 만 제거 — 블록 내부는 regex span 으로 보호 */
function stripDuplicateExportsOutsidePreserve(code: string): string {
  const blocks = parsePreserveBlocks(code);
  if (!blocks.length) return code;

  const preserveSpans: { start: number; end: number }[] = [];
  const re = new RegExp(PRESERVE_BLOCK_REGEX.source, 'g');
  let spanMatch: RegExpExecArray | null;
  while ((spanMatch = re.exec(code)) !== null) {
    preserveSpans.push({
      start: spanMatch.index,
      end: spanMatch.index + spanMatch[0].length,
    });
  }

  const guardedNames = new Set<string>();
  blocks.forEach((block) => {
    block.interfaceNames.forEach((name) => guardedNames.add(name));
    block.defaultNames.forEach((name) => guardedNames.add(name));
  });

  const isInsidePreserve = (index: number) =>
    preserveSpans.some((span) => index >= span.start && index < span.end);

  let result = code;
  const toRemove: { start: number; end: number }[] = [];

  for (const name of guardedNames) {
    const pattern = name.startsWith('default')
      ? new RegExp(`export const ${name}\\s*:\\s*[A-Za-z0-9_]+\\s*=`, 'g')
      : new RegExp(`export interface ${name}\\s*\\{`, 'g');

    const matches: number[] = [];
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(result)) !== null) {
      matches.push(match.index);
    }

    if (matches.length <= 1) continue;

    matches.forEach((index) => {
      if (isInsidePreserve(index)) return;

      const range = findExportSymbolRange(result, name);
      if (!range || range.start !== index) return;

      const removeStart = expandRangeToLeadingJSDoc(result, range.start);
      toRemove.push({ start: removeStart, end: range.end });
    });
  }

  toRemove
    .sort((a, b) => b.start - a.start)
    .forEach(({ start, end }) => {
      result = result.slice(0, start) + result.slice(end);
    });

  return result.replace(/\n{3,}/g, '\n\n');
}

/** interface 본문·코드에서 참조하는 사용자 정의 타입명 추출 */
export function extractInterfaceTypeRefs(source: string): string[] {
  const refs = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = INTERFACE_TYPE_REF_REGEX.exec(source)) !== null) {
    refs.add(match[1]);
  }

  return [...refs];
}

/** export interface 블록의 시작·끝 인덱스 */
export function findExportInterfaceBlockRange(
  code: string,
  name: string,
): { start: number; end: number } | null {
  const re = new RegExp(`export interface ${name}\\s*\\{`);
  const match = re.exec(code);
  if (!match) return null;

  const start = match.index;
  const braceStart = code.indexOf('{', start);
  if (braceStart === -1) return null;

  let depth = 0;
  for (let i = braceStart; i < code.length; i++) {
    if (code[i] === '{') depth++;
    if (code[i] === '}') depth--;
    if (depth === 0) return { start, end: i + 1 };
  }

  return null;
}

/** 부모 interface 직후에 중첩 타입 삽입 */
export function insertAfterExportInterface(
  code: string,
  interfaceName: string,
  insertion: string,
): string {
  if (!insertion.trim()) return code;

  const range = findExportInterfaceBlockRange(code, interfaceName);
  if (!range) return code;

  return (
    code.slice(0, range.end) + '\n' + insertion.trim() + code.slice(range.end)
  );
}

/** 의존 순서대로 정렬 — 참조되는 타입이 먼저 */
function topologicalSortPending(
  names: string[],
  pendingMap: Map<string, PendingInterfaceDecl>,
): string[] {
  const sorted: string[] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();

  const visit = (name: string) => {
    if (visited.has(name) || !names.includes(name)) return;
    if (visiting.has(name)) return;

    visiting.add(name);
    const decl = pendingMap.get(name);
    if (decl) {
      extractInterfaceTypeRefs(decl.code).forEach((dep) => {
        if (pendingMap.has(dep)) visit(dep);
      });
    }
    visiting.delete(name);
    visited.add(name);
    sorted.push(name);
  };

  names.forEach(visit);
  return sorted;
}

/** 부모에서 도달 가능한 pending 중첩 interface 수집 */
function collectTransitivePendingDeps(
  rootName: string,
  mainCode: string,
  pendingMap: Map<string, PendingInterfaceDecl>,
): string[] {
  const rootRange = findExportInterfaceBlockRange(mainCode, rootName);
  if (!rootRange) return [];

  const rootBody = mainCode.slice(rootRange.start, rootRange.end);
  const queue = extractInterfaceTypeRefs(rootBody).filter((name) =>
    pendingMap.has(name),
  );
  const seen = new Set<string>();
  const collected: string[] = [];

  while (queue.length) {
    const name = queue.shift();
    if (!name || seen.has(name)) continue;

    seen.add(name);
    collected.push(name);

    const decl = pendingMap.get(name);
    if (!decl) continue;

    extractInterfaceTypeRefs(decl.code).forEach((dep) => {
      if (pendingMap.has(dep) && !seen.has(dep)) queue.push(dep);
    });
  }

  return topologicalSortPending(collected, pendingMap);
}

/**
 * pending 중첩 interface를 부모 export interface 바로 아래로 이동한다.
 * @preserve 마커는 생성기가 넣지 않음 — 필요 시 개발자가 수동으로 감싼 뒤 재생성하면 병합됨.
 */
export function assemblePendingInterfaces(
  interfaceCode: string,
  pending: PendingInterfaceDecl[],
): string {
  if (!pending.length) return interfaceCode;

  const pendingMap = new Map(pending.map((item) => [item.name, item]));
  const inserted = new Set<string>();
  let result = interfaceCode;

  const rootNames = [
    ...interfaceCode.matchAll(/export interface ([A-Za-z0-9_]+)/g),
  ].map((match) => match[1]);

  // 뒤에서부터 삽입해 인덱스 밀림 방지
  for (let i = rootNames.length - 1; i >= 0; i--) {
    const root = rootNames[i];
    const deps = collectTransitivePendingDeps(root, result, pendingMap);
    if (!deps.length) continue;

    const insertion = deps.map((name) => pendingMap.get(name)!.code).join('\n');
    result = insertAfterExportInterface(result, root, insertion);
    deps.forEach((name) => inserted.add(name));
  }

  const remaining = pending
    .filter((item) => !inserted.has(item.name))
    .map((item) => item.code);
  if (remaining.length) {
    result += '\n' + remaining.join('\n');
  }

  return result;
}

/**
 * interface 파일 @preserve 병합
 * - 새·기존 모두 마커 있음: 순서 기준으로 기존 블록 유지
 * - 기존에만 마커 있음: 라벨/export 앵커로 새 코드 구간을 기존 블록으로 교체
 */
export function mergeInterfacePreserveBlocks(
  oldCode: string,
  newCode: string,
): string {
  const oldBlocks = parsePreserveBlocks(oldCode);
  if (!oldBlocks.length) return newCode;

  const newBlocks = parsePreserveBlocks(newCode);

  if (newBlocks.length) {
    let index = 0;
    return newCode.replace(
      PRESERVE_BLOCK_REGEX,
      () => oldBlocks[index++]?.full ?? '',
    );
  }

  // 생성물에는 마커가 없음 — interface+default 구간을 preserve 블록으로 치환 후 중복 제거
  let result = newCode;
  for (const block of [...oldBlocks].reverse()) {
    const range = findPreserveReplacementRange(result, block);
    if (!range) continue;

    const trimmed = block.full.trim();
    result = result.slice(0, range.start) + trimmed + result.slice(range.end);
  }

  return stripDuplicateExportsOutsidePreserve(result);
}
