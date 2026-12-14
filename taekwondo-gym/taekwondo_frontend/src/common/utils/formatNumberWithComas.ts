export const formatNumberWithCommas = (
  value: number | string | null,
): string | null => {
  if (value === null) {
    return null;
  }
  const num = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(num)) return '0';

  return num.toLocaleString('en-US');
};
