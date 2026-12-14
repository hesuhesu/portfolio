import React, { useMemo } from 'react';

export const useProductDetailHearingAidTypeKor = (
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const hearingAidTypeKorList = [
    { key: '', value: nullableText },
    { key: 'B', value: '귓속형' },
    { key: 'C', value: '귀걸이형' },
    { key: 'E', value: '이어몰드' },
  ];

  const hearingAidTypeKorOptionList = useMemo(() => {
    return hearingAidTypeKorList.map((el) => (
      <option value={el.key}>{el.value}</option>
    ));
  }, []);

  return { hearingAidTypeKorList, hearingAidTypeKorOptionList };
};
