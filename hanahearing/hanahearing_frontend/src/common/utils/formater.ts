export function formatThousandsKo(
  value: number | string | null | undefined,
): string {
  if (value === null || value === undefined) return '-';
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value.toLocaleString('ko-KR') : '-';
  }
  const trimmed = String(value).trim();
  if (trimmed === '') return '-';
  const normalized = trimmed.replace(/,/g, '');
  const n = Number(normalized);
  if (Number.isFinite(n) && normalized !== '') {
    return n.toLocaleString('ko-KR');
  }
  return trimmed;
}

export function formatMillionsKo(
  value: number | string | null | undefined,
  decimalPlaces: number = 2,
  unitBase: number = 10_000,
): string {
  if (value === null || value === undefined) return '-';

  const raw =
    typeof value === 'number'
      ? value
      : Number(String(value).trim().replace(/,/g, ''));

  if (!Number.isFinite(raw)) return '-';

  // ✅ 100원 미만은 무조건 표시 안함
  if (raw < 100) {
    return '-';
  }

  const convertedValue = raw / unitBase;

  return convertedValue.toLocaleString('ko-KR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimalPlaces,
  });
}
