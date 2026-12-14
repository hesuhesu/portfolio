import fs from 'fs';
import path from 'path';

export type MarkdownSource = {
  relativePath: string;
  absolutePath: string;
  title: string;
  content: string;
};

function isMarkdownFile(filePath: string): boolean {
  const ext = path.extname(filePath).toLowerCase();
  return ext === '.md' || ext === '.mdc' || ext === '.txt';
}

function resolvePattern(projectRoot: string, pattern: string): string[] {
  const normalized = pattern.replace(/\\/g, '/');

  if (!normalized.includes('*')) {
    const absolute = path.resolve(projectRoot, normalized);
    return fs.existsSync(absolute) ? [absolute] : [];
  }

  const slashIndex = normalized.lastIndexOf('/');
  const baseDir =
    slashIndex >= 0
      ? path.resolve(projectRoot, normalized.slice(0, slashIndex))
      : projectRoot;
  const filePattern =
    slashIndex >= 0 ? normalized.slice(slashIndex + 1) : normalized;

  if (!fs.existsSync(baseDir)) return [];

  const regex = new RegExp(
    `^${filePattern.replace(/\./g, '\\.').replace(/\*/g, '.*')}$`,
  );

  const results: string[] = [];

  const walk = (dir: string) => {
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        return;
      }
      if (regex.test(entry.name) && isMarkdownFile(fullPath)) {
        results.push(fullPath);
      }
    });
  };

  walk(baseDir);
  return results.sort();
}

function extractTitle(content: string, fallback: string): string {
  const heading = content.match(/^#\s+(.+)$/m);
  return heading?.[1]?.trim() || fallback;
}

export function collectMarkdownSources(
  projectRoot: string,
  patterns: string[],
): MarkdownSource[] {
  const uniquePaths = new Set<string>();

  patterns.forEach((pattern) => {
    resolvePattern(projectRoot, pattern).forEach((filePath) => {
      uniquePaths.add(filePath);
    });
  });

  return [...uniquePaths].map((absolutePath) => {
    const content = fs.readFileSync(absolutePath, 'utf-8');
    const relativePath = path
      .relative(projectRoot, absolutePath)
      .replace(/\\/g, '/');
    const fallback = path.basename(absolutePath, path.extname(absolutePath));

    return {
      relativePath,
      absolutePath,
      title: extractTitle(content, fallback),
      content,
    };
  });
}
