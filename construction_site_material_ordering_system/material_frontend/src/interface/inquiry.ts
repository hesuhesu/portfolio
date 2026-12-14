// 문의 목록 조회 [요청]
export interface GetInquiryListApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
}
export const defaultGetInquiryListApiForm: GetInquiryListApiForm = {
  limit: 1000,
  pageNo: 1,
  gubun: '1',
};

// 문의 목록 조회 [응답]
export interface GetInquiryListForm {
  totalCount: number;
  inquiryId: number;
  status: string;
  createdAt: string;
  content: string;
  writerName: string;
  writerPhoneNumber: string;
  writerEmail: string;
}

// 문의 내역 작성하기 [요청]
export interface PostInquiryApiForm {
  content: string;
  writerName: string;
  writerPhoneNumber: string;
  writerEmail: string;
}
export const defaultPostInquiryApiForm: PostInquiryApiForm = {
  content: '',
  writerName: '',
  writerPhoneNumber: '',
  writerEmail: '',
};
