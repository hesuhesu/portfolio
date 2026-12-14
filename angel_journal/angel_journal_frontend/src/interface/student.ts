import dayjs from 'dayjs';
import { getSchoolYear } from '../common/utils/getYearOptions';
import { yearChanging } from '../common/utils/yearChanging';
import { isFebruaryNow } from '../utils/dateUtils';

// 학생 목록 조회 [요청]
export interface GetStudentApiForm {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  target: string;
  name: string;
  state: string;
  limit: number;
  pageNo: number;
}
export const defaultGetStudentApiForm: GetStudentApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: String(getSchoolYear(dayjs())),
  target: '',
  name: '',
  state: '',
  limit: 3000,
  pageNo: 1,
};
// 학생 목록 조회 [응답]
export interface GetStudentForm {
  oid: number;
  schoolOid: number;
  schoolSub: string;
  year: string;
  grade: string;
  stdNo: string;
  name: string;
  gender: string;
  tocareYn: string;
  specialYn: string;
  memo2: string;
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  stdidfyNo: string;
  transferedYn: string;
  transferedDt: string;
  caution: string;
  healthMemo: string;
  class: string;
}
export const defaultGetStudentForm: GetStudentForm = {
  oid: 0,
  schoolOid: 0,
  schoolSub: '',
  year: '',
  grade: '',
  stdNo: '',
  name: '',
  gender: 'M',
  tocareYn: 'N',
  specialYn: 'N',
  healthMemo: '',
  memo2: '',
  registDt: '',
  updateDt: '',
  registMemoid: 0,
  updateMemoid: 0,
  stdidfyNo: '',
  transferedYn: 'N',
  transferedDt: '',
  caution: '',
  class: '',
};

// 테이블 내용 엑셀 다운로드
export interface GetStudentExcelApiForm {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  target: string;
  name: string;
  state: string;
}
export const defaultGetStudentExcelApiForm: GetStudentExcelApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: dayjs().format('YYYY'),
  target: '',
  name: '',
  state: '',
};

// 학생 인원 수 정보 조회 [요청]
export interface GetStudentCountApiForm {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  target: string;
  name: string;
  state: string;
}
export const defaultGetStudentCountApiForm: GetStudentCountApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: dayjs().format('YYYY'),
  target: '',
  name: '',
  state: '',
};

// 학생 인원 수 정보 조회 [응답]
export interface GetStudentCountForm {
  cnt: number;
  grade: string;
  gender: string;
}

// 학생 정보 수정 [요청]
export interface PatchStudentApiForm {
  studentOid: number | null;
  학생개인번호: string;
  grade: string;
  className: string;
  stdNo: string;
  name: string;
  gender: string; // 성별은 보통 M/F로 제한
  tocareYn: string; // boolean 대신 'Y'/'N' 형태라면 이렇게 지정
  specialYn: string;
  healthMemo: string;
  caution: string;
  stdidfyNo: string | null;
}
export const defaultPatchStudentApiForm: PatchStudentApiForm = {
  studentOid: null,
  학생개인번호: '',
  grade: '',
  className: '',
  stdNo: '',
  name: '',
  gender: '',
  tocareYn: 'N',
  specialYn: 'N',
  healthMemo: '',
  caution: '',
  stdidfyNo: '',
};

// 학생 건강상태/주의사항 수정 [요청]
export interface PatchStudentOidHealthApiForm {
  oid: number | null;
  healthMemo: string;
  caution: string;
}
export const defaultPatchStudentOidHealthApiForm: PatchStudentOidHealthApiForm =
  {
    oid: null,
    healthMemo: '',
    caution: '',
  };

// 학생 전출/취소 [요청]
export interface PatchStudentTransferApiForm {
  studentOid: number | null;
  transferedYn: string;
}
export const defaultPatchStudentTransferApiForm: PatchStudentTransferApiForm = {
  studentOid: null,
  transferedYn: 'N',
};

// 학생 등록 [요청]
export interface PostStudentApiForm {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  grade: string;
  className: string;
  stdNo: string;
  name: string;
  gender: string;
  tocareYn: boolean;
  specialYn: boolean;
  healthMemo: string;
  caution: string;
  stdidfyNo: string;
}
export const defaultPostStudentApiForm: PostStudentApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: yearChanging(dayjs().format('YYYY-MM-DD')),
  grade: '',
  className: '',
  stdNo: '',
  name: '',
  gender: '',
  tocareYn: false,
  specialYn: false,
  healthMemo: '',
  caution: '',
  stdidfyNo: '', // 학생개인번호
};

// 엑셀로 학생 추가 [요청]
export interface PostStudentExcelApiForm {
  schoolOid: number | null;
  schoolSub: string;
  type: string;
  year: string;
  gradeList: string[];
  file: File | null;
  fileList: File[] | null;
}
export const defaultPostStudentExcelApiForm: PostStudentExcelApiForm = {
  schoolOid: null,
  schoolSub: '',
  type: 'BASE_GRADE',
  year: isFebruaryNow() ? '' : String(getSchoolYear(dayjs())),
  gradeList: [],
  file: null,
  fileList: null,
};
