/** jwt.userId는 string. 없거나 NaN이면 0 (JSON에서 NaN→null 방지) */
export function jwtUserIdToNumber(
  jwt: { userId?: string; name?: string } | null | undefined,
): number {
  const raw = jwt?.userId;
  if (raw == null || raw === '') return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}
