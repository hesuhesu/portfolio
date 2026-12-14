/**
 * 필터/폼에서 사용하는 가맹점(센터) 선택용 controlled select.
 * - showAllOption: true이면 맨 위에 "전체(-1)" 옵션 추가 (role=1일 때 사용)
 * - 현재 value가 리스트에 없으면 fallback 옵션 표시 (0 또는 9999 → 본부, 그 외 → 센터 {id})
 * - HIDE_HQ_OPTION_PATHS에 포함된 URL에서는 본부 옵션 미표시
 * - HIDE_ALL_OPTION_PATHS에 포함된 URL에서는 전체 옵션 미표시
 */
import { useLocation } from 'react-router-dom';

export interface FranchiseSelectOption {
  franchiseId: number | string;
  centerName: string;
}

/** 본부 옵션을 숨길 path (pathname에 포함되면 숨김) */
export const HIDE_HQ_OPTION_PATHS = [
  '/board/qna/main',
  '/repair/management',
  '/statistics/sales_revenue/tab1',
  '/statistics/customer/tab2_1',
  '/tax',
  '/returns/management',
  '/mobile/order/search',
  '/statistics/sales_revenue/tab2_2',
  '/order/search',
];

/** 전체 옵션을 숨길 path (pathname에 포함되면 숨김) */
export const HIDE_ALL_OPTION_PATHS = ['/statistics/sales_revenue/tab2_2'];

interface FranchiseSelectForFilterProps {
  value: number | null | string;
  onChange: (v: number | null) => void;
  franchiseList: FranchiseSelectOption[];
  label?: string;
  className?: string;
  showAllOption?: boolean;
}

const HQ_FRANCHISE_ID = 9999;
/** 전체 선택 시 사용하는 franchiseId (본부=0과 구분) */
export const ALL_FRANCHISE_ID = -1;

/** franchiseId 0과 9999를 하나의 "본부"로 통합한 리스트 (중복 제거). hideHq면 본부 행 제외 */
function normalizeFranchiseList(
  list: FranchiseSelectOption[],
  options?: { hideHq?: boolean },
): FranchiseSelectOption[] {
  const hideHq = options?.hideHq ?? false;
  const has0 = list?.some((f) => Number(f.franchiseId) === 0);
  const has9999 = list?.some((f) => Number(f.franchiseId) === HQ_FRANCHISE_ID);
  const filtered =
    list?.filter(
      (f) =>
        Number(f.franchiseId) !== 0 &&
        Number(f.franchiseId) !== HQ_FRANCHISE_ID,
    ) ?? [];
  if (hideHq) {
    return filtered.length ? filtered : (list ?? []);
  }
  if (has0 || has9999) {
    return [{ franchiseId: HQ_FRANCHISE_ID, centerName: '본부' }, ...filtered];
  }
  return filtered.length ? list : (list ?? []);
}

const FranchiseSelectForFilter = ({
  value,
  onChange,
  franchiseList = [],
  label = '센터명',
  className = 'form-select w-200px',
  showAllOption = false,
}: FranchiseSelectForFilterProps) => {
  const { pathname } = useLocation();
  const hideHq = HIDE_HQ_OPTION_PATHS.some((p) => pathname.includes(p));
  const hideAll = HIDE_ALL_OPTION_PATHS.some((p) => pathname.includes(p));

  const effectiveShowAll = showAllOption && !hideAll;
  const currentId =
    value !== null && value !== undefined && value !== ''
      ? Number(value)
      : effectiveShowAll
        ? -1
        : null;
  const normalizedList = normalizeFranchiseList(franchiseList, { hideHq });
  const hasCurrentInList =
    currentId != null &&
    (currentId === 0 || currentId === HQ_FRANCHISE_ID
      ? franchiseList?.some(
          (f) =>
            Number(f.franchiseId) === 0 ||
            Number(f.franchiseId) === HQ_FRANCHISE_ID,
        )
      : normalizedList?.some((f) => Number(f.franchiseId) === currentId));

  const selectValue =
    currentId === 0
      ? String(HQ_FRANCHISE_ID)
      : currentId != null
        ? String(currentId)
        : '';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const v = e.target.value;
    onChange(v === '' ? null : Number(v));
  };

  return (
    <div className="frm_row">
      <label htmlFor="" className="form-label frm_label">
        {label}
      </label>
      <select className={className} value={selectValue} onChange={handleChange}>
        {effectiveShowAll && <option value="-1">전체</option>}
        {currentId != null &&
          currentId !== ALL_FRANCHISE_ID &&
          !hasCurrentInList &&
          !(hideHq && (currentId === 0 || currentId === HQ_FRANCHISE_ID)) && (
            <option value={String(currentId)}>
              {currentId === 0 || currentId === HQ_FRANCHISE_ID
                ? '본부'
                : `센터 ${currentId}`}
            </option>
          )}
        {normalizedList?.map((item) => (
          <option
            key={String(item.franchiseId)}
            value={String(item.franchiseId)}
          >
            {item.centerName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FranchiseSelectForFilter;
