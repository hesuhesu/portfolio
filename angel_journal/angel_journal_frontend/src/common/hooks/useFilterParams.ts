import { useCallback } from 'react';

export function useFilterParams<T extends Record<string, any>>(template: T) {
  const templateKeys = Object.keys(template) as (keyof T)[];
  // 주어진 데이터에서 validKeys 에 해당하는 값만 추출

  const filterParams = useCallback(
    (data: any): T => {
      const result: Partial<T> = {};

      templateKeys.forEach((key) => {
        if (key in data) {
          result[key] = data[key];
        }
      });

      return result as T;
    },
    [templateKeys],
  );

  return { filterParams };
}
