import fs from 'fs';
import path from 'path';

export type ScreenRoute = {
  id: string;
  label: string;
  basePath: string;
  subRoutes: string[];
  description: string;
};

function parseFileDoc(content: string): { title: string; routes: string; description: string } {
  const match = content.match(/\/\*\*([\s\S]*?)\*\//);
  if (!match) return { title: '', routes: '', description: '' };

  const lines = match[1]
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean);

  const title = lines.find((line) => line.startsWith('@file'))?.replace('@file ', '') ?? lines[0] ?? '';
  const routes = lines.find((line) => line.startsWith('@routes'))?.replace('@routes ', '') ?? '';
  const description = lines.filter((line) => !line.startsWith('@')).join(' ');

  return { title, routes, description };
}

function parseRouterConfig(routerFile: string): ScreenRoute[] {
  if (!fs.existsSync(routerFile)) return [];

  const source = fs.readFileSync(routerFile, 'utf-8');
  const routes: ScreenRoute[] = [];

  const routePattern = /path:\s*['"]([^'"]+)['"][\s\S]*?element:\s*<(\w+)/g;
  let match: RegExpExecArray | null;

  while ((match = routePattern.exec(source)) !== null) {
    const routePath = match[1].replace(/\/\*$/, '');
    const component = match[2];

    if (!routePath || routePath.includes('*') || routePath === 'publish') continue;
    if (['App', 'Navigate', 'RequireAuth', 'PrivateLayout', 'PublicLayout'].includes(component)) {
      continue;
    }

    if (!routes.some((item) => item.id === routePath)) {
      routes.push({
        id: routePath,
        label: routePath,
        basePath: `/${routePath}`,
        subRoutes: ['/'],
        description: '',
      });
    }
  }

  return routes;
}

function enrichFromPageModule(pagesDir: string, route: ScreenRoute): ScreenRoute {
  const moduleDir = path.join(pagesDir, route.id);
  const entryCandidates = [
    path.join(moduleDir, `${route.id.split('-').map((part, index) => index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)).join('')}.tsx`),
    path.join(moduleDir, `${route.id.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase())}.tsx`),
  ];

  const pascalName = route.id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const moduleFile = path.join(moduleDir, `${pascalName}.tsx`);
  const targetFile = [moduleFile, ...entryCandidates].find((file) => fs.existsSync(file));

  if (!targetFile) return route;

  const content = fs.readFileSync(targetFile, 'utf-8');
  const doc = parseFileDoc(content);

  const subRoutes = new Set<string>(['/']);
  const subRoutePattern = /path=\{['"]([^'"]+)['"]\}/g;
  let subMatch: RegExpExecArray | null;
  while ((subMatch = subRoutePattern.exec(content)) !== null) {
    if (!subMatch[1].includes('*')) subRoutes.add(subMatch[1]);
  }

  return {
    ...route,
    label: doc.title || route.label,
    subRoutes: [...subRoutes],
    description: doc.routes || doc.description || route.description,
  };
}

export function collectScreenRoutes(
  frontendRoot: string,
): ScreenRoute[] {
  const routerFile = path.join(frontendRoot, 'src/router/RouterConfig.tsx');
  const pagesDir = path.join(frontendRoot, 'src/pages');

  const routes = parseRouterConfig(routerFile);
  return routes.map((route) => enrichFromPageModule(pagesDir, route));
}
