import React, { useMemo } from 'react';

export const useProductDetailChargingType = (
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const chargingTypeList = [
    { key: '', value: nullableText },
    { key: 'BA', value: '배터리' },
    { key: 'CH', value: '충전형' },
  ];

  const chargingTypeOptionList = useMemo(() => {
    return chargingTypeList.map((el) => (
      <option value={el.key}>{el.value}</option>
    ));
  }, []);

  return { chargingTypeList, chargingTypeOptionList };
};
