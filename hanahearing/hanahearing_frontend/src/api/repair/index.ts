import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  RepairCancelPaymentType,
  RepairRefundType,
  RepairRequestPaymentType,
  RepairType,
} from '../../page/repair/interface';

const url = 'api/repair';

export async function insertRepairApi(
  data: RepairType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function updateRepairApi(
  data: RepairType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRepairRequestPaymentApi(
  data: RepairRequestPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/requestPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRepairCancelPaymentApi(
  data: RepairCancelPaymentType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/cancelPayment`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRepairDeliverApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliver`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRepairReceiptApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/receipt`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteRepairDeliverApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/deliverCancel`, { repairId });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteRepairReceiptApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/receiptCancel`, { repairId });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRepairRefundPaymentApi(
  data: RepairRefundType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/refund`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getRepairPreviewReceiptApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewReceipt`, {
      params: { repairId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}
export async function getRepairPreviewDeliverApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/previewDeliver`, {
      params: { repairId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getRepairPrintReceiptApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printReceipt`, {
      params: { repairId },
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
export async function getRepairPrintDeliverApi(
  repairId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/printDeliver`, {
      params: { repairId },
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

export async function getRepairExcelDownloadApi(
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
