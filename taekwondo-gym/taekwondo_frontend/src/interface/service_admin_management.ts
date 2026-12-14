// 도장 서비스 문의 조회 요청
export interface GetV1GymInquiryListReq {
  gym_id: string;
  g_master_id: string;
}

interface InquiryFile {
  INQFR_SEQ: number;
  INQ_SEQ: number;
  FILE: string;
  FILE_NM: string;
}

export interface GetV1GymInquiryListRes {
  REG_DT: string; // ISO 날짜 문자열
  ANSWER: string | null;
  FILE_LIST: InquiryFile[] | null;
  ANS_DT: string | null;
  SUBJECT: string;
  ANS_ID: string | null;
  GYM_ID: string;
  REG_ID: string;
  INQ_SEQ: number;
  QUESTION: string;
  G_MASTER_ID: string;
}

// 도장 서비스 문의 첨부파일 이미지 조회 요청
export interface GetV1GymInquiryFileViewReq {
  inqfr_seq: number;
  gym_id: string;
}

// 도장 서비스 문의 등록 요청
export interface PostV1GymInquiryCreateReq {
  gym_id: string;
  g_master_id: string;
  subject: string;
  question: string;
  inquiry_file: File | null;
}

// 도장 서비스 문의 삭제 요청
export interface DeleteV1GymInquiryListReq {
  gym_id: string;
  g_master_id: string;
  inq_seq: number;
}
