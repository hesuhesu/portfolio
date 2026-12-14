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
  prom_sch_ymd: string; // 승급일 (yyyy-mm-dd)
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
  prom_sch_ymd: '',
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
export const defaultGetV1GymGymInfoImageViewApiForm: GetV1GymGymInfoImageViewApiForm = {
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
  prom_sch_ymd: string; // 승급일 (yyyy-mm-dd)
  gym_biz_reg_img_file: File | null;
  gym_logo_img_file: File | null;
  gym_seal_img_file: File | null;
  gym_pdf_bg_file: File | null;
  gym_first_dan_date: string; // 최초 승급일 (yyyy-mm-dd)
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
  prom_sch_ymd: '',
  gym_biz_reg_img_file: null,
  gym_logo_img_file: null,
  gym_seal_img_file: null,
  gym_pdf_bg_file: null,
  gym_first_dan_date: '',
};

// 공지사항 리스트 조회 결과
export interface GetV1GymNoticeResForm {
  seq: number;
  gym_id: string;
  g_master_id: string;
  top_yn: 'Y' | 'N';
  display_yn: 'Y' | 'N';
  display_start_ymd: string;
  display_end_ymd: string | null;
  title: string;
  cn: string;
  file: File | null;
  file_nm: string | null;
  reg_dt: string;
  reg_id: string;
  chg_dt: string | null;
  chg_id: string | null;
}

// 공지사항 등록 요청
export interface PostV1GymNoticeApiForm {
  gym_id: string;
  g_master_id: string;
  top_yn: string;
  display_yn: string;
  display_start_ymd: string | null;
  display_end_ymd: string | null;
  title: string;
  cn: string;
  file: File | null;
}

// 공지사항 이미지 조회
export interface GetV1GymNoticeImageApiForm {
  seq: number;
  gym_id: string;
}

// 공지사항 삭제 요청
export interface DeleteV1GymNoticeApiForm {
  seq: number;
  gym_id: string;
  g_master_id: string;
}

// 공지사항 수정 요청
export interface PatchV1GymNoticeApiForm {
  seq: number;
  gym_id: string;
  g_master_id: string;
  top_yn: string | null;
  display_yn: string | null;
  display_start_ymd: string | null;
  display_end_ymd: string | null;
  title: string | null;
  cn: string | null;
  file: File | null;
  file_nm: string | null;
}

// 수련생 문의사항 조회 요청
export interface GetV1StudentInquiryApiForm {
  gym_id: string;
  g_master_id: string;
}

// 수련생 문의사항 데이터
export interface GetV1StudentInquiryResForm {
  seq: number;
  g_master_id: string;
  gym_id: string;
  gym_user_seq: number;
  file: File | null;
  file_nm: string | null;
  reg_dt: string;
  answer: string;
  title: string;
  cn: string;
}

// 수련생 문의사항 - 수련생 정보 데이터
export interface StudentInquiryAuthorForm {
  GYM_USER_NAME: string;
  GYM_USER_MBL: string;
  GYM_USER_BRTH_YMD: string;
}

// 수련생 문의사항 이미지 조회 요청
export interface GetV1StudentInquiryImageApiForm {
  seq: number;
  gym_id: string;
}

// 수련생 문의사항 삭제 요청
export interface DeleteV1StudentInquiryApiForm {
  seq: number;
  gym_id: string;
  g_master_id: string;
}

// 수련생 문의사항 답변 등록 요청
export interface PostV1StudentInquiryAnswerApiForm {
  seq: number;
  gym_id: string;
  g_master_id: string;
  answer: string;
}
