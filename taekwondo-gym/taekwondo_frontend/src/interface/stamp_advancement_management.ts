export interface PostV1PromItemCreateApiForm {
  /** 승급 심사 항목 등록 [요청] */
  system_seq: number | null;
  gym_id: string | null;
  g_master_id: string | null;
  audit_item: string;
  audit_cn: string;
}
export const defaultPostV1PromItemCreateApiForm: PostV1PromItemCreateApiForm = {
  system_seq: null,
  gym_id: null,
  g_master_id: null,
  audit_item: '',
  audit_cn: '',
};

export interface PostV1PromItemDeleteApiForm {
  /** 승급 심사 항목 삭제 [요청] */
  audit_item_seq: number | null;
  system_seq: number | null;
  gym_id: string | null;
  g_master_id: string | null;
}
export const defaultPostV1PromItemDeleteApiForm: PostV1PromItemDeleteApiForm = {
  audit_item_seq: null,
  system_seq: null,
  gym_id: null,
  g_master_id: null,
};

export interface PostV1PromItemListFormItem {
  SYSTEM_SEQ: number;
  DAN: number;
  POOM: number;
  GEUB: number;
  GYM_ID: string;
  ITEM_LIST: string;
  G_MASTER_ID: string;
}
export interface PostV1PromItemListForm {
  /** 승급 심사 항목 조회 [결과] */
  item_list: PostV1PromItemListFormItem[];
}

export interface PostV1PromItemUpdateApiForm {
  /** 승급 심사 항목 수정 [요청] */
  audit_item_seq: number | null; // 항목 일련번호
  system_seq: number | null; // 시스템 일련번호
  gym_id: string | null;
  g_master_id: string | null;
  audit_item: string; // 항목명
  audit_cn: string; // 항목 내용
}
export const defaultPostV1PromItemUpdateApiForm: PostV1PromItemUpdateApiForm = {
  audit_item_seq: null,
  system_seq: null,
  gym_id: null,
  g_master_id: null,
  audit_item: '',
  audit_cn: '',
};

export interface PostV1PromItemWholeUpdateApiFormItem {
  audit_item: string; // 항목
  audit_cn: string; // 내용
}
export interface PostV1PromItemWholeUpdateApiForm {
  /** 심사 항목 일괄 수정(선택 항목에 대하여) [요청] */
  gym_id: string | null; // 도장 ID
  g_master_id: string | null; // 관장 ID
  system_seq_list: number[]; // system_seq 리스트
  audit_items: PostV1PromItemWholeUpdateApiFormItem[];
}
export const defaultPostV1PromItemWholeUpdateApiForm: PostV1PromItemWholeUpdateApiForm = {
  gym_id: null,
  g_master_id: null,
  system_seq_list: [],
  audit_items: [],
};

export interface PostV1PromItemWholeViewFormItem {
  AUDIT_CN: string;
  AUDIT_ITEM: string;
}
export interface PostV1PromItemWholeViewForm {
  /** 심사 항목 일과 수정을 위한 정보 조회 [응답] */
  item_list: PostV1PromItemWholeViewFormItem[];
}

export interface PostV1PromSchCreateApiForm {
  /** 승급 일정 등록 삭제 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  prom_sch_ymd_list: string[];
}
export const defaultPostV1PromSchCreateApiForm: PostV1PromSchCreateApiForm = {
  gym_id: null,
  g_master_id: null,
  prom_sch_ymd_list: [],
};

export interface PostV1PromSchListFormItem {
  PROM_SCH_YM: string;
  PROM_SCH_YMD: string;
  GYM_ID: string;
  G_MASTER_ID: string;
}
export interface PostV1PromSchListForm {
  /** 승급 일정 조회 [응답] */
  sch_list: PostV1PromSchListFormItem[];
}

export interface PostV1PromSchMinAttDaysApiForm {
  /** 승급 대상 최소 출석일 설정 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  gym_min_att_days: number;
}
export const defaultPostV1PromSchMinAttDaysApiForm: PostV1PromSchMinAttDaysApiForm = {
  gym_id: null,
  g_master_id: null,
  gym_min_att_days: 20,
};

export interface PostV1PromStepUpdateApiForm {
  /** 심사 항목 점수 기준 수정 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  audit_step: string;
}
export const defaultPostV1PromStepUpdateApiForm: PostV1PromStepUpdateApiForm = {
  gym_id: null,
  g_master_id: null,
  audit_step: '',
};

export interface PostV1PromSystemCreateApiForm {
  /** 도장 승급 체계 등록 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  dan: number;
  poom: number;
  geub: number;
  bdg_img_file: undefined | null | Blob | File; // 배지 이미지 파일 (SVG, 최대 5MB)
  bdg_color_gbn: number; // 1, 2, 3
  bdg_color_one: string;
  bdg_color_two: string | null;
  bdg_color_three: string | null;
}
export const defaultPostV1PromSystemCreateApiForm: PostV1PromSystemCreateApiForm = {
  gym_id: null,
  g_master_id: null,
  dan: 0,
  poom: 0,
  geub: 9,
  bdg_img_file: null,
  bdg_color_gbn: 1,
  bdg_color_one: '#ffffff',
  bdg_color_two: '',
  bdg_color_three: '',
};

export interface PostV1PromSystemDeleteApiForm {
  /** 도장 승급 체계 삭제 [요청] */
  bdg_seq: number | null;
  system_seq: number | null;
  gym_id: string;
  g_master_id: string;
}
export const defaultPostV1PromSystemDeleteApiForm: PostV1PromSystemDeleteApiForm = {
  bdg_seq: null,
  system_seq: null,
  gym_id: '',
  g_master_id: '',
};

export interface PostV1PromSystemListApiForm {
  /** 도장 승급 체계 조회 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  search_dan_yn: 'Y' | 'N';
  search_poom_yn: 'Y' | 'N';
  search_geub_yn: 'Y' | 'N';
}
export const defaultdefaultPostV1PromSystemListApiForm: PostV1PromSystemListApiForm = {
  gym_id: null,
  g_master_id: null,
  search_dan_yn: 'N',
  search_poom_yn: 'N',
  search_geub_yn: 'Y',
};
export interface PostV1PromSystemListFormItem {
  /** 도장 승급 체계 조회 [응답] */
  SYSTEM_SEQ: number; // 시스템 일련번호
  DAN: number;
  POOM: number;
  GEUB: number;
  BDG_SEQ: number; // 배지 일련번호
  BDG_IMG: string; // 배지 이미지 파일명 (예: base009.svg)
  BDG_NM: string; // 배지 이름 (예: "9급 전자수련증")
  GYM_ID: string;
  G_MASTER_ID: string;
  BDG_COLOR_GBN: number;
  BDG_COLOR_ONE: string;
  BDG_COLOR_TWO: string | null;
  BDG_COLOR_THREE: string | null;
}
export interface PostV1PromSystemListForm {
  bdg_tmp_list: PostV1PromSystemListFormItem[];
}

export interface PostV1PromSystemUpdateApiForm {
  /** 도장 승급 체계 수정 [요청] */
  bdg_seq: number | null; // 배지 일련번호
  system_seq: number | null; // 시스템 일련번호
  gym_id: string | null;
  g_master_id: string | null;
  dan: number;
  poom: number;
  geub: number;
  bdg_img_file?: undefined | null | Blob | File; // 배지 이미지 파일 (선택적, SVG, 최대 5MB)
  bdg_color_gbn: number; // 1, 2, 3
  bdg_color_one: string;
  bdg_color_two: string | null;
  bdg_color_three: string | null;
}
export const defaultPostV1PromSystemUpdateApiForm: PostV1PromSystemUpdateApiForm = {
  bdg_seq: null,
  system_seq: null,
  gym_id: '',
  g_master_id: '',
  dan: 0,
  poom: 0,
  geub: 9,
  bdg_img_file: null,
  bdg_color_gbn: 1,
  bdg_color_one: '#ffffff',
  bdg_color_two: '',
  bdg_color_three: '',
};

export interface PostV1PromTargetStudentListApiForm {
  /** 수련생 심사 대상 조회 [요청] */
  gym_id: string | null; // 도장 ID
  g_master_id: string | null; // 관장 ID
  search_dan?: string; // 검색 단 (문자열 형태로 전달됨, 예: "0")
  search_poom?: string; // 검색 품
  search_geub?: string; // 검색 급
  search_nm: string; // 검색 이름 (예: 수련증 이름 일부)
}
export const defaultPostV1PromTargetStudentListApiForm: PostV1PromTargetStudentListApiForm = {
  gym_id: '',
  g_master_id: '',
  search_dan: undefined,
  search_poom: undefined,
  search_geub: undefined,
  search_nm: '',
};

export interface AuditItems {
  SYSTEM_SEQ: number;
  AUDIT_ITEM_SEQ: number;
  AUDIT_ITEM: string;
  AUDIT_CN: string;
  AUDIT_STEP: string;
  AUDIT_SC: string;
}
export interface PostV1PromTargetStudentListFormItem {
  GYM_USER_NTN_CD: string;
  GYM_USER_NAME: string;
  NEXT_DAN: string;
  GYM_USER_IMG: string | null;
  GYM_USER_BRTH_YMD: string;
  GYM_ID: string;
  GYM_USER_GEUB: number;
  GYM_USER_EML: string;
  NEXT_POOM: string;
  ATT_COUNT: number | null;
  GYM_USER_SEQ: number;
  NEXT_GEUB: string;
  GYM_USER_POOM: number;
  GYM_USER_DAN: number;
  GYM_USER_MBL: string;
  ITEM_LIST: string; // JSON 문자열로 오는 경우
  G_MASTER_ID: string;
  STUDENT_ID: string;
  GYM_USER_ENTRY_YMD: string;
}
export interface PostV1PromTargetStudentListFormItemNew {
  GYM_USER_NTN_CD: string;
  GYM_USER_NAME: string;
  NEXT_DAN: string;
  GYM_USER_IMG: string | null;
  GYM_USER_BRTH_YMD: string;
  GYM_ID: string;
  GYM_USER_GEUB: number;
  GYM_USER_EML: string;
  NEXT_POOM: string;
  ATT_COUNT: number | null;
  GYM_USER_SEQ: number;
  NEXT_GEUB: string;
  GYM_USER_POOM: number;
  GYM_USER_DAN: number;
  GYM_USER_MBL: string;
  ITEM_LIST: AuditItems; // JSON 문자열로 오는 경우
  G_MASTER_ID: string;
  STUDENT_ID: string;
  GYM_USER_ENTRY_YMD: string;
}
export interface PostV1PromTargetStudentListForm {
  /** 수련생 심사 대상 조회 [응답] */
  info: PostV1PromTargetStudentListFormItem[];
}
