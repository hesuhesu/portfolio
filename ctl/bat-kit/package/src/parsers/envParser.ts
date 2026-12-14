import fs from 'fs';
import path from 'path';

export type EnvEntry = {
  key: string;
  value: string;
  comment?: string;
  masked: boolean;
};

export type EnvFileSnapshot = {
  fileName: string;
  filePath: string;
  entries: EnvEntry[];
};

const SENSITIVE_KEY_PATTERN =
  /(password|secret|token|api[_-]?key|private|credential)/i;

function maskValue(key: string, value: string): { display: string; masked: boolean } {
  if (!value) return { display: '(empty)', masked: false };
  if (SENSITIVE_KEY_PATTERN.test(key)) {
    return { display: '********', masked: true };
  }
  return { display: value, masked: false };
}

function parseEnvContent(content: string): EnvEntry[] {
  const entries: EnvEntry[] = [];
  let pendingComment = '';

  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    if (trimmed.startsWith('#')) {
      pendingComment = trimmed.replace(/^#\s?/, '');
      return;
    }

    const withoutInline = trimmed.split(/\s+#/)[0].trim();
    const eqIndex = withoutInline.indexOf('=');
    if (eqIndex <= 0) return;

    const key = withoutInline.slice(0, eqIndex).trim();
    const rawValue = withoutInline.slice(eqIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, '');
    const masked = maskValue(key, value);

    entries.push({
      key,
      value: masked.display,
      comment: pendingComment || undefined,
      masked: masked.masked,
    });
    pendingComment = '';
  });

  return entries;
}

export function parseEnvFiles(frontendRoot: string): EnvFileSnapshot[] {
  const candidates = ['.env', '.env.dev', '.env.local', '.env.example'];
  const snapshots: EnvFileSnapshot[] = [];

  candidates.forEach((fileName) => {
    const filePath = path.join(frontendRoot, fileName);
    if (!fs.existsSync(filePath)) return;

    const content = fs.readFileSync(filePath, 'utf-8');
    const entries = parseEnvContent(content);
    if (!entries.length) return;

    snapshots.push({ fileName, filePath, entries });
  });

  return snapshots;
}
