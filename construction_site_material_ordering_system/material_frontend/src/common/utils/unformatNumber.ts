export const unformatNumber = (value: string) => {
  return value.replace(/,/g, '');
};

/** 콤마 포함 수량 → number. 빈 값·비숫자는 NaN */
export const toQuantityNumber = (value: unknown): number => {
  if (typeof value === 'number') return value;
  const raw = unformatNumber(String(value ?? '').trim());
  if (raw === '') return NaN;
  return Number(raw);
};
