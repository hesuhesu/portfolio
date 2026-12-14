import dayjs from 'dayjs';

export const getYearOptions = (n: number, startYear: number = dayjs().year()) =>
  Array.from({ length: n }, (_, i) => {
    const year = startYear - i;
    return { label: `${year}년`, value: `${year}` };
  });
