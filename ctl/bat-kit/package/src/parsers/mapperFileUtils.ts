import fs from 'fs';
import path from 'path';

/** mapper 디렉터리 하위 XML 파일 목록 */
export function collectMapperFiles(mapperDir: string): string[] {
  if (!fs.existsSync(mapperDir)) return [];

  const files: string[] = [];

  const walk = (dir: string) => {
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        return;
      }
      if (entry.name.endsWith('.xml')) {
        files.push(fullPath);
      }
    });
  };

  walk(mapperDir);
  return files.sort();
}
