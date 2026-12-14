export type DocOutput = {
  fileName: string;
  content: string;
};

export type DocDiscoveryItem = {
  label: string;
  value: string;
  meta?: string;
};

export type DocDiscoveryResult = {
  providerId: string;
  providerLabel: string;
  status: 'ok' | 'partial' | 'missing';
  summary: string;
  items: DocDiscoveryItem[];
  warnings?: string[];
};

export type DocProviderContext = {
  projectRoot: string;
  outDir: string;
  options: Record<string, unknown>;
};

export type DocProviderFormat = {
  id: string;
  label: string;
  fileName: string;
};

export type DocProvider = {
  id: string;
  label: string;
  description: string;
  formats: DocProviderFormat[];
  discover: (ctx: DocProviderContext) => Promise<DocDiscoveryResult>;
  generate: (
    ctx: DocProviderContext,
    formatIds: string[],
  ) => Promise<DocOutput[]>;
};

export type ProviderConfig = {
  id: string;
  enabled?: boolean;
  options?: Record<string, unknown>;
  module?: string;
};

export type DocGenerationConfig = {
  projectName?: string;
  outDir?: string;
  frontendDir?: string;
  backendDir?: string;
  /** OpenAPI 명세 URL (프론트 .env 대신 config 에 직접 지정) */
  specUrl?: string;
  /** 로컬 OpenAPI JSON 경로 (기본: {frontendDir}/src/apis/current-api.json) */
  openApiSnapshotPath?: string;
  providers: ProviderConfig[];
};
