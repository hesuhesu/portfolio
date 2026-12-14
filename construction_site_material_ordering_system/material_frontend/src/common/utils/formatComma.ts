export const formatComma = (value: string | number | undefined) => {
  if (value === undefined || value === null || value === '') return '';

  const num = Number(String(value).replace(/,/g, ''));
  if (isNaN(num)) return String(value);

  return num.toLocaleString();
};
