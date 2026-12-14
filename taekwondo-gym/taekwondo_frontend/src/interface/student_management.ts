import dayjs from 'dayjs';

export interface PostV1StudentAttDeleteApiForm {
  student_id: string;
  gym_user_seq: number | null;
  gym_id: string;
  g_master_id: string;
  att_day_ym: string;
  att_day_d: string;
}
export const defaultPostV1StudentAttDeleteApiForm: PostV1StudentAttDeleteApiForm =
  {
    student_id: '',
    gym_user_seq: null,
    gym_id: '',
    g_master_id: '',
    att_day_ym: '',
    att_day_d: '',
  };

export interface PostV1StudentAttDetailInfoApiForm {
  student_id: string;
  gym_user_seq: number | null;
  gym_id: string;
  g_master_id: string;
}
export const defaultPostV1StudentAttDetailInfoApiForm: PostV1StudentAttDetailInfoApiForm =
  {
    student_id: '',
    gym_user_seq: null,
    gym_id: '',
    g_master_id: '',
  };
export interface YmItem {
  D_MONTH: number;
  D_YEAR: number;
  D_COUNT: number;
}

export interface GymInfo {
  GYM_MIN_ATT_DAYS: number;
  GYM_USER_NAME: string;
  ATTENDANCE_DATE: number;
  CURRENT_MONTH_ATTENDANCE: number;
  GYM_ID: string;
  GYM_USER_GEUB: number;
  DAYS_DIFFERENCE: number;
  ATT_COUNT: number;
  GYM_USER_SEQ: number;
  GYM_USER_POOM: number;
  GYM_USER_DAN: number;
  USER_LEVEL: string;
  G_MASTER_ID: string;
}
export interface PostV1StudentAttDetailInfoForm {
  ym_list: YmItem[];
  info: GymInfo;
}

export interface PostV1StudentAttInsertApiForm {
  student_id: string;
  gym_user_seq: number | null;
  gym_id: string;
  g_master_id: string;
  att_day_ym: string;
  att_day_d: string;
}
export const defaultPostV1StudentAttInsertApiForm: PostV1StudentAttInsertApiForm =
  {
    student_id: '',
    gym_user_seq: null,
    gym_id: '',
    g_master_id: '',
    att_day_ym: '',
    att_day_d: '',
  };

export interface PostV1StudentAttSelectApiForm {
  student_id: string;
  gym_user_seq: number | null;
  gym_id: string;
  g_master_id: string;
  search_y: string | null;
  search_m: string | null;
}
export const defaultPostV1StudentAttSelectApiForm: PostV1StudentAttSelectApiForm =
  {
    student_id: '',
    gym_user_seq: null,
    gym_id: '',
    g_master_id: '',
    search_y: dayjs().startOf('year').format('YYYY'),
    search_m: dayjs().format('MM'),
  };
export interface AttendanceInfoItem {
  att_seq: number;
  student_id: string;
  gym_user_seq: number;
  gym_id: string;
  g_master_id: string;
  att_gbn: string; // 예: "A" (출석 구분, enum 처리 가능)
  att_day: string; // 예: "2025-01-01" (ISO 날짜 문자열)
}
export interface PostV1StudentAttSelectForm {
  info: AttendanceInfoItem[];
}

export interface PostV1StudentCreateApiForm {
  gym_id: string; // 도장 ID
  g_master_id: string; // 관장 ID
  gym_user_name: string; // 수련생 명
  gym_user_brth_ymd: string; // 생년월일 (YYYY-MM-DD)
  gym_user_ntn_cd: string; // 국적
  gym_user_poom: string | null; // 품 (0~4) - 선택값
  gym_user_dan: string | null; // 단 (0~9) - 선택값
  gym_user_geub: string | null; // 급 (1~9) - 선택값
  gym_user_mbl: string; // 전화번호 (예: 010-1234-5678)
  gym_user_eml: string; // 이메일
  gym_user_entry_ymd: string; // 입관일 (YYYY-MM-DD)
  gym_user_pmt_d: string; // 결제일
  gym_user_memo: string; // 메모
  gym_user_srvc_stts : string;
  gym_biz_reg_img_file?: File;
}
export const defaultPostV1StudentCreateApiForm: PostV1StudentCreateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_user_name: '',
  gym_user_brth_ymd: '', // 예: '2000-01-01'
  gym_user_ntn_cd: 'KR', // 예: 'KOR'
  gym_user_poom: null, // 선택사항
  gym_user_dan: null, // 선택사항
  gym_user_geub: null, // 선택사항
  gym_user_mbl: '', // 예: '010-1234-5678'
  gym_user_eml: '', // 예: 'test@example.com'
  gym_user_entry_ymd: dayjs().format('YYYY-MM-DD'),
  gym_user_pmt_d: '1',
  gym_user_memo: '',
  gym_user_srvc_stts: 'A', // 기본값으로 'A' 상태 설정
  gym_biz_reg_img_file: undefined,
};

export interface PostV1StudentCreateExcelApiForm {
  gym_id: string | null;
  g_master_id: string | null;
  gym_student_excel_file: File | null;
}

export interface PostV1StudentSelectApiForm {
  g_master_id: string | null;
  gym_id: string | null;
  gym_user_seq?: string;
}
export const defaultPostV1StudentSelectApiForm: PostV1StudentSelectApiForm = {
  g_master_id: null,
  gym_id: null,
  gym_user_seq: undefined,
};
export interface GymUserInfo {
  STUDENT_ID: string;
  GYM_USER_SEQ: number; // 수련생 고유 번호
  GYM_ID: string; // 도장 ID
  USER_ID: string; // 사용자 ID (관장 ID)
  G_MASTER_ID: string; // 관장 ID
  GYM_USER_NAME: string; // 수련생 이름
  GYM_USER_BRTH_YMD: string; // 생년월일 (YYYY-MM-DD)
  GYM_USER_NTN_CD: string; // 국적 코드 (예: KR)
  GYM_USER_POOM: string; // 품 (0~4)
  GYM_USER_DAN: string; // 단 (0~9)
  GYM_USER_GEUB: string; // 급 (1~9)
  GYM_USER_MBL: string; // 전화번호
  GYM_USER_EML: string; // 이메일
  GYM_USER_PMT_D: string; // 결제일
  GYM_USER_ENTRY_YMD: string; // 입관일 (YYYY-MM-DD)
  GYM_USER_INVITE_CODE: string | null; // 초대 코드 (nullable)
  GYM_USER_IMG: string | null; // 이미지 (nullable, base64 또는 경로)
  GYM_USER_SRVC_STTS: string; // 서비스 상태 (예: 'A' = 활성)
  GYM_USER_MEMO: string; // 메모
  REG_DT: string; // 등록일 (예: '2025-04-28 11:02:09')
  REG_ID: string; // 등록자 ID
  CHG_DT: string | null; // 변경일 (nullable)
  CHG_ID: string | null; // 변경자 ID (nullable)
}
export interface PostV1StudentSelectForm {
  info: GymUserInfo[];
}

export interface PostV1StudentUpdateApiForm {
  gym_id: string; // 도장 ID (필수)
  g_master_id: string; // 관장 ID (필수)
  gym_user_seq: number; // 수련생 SEQ (필수)
  gym_user_name: string; // 수련생 명 (필수)
  gym_user_brth_ymd: string; // 생년월일 YYYY-MM-DD (필수)
  gym_user_ntn_cd: string; // 국적 (필수)
  gym_user_poom?: string; // 품 (1~4, 선택)
  gym_user_dan?: string; // 단 (1~9, 선택)
  gym_user_geub?: string; // 급 (1~9, 필수)
  gym_user_mbl: string; // 전화번호 (필수)
  gym_user_eml: string; // 이메일 (필수)
  gym_user_entry_ymd: string; // 입관일 YYYY-MM-DD (필수)
  gym_user_pmt_d: string; // 결제일
  gym_user_memo: string; // 메모
  gym_user_srvc_stts: 'A' | 'B' | 'C' | 'D'; // 상태 코드 (필수)
  gym_biz_reg_img_file?: File | null; // 수련생 이미지 (선택)
}
export const defaultPostV1StudentUpdateApiForm: PostV1StudentUpdateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_user_seq: 0,
  gym_user_name: '',
  gym_user_brth_ymd: '',
  gym_user_ntn_cd: '',
  gym_user_geub: undefined,
  gym_user_mbl: '',
  gym_user_eml: '',
  gym_user_entry_ymd: '',
  gym_user_pmt_d: '',
  gym_user_memo: '',
  gym_user_srvc_stts: 'A', // 기본값으로 'A' 상태 설정
  gym_user_poom: undefined,
  gym_user_dan: undefined,
  gym_biz_reg_img_file: null,
};

export interface PostV1StudentDeleteApiForm {
  gym_id: string | null;
  g_master_id: string | null;
  gym_user_seq: number | null;
}
export const defaultPostV1StudentDeleteApiForm: PostV1StudentDeleteApiForm = {
  gym_id: null,
  g_master_id: null,
  gym_user_seq: null,
};

export interface PostV1StudentUpdateBySendCodeApiForm {
  gym_id: string; // 도장 ID (필수)
  g_master_id: string; // 관장 ID (필수)
  gym_user_seq: number; // 수련생 SEQ (필수)
  gym_user_srvc_stts: 'A' | 'B' | 'C' | 'D'; // 상태 코드 (필수)
}
