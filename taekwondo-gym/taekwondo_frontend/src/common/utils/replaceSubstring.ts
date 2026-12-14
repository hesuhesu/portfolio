export const replaceSubstring = (
  target: string,
  from: string,
  to: string,
): string => {
  const pattern = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'); // 특수문자 이스케이프
  return target.replace(pattern, to);
};
