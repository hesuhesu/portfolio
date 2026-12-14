import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  TaxDetailSearchParamType,
  TaxSearchSearchParamType,
} from '../../page/tax/interface';

const url = 'api/taxInvoice';

export async function getTaxInvoiceSalesApi( // 매출 세금계산서 조회
  data: TaxSearchSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/readTaxInvoiceSales`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getTaxInvoiceReadTaxInvoicePurchaseApi( // 매입 세금계산서 조회
  data: TaxSearchSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/readTaxInvoicePurchase`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getTaxInvoiceItemApi( // 세금계산서 품목 조회
  data: TaxDetailSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/readTaxInvoiceItem`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getTaxInvoiceDetailApi( // 세금계산서 상세 조회
  data: TaxDetailSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/readTaxInvoiceDetail`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postTaxInvoiceRegistAndIssueApi( // 세금계산서 상세 조회
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/registAndIssue`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
