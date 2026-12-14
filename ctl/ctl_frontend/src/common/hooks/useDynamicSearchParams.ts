import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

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
): {
  searchParams: T;
  setSearchParams: Dispatch<SetStateAction<T>>;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
  ) => any;
} {
  // NOTE: 제외할 query string key. size는 페이지 크기 변경·API 재조회에 필요하므로 URL에 포함
  const excludeKeys = ['limit', ...paramExcludeKeys];

  function getQueryString(data: Partial<Record<string, any>>): string {
    const params = new URLSearchParams();

    Object.entries(data).forEach(([key, value]) => {
      if (excludeKeys.includes(key) || value === null || value === '') {
        return;
      }
      // 빈 배열은 쿼리에서 생략
      if (Array.isArray(value) && value.length === 0) {
        return;
      }

      if (typeof value === 'number' || typeof value === 'boolean') {
        params.set(key, String(value));
      } else if (typeof value === 'string') {
        params.set(key, value.trim());
      } else {
        params.set(key, JSON.stringify(value));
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
    updateSearchParams((prev) => {
      const next = typeof action === 'function' ? action(prev) : action;

      const merged = { ...prev, ...next };
      const newParams = new URLSearchParams();

      for (const key in merged) {
        if (
          excludeKeys.includes(key) ||
          merged[key] === null ||
          merged[key] === ''
        ) {
          continue;
        }
        if (Array.isArray(merged[key]) && (merged[key] as unknown[]).length === 0) {
          continue;
        }
        newParams.set(key, stringifyValue(merged[key]));
      }

      const nextSearch = newParams.toString();
      const currentSearch = window.location.search.replace(/^\?/, '');

      if (nextSearch !== currentSearch) {
        navigate({ search: `?${nextSearch}` }, { replace: true });
      }

      return merged;
    });
  };

  const searchParamsNavigation = (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace: boolean = false,
  ) => {
    const queryString = getQueryString(queryObj);
    const fullPath = `${import.meta.env.VITE_BASE_URL}/${path}?${queryString}`;
    navigate(fullPath, { replace }); // ✅ 인자 반영
  };

  useEffect(() => {
    const updated: T = { ...defaultValues };
    for (const key in defaultValues) {
      updated[key] = parseValue(
        params.get(key),
        defaultValues[key],
      ) as T[typeof key];
    }
    updateSearchParams(updated);
  }, [params]);

  // useEffect(() => {
  //   setSearchParams(defaultValues);
  // }, [defaultValues]);

  useEffect(() => {
    const hasQuery = Array.from(params.keys()).length > 0;

    if (!hasQuery) {
      setSearchParams(defaultValues);
    }
  }, []);

  return { searchParams, setSearchParams, searchParamsNavigation };
}
