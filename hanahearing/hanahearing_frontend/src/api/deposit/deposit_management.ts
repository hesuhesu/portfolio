import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetDepositApiForm,
  PostDepositRemarks,
  PostDepositSpendApiForm,
} from '../../page/deposit/interface/deposit';

const url = 'api/deposit';

export async function getDepositDepositIdApi(
  depositId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${depositId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getDepositApi(
  data: GetDepositApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postDepositSpendApi(
  data: PostDepositSpendApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/spend`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postDepositRemarksApi(
  data: PostDepositRemarks[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/remarks`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postDepositBalanceApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/balance?franchiseId=${franchiseId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getDepositExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postDepositRefundApi(data: {
  franchiseId: number;
  transferAmount: string | number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/refund`, data);
  } catch (err: any) {
    return err?.response;
  }
}
