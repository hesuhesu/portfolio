import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { GetPostpaidFranchiseIdApiForm } from '../../page/deposit/interface/post_deposit';

const url = 'api/postpaid';

export async function getPostpaidFranchiseIdApi( // 후입금 검색
  data: GetPostpaidFranchiseIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data.franchiseId}`, {
      params: { ...data, limit: data.size },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getPostpaidPostpaidHqInvoiceIdApi( // 후입금 상세
  hqInvoiceId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/postpaid/${hqInvoiceId}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getPostpaidAmountFranchiseIdApi( // 가맹점 별 미수금 조회
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/amount/${franchiseId}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postPostpaidPayOffPostpaidApi( // 후입금 납부
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/payOffPostPaid`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getPostpaidFranchiseIdExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.franchiseId}/excel-download`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}
