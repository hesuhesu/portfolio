import dayjs from 'dayjs';
import { yearChanging } from '../common/utils/yearChanging';

// 특정 학교 소속 교직원 조회 [요청]
export interface GetSchoolSchoolOidWorkerApiForm {
  schoolOid: number | null;
  category: string;
  year: string;
}
export const defaultGetSchoolSchoolOidWorkerApiForm: GetSchoolSchoolOidWorkerApiForm =
  {
    schoolOid: null,
    category: '',
    year: '',
  };
// 특정 학교 소속 교직원 조회 [응답]
export interface GetSchoolSchoolOidWorkerForm {
  oid: number;
  category: string;
  schoolOid: number;
  idfyNo: string;
  name: string;
  gender: string;
  tocareYn: string;
  healthMemo: string;
  transferedYn: string;
}

// 특정 반 학생 조회 [요청]
export interface GetSchoolSchoolOidStudentApiForm {
  schoolOid: number | null;
  grade: string;
  className: string;
  year: string;
  schoolType: string;
  schoolSub: string;
}
export const defaultGetSchoolSchoolOidStudentApiForm: GetSchoolSchoolOidStudentApiForm =
  {
    schoolOid: null,
    grade: '',
    className: '',
    year: '',
    schoolType: '',
    schoolSub: '',
  };
// 특정 반 학생 조회 [응답]
export interface GetSchoolSchoolOidStudentForm {
  oid: number;
  schoolOid: number;
  grade: string;
  className: string;
  stdNo: string;
  name: string;
  gender: string; // 예: "M" | "F" 등으로 제한 가능
  tocareYn: string; // "Y" | "N"
  specialYn: string; // "Y" | "N"
  caution: string | null;
  healthMemo: string | null;
}

// 특정 학교 소속 인원 검색 [요청]
export interface GetSchoolSchoolOidMemberApiForm {
  schoolOid: number | null;
  keyword: string;
  year: string;
  schoolSub: string;
}
export const defaultGetSchoolSchoolOidMemberApiForm: GetSchoolSchoolOidMemberApiForm =
  {
    schoolOid: null,
    keyword: '',
    year: yearChanging(dayjs().format('YYYY-MM-DD')),
    schoolSub: '',
  };

// 특정 학교 소속 인원 검색 [응답]
export interface GetSchoolSchoolOidMemberForm {
  type: string; // 예: "W"
  oid: number;
  schoolOid: number;
  classroom: string; // 반 이름
  name: string; // 사용자 이름
  gender: string;
  tocareYn: string;
  specialYn: string;
  category: string;
  className: string;
  grade: string;
}

// 학교 학년 목록 조회 [요청]
export interface GetSchoolSchoolOidGradeApiForm {
  schoolOid: number | null;
  schoolType: string;
  schoolSub: string;
  year: string;
}
export const defaultGetSchoolSchoolOidGradeApiForm: GetSchoolSchoolOidGradeApiForm =
  {
    schoolOid: null,
    schoolType: '',
    schoolSub: '',
    year: '',
  };

// 학교 반 목록 조회 [요청]
export interface GetSchoolSchoolOidClassApiForm {
  schoolOid: number | null;
  schoolType: string;
  schoolSub: string;
  grade: string;
  year: string;
}
export const defaultGetSchoolSchoolOidClassApiForm: GetSchoolSchoolOidClassApiForm =
  {
    schoolOid: null,
    schoolType: '',
    schoolSub: '',
    grade: '',
    year: '',
  };

// 학교 소속(학년-반 조합) 목록 조회 [요청]
export interface GetSchoolSchoolOidAffiliationApiForm {
  schoolOid: number | null;
  schoolType: string;
  schoolSub: string;
  year: string;
  month: string;
}
export const defaultGetSchoolSchoolOidAffiliationApiForm: GetSchoolSchoolOidAffiliationApiForm =
  {
    schoolOid: null,
    schoolType: '',
    schoolSub: '',
    year: '',
    month: '',
  };

export interface GetSchoolSchoolOidAffiliationForm {
  grade: string;
  className: string;
  classroom: string;
  schoolSub: string;
}

// 학교 검색(페이지네이션) [요청]
export interface GetSchoolSearchApiForm {
  limit: number;
  pageNo: number;
  keyword: string;
}
export const defaultGetSchoolSearchApiForm: GetSchoolSearchApiForm = {
  limit: 10,
  pageNo: 1,
  keyword: '',
};

// 학교 검색(페이지네이션) [응답]
export interface GetSchoolSearchForm {
  oid: number;
  schoolName: string;
  type: string;
  schoolSub: string[];
  businessNum?: string;
  zip: string;
  addr1: string;
  addr2: string;
}

// 학교 선택 관련 처리 [응답]
export interface PostSchoolSelectApiForm {
  schoolOid: number | null;
}

// 학교 선택 관련 처리 [응답]
export interface PostSchoolSelectForm {
  businessNum?: string | null;
}

// 특정 학교 정보 조회 [응답]
export interface GetSchoolForm {
  oid: number;
  schoolName: string;
  type: string;
  schoolSub: string;
  mySchoolSubList: string[];
  businessNum?: string;
  zip: string;
  addr1: string;
  addr2: string;
  memo1Name: string;
  memo2Name: string;
  memo3Name: string;
  memo4Name: string;
  region01: string;
  region02: string;
  paidYn: 'Y' | 'N';
  caution: string;
  roomTel: string;
  adminYn: 'Y' | 'N';
  approvedYn: 'Y' | 'N' | 'D';
}
