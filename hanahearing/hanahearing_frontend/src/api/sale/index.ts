import { VAN_PAYMENT_TIMEOUT_MS } from '../../common/constants/vanPaymentConstants';
import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import axios, { AxiosInstance } from 'axios';
import {
  SaleCancelPaymentType,
  SaleListSearchParamType,
  SaleRefundType,
  SaleRequestPaymentType,
  SaleStatusPriceType,
  SaleType,
} from '../../page/sales/interface';

const url = 'api/sale';

export async function getSaleListApi(
  data: SaleListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

/** 판매 상세 GET. experienceId가 있으면 체험 건을 동일 DTO로 반환(path saleId는 0 등 placeholder 가능) */
export async function getSaleDetailApi(
  saleId: number,
  experienceId?: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${saleId}`, {
      params:
        experienceId != null && experienceId > 0 ? { experienceId } : undefined,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postSaleApi(data: SaleType): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postSaleRequestPaymentApi(
  data: SaleRequestPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/requestPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postSaleRequestPaymentCheckApi(data: {
  approvalNumber: string;
  uniqueTransactionId: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/requestMobilePaymentCheck`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

const vanAxios: AxiosInstance = axios.create();
export async function postSaleRequestToVanApi(
  data: string,
): Promise<DefaultResType> {
  try {
    return await vanAxios.post(`http://127.0.0.1:9088`, data, {
      headers: {
        'content-type': 'application/x-www-form-urlencoded; charset=utf-8',
      },
      timeout: VAN_PAYMENT_TIMEOUT_MS,
    });
  } catch (err: any) {
    // 응답이 있는 경우 (서버 에러)
    if (err?.response) {
      throw err.response;
    }
    // 네트워크 에러 또는 타임아웃
    throw {
      data: {
        message: '단말기 연동 프로그램이 실행 중인지 확인해주세요.',
      },
    };
  }
}

export async function postSaleCancelPaymentApi(
  data: SaleCancelPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/cancelPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postSaleRefundPaymentApi(
  data: SaleRefundType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/refund`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putSaleApi(data: SaleType): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postSaleDeliverApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliver`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteSaleDeliverApi(
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliverCancel`, { saleId });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function printSaleDeliverApi(
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printDeliver`, {
      params: { saleId },
      responseType: 'blob',
    });
  } catch (err: any) {
    if (
      err?.response &&
      err.response.data instanceof Blob &&
      err.response.data.type === 'application/json'
    ) {
      const errorText = await err.response.data.text();
      const errorJson = JSON.parse(errorText);

      const error = new Error(errorJson.message);
      (error as any).data = errorJson;
      throw error;
    }

    // 서버에서 다른 형식의 에러를 줄 경우 대비
    throw err?.response || err;
  }
}

export async function previewSaleDeliverPrintApi(
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewDeliverPrint`, {
      params: { saleId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function printSaleContractApi(
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printContract`, {
      params: { saleId },
      responseType: 'blob',
    });
  } catch (err: any) {
    if (
      err?.response &&
      err.response.data instanceof Blob &&
      err.response.data.type === 'application/json'
    ) {
      const errorText = await err.response.data.text();
      const errorJson = JSON.parse(errorText);

      const error = new Error(errorJson.message);
      (error as any).data = errorJson;
      throw error;
    }

    // 서버에서 다른 형식의 에러를 줄 경우 대비
    throw err?.response || err;
  }
}

export async function previewSaleContractPrintApi(
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewContractPrint`, {
      params: { saleId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

// 판매 목록 조회 엑셀 다운로드
export async function getSaleExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getSaleStatusPriceApi(
  data: SaleListSearchParamType,
): Promise<DefaultResType<SaleStatusPriceType[]>> {
  try {
    return await baseApi.get(`${url}/status/price`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

// 선결제상품 목록 조회
export async function getPresaleListApi(params: {
  franchiseId: number;
  customerName?: string;
  productName?: string;
  excludeSaleDetailIds?: number[];
  page: number;
  size: number;
}): Promise<DefaultResType> {
  try {
    // URLSearchParams를 사용하여 쿼리 스트링 생성
    // 배열은 자동으로 excludeSaleDetailIds=1&excludeSaleDetailIds=2 형태로 변환됨
    const searchParams = new URLSearchParams();

    searchParams.append('franchiseId', String(params.franchiseId));
    searchParams.append('page', String(params.page));
    searchParams.append('size', String(params.size));

    if (params.customerName) {
      searchParams.append('customerName', params.customerName);
    }
    if (params.productName) {
      searchParams.append('productName', params.productName);
    }

    // excludeSaleDetailIds 처리 (배열의 각 요소를 별도의 매개변수로 추가)
    if (params.excludeSaleDetailIds && params.excludeSaleDetailIds.length > 0) {
      params.excludeSaleDetailIds.forEach((id) => {
        searchParams.append('excludeSaleDetailIds', String(id));
      });
    }

    const queryString = searchParams.toString();
    const finalUrl = queryString
      ? `${url}/presale/list?${queryString}`
      : `${url}/presale/list`;

    return await baseApi.get(finalUrl);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putSalePaymentPayDateApi(data: {
  salesPurchaseHistoryId: number;
  modifiedPayDate: string | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/payDate`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
