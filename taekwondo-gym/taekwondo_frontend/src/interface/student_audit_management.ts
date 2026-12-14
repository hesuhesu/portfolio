import Result from '../../../../hanahearing/hanahearing_frontend/src/page/board/survey/result/Result';
export interface PostV1StudentAuditInsertApiFormItem {
  result_item: string;
  result_item_cn: string;
  result_item_step: string;
  result_item_sc: string;
}
export interface PostV1StudentAuditInsertApiForm {
  /** 수련생 심사 등록 [요청] */
  g_master_id: string | null;
  gym_id: string | null;
  gym_user_seq: number | null;
  student_id: string | null;
  system_seq: number | null;
  items: PostV1StudentAuditInsertApiFormItem[];
}
export const defaultPostV1StudentAuditInsertApiForm: PostV1StudentAuditInsertApiForm = {
  g_master_id: null,
  gym_id: null,
  gym_user_seq: null,
  student_id: null,
  system_seq: null,
  items: [],
};
export interface PostV1StudentAuditInsertForm {
  /** 수련생 심사 등록 [응답] */
  audit_result_id: string;
}

export interface PostV1StudentAuditNotPassedApiForm {
  /** 수련생 심사 최종 불합격 처리 [요청] */
  g_master_id: string | null;
  gym_id: string | null;
  gym_user_seq: number | null;
  student_id: string | null;
  audit_result_id: string | null; 
}

export interface PostV1StudentAuditSelectResultFormItem {
  RESULT_GEUB: number;
  GYM_USER_NAME: string;
  AUDIT_RESULT_ID: string;
  GYM_USER_INVITE_CODE: string;
  RESULT_DAN: number;
  GYM_USER_IMG: string;
  RESULT_YMD: string; // 승급 일자 (예: 2025-05-19)
  GYM_USER_BRTH_YMD: string; // 생년월일
  GYM_ID: string;
  GYM_USER_EML: string;
  GYM_USER_GEUB: number;
  RESULT_POOM: number;
  GYM_USER_SRVC_STTS: string; // 예: 'A'
  GYM_USER_SEQ: number;
  RESULT_GBN: string; // 예: 'Y'
  GYM_USER_POOM: number;
  GYM_USER_DAN: number;
  GYM_USER_MBL: string; // 휴대폰 번호
  G_MASTER_ID: string;
  STUDENT_ID: string;
  GYM_USER_ENTRY_YMD: string; // 등록일자
}
export interface PostV1StudentAuditSelectResultForm {
  /** 수련생 심사 결과 조회 [응답] */
  info: PostV1StudentAuditSelectResultFormItem[];
}

export interface PostV1StudentAuditSelectTargetApiForm {
  /** 수련생 심사 대상 조회 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  search_dan: string | null;
  search_poom: string | null;
  search_geub: string | null;
  search_nm: string | null;
}
export const defaultPostV1StudentAuditSelectTargetApiForm: PostV1StudentAuditSelectTargetApiForm = {
  gym_id: null,
  g_master_id: null,
  search_dan: null,
  search_poom: null,
  search_geub: null,
  search_nm: null,
};
export interface PostV1StudentAuditSelectTargetFormInfoItem {
  SYSTEM_SEQ: number;
  AUDIT_ITEM_SEQ: number;
  AUDIT_ITEM: string;
  AUDIT_CN: string;
  AUDIT_STEP: string; // 예: "A,B,C,D,F"
}
export interface PostV1StudentAuditSelectTargetFormInfo {
  GYM_USER_SEQ: number;
  G_MASTER_ID: string;
  GYM_ID: string;
  STUDENT_ID: string;
  GYM_USER_NAME: string;
  GYM_USER_BRTH_YMD: string; // 생년월일 (YYYY-MM-DD)
  GYM_USER_NTN_CD: string; // 국가 코드 (예: "KR")
  GYM_USER_DAN: number;
  GYM_USER_POOM: number;
  GYM_USER_GEUB: number;
  NEXT_DAN: string; // 다음 단 (문자열로 전달됨)
  NEXT_POOM: string; // 다음 품
  NEXT_GEUB: string; // 다음 급
  ATT_COUNT: number; // 출석 횟수
  GYM_USER_MBL: string; // 휴대폰 번호
  GYM_USER_EML: string; // 이메일
  GYM_USER_ENTRY_YMD: string; // 등록일자
  GYM_USER_IMG: string | null;
  BDG_IMG: string; // 뱃지 이미지 파일명
  ITEM_LIST: PostV1StudentAuditSelectTargetFormInfoItem[]; // 평가 항목 목록
}
export interface PostV1StudentAuditSelectTargetForm {
  /** 수련생 심사 대상 조회 [응답] */
  info: PostV1StudentAuditSelectTargetFormInfo;
}

export interface PostV1StudentAuditUpdateApiFormItem {
  // audit_result_item_seq: number | null;
  result_item: string; // 예: "품세", "겨루기"
  result_item_cn: string; // 예: "품세", "겨루기"
  result_item_step: string; // 예: "A,B,C,D,F"
  result_item_sc: string; // 예: "A"
}
export interface PostV1StudentAuditUpdateApiForm {
  /** 수련생 심사 수정 [요청] */
  g_master_id: string | null;
  gym_id: string | null;
  gym_user_seq: number | null;
  student_id: string | null;
  audit_result_id: string | null;
  result_dan: number;
  result_poom: number;
  result_geub: number;
  items: PostV1StudentAuditUpdateApiFormItem[];
}
export const defaultPostV1StudentAuditUpdateApiForm: PostV1StudentAuditUpdateApiForm = {
  g_master_id: null, // 기본 값으로 고유 ID를 설정
  gym_id: null, // 기본 값으로 고유 ID 설정
  gym_user_seq: null, // 기본 값
  student_id: null, // 기본 값으로 고유 ID 설정
  audit_result_id: null, // 기본 값으로 고유 ID 설정
  result_dan: 0, // 기본 값
  result_poom: 0, // 기본 값
  result_geub: 9, // 기본 값
  items: [
    {
      // audit_result_item_seq: null, 
      result_item: '',
      result_item_cn: '', // 기본 값
      result_item_step: '', // 기본 값
      result_item_sc: '', // 기본 값
    },
  ],
};

export interface PostV1StudentResultBdgCreateApiForm {
  /** 수련생 배지 발급 */
  g_master_id: string | null; // 관장 ID
  gym_id: string | null; // 도장 ID
  gym_user_seq: number | null; // 수련생 SEQ (필수)
  student_id: string | null; // 수련생 ID
  audit_result_id: string | null; // 심사 결과 ID

  activity_img_file: File[]; // 승급 수련 이미지 파일 (JPG, PNG, 최대 5MB)
  activity_img_file_desc: any[]; // 이미지 설명 (별도 구조화 가능)

  activity_movie_file: File[]; // 승급 수련 동영상 파일 (MP4, WMV, 최대 30MB)
  activity_movie_file_desc: any[]; // 동영상 설명

  description: string;
  criteria_narrative : string;
}
export const defaultPostV1StudentResultBdgCreateApiForm: PostV1StudentResultBdgCreateApiForm = {
  /** 수련생 배지 발급 [요청] */
  g_master_id: null,
  gym_id: null,
  gym_user_seq: null,
  student_id: null,
  audit_result_id: null,
  activity_img_file: [],
  activity_img_file_desc: [],
  activity_movie_file: [],
  activity_movie_file_desc: [],
  description: '',
  criteria_narrative : ''
};

export interface PostV1StudentResultSelectSaveApiForm {
  /** 수련생 심사 결과 리스트 [요청] */
  g_master_id: string | null; // 관장 ID
  gym_id: string | null; // 도장 ID
  audit_result_id_list?: string[]; // 심사 결과 ID 목록
  search_dan?: string | null; // 단 검색값 (문자열 "0" 포함)
  search_poom?: string | null; // 품 검색값
  search_geub?: string | null; // 급 검색값
  search_result_ymd_start?: string | null; // 검색 시작일자 (YYYY-MM-DD)
  search_result_ymd_end?: string | null; // 검색 종료일자 (YYYY-MM-DD)
  search_nm?: string | null; // 수련생 이름 검색어
}
export const defaultPostV1StudentResultSelectSaveApiForm: PostV1StudentResultSelectSaveApiForm = {
  g_master_id: null,
  gym_id: null,
};

export interface PostV1StudentResultSelectSaveFormInfoItem {
  AUDIT_RESULT_ITEM_SEQ: number; // 심사 결과 항목 SEQ
  RESULT_ITEM: string; // 항목명 (예: 품세, 겨루기 등)
  RESULT_ITEM_CN: string; // 항목 설명
  RESULT_ITEM_STEP: string; // 평가 단계 (예: "A,B,C,D,F")
  RESULT_ITEM_SC: string; // 평가 결과 (예: "A")
}
export interface PostV1StudentResultSelectSaveFormInfoPostFileList {
  FILE_SEQ: number;
  FILE_ID: string;
  FILE_TYPE: string;
  FILE_NAME: string;
  FILE_DESCRIPTION: string;
}
export interface PostV1StudentResultSelectSaveFormInfo {
  RESULT_GEUB: number; // 결과 급
  GYM_USER_NAME: string; // 수련생 이름
  AUDIT_RESULT_ID: string; // 심사 결과 ID
  RESULT_DAN: number; // 결과 단
  GYM_USER_IMG: string | null; // 수련생 이미지
  RESULT_YMD: string; // 결과 일자 (YYYY-MM-DD)
  GYM_USER_BRTH_YMD: string; // 생년월일
  GYM_ID: string; // 도장 ID
  GYM_USER_GEUB: number; // 수련생의 현재 급
  RESULT_POOM: number; // 결과 품
  GYM_USER_SEQ: number; // 수련생 SEQ
  RESULT_GBN: string; // 결과 구분 (예: "Y")
  GYM_USER_POOM: number; // 수련생의 현재 품
  GYM_USER_DAN: number; // 수련생의 현재 단
  ITEM_LIST: PostV1StudentResultSelectSaveFormInfoItem[]; // 항목 리스트
  G_MASTER_ID: string; // 관장 ID
  STUDENT_ID: string; // 수련생 ID
  BDG_NM: string; // 배지 이름
  BDG_IMG: string; // 배지 ID
  CRITERIA_NARRATIVE: string; // 기준 설명
  DESCRIPTION: string; // 수련 내용
  RESULT_GYM_MASTER_NAME: string; // 지도자명
  RESULT_GYM_MASTER_DAN: string; // 지도자 단
  RESULT_GYM_MASTER_DAN_NO: string; // 지도자 단 번호
  RESULT_GYM_NAME: string; // 발생 도장
  PDF_FILE: string | null;
  PDF_ID: string | null;
  FILE_LIST: PostV1StudentResultSelectSaveFormInfoPostFileList[];
  GYM_USER_MBL: string; // 휴대폰 번호
}
export interface PostV1StudentResultSelectSaveForm {
  /** 수련생 심사 결과 리스트 [응답] */
  info: PostV1StudentResultSelectSaveFormInfo[];
}
