export function pathMatchesPrefix(pathname: string, prefix: string): boolean {
  if (!prefix) return false;
  if (pathname === prefix) return true;
  if (pathname.startsWith(`${prefix}/`)) return true;
  return false;
}
