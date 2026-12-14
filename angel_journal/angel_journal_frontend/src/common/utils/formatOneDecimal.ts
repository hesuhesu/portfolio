export const formatOneDecimal = (value: string | number) => {
  const num = Number(value);
  if (Number.isNaN(num)) return '';

  return Number.isInteger(num)
    ? String(num)
    : (Math.trunc(num * 10) / 10).toString();
};
