/**
 * @file 문서용 DB 스키마 해석
 * @description schemaSource(auto/mariadb/postgres/mybatis) 에 따라 실제 DB 또는 MyBatis 역추론 선택
 */
import fs from 'fs';
import path from 'path';

import { loadMariaDbSchema } from '../parsers/mariaDbSchemaLoader.js';
import { parseMybatisMappers, type MybatisParseResult } from '../parsers/mybatisParser.js';
import { loadPostgresSchema } from '../parsers/postgresSchemaLoader.js';
import {
  parseSpringDatasourceYaml,
  type DatabaseConnectionConfig,
  type DbType,
} from '../parsers/springDatasourceParser.js';
import { requireOptionPath } from '../pathResolver.js';

export type ResolvedSchema = {
  parsed: MybatisParseResult;
  schemaSourceLabel: string;
  warnings?: string[];
};

function resolveDatabaseConfig(
  projectRoot: string,
  options: Record<string, unknown>,
): DatabaseConnectionConfig {
  const explicitType =
    typeof options.dbType === 'string' && options.dbType.trim()
      ? (options.dbType.trim().toLowerCase() as DbType)
      : undefined;

  if (
    typeof options.dbHost === 'string' &&
    typeof options.dbDatabase === 'string' &&
    typeof options.dbUser === 'string' &&
    typeof options.dbPassword === 'string'
  ) {
    const dbType = explicitType ?? 'mariadb';
    return {
      dbType,
      host: options.dbHost,
      port: Number(options.dbPort ?? (dbType === 'postgresql' ? 5432 : 3306)),
      database: options.dbDatabase,
      user: options.dbUser,
      password: options.dbPassword,
      schema:
        typeof options.pgSchema === 'string' && options.pgSchema.trim()
          ? options.pgSchema.trim()
          : 'public',
    };
  }

  const schema =
    typeof options.pgSchema === 'string' && options.pgSchema.trim()
      ? options.pgSchema.trim()
      : 'public';

  const profilePath =
    typeof options.springProfilePath === 'string' &&
    options.springProfilePath.trim()
      ? path.resolve(projectRoot, options.springProfilePath)
      : path.resolve(
          projectRoot,
          requireOptionPath(options, 'backendDir', 'backendDir'),
          'src/main/resources/application-local.yml',
        );

  const config = parseSpringDatasourceYaml(profilePath, schema);
  if (explicitType) {
    return { ...config, dbType: explicitType };
  }
  return config;
}

function resolveMapperDir(
  projectRoot: string,
  options: Record<string, unknown>,
): string {
  return path.resolve(
    projectRoot,
    requireOptionPath(
      options,
      'mapperDir',
      'backendDir 또는 providers[].options.mapperDir',
    ),
  );
}

function loadMybatisFallback(
  mapperDir: string,
  warnings: string[],
): ResolvedSchema {
  if (!fs.existsSync(mapperDir)) {
    throw new Error(`mapper 디렉터리가 없습니다: ${mapperDir}`);
  }

  return {
    parsed: parseMybatisMappers(mapperDir),
    schemaSourceLabel: 'MyBatis mapper SQL 역추론',
    warnings: warnings.length ? warnings : undefined,
  };
}

function dbSourceLabel(config: DatabaseConnectionConfig): string {
  if (config.dbType === 'postgresql') {
    return `PostgreSQL ${config.schema ?? 'public'} (${config.database}@${config.host})`;
  }
  const label = config.dbType === 'mysql' ? 'MySQL' : 'MariaDB';
  return `${label} ${config.database}@${config.host}`;
}

async function loadFromDatabase(
  config: DatabaseConnectionConfig,
): Promise<MybatisParseResult> {
  if (config.dbType === 'postgresql') {
    return loadPostgresSchema(config);
  }
  return loadMariaDbSchema(config);
}

function shouldUseDatabase(
  schemaSource: string,
  dbType: DbType,
): boolean {
  if (schemaSource === 'mybatis') return false;
  if (schemaSource === 'auto') return true;
  if (schemaSource === 'mariadb' || schemaSource === 'mysql') {
    return dbType === 'mariadb' || dbType === 'mysql';
  }
  if (schemaSource === 'postgres' || schemaSource === 'postgresql') {
    return dbType === 'postgresql';
  }
  return schemaSource === dbType;
}

/** ERD·테이블 정의서용 스키마 로드 */
export async function resolveDocumentSchema(
  projectRoot: string,
  options: Record<string, unknown>,
): Promise<ResolvedSchema> {
  const schemaSource =
    typeof options.schemaSource === 'string'
      ? options.schemaSource.trim().toLowerCase()
      : 'auto';

  const mapperDir = resolveMapperDir(projectRoot, options);
  const warnings: string[] = [];

  if (schemaSource === 'mybatis') {
    return loadMybatisFallback(mapperDir, warnings);
  }

  let dbConfig: DatabaseConnectionConfig | null = null;

  try {
    dbConfig = resolveDatabaseConfig(projectRoot, options);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (schemaSource === 'auto') {
      warnings.push(`DB 설정 파싱 실패: ${message}`);
      return loadMybatisFallback(mapperDir, warnings);
    }
    throw error;
  }

  if (!shouldUseDatabase(schemaSource, dbConfig.dbType)) {
    if (schemaSource !== 'auto') {
      throw new Error(
        `schemaSource=${schemaSource} 와 JDBC DB 종류(${dbConfig.dbType})가 일치하지 않습니다.`,
      );
    }
    return loadMybatisFallback(mapperDir, warnings);
  }

  try {
    const parsed = await loadFromDatabase(dbConfig);
    return {
      parsed,
      schemaSourceLabel: dbSourceLabel(dbConfig),
      warnings: warnings.length ? warnings : undefined,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (schemaSource === 'auto') {
      warnings.push(
        `DB 연결 실패 (${dbConfig.dbType}): ${message} — MyBatis 역추론으로 대체합니다.`,
      );
      return loadMybatisFallback(mapperDir, warnings);
    }
    throw error;
  }
}
