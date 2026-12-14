import { useNavigate, useSearchParams } from 'react-router-dom';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

/*
사용 법 :

const { searchParams, setSearchParams } = useDynamicSearchParams(
    defaultPostOrdersFranchiseIdListApiForm,
  );

-> 해당 형태로 만들면됩니다.
default 값은 기존에 만들던 searchParams 의 default 값을 넣으면 알아서 파싱해줍니다.

동적인 값이 있다면 useEffect 를 잘 넣어줘야 함

Ex)

const selectfranchiseId = useAtomValue(franchiseIdAtom);

useEffect(() => {
    if (selectfranchiseId && searchParams.franchiseId === null) {
      setSearchParams((prev) => ({
        ...prev,
        franchiseId: selectfranchiseId,
      }));
    }
  }, [selectfranchiseId]);

* */

type Primitive = string | number | boolean | null;
type SupportedType = Primitive | Primitive[];

function parseValue(
  value: string | null,
  defaultValue: SupportedType,
): SupportedType {
  if (value === null) return defaultValue;

  // ➔ 추가: 빈 문자열 처리
  if (value === '') return '';

  if (Array.isArray(defaultValue)) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  if (typeof defaultValue === 'number') {
    const num = Number(value);
    return isNaN(num) ? defaultValue : num;
  }

  if (typeof defaultValue === 'boolean') {
    return value === 'true';
  }

  if (defaultValue === null && value === 'null') {
    return null;
  }

  return value;
}

function stringifyValue(value: SupportedType): string {
  if (value === null) return 'null';

  if (Array.isArray(value)) return JSON.stringify(value);

  return String(value);
}

export function useDynamicSearchParams<
  T extends { [key in keyof T]: SupportedType },
>(
  defaultValues: T,
  paramExcludeKeys: string[] = [],
  isIncludeSize?: boolean,
  enableQueryMigration?: boolean,
): {
  searchParams: T;
  setSearchParams: Dispatch<SetStateAction<T>>;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
    state?: any,
  ) => any;
} {
  // NOTE: 제외할 query string key, 기본적으로 제외하려는 key는 이곳에 추가
  const excludeKeys = isIncludeSize
    ? [...paramExcludeKeys]
    : ['size', 'limit', ...paramExcludeKeys];

  function getQueryString(data: Partial<Record<string, any>>): string {
    const params = new URLSearchParams();

    Object.entries(data).forEach(([key, value]) => {
      // franchiseId가 전체(-1, '-1', null)일 때도 URL에 -1 포함하도록 통일
      if (
        key === 'franchiseId' &&
        (value === -1 || value === '-1' || value === null)
      ) {
        params.set(key, '-1');
        return;
      }
      if (!excludeKeys.includes(key) && value !== null && value !== '') {
        // 숫자 값은 문자열로 변환 후 삽입
        if (typeof value === 'number' || typeof value === 'boolean') {
          params.set(key, String(value));
        }
        // 문자열 값은 트림 후 삽입
        else if (typeof value === 'string') {
          params.set(key, value.trim());
        }
        // 그 외에는 JSON 문자열로 변환 (객체 등)
        else {
          params.set(key, JSON.stringify(value));
        }
      }
    });

    return params.toString();
  }

  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [searchParams, updateSearchParams] = useState<T>(() => {
    const obj = { ...defaultValues };
    for (const key in defaultValues) {
      obj[key] = parseValue(
        params.get(key),
        defaultValues[key],
      ) as T[typeof key];
    }
    return obj;
  });

  const setSearchParams: Dispatch<SetStateAction<T>> = (action) => {
    const prev = searchParams;
    const next = typeof action === 'function' ? action(prev) : action;
    let merged = { ...prev, ...next };

    // ⭐ page가 변경되면 pageNo도 함께 업데이트
    if ('page' in next && next.page !== undefined) {
      merged = { ...merged, pageNo: next.page };
    }

    updateSearchParams(merged);

    // Defer navigation to useEffect to avoid updating RouterProvider during render
    const newParams = new URLSearchParams();
    for (const key in merged) {
      const val = merged[key];
      // franchiseId가 전체(-1, '-1', null)일 때도 URL에 -1 포함하도록 통일
      if (
        key === 'franchiseId' &&
        (val === -1 || val === '-1' || val === null)
      ) {
        newParams.set(key, '-1');
        continue;
      }
      if (!excludeKeys.includes(key) && val !== null && val !== '') {
        newParams.set(key, stringifyValue(val));
      }
    }
    navigate({ search: `?${newParams.toString()}` }, { replace: true });
  };

  const searchParamsNavigation = (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace: boolean = false,
    state?: any,
  ) => {
    const queryString = getQueryString(queryObj);
    const fullPath = `${process.env.PUBLIC_URL}/${path}?${queryString}`;
    navigate(fullPath, { state, replace });
  };

  useEffect(() => {
    // migration 모드 아닐 때 기존 동작 유지
    if (!enableQueryMigration) {
      if (params.toString().trim() !== '') return;
    } else {
      // migration 모드일 때:
      // 현재 페이지에서 사용하는 key가 하나라도 있으면 유지
      const hasValidParam = Object.keys(defaultValues).some((key) =>
        params.has(key),
      );

      if (hasValidParam) return;
    }

    // 현재 페이지용 query 생성
    const newParams = new URLSearchParams();

    for (const key in searchParams) {
      const val = searchParams[key];

      // franchiseId가 전체(-1, '-1', null)일 때도 URL에 -1 포함하도록 통일
      if (
        key === 'franchiseId' &&
        (val === -1 || val === '-1' || val === null)
      ) {
        newParams.set(key, '-1');
        continue;
      }

      if (!excludeKeys.includes(key) && val !== null && val !== '') {
        newParams.set(key, stringifyValue(val));
      }
    }

    navigate(
      {
        search: `?${newParams.toString()}`,
      },
      { replace: true },
    );
  }, []);

  useEffect(() => {
    updateSearchParams((prev) => {
      const next = { ...prev };

      for (const key in defaultValues) {
        if (excludeKeys.includes(key)) continue;

        const paramValue = params.get(key);
        next[key] = parseValue(paramValue, defaultValues[key]) as T[typeof key];
      }

      // page → pageNo 동기화
      // if ('pageNo' in prev) {
      //   const pageValue = params.get('page');
      //   if (pageValue !== null) {
      //     (next as any).pageNo = Number(pageValue) || 1;
      //   }
      // }

      return next;
    });
  }, [params]);

  return { searchParams, setSearchParams, searchParamsNavigation };
}
