import dayjs from 'dayjs';
import { getSchoolYear } from '../common/utils/getYearOptions';
import { yearChanging } from '../common/utils/yearChanging';

// 외부학생/외부인 목록 조회 [요청]
export interface GetExternalPersonApiForm {
  schoolOid: number | null;
  schoolSub: string;
  /** ES | EP | '' (전체) */
  type: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;
}
export const defaultGetExternalPersonApiForm: GetExternalPersonApiForm = {
  schoolOid: null,
  schoolSub: '',
  type: '',
  year: '',
  target: '',
  name: '',
  state: '',
};

/** 기본자료 tab-3 URL·폼용 (학생/요보호자 목록과 동일 검색 축) */
export interface GetExternalPersonListApiForm extends GetExternalPersonApiForm {
  year: string;
  target: string;
  name: string;
  state: string;
  limit: number;
  pageNo: number;
}
export const defaultGetExternalPersonListApiForm: GetExternalPersonListApiForm = {
  ...defaultGetExternalPersonApiForm,
  year: String(getSchoolYear(dayjs())),
  target: '',
  name: '',
  state: '',
  limit: 3000,
  pageNo: 1,
};
// 외부학생/외부인 목록 조회 [응답]
export interface GetExternalPersonForm {
  oid: number;
  schoolOid: number;
  grade: string;
  className: string;
  name: string;
  gender: 'M' | 'F';
  caution: string;
  healthMemo: string;
  note: string;
  type: 'ES' | 'EP';
  year: string;
  registDt: string;
  updateDt: string;
  tocareYn: 'Y' | 'N';
  specialYn: 'Y' | 'N';
}

// 일괄 수정 [요청] — 백엔드 ExternalPersonModifyReq
export interface PatchExternalPersonApiForm {
  externalPersonOid: number;
  schoolOid: number;
  year: string;
  grade: string;
  className: string;
  name: string;
  gender: 'M' | 'F';
  tocareYn: 'Y' | 'N';
  specialYn: 'Y' | 'N';
  healthMemo: string;
  caution: string;
  note: string;
  type: 'ES' | 'EP';
}

// 외부학생/기타외부인 건강상태/주의사항 수정 [요청]
export interface PatchExternalPersonOidHealthApiForm {
  oid: number | null;
  healthMemo: string;
  caution: string;
}
export const defaultPatchExternalPersonOidHealthApiForm: PatchExternalPersonOidHealthApiForm =
  {
    oid: null,
    healthMemo: '',
    caution: '',
  };

// 외부인 등록 [요청]
export interface PostExternalPersonApiForm {
  schoolOid: number | null; // 학교 OID
  schoolSub: string; // 학교 구분 (예: K)
  year: string; // 학년도
  grade: string; // 학년
  className: string; // 반
  name: string; // 이름
  tocareYn: string; // 요보호 여부
  specialYn: string; // 특수반 여부
  gender: string; // 성별
  healthMemo: string; // 건강 상태
  caution: string; // 주의사항
  note: string; // 비고
  type: string; // ES, EP : 외부학생, 외부인
}
export const defaultPostExternalPersonApiForm: PostExternalPersonApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: yearChanging(dayjs().format('YYYY-MM-DD')),
  grade: '',
  className: '',
  name: '',
  tocareYn: 'N',
  specialYn: 'N',
  gender: 'M',
  healthMemo: '',
  caution: '',
  note: '',
  type: '',
};
