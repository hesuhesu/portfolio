import dayjs from 'dayjs';

export const yearOptions = Array.from({ length: 10 }, (_, i) => {
  const year = dayjs().subtract(i, 'year').format('YYYY');

  return {
    value: year,
    label: year,
  };
});

export const companyOptions = [
  { value: 'KMAC', label: 'KMAC 본사' },
  { value: '우정사업본부', label: '우정사업본부' },
  { value: '서울청', label: '서울청' },
  { value: '경인청', label: '경인청' },
  { value: '충청청', label: '충청청' },
  { value: '전북청', label: '전북청' },
  { value: '강원청', label: '강원청' },
  { value: '전남청', label: '전남청' },
  { value: '부산청', label: '부산청' },
  { value: '경북청', label: '경북청' },
  { value: '제주청', label: '제주청' },
];
