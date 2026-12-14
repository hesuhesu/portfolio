import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai';
import { franchiseIdAtom, hqFranchiseIdAtom, jwtInfo } from '../state';
import type { Dispatch, SetStateAction } from 'react';
import type { FranchiseSelectOption } from '../component/franchiseSelect/FranchiseSelectForFilter';
import { getValidStoredFranchiseId } from '../utils/franchiseAuth';

/** 본부 franchiseId (0, 9999). 이 값이면 "본부" 선택 */
const HQ_IDS = [0, 9999];

/** 헤더·훅 공통 localStorage 키 (useResetData 로그아웃 시 동일 키 제거) */
export const FRANCHISE_ID_STORAGE_KEY = 'franchiseId';

/** searchParams의 franchiseId 타입 (페이지마다 number | string | null 등 다를 수 있음) */
type FranchiseIdParam = number | string | null | undefined;

interface UseFranchiseIdForFilterOptions<
  T extends { franchiseId?: FranchiseIdParam },
> {
  searchParams: T;
  setSearchParams: Dispatch<SetStateAction<T>>;
  setFormFranchiseId: (v: number | null) => void;
  formFranchiseId: FranchiseIdParam;
  getFranchise: FranchiseSelectOption[] | undefined;
  paramKey?: keyof T;
  /** true면 URL에 franchiseId가 없을 때 전체(-1)로 간주. 전체 선택 시 쿼리스트링에서 franchiseId를 빼는 페이지에서 뒤로가기 시 전체 유지용 */
  missingFranchiseIdMeansAll?: boolean;
  /** 이 path에 있으면 URL/atom/storage의 본부(0, 9999)를 전체(-1)로 간주. 수리조회 등 본부 옵션을 숨기는 페이지에서 9999가 URL로 들어가는 것 방지 */
  pathsWhereHqTreatedAsAll?: string[];
}

function getValidNumber(value: unknown): number | null {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value); // '-1' 등 문자열도 숫자로 변환
  return Number.isNaN(n) ? null : n;
}

/** 전체(null/빈값/'-1') 포함 franchiseId를 숫자로 정규화. 전체는 -1로 통일 */
function normalizeFranchiseId(value: unknown): number {
  const n = getValidNumber(value);
  return n !== null ? n : -1;
}

/**
 * 필터 페이지에서 franchiseId 초기값 및 role별 atom·localStorage 동기화.
 *
 * 진입 초기값: 이 훅의 첫 번째 effect만 담당. URL에 franchiseId 없으면 atom/localStorage에서 읽어 폼·URL·atom·storage에 반영.
 * FranchiseSelectForFilter는 초기값 설정 없이 value 표시 + 사용자 변경 시 onChange만 담당.
 *
 * 초기값 우선순위: URL > atom > localStorage > (본부면 전체(-1), 아니면 첫 번째 가맹점).
 * 검색 수행 시(setSearchParams 호출 시)에만 atom·localStorage에 반영. 셀렉트만 바꾸고 검색하지 않으면 동기화하지 않음.
 *
 * - role=1 → hqFranchiseIdAtom, 그 외 → franchiseIdAtom
 * - 반환된 setSearchParams를 useFormSyncSearchParams·onSubmit 등에 사용해야 검색 수행 시 atom·localStorage가 갱신됨.
 */
export function useFranchiseIdForFilter<
  T extends { franchiseId?: FranchiseIdParam },
>({
  searchParams,
  setSearchParams,
  setFormFranchiseId,
  formFranchiseId,
  getFranchise,
  paramKey = 'franchiseId' as keyof T,
  missingFranchiseIdMeansAll = false,
  pathsWhereHqTreatedAsAll = [],
}: UseFranchiseIdForFilterOptions<T>): {
  setSearchParams: Dispatch<SetStateAction<T>>;
} {
  const jwt = useAtomValue(jwtInfo);
  const { pathname } = useLocation();
  const isHq = jwt?.role === '1';
  const [hqId, setHqId] = useAtom(hqFranchiseIdAtom);
  const [franchiseIdVal, setFranchiseIdVal] = useAtom(franchiseIdAtom);

  const atomValue = isHq ? hqId : franchiseIdVal;
  const setAtom = isHq ? setHqId : setFranchiseIdVal;

  const isPathWhereHqIsAll = pathsWhereHqTreatedAsAll.some((p) =>
    pathname.includes(p),
  );
  const coerceHqToAll = (num: number) =>
    isPathWhereHqIsAll && HQ_IDS.includes(num) ? -1 : num;

  const initialSyncedRef = useRef(false);
  /** URL 기준 franchiseId가 실제로 변경된 경우에만 sync하기 위한 이전 URL 값 */
  const prevUrlFranchiseIdRef = useRef<number | null>(null);

  /** atom은 다음 렌더에 반영되고, localStorage는 동기 반영됨. 한 프레임 동안 불일치가 보일 수 있음. */
  const syncToAtomAndStorage = (num: number) => {
    setAtom(num);
    try {
      localStorage.setItem(FRANCHISE_ID_STORAGE_KEY, String(num));
    } catch {
      // ignore quota / private mode
    }
  };

  /** 검색 수행 시에만 atom·localStorage 동기화. setSearchParams가 호출될 때(URL 갱신 시) 동기적으로 sync */
  const wrappedSetSearchParams: Dispatch<SetStateAction<T>> = (action) => {
    setSearchParams((prev) => {
      const next =
        typeof action === 'function'
          ? (action as (prev: T) => T)(prev)
          : ({ ...prev, ...action } as T);
      const val = next[paramKey];
      const normalized = coerceHqToAll(normalizeFranchiseId(val));
      // franchiseId가 실제로 바뀐 경우에만 sync (날짜/페이지만 바꾼 setSearchParams는 무시)
      const prevNormalized = coerceHqToAll(
        normalizeFranchiseId(prev[paramKey]),
      );
      if (normalized !== prevNormalized) {
        syncToAtomAndStorage(normalized);
      }
      return next;
    });
  };

  // 초기값: URL > atom > localStorage > (본부면 전체(-1), 아니면 첫 번째 가맹점). getFranchise는 URL·atom·storage 모두 없을 때만 필요
  useEffect(() => {
    const fromUrl = searchParams[paramKey];
    const urlVal = getValidNumber(fromUrl);

    // jwtInfo가 아직 로드되지 않았는데 localStorage에 값이 있는 경우
    // 허용 id 목록을 알 수 없어 검증이 불가능하므로, 이 시점에서는 초기 동기화를 진행하지 않고
    // jwtInfo 로딩 이후(effect 재실행 시점)에 다시 초기값 계산을 시도한다.
    // 이렇게 해야 jwt가 늦게 도착하는 렌더에서 getFranchise[0]로 잘못 폴백되어
    // 사용자가 선택/저장해 둔 센터 대신 첫 번째 센터로 돌아가는 상황을 방지할 수 있다.
    let hasStoredRaw = false;
    try {
      hasStoredRaw = localStorage.getItem(FRANCHISE_ID_STORAGE_KEY) != null;
    } catch {
      hasStoredRaw = false;
    }

    if (!jwt && atomValue == null && hasStoredRaw) {
      return;
    }

    if (initialSyncedRef.current) {
      return;
    }

    let initial: number;
    if (urlVal !== null) {
      initial = urlVal;
    } else {
      const fromAtom = getValidNumber(atomValue);
      // 토큰 기반으로 유효성이 검증된 localStorage 값만 사용
      const stored = getValidStoredFranchiseId({
        jwt,
        storageKey: FRANCHISE_ID_STORAGE_KEY,
      });
      const fromStorage = stored != null ? stored : null;
      if (fromAtom !== null) {
        initial = fromAtom;
      } else if (fromStorage !== null) {
        initial = fromStorage;
      } else {
        // URL·atom·storage 모두 없을 때만 전체(-1) 또는 getFranchise 첫 항목
        if (missingFranchiseIdMeansAll) {
          initial = -1;
        } else {
          if (!getFranchise?.length) return;
          const firstId =
            getFranchise[0]?.franchiseId != null
              ? Number(getFranchise[0].franchiseId)
              : null;
          initial = isHq ? -1 : (firstId ?? -1);
        }
      }
    }

    initialSyncedRef.current = true;
    initial = coerceHqToAll(initial);

    setFormFranchiseId(initial);
    setSearchParams((prev) => ({ ...prev, [paramKey]: initial }) as T);
    setAtom(initial);
    try {
      localStorage.setItem(FRANCHISE_ID_STORAGE_KEY, String(initial));
    } catch {
      // ignore quota / private mode
    }
    prevUrlFranchiseIdRef.current = initial;
  }, [
    getFranchise,
    searchParams,
    paramKey,
    setFormFranchiseId,
    setSearchParams,
    setAtom,
    atomValue,
    isHq,
    missingFranchiseIdMeansAll,
    pathsWhereHqTreatedAsAll,
    pathname,
  ]);

  // searchParams(URL) 변경 시 atom·localStorage 동기화. 이 경로에서는 본부(9999,0)도 -1로 정규화 후 URL/폼 보정
  useEffect(() => {
    let normalized = normalizeFranchiseId(searchParams[paramKey]);
    normalized = coerceHqToAll(normalized);
    const rawVal = getValidNumber(searchParams[paramKey]);
    if (isPathWhereHqIsAll && rawVal !== null && HQ_IDS.includes(rawVal)) {
      setFormFranchiseId(-1);
      setSearchParams((prev) => ({ ...prev, [paramKey]: -1 }) as T);
      prevUrlFranchiseIdRef.current = -1;
    }
    // URL에 franchiseId 없이 진입한 직후 searchParams가 아직 null인 과도기에는 -1로 sync하지 않음 (기존 atom/storage 값 유지)
    if (normalized === -1) {
      const fromAtom = getValidNumber(atomValue);
      const stored = localStorage.getItem(FRANCHISE_ID_STORAGE_KEY);
      const fromStorage = stored !== null ? getValidNumber(stored) : null;
      if (
        (fromAtom !== null && fromAtom !== -1) ||
        (fromStorage !== null && fromStorage !== -1)
      ) {
        prevUrlFranchiseIdRef.current = -1;
        return;
      }
    }
    // URL이 실제로 변경된 경우에만 sync (헤더에서만 셀렉트 변경 시 atom만 바뀌고 URL은 그대로이므로 덮어쓰지 않음)
    if (normalized !== prevUrlFranchiseIdRef.current) {
      prevUrlFranchiseIdRef.current = normalized;
      syncToAtomAndStorage(normalized);
    }
  }, [searchParams, paramKey, atomValue]);

  return { setSearchParams: wrappedSetSearchParams };
}
