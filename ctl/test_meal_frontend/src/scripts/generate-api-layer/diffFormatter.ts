// utils/diffFormatter.ts

const extractSchema = (path: string) => {
  const match = path.match(/components\.schemas\.([^.]+)/);
  if (match) return match[1];

  // 👇 추가: 그냥 schema 이름만 있는 경우
  const parts = path.split('.');
  return parts[parts.length - 1];
};

const extractPathInfo = (path: string) => {
  const match = path.match(/paths\.(.+?)\.(get|post|put|delete|patch)/i);

  if (!match) return null;

  const [, url, method] = match;

  return `${method.toUpperCase()} ${url}`;
};

export function prettyPrintDiff(diff: any, usageMap: any, pathMap: any) {
  const printed = new Set<string>();

  const print = (label: string, list: string[]) => {
    if (!list?.length) return;

    const collected: any[] = [];

    list.forEach((rawPath) => {
      const path = rawPath.split('\n')[0];

      // ✅ 1. path 기반 매핑
      const apiPath = extractPathInfo(path);

      if (apiPath && pathMap[apiPath]) {
        const api = pathMap[apiPath];

        const uniqueKey = `${api.method}-${api.url}-${api.summary}`;
        if (printed.has(uniqueKey)) return;
        printed.add(uniqueKey);

        collected.push({
          tag: api.tag || '기타',
          summary: api.summary || api.apiName,
          description: api.description,
          method: api.method,
          url: api.url,
        });

        return;
      }

      // ✅ 2. schema 기반 매핑
      const target = extractSchema(path);

      const matchedSchemas = Object.keys(usageMap).filter(
        (schema) => target && (schema === target || schema.endsWith(target)),
      );

      matchedSchemas.forEach((schema) => {
        usageMap[schema].forEach((usage: any) => {
          const uniqueKey = `${usage.method}-${usage.url}-${usage.summary}`;

          if (printed.has(uniqueKey)) return;
          printed.add(uniqueKey);

          collected.push({
            tag: usage.tag || '기타',
            summary: usage.summary || usage.apiName,
            description: usage.description,
            method: usage.method,
            url: usage.url,
          });
        });
      });
    });

    // ✅ diff 없으면 출력 안함
    if (collected.length === 0) {
      console.log(`\n${label}`);

      list.forEach((item) => {
        const [fieldPath, diffValue] = item.split('\n');

        console.log(`  🔸 ${fieldPath}`);

        if (diffValue) {
          console.log(`     ${diffValue}`);
        }
      });

      return;
    }

    console.log(`\n${label}`);

    // ✅ 1. tag 기준 그룹핑
    const grouped = collected.reduce((acc: any, item) => {
      if (!acc[item.tag]) acc[item.tag] = [];
      acc[item.tag].push(item);
      return acc;
    }, {});

    // ✅ 2. tag 정렬
    const sortedTags = Object.keys(grouped).sort();

    sortedTags.forEach((tag, index) => {
      // 👉 카테고리 구분선
      if (index !== 0) {
        console.log('________________________________________');
      }

      console.log(`\n📂 ${tag}`);

      // ✅ 3. API 정렬 (summary 기준)
      const sortedApis = grouped[tag].sort((a: any, b: any) =>
        (a.summary || '').localeCompare(b.summary || ''),
      );

      sortedApis.forEach((api: any) => {
        console.log(`  🔹 ${api.summary}`);

        if (api.description) {
          console.log(`     📝 ${api.description}`);
        }

        console.log(`     → ${api.method.toUpperCase()} ${api.url}`);
      });
    });
  };

  print('➕ 추가됨', diff.added);
  print('❌ 삭제됨', diff.removed);
  print('⚠️ 변경됨', diff.changed);
}
