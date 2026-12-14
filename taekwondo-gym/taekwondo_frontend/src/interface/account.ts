export interface PostV1GymAdmCreateApiForm {
    /** 관리자 등록 [요청] */
  gym_id: string; // 도장 ID
  g_master_id: string; // 관장 ID
  gym_adm_login_id: string; // 로그인 아이디 (정규식: ^a-z{5,35}$)
  gym_adm_pswd: string; // 비밀번호 (정규식: ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&\-_=+])[A-Za-z\d!@#$%^&\-_=+]{8,16}$)
  gym_adm_pswd_confirm: string; // 비밀번호 확인 (정규식: ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&\-_=+])[A-Za-z\d!@#$%^&\-_=+]{8,16}$)
  gym_adm_frst_nm : string; // 이름 
  gym_adm_last_nm : string; // 성 
  gym_adm_brth_ymd?: string; // 생년월일 (yyyy-mm-dd)
  gym_adm_dan?: string; // 단 (정규식: ^([4-9])$)
  gym_adm_dna_no?: string; // 단번호
  gym_adm_mbl: string; // 전화번호 (정규식: ^(01[016789])-?([0-9]{3,4})-?([0-9]{4})$)
  gym_adm_memo?: string; // 메모
  gym_adm_menu?: string; // 메뉴 접근 권한
  gym_adm_img_file?: File | null | Blob; // 관리자 이미지 파일 (JPG/PNG, 최대 5MB)
}
export const defaultPostV1GymAdmCreateApiForm: PostV1GymAdmCreateApiForm    = {
  gym_id: '',
  g_master_id: '',
  gym_adm_login_id: '',
  gym_adm_pswd: '',
  gym_adm_pswd_confirm: '', // 비밀번호 확인 필드
  gym_adm_frst_nm: '', // 이름
  gym_adm_last_nm: '', // 성
  gym_adm_brth_ymd: '', // 선택 사항
  gym_adm_dan: '4', // 선택 사항
  gym_adm_dna_no: '', // 선택 사항
  gym_adm_mbl: '',
  gym_adm_memo: '',
  gym_adm_menu: '',
  gym_adm_img_file: null, // File 객체 또는 null
}

export interface GetV1GymAdmPhotoViewApiForm {
  /** 관리자 이미지 조회 [요청] */
  gym_id: string; // 도장 ID
  gym_adm_id: string; // 관리자 ID
  gym_adm_img: string; // 이미지 파일명
}

export interface PostV1GymAdmResetSnsApiForm {
  /** 관리자 ID & PW SNS 전송 [요청] */
  g_master_id: string; // 관장 ID
  gym_id: string; // 도장 ID
  gym_adm_id: string; // 관리자 ID
  sns_se: string; // A : 카카오톡, B : 문자
}

export interface PostV1GymAdmSelectApiForm {
  /** 관리자 리스트 조회 [요청] */
    g_master_id: string;
    gym_id: string;
    gym_adm_id?: string;
}
export interface PostV1GymAdmSelectFormItem {
  GYM_ADM_ID: string;               // 관리자 고유 ID
  GYM_ID: string;                   // 도장 ID
  G_MASTER_ID: string;             // 관장 ID
  GYM_ADM_LOGIN_ID: string;        // 로그인 ID
  GYM_ADM_FRST_NM: string;              // 이름
  GYM_ADM_LAST_NM: string;             // 성
  GYM_ADM_BRTH_YMD: string;        // 생년월일 (YYYY-MM-DD)
  GYM_ADM_DAN: string;             // 단 (문자열 숫자)
  GYM_ADM_DNA_NO: string;          // 단 번호
  GYM_ADM_MBL: string;             // 전화번호
  GYM_ADM_MEMO: string | null;     // 메모
  GYM_ADM_MENU: string;            // 메뉴 접근 권한 (CSV 형태: "1,2,5")
  GYM_ADM_IMG: string | null;      // 이미지 파일명 또는 URL
  GYM_ADM_SRVC_STTS: 'A' | 'I';     // 서비스 상태 (예: A = 활성, I = 비활성)
  REG_DT: string;                  // 등록일시 (ISO8601 또는 날짜 문자열)
  REG_ID: string;                  // 등록자 ID
  CHG_DT: string | null;           // 수정일시
  CHG_ID: string | null;           // 수정자 ID
}
export interface PostV1GymAdmSelectForm {
  /** 관리자 리스트 조회 [응답] */
  info: PostV1GymAdmSelectFormItem[]
}

export interface PostV1GymAdmUpdateApiForm {
    /** 관리자 정보 수정 [요청] */
    gym_id: string; // 도장 ID
  g_master_id: string; // 관장 ID
  gym_adm_id : string; // 로그인 아이디 (정규식: ^a-z{5,35}$)
  gym_adm_pswd: string; // 비밀번호 (정규식: ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&\-_=+])[A-Za-z\d!@#$%^&\-_=+]{8,16}$)
  gym_adm_pswd_confirm: string; // 비밀번호 확인 (정규식: ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&\-_=+])[A-Za-z\d!@#$%^&\-_=+]{8,16}$)
  gym_adm_frst_nm: string; // 이름
  gym_adm_last_nm: string; // 성
  gym_adm_brth_ymd?: string; // 생년월일 (yyyy-mm-dd)
  gym_adm_dan?: string; // 단 (정규식: ^([4-9])$)
  gym_adm_dna_no?: string; // 단번호
  gym_adm_mbl: string; // 전화번호 (정규식: ^(01[016789])-?([0-9]{3,4})-?([0-9]{4})$)
  gym_adm_memo?: string; // 메모
  gym_adm_menu?: string; // 메뉴 접근 권한
  gym_adm_img_file?: File | null; // 관리자 이미지 파일 (JPG/PNG, 최대 5MB)
}
export const defaultPostV1GymAdmUpdateApiForm: PostV1GymAdmUpdateApiForm    = {
  gym_id: '',
  g_master_id: '',
  gym_adm_id: '',
  gym_adm_pswd: '',
  gym_adm_pswd_confirm: '',
  gym_adm_frst_nm: '', // 이름
  gym_adm_last_nm: '', // 성
  gym_adm_brth_ymd: '', // 선택 사항
  gym_adm_dan: '4', // 선택 사항
  gym_adm_dna_no: '', // 선택 사항
  gym_adm_mbl: '',
  gym_adm_memo: '',
  gym_adm_menu: '',
  gym_adm_img_file: null, // File 객체 또는 null
}

export interface PostV1MyAdmSelectApiForm {
  /** 관리자 자기 정보 조회 [요청] */
  g_master_id: string;
  gym_id: string;
  gym_adm_id: string;
}
export const defaultPostV1MyAdmSelectApiForm: PostV1MyAdmSelectApiForm = {
  g_master_id: '',
  gym_id: '',
  gym_adm_id: '',
}

export interface PostV1MyAdmSelectFormItem {
  gym_adm_id: string;
  gym_id: string | null;
  g_master_id: string | null;
  gym_adm_login_id: string;
  gym_adm_pswd: string | null;
  gym_adm_pswd_cnt: number | null;
  gym_adm_frst_nm: string;
  gym_adm_last_nm: string;
  gym_adm_brth_ymd: string; // 'YYYY-MM-DD'
  gym_adm_dan: string; // 단 수 (숫자지만 문자열로 표현됨)
  gym_adm_dna_no: string; // 등록 번호 등
  gym_adm_mbl: string; // 휴대폰 번호
  gym_adm_memo: string; // 메모
  gym_adm_img: string | null; // 이미지 경로 혹은 null
  gym_adm_srvc_stts: 'A' | 'I' | string; // 서비스 상태 (예: A=활성, I=비활성)
  gym_adm_menu: string; // 메뉴 ID 콤마 구분 (예: "1,2,5")
  reg_dt: string; // 등록일시 'YYYY-MM-DD HH:mm:ss'
  reg_id: string; // 등록자 ID
  chg_dt: string | null; // 수정일시
  chg_id: string | null; // 수정자 ID
}
export interface PostV1MyAdmSelectForm {
  /** 관리자 자기 정보 조회 [응답] */
  info: PostV1GymAdmSelectFormItem[];
}

export interface PostV1MyAdmUpdateApiForm {
  /** 관리자 자기 정보 수정 [요청] */
  gym_id: string;
  g_master_id: string;
  gym_adm_id: string;
  gym_adm_pswd: string;
  gym_adm_frst_nm: string;
  gym_adm_last_nm: string;
  gym_adm_brth_ymd?: string;
  gym_adm_dan?: string;
  gym_adm_dna_no?: string;
  gym_adm_mbl: string;
  gym_adm_img_file?: File | null;
}
export const defaultPostV1MyAdmUpdateApiForm: PostV1MyAdmUpdateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_adm_id: '',
  gym_adm_pswd: '',
  gym_adm_frst_nm: '',
  gym_adm_last_nm: '',
  gym_adm_brth_ymd: '',
  gym_adm_dan: '',
  gym_adm_dna_no: '',
  gym_adm_mbl: '',
  gym_adm_img_file: null,
}