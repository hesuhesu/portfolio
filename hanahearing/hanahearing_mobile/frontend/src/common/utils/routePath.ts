const CONTEXT_PATH = (import.meta.env.VITE_URL_PATH ?? '').replace(/\/$/, '');

/** VITE_URL_PATH(context-path) 포함 앱 절대 경로 */
export function toAppPath(subPath: string): string {
  const normalized = subPath.replace(/^\//, '');
  if (!CONTEXT_PATH) {
    return `/${normalized}`;
  }
  return `${CONTEXT_PATH}/${normalized}`;
}

export { CONTEXT_PATH };
