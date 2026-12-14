import React, { useMemo } from 'react';

export const useProductDetailFileType = (
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const fileTypeList = [
    { key: '', value: nullableText },
    { key: 'MANUAL', value: '매뉴얼' },
    { key: 'EXE', value: '실행(설치)파일' },
    { key: 'CERT', value: '등록필증' },
  ];

  const fileTypeOptionList = useMemo(() => {
    return fileTypeList.map((el) => <option value={el.key}>{el.value}</option>);
  }, []);

  return { fileTypeList, fileTypeOptionList };
};
