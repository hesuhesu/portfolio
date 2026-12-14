import dayjs from 'dayjs';

const formats = [
  'YYYY-MM-DD',
  'YYYY.MM.DD',
  'YYYY/MM/DD',
  'YYYYMMDD',

  'YY-MM-DD',
  'YY.MM.DD',
  'YY/MM/DD',
  'YYMMDD',
];

const parseDate = (dateStr: string): dayjs.Dayjs => {
  for (const format of formats) {
    const parsed = dayjs(dateStr, format, true);
    if (parsed.isValid()) return parsed;
  }
  return dayjs('invalid-date');
};

export const getDaysSinceEntry = (dateStr: string): number => {
  const entryDate = parseDate(dateStr);
  if (!entryDate.isValid()) return -1;
  return dayjs().diff(entryDate, 'day');
};
