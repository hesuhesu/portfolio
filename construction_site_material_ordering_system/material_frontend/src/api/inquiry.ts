import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PostInquiryApiForm } from '../interface/inquiry';

const url = '/api/inquiry';

/**
 * 문서 삭제 처리
 * DELETE /api/inquiry/delete
 */
export async function deleteInquiryApi(
  inquiryId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/delete`, {
      data: { inquiryId: inquiryId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 문의 목록 조회
 * GET /api/inquiry/list
 */
export async function getInquiryListApi({
  limit,
  pageNo,
  gubun,
}: {
  limit: number;
  pageNo: number;
  gubun: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/list`, {
      params: { limit: limit, pageNo: pageNo, gubun: gubun },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 문서 내역 작성하기
 * POST /api/inquiry
 */
export async function postInquiryApi(
  data: PostInquiryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 문서 확인 완료 처리
 * POST /api/inquiry/complete
 */
export async function postInquiryCompleteApi(
  inquiryId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/complete`, { inquiryId: inquiryId });
  } catch (err: any) {
    return err?.response;
  }
}
