// utils/diffFormatter.ts

const extractSchema = (path: string) => {
  const match = path.match(/components\.schemas\.([^.]+)/);
  if (match) return match[1];

  // 👇 추가: 그냥 schema 이름만 있는 경우
  const parts = path.split('.');
  return parts[parts.length - 1];
};

const extractPathInfo = (path: string) => {
  const match = path.match(/paths\.(.+)/);
  return match?.[1];
};

export function prettyPrintDiff(diff: any, usageMap: any, pathMap: any) {
  const print = (label: string, list: string[]) => {
    if (!list.length) return;

    console.log(`\n${label}`);

    list.forEach((rawPath) => {
      const path = rawPath.split('\n')[0];

      // ✅ 1️⃣ path 기반 매핑 먼저 처리
      const apiPath = extractPathInfo(path);

      if (apiPath && pathMap[apiPath]) {
        const api = pathMap[apiPath];

        console.log(`  🔹 [${api.tag}] ${api.summary || api.apiName}`);

        if (api.description) {
          console.log(`     📝 ${api.description}`);
        }

        console.log(`     → ${api.method.toUpperCase()} ${api.url}`);

        return; // ⭐ 중요: 여기서 끝내야 중복 안 찍힘
      }

      // ✅ 2️⃣ schema 기반 매핑
      const matchedSchemas = Object.keys(usageMap).filter((schema) => {
        const target = extractSchema(path);
        if (!target) return false;

        return schema === target || schema.endsWith(target);
      });

      if (matchedSchemas.length === 0) {
        // console.log('  -', rawPath);
        return;
      }

      matchedSchemas.forEach((schema) => {
        usageMap[schema].forEach((usage: any) => {
          console.log(`  🔹 [${usage.tag}] ${usage.summary || usage.apiName}`);

          if (usage.description) {
            console.log(`     📝 ${usage.description}`);
          }

          console.log(`     → ${usage.method.toUpperCase()} ${usage.url}`);

          // console.log(`     → ${usage.interfaceName}`);

          // const cleanPath = path.replace(`components.schemas.${schema}.`, '');

          // console.log(`     → ${cleanPath}`);

          if (rawPath.includes('\n')) {
            console.log(`     ${rawPath.split('\n')[1]}`);
          }
        });
      });
    });
  };

  print('➕ 추가됨', diff.added);
  print('❌ 삭제됨', diff.removed);
  print('⚠️ 변경됨', diff.changed);
}
