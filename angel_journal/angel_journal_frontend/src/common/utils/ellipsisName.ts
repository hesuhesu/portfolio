export const ellipsisName = (name?: string, maxLength = 3) => {
  if (!name) return '';
  return name.length > maxLength ? `${name.slice(0, maxLength)}..` : name;
};
