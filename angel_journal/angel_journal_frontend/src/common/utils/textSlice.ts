export const textSlice = (text?: string, maxLength = 3): string => {
  if (!text) return '';
  if (text.length <= maxLength) return text;

  return `${text.slice(0, maxLength)}..`;
};
