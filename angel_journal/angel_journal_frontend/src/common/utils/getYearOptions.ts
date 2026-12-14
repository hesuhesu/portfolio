import dayjs from 'dayjs';

// 학교년도 기준 연도 계산
export const getSchoolYear = (date = dayjs()) => {
  const year = date.year();
  const month = date.month() + 1; // 0부터 시작

  return month >= 3 ? year : year - 1;
};

export const getYearOptions = (n: number, baseDate = dayjs()) => {
  const schoolYear = getSchoolYear(baseDate);
  const currentYear = baseDate.year();

  // 기본: 학교년도 기준 n년
  const years = Array.from({ length: n }, (_, i) => schoolYear - i);

  // 1월 1일이 지난 경우 → 해당 연도도 포함
  if (baseDate.isAfter(dayjs(`${currentYear}-01-01`).subtract(1, 'day'))) {
    years.push(currentYear);
  }

  // 중복 제거 + 내림차순 정렬
  const uniqueYears = Array.from(new Set(years)).sort((a, b) => b - a);

  return uniqueYears.map((year) => ({
    label: `${year}년`,
    value: `${year}`,
  }));
};
