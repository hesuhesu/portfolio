import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetHqInvoiceApiForm,
  PostHqInvoiceApiForm,
  PostHqInvoiceHqInvoiceIdApiForm,
  PostHqInvoiceTaxReIssueHqInvoiceIdApiForm,
} from '../../page/hq_invoice/main/interface';

const url = 'api/hqInvoice';

export async function getHqInvoiceApi( // 청구서 관리 검색
  data: GetHqInvoiceApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getHqInvoiceHqInvoiceIdApi( // 청구서 상세
  hqInvoiceId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${hqInvoiceId}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postHqInvoiceApi( // 청구서 신규 등록 및 발행
  data: PostHqInvoiceApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postHqInvoiceHqInvoiceIdApi( // 청구서 수정
  data: PostHqInvoiceHqInvoiceIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${data.hqInvoiceId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 청구서 수정 납부 허용
export async function postHqInvoicePayAvailableFlag(data: {
  hqInvoiceIdList: number[];
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/confirm`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postHqInvoiceTaxReIssueHqInvoiceIdApi( // 세금 계산서 재발행
  data: PostHqInvoiceTaxReIssueHqInvoiceIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/taxReIssue/${data.hqInvoiceId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
