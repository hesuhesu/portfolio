/** 페이지·API 캐시 방지용 쿼리 파라미터 키 */
export const CACHE_BUSTER_PARAM = '_t';

/** URL(또는 path+query)에 timestamp 쿼리를 붙인다 */
export function appendCacheBuster(
  url: string,
  timestamp: number = Date.now(),
): string {
  const hashIndex = url.indexOf('#');
  const withoutHash = hashIndex >= 0 ? url.slice(0, hashIndex) : url;
  const hash = hashIndex >= 0 ? url.slice(hashIndex) : '';

  const queryIndex = withoutHash.indexOf('?');
  const path = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : '';

  const params = new URLSearchParams(query);
  params.set(CACHE_BUSTER_PARAM, String(timestamp));
  const qs = params.toString();

  return `${path}?${qs}${hash}`;
}
