import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetInventoryExcelDownloadApiForm,
  InventorySearchParamType,
  InventoryStatusParamType,
} from '../../page/product/management/interface/inventory';
import { SaleInventorySearchParamType } from '../../page/sales/interface';

const url = 'api/inventory';

export async function getInventoryApi(
  data: InventorySearchParamType | SaleInventorySearchParamType,
): Promise<DefaultResType> {
  try {
    // sortBy/sortDir는 명시적으로만 전달 (null이 "null" 문자열로 나가지 않게)
    const { sortBy, sortDir, ...rest } = data as InventorySearchParamType;
    return await baseApi.get(`${url}`, {
      params: {
        ...rest,
        ...(sortBy && sortDir ? { sortBy, sortDir } : {}),
      },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getInventoryHistoryApi(
  data: InventoryStatusParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data.inventoryId}/history`, {
      params: {
        page: data.page,
        size: data.size,
        ...(data.sortBy && data.sortDir
          ? { sortBy: data.sortBy, sortDir: data.sortDir }
          : {}),
      },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getInventoryExcelDownloadApi(
  data: GetInventoryExcelDownloadApiForm,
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

export async function postInventoryStatusApi(
  data: InventoryStatusParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/status`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

/** 재고 이동 — 선택 재고를 목적 센터로 복사 이동 */
export async function postInventoryTransferApi(data: {
  inventoryIds: number[];
  toFranchiseId: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/transfer`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

// 기타품목 조회
export async function getEtcApi(etcType: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/etc`, { params: { etcType } });
  } catch (err: any) {
    return err?.response;
  }
}
