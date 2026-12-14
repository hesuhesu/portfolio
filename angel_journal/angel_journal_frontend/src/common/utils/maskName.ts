export const maskName = (name: string) => {
  if (!name) return '-';
  const len = name.length;

  if (len === 1) return name;
  if (len === 2) return name[0] + '*';

  return name[0] + '*' + name[len - 1];
};
