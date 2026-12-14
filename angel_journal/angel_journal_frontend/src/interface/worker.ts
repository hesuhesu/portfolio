import dayjs from 'dayjs';
import { getSchoolYear } from '../common/utils/getYearOptions';
import { yearChanging } from '../common/utils/yearChanging';
import { isFebruaryNow } from '../utils/dateUtils';

// 교직원 목록 조회 [요청]
export interface GetWorkerApiForm {
  schoolOid: number | null;
  year: string;
  target: string;
  name: string;
  state: string;
}
export const defaultGetWorkerApiForm: GetWorkerApiForm = {
  schoolOid: null,
  year: String(getSchoolYear(dayjs())),
  target: '',
  name: '',
  state: '',
};
// 교직원 목록 조회 [응답]
export interface GetWorkerForm {
  oid: number;
  schoolOid: number;
  category: string;
  idfyNo: string;
  name: string;
  gender: string;
  tocareYn: string;
  registDt: string; // ISO 형식 날짜 문자열
  updateDt: string; // ISO 형식 날짜 문자열
  registMemoid: number;
  updateMemoid: number;
  department: string;
  year: string;
  transferedYn: string;
  transferedDt: string;
  caution: string;
  healthMemo: string;
  type: number;
  grade: string;
  className: string;
}
export const defaultGetWorkerForm: GetWorkerForm = {
  oid: 0,
  schoolOid: 0,
  category: 'T',
  idfyNo: '',
  name: '',
  gender: 'M',
  tocareYn: '',
  healthMemo: '',
  registDt: '',
  updateDt: '',
  registMemoid: 0,
  updateMemoid: 0,
  department: '',
  year: '',
  transferedYn: '',
  transferedDt: '',
  caution: '',
  type: 0,
  grade: '',
  className: '',
};

// 테이블 내용 엑셀 다운로드 [요청]
export interface GetWorkerExcelApiForm {
  schoolOid: number | null;
  year: string;
  target: string;
  name: string;
  state: string;
}

// 교직원 정보 수정 [요청]
export interface PatchWorkerApiForm {
  workerOid: number | null;
  category: string;
  grade: string;
  className: string;
  name: string;
  gender: string;
  tocareYn: boolean;
  healthMemo: string;
  caution: string;
}
export const defaultPatchWorkerApiForm: PatchWorkerApiForm = {
  workerOid: null,
  category: 'T',
  grade: '',
  className: '',
  name: '',
  gender: '',
  tocareYn: false,
  healthMemo: '',
  caution: '',
};

// 교직원 건강상태/주의사항 수정 [요청]
export interface PatchWorkerOidHealthApiForm {
  oid: number | null;
  healthMemo: string;
  caution: string;
}
export const defaultPatchWorkerOidHealthApiForm: PatchWorkerOidHealthApiForm = {
  oid: null,
  healthMemo: '',
  caution: '',
};

// 교직원 등록 [요청]
export interface PostWorkerApiForm {
  schoolOid: number | null;
  category: string;
  idfyNo: string;
  name: string;
  gender: 'M' | 'F';
  tocareYn: boolean;
  year: string;
  caution: string;
  healthMemo: string;
  type: number;
  class: string;
  className: string;
  department: string;
}
export const defaultPostWorkerApiForm: PostWorkerApiForm = {
  schoolOid: null,
  category: '',
  idfyNo: '',
  name: '',
  gender: 'M',
  tocareYn: false,
  year: yearChanging(dayjs().format('YYYY-MM-DD')),
  department: '',
  caution: '',
  healthMemo: '',
  class: '',
  className: '',
  type: 0, // 0: 담임, 1: 기타
};

// 엑셀로 교직원 추가 [요청]
export interface PostWorkerExcelApiForm {
  schoolOid: number | null;
  year: string;
  file: File | null;
}
export const defaultPostWorkerExcelApiForm: PostWorkerExcelApiForm = {
  schoolOid: null,
  year: isFebruaryNow() ? '' : String(getSchoolYear(dayjs())),
  file: null,
};
