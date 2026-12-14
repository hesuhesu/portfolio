import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  BillListSearchParamType,
  PostHqInvoiceStatementFranchiseIdApiForm,
} from '../../page/bill/interface/search';

const invoiceUrl = 'api/invoice';
const specUrl = 'api/tradestatment';

export async function getBillInvoiceListApi(
  data: BillListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${invoiceUrl}/list`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillInvoiceDetailApi(
  invoiceHeaderId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${invoiceUrl}/${invoiceHeaderId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillInvoiceExcelApi(
  invoiceHeaderId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${invoiceUrl}/${invoiceHeaderId}`,
      {},
      {
        responseType: 'blob',
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillSpecListApi(
  data: BillListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${specUrl}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillSpecRealDetailApi(
  tradeStatementId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${specUrl}/${tradeStatementId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillSpecDetailApi(
  tradeStatementId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${specUrl}/${tradeStatementId}/preview`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillSpecExcelApi(
  transactionStatementHeaderId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${specUrl}/${transactionStatementHeaderId}/pdf`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getBillSpecExcel2Api(
  transactionStatementHeaderId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${specUrl}/${transactionStatementHeaderId}/excel`,
      {
        responseType: 'blob',
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

// 거래명세서 세금 발행
export async function postTradeStatmentTradeStatementIdIssueTaxInvoiceApi(
  tradeStatementId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${specUrl}/${tradeStatementId}/IssueTaxInvoice`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postTradeStatmentTradeStatementIdIssueTaxInvoiceCancelApi(
  tradeStatementId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${specUrl}/${tradeStatementId}/IssueTaxInvoiceCancel`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

const url = 'api/hqInvoiceStatement';

// 청구서 조회 검색
export async function getHqInvoiceStatementApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

// 청구서 상세 조회
export async function getHqInvoiceStatementHqInvoiceStatementIdApi(
  hqInvoiceStatementId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${hqInvoiceStatementId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

// 가맹점 월별 청구서 생성
export async function postHqInvoiceStatementFranchiseIdApi(
  data: PostHqInvoiceStatementFranchiseIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${data?.franchiseId}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

// 전체 가맹점 월별 청구서 생성
export async function postHqInvoiceStatementAllFranchiseApi({
  statementMonth,
  remark,
}: {
  statementMonth: string;
  remark: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/allFranchise`, {
      statementMonth: statementMonth,
      remark: remark,
    });
  } catch (err: any) {
    throw err?.response;
  }
}
