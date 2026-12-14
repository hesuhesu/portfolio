export const createYearOptions = (years = 20) => {
  const currentYear = new Date().getFullYear();

  return Array.from({ length: years + 1 }, (_, index) => {
    const year = currentYear - index;

    return {
      value: String(year),
      label: `${year}년`,
    };
  });
};
