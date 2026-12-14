import {
  GetMemberDepartmentsForm,
  GetMemberPositionsForm,
} from '../../interfaces/사용자관리';

/** CustomSelectPublish 등에서 쓰는 value/label 옵션 */
export type SelectOption = {
  value: string;
  label: string;
};

/** 맨 앞에 붙이는 '전체' 선택지 */
export const ALL_SELECT_OPTION: SelectOption = {
  value: '',
  label: '전체',
};

export type SelectOptionConfig = {
  /** true면 맨 앞에 value '' / label '전체' 추가 */
  withAllOption?: boolean;
};

/** id/name 엔티티 → 셀렉트 options (내부 공통) */
const toIdNameSelectOptions = (
  items?: Array<{ id?: number; name?: string }> | null,
  config?: SelectOptionConfig,
): SelectOption[] | undefined => {
  const mapped = items?.map((item) => ({
    value: String(item.id ?? ''),
    label: item.name ?? '',
  }));

  if (!config?.withAllOption) {
    return mapped;
  }

  return [ALL_SELECT_OPTION, ...(mapped ?? [])];
};

/** useGetMemberPositions data → 직책 셀렉트 options */
export const getMemberPositionsOption = (
  data?: GetMemberPositionsForm[] | null,
  config?: SelectOptionConfig,
): SelectOption[] | undefined => toIdNameSelectOptions(data, config);

/** useGetMemberDepartments data → 부서 셀렉트 options */
export const getMemberDepartmentsOption = (
  data?: GetMemberDepartmentsForm[] | null,
  config?: SelectOptionConfig,
): SelectOption[] | undefined => toIdNameSelectOptions(data, config);

/** label(한글명) → option value(id) — 상세 API는 이름만 내려줄 때 수정 폼 초기값용 */
export const resolveSelectIdByLabel = (
  options: SelectOption[] | undefined,
  label?: string,
): string => options?.find((option) => option.label === label)?.value ?? '';
