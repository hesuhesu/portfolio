/**
 * @file Spring datasource YAML 파서
 * @description application-local.yml 등에서 JDBC URL·접속 정보 추출 및 DB 종류 감지
 */
import fs from 'fs';

export type DbType = 'mariadb' | 'mysql' | 'postgresql';

export type DatabaseConnectionConfig = {
  dbType: DbType;
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
  /** PostgreSQL 전용 (기본 public) */
  schema?: string;
};

/** spring.datasource 하위 키만 읽기 (mail 등 다른 섹션 password 와 분리) */
function readSpringDatasourceKey(text: string, key: string): string | undefined {
  const beforeMail = text.split(/^\s*mail:/m)[0];
  const line = beforeMail
    .split(/\r?\n/)
    .find(
      (candidate) =>
        /^\s{4}\S/.test(candidate) &&
        new RegExp(`^\\s{4}${key}:`).test(candidate) &&
        !candidate.trim().startsWith('#'),
    );

  if (!line) return undefined;

  let value = line.replace(new RegExp(`^\\s{4}${key}:\\s*`), '').trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  const hashIdx = value.indexOf('#');
  if (hashIdx >= 0 && hashIdx !== value.length - 1) {
    value = value.slice(0, hashIdx).trim();
  }

  return value;
}

/** JDBC URL 에서 DB 종류 감지 */
export function detectDbTypeFromJdbcUrl(url: string): DbType | null {
  if (/jdbc:(?:log4jdbc:)?mariadb:/i.test(url)) return 'mariadb';
  if (/jdbc:(?:log4jdbc:)?mysql:/i.test(url)) return 'mysql';
  if (/jdbc:(?:log4jdbc:)?postgresql:/i.test(url)) return 'postgresql';
  return null;
}

/** MariaDB/MySQL/PostgreSQL JDBC URL 파싱 */
export function parseJdbcUrl(
  url: string,
): Pick<DatabaseConnectionConfig, 'dbType' | 'host' | 'port' | 'database'> | null {
  const dbType = detectDbTypeFromJdbcUrl(url);
  if (!dbType) return null;

  const match = url.match(
    /jdbc:(?:log4jdbc:)?(?:mariadb|mysql|postgresql):\/\/([^:/]+)(?::(\d+))?\/([^?\s#]+)/i,
  );
  if (!match) return null;

  const defaultPorts: Record<DbType, number> = {
    mariadb: 3306,
    mysql: 3306,
    postgresql: 5432,
  };

  return {
    dbType,
    host: match[1],
    port: Number(match[2] ?? defaultPorts[dbType]),
    database: match[3],
  };
}

/**
 * Spring YAML 파일에서 datasource 접속 정보를 읽습니다.
 * @param ymlPath application-local.yml 등 절대 경로
 */
export function parseSpringDatasourceYaml(
  ymlPath: string,
  schema = 'public',
): DatabaseConnectionConfig {
  if (!fs.existsSync(ymlPath)) {
    throw new Error(`Spring 설정 파일이 없습니다: ${ymlPath}`);
  }

  const text = fs.readFileSync(ymlPath, 'utf-8');
  const jdbcUrl = readSpringDatasourceKey(text, 'url') ?? '';
  const user = readSpringDatasourceKey(text, 'username');
  const password = readSpringDatasourceKey(text, 'password');

  if (!jdbcUrl || !user || !password) {
    throw new Error(
      `datasource url/username/password 를 찾지 못했습니다: ${ymlPath}`,
    );
  }

  const parsedUrl = parseJdbcUrl(jdbcUrl);
  if (!parsedUrl) {
    throw new Error(`지원하지 않는 JDBC URL 형식입니다: ${jdbcUrl}`);
  }

  return {
    ...parsedUrl,
    user,
    password,
    schema: parsedUrl.dbType === 'postgresql' ? schema : undefined,
  };
}
