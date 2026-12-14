import fs from 'fs';
import path from 'path';

export type ExceptionCodeEntry = {
  name: string;
  code: string;
  message: string;
  category: string;
};

const SECTION_PATTERN = /\/\/\s*=+\s*\n\s*\/\/\s*(.+?)\s*\n\s*\/\/\s*=+/g;
const CODE_ENTRY_PATTERN =
  /(\w+)\("([A-Z]\d{6})"\s*,\s*"((?:[^"\\]|\\.)*)"\)/g;
const MESSAGE_ENTRY_PATTERN =
  /(\w+)\("((?:[^"\\]|\\.)*)"(?:\s*,\s*HttpStatus\.[\w.]+)?\)/g;

const ERROR_FILE_PRIORITY = [
  /ExceptionEnum\.java$/i,
  /ClientErrorMessage\.java$/i,
  /ErrorMessage\.java$/i,
  /ErrorCode\.java$/i,
  /ExceptionCode\.java$/i,
];

function parseSections(source: string): Array<{ title: string; end: number }> {
  const sections: Array<{ title: string; end: number }> = [];
  let match: RegExpExecArray | null;

  while ((match = SECTION_PATTERN.exec(source)) !== null) {
    sections.push({
      title: match[1].trim(),
      end: match.index + match[0].length,
    });
  }

  return sections;
}

function resolveCategory(
  index: number,
  sections: Array<{ title: string; end: number }>,
): string {
  let category = '기타';
  sections.forEach((section) => {
    if (index >= section.end) {
      category = section.title;
    }
  });
  return category;
}

function parseCodeFormat(source: string): ExceptionCodeEntry[] {
  const sections = parseSections(source);
  const entries: ExceptionCodeEntry[] = [];
  let match: RegExpExecArray | null;

  while ((match = CODE_ENTRY_PATTERN.exec(source)) !== null) {
    entries.push({
      name: match[1],
      code: match[2],
      message: match[3].replace(/\\"/g, '"'),
      category: resolveCategory(match.index, sections),
    });
  }

  return entries;
}

function parseMessageFormat(source: string): ExceptionCodeEntry[] {
  if (!/public\s+enum\s+/i.test(source)) return [];

  const sections = parseSections(source);
  const entries: ExceptionCodeEntry[] = [];
  let match: RegExpExecArray | null;

  while ((match = MESSAGE_ENTRY_PATTERN.exec(source)) !== null) {
    entries.push({
      name: match[1],
      code: match[1],
      message: match[2].replace(/\\"/g, '"'),
      category: resolveCategory(match.index, sections),
    });
  }

  return entries;
}

export function parseExceptionEnumFile(filePath: string): ExceptionCodeEntry[] {
  if (!fs.existsSync(filePath)) return [];

  const source = fs.readFileSync(filePath, 'utf-8');
  const codeFormat = parseCodeFormat(source);
  if (codeFormat.length) return codeFormat;

  return parseMessageFormat(source);
}

function collectJavaFiles(javaRoot: string): string[] {
  if (!fs.existsSync(javaRoot)) return [];

  const files: string[] = [];
  const walk = (dir: string) => {
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        return;
      }
      if (entry.name.endsWith('.java')) files.push(fullPath);
    });
  };
  walk(javaRoot);
  return files;
}

export function findErrorEnumFile(backendRoot: string): string | null {
  const javaRoot = path.join(backendRoot, 'src/main/java');
  const files = collectJavaFiles(javaRoot);

  for (const pattern of ERROR_FILE_PRIORITY) {
    const matched = files.find((file) => pattern.test(file));
    if (matched && parseExceptionEnumFile(matched).length) {
      return matched;
    }
  }

  const enumCandidates = files.filter((file) => {
    const base = path.basename(file);
    return (
      /Error|Exception/i.test(base) &&
      parseExceptionEnumFile(file).length > 0
    );
  });

  enumCandidates.sort((a, b) => a.length - b.length);
  return enumCandidates[0] ?? null;
}

/** @deprecated findErrorEnumFile 사용 */
export function findExceptionEnumFile(backendDir: string): string | null {
  return findErrorEnumFile(backendDir);
}
