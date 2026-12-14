// 도장 서비스 문의 조회
import {
  DeleteV1GymInquiryListReq,
  GetV1GymInquiryFileViewReq,
  GetV1GymInquiryListReq,
  PostV1GymInquiryCreateReq,
} from '../interface/service_admin_management';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/gym';

// 도장 서비스 문의 조회
export async function getV1GymInquiryListReq(data: GetV1GymInquiryListReq) {
  try {
    return await baseApi.post(`${url}/gym_inquiry_list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 도장 서비스 문의 첨부파일 이미지 조회
export async function getV1GymInquiryFileView(params: GetV1GymInquiryFileViewReq) {
  try {
    return await baseApi.get(`${url}/gym_inquiry_file_view`, {
      params,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 도장 서비스 문의 등록
export async function postV1GymInquiryCreate(data: PostV1GymInquiryCreateReq) {
  const formData = new FormData();
  formData.append('gym_id', data.gym_id);
  formData.append('g_master_id', data.g_master_id);
  formData.append('subject', data.subject);
  formData.append('question', data.question);
  if (data?.inquiry_file) formData.append('inquiry_file', data.inquiry_file);

  try {
    return await baseApi.post(`${url}/gym_inquiry_create`, formData);
  } catch (err: any) {
    return err?.response;
  }
}

// 도장 서비스 문의 삭제
export async function deleteV1GymInquiryList(data: DeleteV1GymInquiryListReq) {
  try {
    return await baseApi.post(`${url}/gym_inquiry_delete`, data);
  } catch (err: any) {
    return err?.response;
  }
}
