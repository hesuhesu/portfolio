/**
 * @file SQL 타입 → Mermaid erDiagram 타입 변환
 * @description MariaDB·PostgreSQL information_schema 타입을 다이어그램 표기로 단순화
 */

/** information_schema data_type / column_type 을 Mermaid erDiagram 타입으로 매핑 */
export function mapSqlTypeToMermaid(sqlType: string): string {
  const normalized = sqlType.toLowerCase();

  if (
    normalized.includes('bigint') ||
    normalized === 'int' ||
    normalized.includes('smallint') ||
    normalized.includes('mediumint') ||
    normalized.includes('tinyint')
  ) {
    return normalized.includes('tinyint(1)') || normalized === 'bit' ? 'bool' : 'bigint';
  }

  if (
    normalized.includes('char') ||
    normalized === 'text' ||
    normalized === 'mediumtext' ||
    normalized === 'longtext' ||
    normalized === 'tinytext' ||
    normalized === 'uuid' ||
    normalized === 'json' ||
    normalized === 'jsonb' ||
    normalized === 'enum' ||
    normalized === 'set'
  ) {
    return 'string';
  }

  if (normalized.includes('bool')) return 'bool';

  if (
    normalized.includes('timestamp') ||
    normalized === 'date' ||
    normalized === 'datetime' ||
    normalized.includes('time')
  ) {
    return normalized === 'date' ? 'date' : 'datetime';
  }

  if (
    normalized.includes('numeric') ||
    normalized.includes('decimal') ||
    normalized.includes('double') ||
    normalized.includes('float') ||
    normalized.includes('real')
  ) {
    return 'decimal';
  }

  return 'string';
}
