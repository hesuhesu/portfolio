/**
 * @file WAR 빌드 설정 해석 (bat-kit)
 * @description project.config.json 공통 경로·war 옵션 읽기
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const key = process.argv[2];
const configPath = path.join(kitDir, 'project.config.json');

function loadConfig() {
  if (!fs.existsSync(configPath)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
}

const config = loadConfig();
const value = config[key];

if (value === undefined || value === null) {
  process.stdout.write('');
} else {
  process.stdout.write(String(value));
}
