// 앞에 2자리 이후 * 처리
export const maskId = (id: string | number) => {
  const value = String(id);
  if (value.length <= 2) return value;
  return value.slice(0, 2) + '*'.repeat(value.length - 2);
};
