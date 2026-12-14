import { useMemo, useState } from 'react';

/**
 *
 * @param list - 체크박스를 사용할 목록 리스트 데이터(type T)
 * @param keyFieldName - 리스트에서 key로 사용할 필드명
 * @param isMulti - 다중 선택 가능 여부(default: true)
 * @param filterCondition - 리스트 중 filterCondition 조건을 만족하는 요소만 체크박스 활성화
 */
export default function useCheckboxHandler<T>(
  list: T[],
  keyFieldName: string,
  isMulti: boolean = true,
  filterCondition?: (item: T) => boolean,
) {
  const [checkedItems, setCheckedItems] = useState<T[]>([]);

  // 체크 대상 필터링
  const filteredList = useMemo(() => {
    return filterCondition ? list.filter(filterCondition) : list;
  }, [list, filterCondition]);

  const key = keyFieldName as keyof T;

  // 전체 체크 여부
  const isAllCheck = useMemo(() => {
    const checkedKeys = checkedItems.map((el) => el[key]);
    const targetKeys = filteredList.map((el) => el[key]);

    return (
      targetKeys.length > 0 && targetKeys.every((k) => checkedKeys.includes(k))
    );
  }, [checkedItems, filteredList, key]);

  // 개별 체크 여부 (조건 만족하는 항목만 체크 여부 확인)
  const isCheck = (value: T): boolean => {
    if (filterCondition && !filterCondition(value)) return false;

    return checkedItems.some((el) => el[key] === value[key]);
  };

  const isNoneCheck = checkedItems.length === 0;

  const clickAllCheck = () => {
    // isMulti(다중 선택)이 활성화 되어 있을 때만 allCheck 가능
    if (isMulti) {
      const targetKeys = filteredList.map((el) => el[key]);

      if (isAllCheck) {
        // 체크 해제: 대상만 제거
        const newItems = checkedItems.filter(
          (el) => !targetKeys.includes(el[key]),
        );
        setCheckedItems(newItems);
      } else {
        // 체크 추가: 대상만 추가
        const merged = [...checkedItems];
        filteredList.forEach((item) => {
          const exists = merged.some((el) => el[key] === item[key]);
          if (!exists) merged.push(item);
        });
        setCheckedItems(merged);
      }
    }
  };

  const clickCheck = (value: T) => {
    // 조건 불충족 시 무시
    if (filterCondition && !filterCondition(value)) return;

    const exists = checkedItems.some((el) => el[key] === value[key]);

    // isMulti(다중 선택)이 활성화 되어 있을 때
    if (isMulti) {
      if (exists) {
        setCheckedItems(checkedItems.filter((el) => el[key] !== value[key]));
      } else {
        setCheckedItems([...checkedItems, value]);
      }
    } else {
      setCheckedItems([value]);
    }
  };

  const reset = () => {
    setCheckedItems([]);
  };

  return {
    checkedItems,
    setCheckedItems,
    isAllCheck,
    isCheck,
    isNoneCheck,
    clickAllCheck,
    clickCheck,
    reset,
  };
}
