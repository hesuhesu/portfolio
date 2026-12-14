import { useState } from 'react';

// list: 체크박스를 적용할 리스트
// <br/>keyFieldName: 체크박스를 적용할 리스트에서 키 역할을 하는 값의 필드명
export default function useCheckboxHandler<T>(list: T[], keyFieldName: string) {
  // 체크된 아이템
  const [checkedItems, setCheckedItems] = useState<T[]>([]);

  // 전체 체크 플래그
  const isAllCheck = (): boolean => {
    const key = keyFieldName as keyof T;
    const checkedItemsByKey = checkedItems.map((el) => el[key]);
    const listByKey = list.map((el) => el[key]);

    return (
      checkedItemsByKey.length !== 0 &&
      listByKey.every((el) => checkedItemsByKey.includes(el))
    );
  };

  // 개별 행 체크 플래그
  // <br/> value: 체크박스를 적용할 리스트 중 체크 여부를 확인할 요소
  const isCheck = (value: T): boolean => {
    const key = keyFieldName as keyof T;
    const checkedItemsByKey = checkedItems.map((el) => el[key]);

    return checkedItemsByKey.includes(value[key]);
  };

  // 체크 된 아이템 없을 경우 플래그
  const isNoneCheck = (): boolean => {
    return checkedItems.length === 0;
  };

  // 전체 체크 클릭
  const clickAllCheck = () => {
    if (isAllCheck()) {
      const key = keyFieldName as keyof T;
      const listByKey = list.map((el) => el[key]);

      const newItems = checkedItems.filter(
        (el) => !listByKey.includes(el[key]),
      );
      setCheckedItems(newItems);
    } else {
      // @ts-ignore
      const newItems = [...new Set([...checkedItems, ...list])];
      setCheckedItems(newItems);
    }
  };

  // 개별 행 체크 플래그
  // <br/> value: 체크박스를 적용할 리스트 중 체크 상태를 변경할 요소
  const clickCheck = (value: T) => {
    if (isCheck(value)) {
      const key = keyFieldName as keyof T;

      const newItems = checkedItems.filter((el) => el[key] !== value[key]);
      setCheckedItems(newItems);
    } else {
      setCheckedItems([...checkedItems, value]);
    }
  };

  // 체크박스 리셋
  const reset = () => {
    setCheckedItems([]);
  };

  return {
    checkedItems,
    isAllCheck,
    isCheck,
    isNoneCheck,
    clickAllCheck,
    clickCheck,
    reset,
  };
}
