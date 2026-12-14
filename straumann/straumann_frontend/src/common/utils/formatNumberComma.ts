export const formatNumberComma = (
  value: number | string | null | undefined,
): string => {
  if (value === null || value === undefined || value === '') return '0';

  const num = typeof value === 'number' ? value : Number(value);

  if (Number.isNaN(num)) return '0';

  return num.toLocaleString();
};
