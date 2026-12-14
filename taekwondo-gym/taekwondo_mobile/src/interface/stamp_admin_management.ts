export interface PostV1GymAdmCreateApiForm {
  gym_id: string; // 도장 ID
  g_master_id: string; // 관장 ID
  gym_adm_login_id: string; // 로그인 아이디
  gym_adm_pswd: string; // 비밀번호
  gym_adm_nm: string; // 이름
  gym_adm_brth_ymd?: string; // 생년월일 (yyyy-mm-dd)
  gym_adm_dan?: string; // 단 (4~9)
  gym_adm_dna_no?: string; // 단번호
  gym_adm_mbl: string; // 전화번호
  gym_adm_memo?: string; // 메모
  gym_adm_menu?: string; // 메뉴 접근 권한 (ex: "1,2,5")
  gym_adm_img_file?: File | null; // 관리자 이미지 파일 (JPG, PNG)
}
export const defaultPostV1GymAdmCreateApiForm: PostV1GymAdmCreateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_adm_login_id: '',
  gym_adm_pswd: '', // 정규식 만족
  gym_adm_nm: '',
  gym_adm_brth_ymd: '',
  gym_adm_dan: '',
  gym_adm_dna_no: '',
  gym_adm_mbl: '',
  gym_adm_memo: '',
  gym_adm_menu: '',
  gym_adm_img_file: null,
};

export interface PostV1GymAdmSelectForm {
  gym_adm_id: string;
  gym_id: string | null;
  g_master_id: string | null;
  gym_adm_login_id: string;
  gym_adm_pswd: string | null;
  gym_adm_pswd_cnt: number | null;
  gym_adm_nm: string;
  gym_adm_brth_ymd: string;
  gym_adm_dan: string;
  gym_adm_dna_no: string;
  gym_adm_mbl: string;
  gym_adm_memo: string;
  gym_adm_img: string | null;
  gym_adm_srvc_stts: 'A' | 'I' | string; // A: 활성, I: 비활성 등
  gym_adm_menu: string;
  reg_dt: string; // ISO 형식: yyyy-MM-dd HH:mm:ss
  reg_id: string;
  chg_dt: string | null;
  chg_id: string | null;
}

export interface PostV1GymAdmUpdateApiForm {
  gym_id: string; // 도장 ID
  g_master_id: string; // 관장 ID
  gym_adm_login_id: string; // 로그인 아이디
  gym_adm_pswd: string; // 비밀번호
  gym_adm_nm: string; // 이름
  gym_adm_brth_ymd?: string; // 생년월일 (yyyy-mm-dd)
  gym_adm_dan?: string; // 단 (4~9)
  gym_adm_dna_no?: string; // 단번호
  gym_adm_mbl: string; // 전화번호
  gym_adm_memo?: string; // 메모
  gym_adm_menu?: string; // 메뉴 접근 권한 (ex: "1,2,5")
  gym_adm_img_file?: File | null; // 관리자 이미지 파일 (JPG, PNG)
}
export const defaultPostV1GymAdmUpdateApiForm: PostV1GymAdmUpdateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_adm_login_id: '',
  gym_adm_pswd: '', // 정규식 만족
  gym_adm_nm: '',
  gym_adm_brth_ymd: '',
  gym_adm_dan: '',
  gym_adm_dna_no: '',
  gym_adm_mbl: '',
  gym_adm_memo: '',
  gym_adm_menu: '',
  gym_adm_img_file: null,
};

export interface PostV1GymCreateApiForm {
  g_master_id: string; // 관장 ID
  gym_name: string; // 도장명
  gym_biz_reg: string; // 사업자등록번호 (000-00-00000 형식)
  gym_tel_no?: string; // 도장 전화번호
  gym_zip_code: string; // 우편번호 (5자리)
  gym_ctpv?: string; // 시군구
  gym_cty?: string; // 시도
  gym_addr?: string; // 주소
  gym_daddr?: string; // 상세주소
  gym_master_name: string; // 대표자명
  gym_master_dan: string; // 대표자 단 (1~9)
  gym_master_dan_no: string; // 대표자 단번호
  gym_info: string; // 도장 소개
  gym_hours_s?: string; // 도장운영시간 시작 (00~24)
  gym_hours_e?: string; // 도장운영시간 종료 (00~24)
  gym_biz_reg_img_file: File | null; // 사업자등록증 이미지 파일
  gym_logo_img_file: File | null; // 도장 로고 이미지 파일
  gym_seal_img_file: File | null; // 도장 직인 이미지 파일
  gym_pdf_bg_file: File | null; // 도장 PDF 배경 이미지 파일
}
export const defaultPostV1GymCreateApiForm: PostV1GymCreateApiForm = {
  g_master_id: '',
  gym_name: '',
  gym_biz_reg: '',
  gym_tel_no: '',
  gym_zip_code: '',
  gym_ctpv: '',
  gym_cty: '',
  gym_addr: '',
  gym_daddr: '',
  gym_master_name: '',
  gym_master_dan: '4',
  gym_master_dan_no: '',
  gym_info: '',
  gym_hours_s: '09',
  gym_hours_e: '21',
  gym_biz_reg_img_file: null,
  gym_logo_img_file: null,
  gym_seal_img_file: null,
  gym_pdf_bg_file: null,
};

export interface GetV1GymGymInfoImageViewApiForm {
  gym_id: string | null;
  g_master_id: string | null;
  gym_img_gbn: string;
}
export const defaultGetV1GymGymInfoImageViewApiForm: GetV1GymGymInfoImageViewApiForm =
  {
    gym_id: null,
    g_master_id: null,
    gym_img_gbn: 'A', // A = 로고, B = 직인
  };

export interface PostV1GymPdfTemplateForm {
  fileName: string;
  metadata: string;
  fileContent: string;
  fileType: string;
}

export interface PostV1GymSelectForm {
  gym_id: string;
  g_master_id: string | null;
  gym_name: string;
  gym_biz_reg: string;
  gym_tel_no: string;
  gym_zip_code: string;
  gym_ctpv: string;
  gym_cty: string;
  gym_addr: string;
  gym_daddr: string;
  gym_master_dan: string;
  gym_master_dan_no: string;
  gym_info: string;
  gym_hours_s: string; // 예: "09"
  gym_hours_e: string; // 예: "20"
  gym_biz_reg_img: string; // 파일명 또는 URL
  gym_logo_img: string;
  gym_seal_img: string;
  gym_srvc_stts: 'A' | 'I' | string; // 'A' = 활성, 'I' = 비활성
  reg_dt: string; // 예: "2025-04-21 16:03:39"
  reg_id: string;
  chg_dt: string | null;
  chg_id: string | null;
}

export interface PostV1GymUpdateApiForm {
  gym_id: string;
  g_master_id: string;
  gym_name: string;
  gym_biz_reg: string;
  gym_tel_no: string;
  gym_zip_code: string;
  gym_ctpv: string;
  gym_cty: string;
  gym_addr: string;
  gym_daddr: string;
  gym_master_name: string;
  gym_master_dan: string;
  gym_master_dan_no: string;
  gym_info: string;
  gym_hours_s: string;
  gym_hours_e: string;
  gym_biz_reg_img_file: File | null;
  gym_logo_img_file: File | null;
  gym_seal_img_file: File | null;
  gym_pdf_bg_file: File | null;
}
export const defaultPostV1GymUpdateApiForm: PostV1GymUpdateApiForm = {
  gym_id: '',
  g_master_id: '',
  gym_name: '',
  gym_biz_reg: '',
  gym_tel_no: '',
  gym_zip_code: '',
  gym_ctpv: '',
  gym_cty: '',
  gym_addr: '',
  gym_daddr: '',
  gym_master_name: '',
  gym_master_dan: '',
  gym_master_dan_no: '',
  gym_info: '',
  gym_hours_s: '',
  gym_hours_e: '',
  gym_biz_reg_img_file: null,
  gym_logo_img_file: null,
  gym_seal_img_file: null,
  gym_pdf_bg_file: null,
};
