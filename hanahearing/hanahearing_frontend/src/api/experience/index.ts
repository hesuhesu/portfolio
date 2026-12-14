import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  ExperienceCancelPaymentType,
  ExperienceRefundType,
  ExperienceRequestPaymentType,
  ExperienceRequestType,
} from '../../page/experience/interface';

const url = 'api/experience';

export async function postExperienceApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
export async function putExperienceApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
export async function postExperienceRequestPaymentApi(
  data: ExperienceRequestPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/requestPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
export async function postExperienceCancelPaymentApi(
  data: ExperienceCancelPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/cancelPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
export async function postExperienceRefundPaymentApi(
  data: ExperienceRefundType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/refund`, data);
  } catch (err: any) {
    return err?.response;
  }
}
export async function postExperienceRetrieveApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/retrieve`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postExperienceRetrieveCancelApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/retrieveCancel`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
export async function getExperienceApi(
  data: ExperienceRequestType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}
export async function getExperienceIdApi(id: Number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postExperienceDeliverApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliver`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postExperienceDeliverCancelApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliverCancel`, { experienceId });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function previewExperienceContractPrintApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewContractPrint`, {
      params: { experienceId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function printExperienceContractApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printContract`, {
      params: { experienceId },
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
    throw err?.response || err;
  }
}

export async function previewExperienceDeliverPrintApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewDeliverPrint`, {
      params: { experienceId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function printExperienceDeliverApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printDeliver`, {
      params: { experienceId },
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
    throw err?.response || err;
  }
}

export async function previewExperienceAcceptancePrintApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewAcceptancePrint`, {
      params: { experienceId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function printExperienceAcceptanceApi(
  experienceId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printAcceptance`, {
      params: { experienceId },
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
    throw err?.response || err;
  }
}

// 체험 선결제상품 목록 조회
export async function getExperiencePresaleListApi(params: {
  franchiseId: number;
  customerName?: string;
  productName?: string;
  excludeExperienceDetailIds?: number[];
  page: number;
  size: number;
}): Promise<DefaultResType> {
  try {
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
    if (
      params.excludeExperienceDetailIds &&
      params.excludeExperienceDetailIds.length > 0
    ) {
      params.excludeExperienceDetailIds.forEach((id) => {
        searchParams.append('excludeExperienceDetailIds', String(id));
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
