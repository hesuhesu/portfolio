/**
 * @file UserInfo 수정 폼 — GET detail → PUT /api/member body 변환
 */

import dayjs from 'dayjs';
import {
  GetMemberDetailForm,
  PutMemberApiForm,
} from '../../../../interfaces/사용자관리';
import {
  resolveSelectIdByLabel,
  SelectOption,
} from '../../../../common/utils/selectOptionUtils';
import { stripPhoneDigits } from '../../../../common/utils/format';

/** PUT /api/member status 선택지 */
export const MEMBER_STATUS_FORM_OPTIONS = [
  { value: 'ACTIVE', label: '활성' },
  { value: 'IDLE', label: '유휴' },
  { value: 'LOCKED', label: '잠김' },
] as const;

const MEMBER_STATUS_LABEL: Record<string, string> = {
  ACTIVE: '활성',
  IDLE: '유휴',
  LOCKED: '잠김',
};

/** 상세/목록 status → 화면 라벨 */
export const getMemberStatusLabel = (status?: string): string => {
  if (!status) return '';
  return MEMBER_STATUS_LABEL[status.toUpperCase()] ?? status;
};

/**
 * 상세 응답 + 직책·부서 옵션 → useForm(PutMemberApiForm) 초기값
 * position/department는 한글명 → options에서 id 매칭
 */
export const buildPutMemberFormFromDetail = (
  detail: GetMemberDetailForm,
  positionOptions?: SelectOption[],
  departmentOptions?: SelectOption[],
): PutMemberApiForm => ({
  id: String(detail.id ?? ''),
  identifyKey: detail.identifyKey ?? '',
  name: detail.name ?? '',
  loginId: detail.loginId ?? '',
  positionId: resolveSelectIdByLabel(positionOptions, detail.position),
  departmentId: resolveSelectIdByLabel(departmentOptions, detail.department),
  status: detail.status?.toUpperCase() ?? 'ACTIVE',
  email: detail.email ?? '',
  // PhoneNumberInput은 숫자만 보관
  phone: stripPhoneDigits(detail.phone ?? ''),
  joinDate: detail.joinDate ? dayjs(detail.joinDate).format('YYYY-MM-DD') : '',
  menuPermissions: [],
});
