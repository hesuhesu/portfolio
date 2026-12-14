import fs from 'fs';
import path from 'path';

export type DiagnosticSeverity = 'error' | 'warn' | 'info';

export type DiagnosticCode =
  | 'UNRESOLVED_REF'
  | 'MISSING_PARAM_SCHEMA'
  | 'MISSING_RESPONSE_SCHEMA'
  | 'EMPTY_INTERFACE'
  | 'IMPLICIT_ANY'
  | 'MISSING_REQUIRED_ARRAY'
  | 'ARRAY_WITHOUT_ITEMS'
  | 'UNSUPPORTED_COMPOSITION'
  | 'RESULT_WRAPPER_ASSUMED'
  | 'AMBIGUOUS_CONTENT_TYPE'
  | 'GENERATED_ANY_FOUND'
  | 'CIRCULAR_REF';

export type ApiGenDiagnostic = {
  severity: DiagnosticSeverity;
  code: DiagnosticCode;
  message: string;
  endpoint?: string;
  schemaPath?: string;
};

export type ApiGenDiagnosticsOptions = {
  strict?: boolean;
  failOnAny?: boolean;
};

function readEnvFlag(name: string): boolean {
  const v = process.env[name]?.trim().toLowerCase();
  return v === 'true' || v === '1' || v === 'yes';
}

export class ApiGenDiagnostics {
  private readonly items: ApiGenDiagnostic[] = [];
  readonly strict: boolean;
  readonly failOnAny: boolean;

  constructor(options?: ApiGenDiagnosticsOptions) {
    this.strict = options?.strict ?? readEnvFlag('API_GEN_STRICT');
    this.failOnAny = options?.failOnAny ?? readEnvFlag('API_GEN_FAIL_ON_ANY');
  }

  push(item: ApiGenDiagnostic) {
    this.items.push(item);
    if (item.severity === 'error' && this.strict) {
      const location = [item.endpoint, item.schemaPath]
        .filter(Boolean)
        .join(' — ');
      throw new Error(
        `[${item.code}] ${item.message}${location ? ` (${location})` : ''}`,
      );
    }
  }

  warn(
    code: DiagnosticCode,
    message: string,
    meta?: Pick<ApiGenDiagnostic, 'endpoint' | 'schemaPath'>,
  ) {
    this.push({ severity: 'warn', code, message, ...meta });
  }

  error(
    code: DiagnosticCode,
    message: string,
    meta?: Pick<ApiGenDiagnostic, 'endpoint' | 'schemaPath'>,
  ) {
    this.push({ severity: 'error', code, message, ...meta });
  }

  info(
    code: DiagnosticCode,
    message: string,
    meta?: Pick<ApiGenDiagnostic, 'endpoint' | 'schemaPath'>,
  ) {
    this.push({ severity: 'info', code, message, ...meta });
  }

  get counts() {
    return this.items.reduce(
      (acc, item) => {
        acc[item.severity] += 1;
        return acc;
      },
      { error: 0, warn: 0, info: 0 },
    );
  }

  get all(): readonly ApiGenDiagnostic[] {
    return this.items;
  }

  printSummary() {
    const { error, warn, info } = this.counts;
    if (!this.items.length) {
      console.log('✅ API 생성 진단: 이슈 없음');
      return;
    }

    console.log(
      `\n📋 API 생성 진단 요약 — error: ${error}, warn: ${warn}, info: ${info}`,
    );

    const order: DiagnosticSeverity[] = ['error', 'warn', 'info'];
    for (const severity of order) {
      const group = this.items.filter((item) => item.severity === severity);
      if (!group.length) continue;

      console.log(`\n[${severity.toUpperCase()}]`);
      group.forEach((item) => {
        const location = [item.endpoint, item.schemaPath]
          .filter(Boolean)
          .join(' — ');
        console.log(
          `  • ${item.code}: ${item.message}${location ? ` (${location})` : ''}`,
        );
      });
    }
  }

  writeReport(reportDir: string) {
    fs.mkdirSync(reportDir, { recursive: true });

    const payload = {
      generatedAt: new Date().toISOString(),
      strict: this.strict,
      failOnAny: this.failOnAny,
      counts: this.counts,
      items: this.items,
    };

    const jsonPath = path.join(reportDir, 'api-gen-report.json');
    fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2));

    const mdLines = [
      '# API Generator Diagnostics',
      '',
      `Generated: ${payload.generatedAt}`,
      '',
      `- errors: ${payload.counts.error}`,
      `- warnings: ${payload.counts.warn}`,
      `- info: ${payload.counts.info}`,
      '',
    ];

    for (const item of this.items) {
      const location = [item.endpoint, item.schemaPath]
        .filter(Boolean)
        .join(' — ');
      mdLines.push(
        `- **${item.severity.toUpperCase()}** \`${item.code}\`: ${item.message}${location ? ` _(${location})_` : ''}`,
      );
    }

    fs.writeFileSync(
      path.join(reportDir, 'api-gen-report.md'),
      `${mdLines.join('\n')}\n`,
    );

    console.log(`\n📝 진단 리포트 저장: ${jsonPath}`);
  }

  assertNoBlockingIssues() {
    const { error } = this.counts;
    if (error > 0 && this.strict) {
      throw new Error(
        `API_GEN_STRICT: error ${error}건으로 생성을 중단합니다.`,
      );
    }

    if (this.failOnAny) {
      const anyIssues = this.items.filter(
        (item) =>
          item.code === 'IMPLICIT_ANY' || item.code === 'GENERATED_ANY_FOUND',
      );
      if (anyIssues.length) {
        throw new Error(
          `API_GEN_FAIL_ON_ANY: any/unknown 타입 ${anyIssues.length}건으로 생성을 중단합니다.`,
        );
      }
    }
  }
}
