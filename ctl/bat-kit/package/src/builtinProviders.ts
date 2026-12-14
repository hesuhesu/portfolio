import { apiCoverageProvider } from './providers/apiCoverageProvider.js';
import { apiDiffProvider } from './providers/apiDiffProvider.js';
import { apiProvider } from './providers/apiProvider.js';
import { deployProvider } from './providers/deployProvider.js';
import { envProvider } from './providers/envProvider.js';
import { erdProvider } from './providers/erdProvider.js';
import { mapperSpecProvider } from './providers/mapperSpecProvider.js';
import { errorProvider } from './providers/errorProvider.js';
import { hooksProvider } from './providers/hooksProvider.js';
import { portalProvider } from './providers/portalProvider.js';
import { screenProvider } from './providers/screenProvider.js';
import { stackProvider } from './providers/stackProvider.js';
import { tableProvider } from './providers/tableProvider.js';
import { techProvider } from './providers/techProvider.js';
import type { DocProvider } from './types.js';

export const builtinProviders: DocProvider[] = [
  apiProvider,
  erdProvider,
  tableProvider,
  techProvider,
  errorProvider,
  screenProvider,
  hooksProvider,
  envProvider,
  deployProvider,
  stackProvider,
  apiDiffProvider,
  apiCoverageProvider,
  mapperSpecProvider,
  portalProvider,
];

export const builtinProviderMap = Object.fromEntries(
  builtinProviders.map((provider) => [provider.id, provider]),
) as Record<string, DocProvider>;
