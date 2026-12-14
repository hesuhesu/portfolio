export type {
  DocDiscoveryResult,
  DocGenerationConfig,
  DocOutput,
  DocProvider,
  DocProviderContext,
  ProviderConfig,
} from './types.js';

export {
  detectBackendDir,
  detectFrontendDir,
  findConfigPath,
  loadDocGenerationConfig,
  resolveEnabledProviders,
  resolveFrontendDir,
  resolveProjectRoot,
} from './configLoader.js';

export {
  applyPathTemplate,
  buildPathVariables,
  resolveProviderOptions,
} from './pathResolver.js';
