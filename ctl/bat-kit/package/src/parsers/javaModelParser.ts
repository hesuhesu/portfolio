import fs from 'fs';
import path from 'path';

export type JavaModelField = {
  name: string;
  javaName: string;
  javaType: string;
  description?: string;
};

export type JavaModel = {
  className: string;
  tableName: string;
  filePath: string;
  fields: JavaModelField[];
};

function camelToSnake(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1_$2')
    .toLowerCase();
}

function collectJavaFiles(modelDir: string): string[] {
  if (!fs.existsSync(modelDir)) return [];

  const files: string[] = [];

  const walk = (dir: string) => {
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'enums') return;
        walk(fullPath);
        return;
      }
      if (entry.name.endsWith('.java')) {
        files.push(fullPath);
      }
    });
  };

  walk(modelDir);
  return files.sort();
}

export function parseJavaModels(modelDir: string): JavaModel[] {
  const files = collectJavaFiles(modelDir);

  return files
    .map((filePath) => {
      const source = fs.readFileSync(filePath, 'utf-8');
      const classMatch = source.match(/public\s+class\s+(\w+)/);
      if (!classMatch) return null;

      const className = classMatch[1];
      const tableName = camelToSnake(className);
      const fields: JavaModelField[] = [];

      const fieldBlocks = source.split(/@Schema\(/);
      fieldBlocks.slice(1).forEach((block) => {
        const descriptionMatch = block.match(/description\s*=\s*"([^"]*)"/);
        const fieldMatch = block.match(
          /private\s+([\w.<>,\s]+?)\s+(\w+)\s*;/,
        );
        if (!fieldMatch) return;

        const javaType = fieldMatch[1].trim();
        const javaName = fieldMatch[2];
        fields.push({
          name: camelToSnake(javaName),
          javaName,
          javaType,
          description: descriptionMatch?.[1],
        });
      });

      if (!fields.length) {
        const plainFieldRe = /private\s+([\w.<>,\s]+?)\s+(\w+)\s*;/g;
        let match = plainFieldRe.exec(source);
        while (match) {
          fields.push({
            name: camelToSnake(match[2]),
            javaName: match[2],
            javaType: match[1].trim(),
          });
          match = plainFieldRe.exec(source);
        }
      }

      return {
        className,
        tableName,
        filePath,
        fields,
      };
    })
    .filter((model): model is JavaModel => model !== null);
}
