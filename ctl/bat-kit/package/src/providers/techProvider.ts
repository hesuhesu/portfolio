import { collectMarkdownSources } from '../parsers/markdownCollector.js';
import { renderTechHtml } from '../tech/renderTechDocs.js';
import type { DocProvider } from '../types.js';

const DEFAULT_SOURCE_TEMPLATES = [
  '{frontendDir}/src/CODEBASE-GUIDE.md',
  '{frontendDir}/src/scripts/generate-api-layer-manual.md',
  '{frontendDir}/src/scripts/README.md',
  '.github/copilot-instructions.md',
  '.cursor/rules/*.mdc',
];

function resolveSources(options: Record<string, unknown>): string[] {
  const configured = options.sources;
  if (
    Array.isArray(configured) &&
    configured.every((value) => typeof value === 'string')
  ) {
    return configured;
  }
  return DEFAULT_SOURCE_TEMPLATES;
}

function renderTechMarkdown(
  projectName: string,
  sources: ReturnType<typeof collectMarkdownSources>,
): string {
  const generatedAt = new Date().toISOString();

  const lines = [
    `# ${projectName} 기술 명세서 (자동 수집)`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    '프로젝트 내 기술 문서·규칙 파일을 수집·병합한 문서입니다.',
    '',
    `- **수집 문서 수**: ${sources.length}`,
    '',
    '## 목차',
    '',
  ];

  sources.forEach((source) => {
    const anchor = source.relativePath.replace(/[^\w가-힣/-]/g, '-');
    lines.push(`- [${source.title}](#${anchor}) — \`${source.relativePath}\``);
  });

  lines.push('', '---', '');

  sources.forEach((source) => {
    const anchor = source.relativePath.replace(/[^\w가-힣/-]/g, '-');
    lines.push(`## ${source.title}`, '');
    lines.push(`> 원본: \`${source.relativePath}\``, '');
    lines.push(source.content.trim(), '', '---', '');
  });

  return `${lines.join('\n')}\n`;
}

function renderTechIndex(
  projectName: string,
  sources: ReturnType<typeof collectMarkdownSources>,
): string {
  const lines = [
    `# ${projectName} 기술 문서 인덱스`,
    '',
    '| 문서 | 경로 |',
    '| --- | --- |',
  ];

  sources.forEach((source) => {
    lines.push(`| ${source.title} | \`${source.relativePath}\` |`);
  });

  return `${lines.join('\n')}\n`;
}

export const techProvider: DocProvider = {
  id: 'tech',
  label: '기술 명세서',
  description:
    'CODEBASE-GUIDE, Cursor rules 등 설정된 기술 문서를 수집·병합합니다.',
  formats: [
    { id: 'md', label: '병합 Markdown', fileName: 'tech-spec.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'tech-spec.html' },
    { id: 'index', label: '문서 인덱스', fileName: 'tech-spec-index.md' },
  ],

  async discover(ctx) {
    const patterns = resolveSources(ctx.options);
    const sources = collectMarkdownSources(ctx.projectRoot, patterns);
    const missingPatterns = patterns.filter(
      (pattern) =>
        !pattern.includes('*') &&
        !sources.some(
          (source) => source.relativePath === pattern.replace(/\\/g, '/'),
        ),
    );

    return {
      providerId: 'tech',
      providerLabel: '기술 명세서',
      status: sources.length ? 'ok' : 'missing',
      summary: `${sources.length} documents collected`,
      items: sources.map((source) => ({
        label: source.title,
        value: source.relativePath,
      })),
      warnings: missingPatterns.length
        ? missingPatterns.map((pattern) => `파일 없음: ${pattern}`)
        : undefined,
    };
  },

  async generate(ctx, formatIds) {
    const patterns = resolveSources(ctx.options);
    const sources = collectMarkdownSources(ctx.projectRoot, patterns);
    const projectName = String(ctx.options.projectName ?? 'Project');
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'tech-spec.md',
        content: renderTechMarkdown(projectName, sources),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'tech-spec.html',
        content: renderTechHtml(projectName, sources),
      });
    }

    if (formatIds.includes('index')) {
      outputs.push({
        fileName: 'tech-spec-index.md',
        content: renderTechIndex(projectName, sources),
      });
    }

    return outputs;
  },
};
