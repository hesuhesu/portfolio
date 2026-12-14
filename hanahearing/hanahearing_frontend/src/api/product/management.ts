import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { ProductManagementListSearchParamType } from '../../page/product/management/interface/list';
import { ProductManagementDetailSubInfoSearchParamType } from '../../page/product/management/interface/detail';

const url = 'api/product';

export async function getProductListApi(
  data: ProductManagementListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, {
      params: {
        ...data,
        /** 백엔드가 page·pageNo 동시 지원 시 동일 페이지로 맞춤 (모달·목록 공통) */
        pageNo: data.page,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListCategoryApi(
  manufacturerId: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/category`, { params: { manufacturerId } });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListManufacturerApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/manufacturer`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListPlatformApi(
  manufacturerId: string | null,
  categoryId: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/platform`, {
      params: { manufacturerId, categoryId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListTypeApi(
  manufacturerId: string | null,
  categoryId: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/type`, {
      params: { manufacturerId, categoryId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListOutputApi(
  manufacturerId: string | null,
  categoryId: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/output`, {
      params: { manufacturerId, categoryId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductListBatteryApi(
  manufacturerId: string | null,
  categoryId: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/battery`, {
      params: { manufacturerId, categoryId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putProductListDisable(
  data: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/disable`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductDetailApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data}`);
  } catch (err: any) {
    throw err?.response.data;
  }
}

export async function getProductDetailIncomingListApi(
  data: ProductManagementDetailSubInfoSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/incomingHistory`, { params: data });
  } catch (err: any) {
    throw err?.response.data;
  }
}

export async function getProductDetailSaleListApi(
  data: ProductManagementDetailSubInfoSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/saleHistory`, { params: data });
  } catch (err: any) {
    throw err?.response.data;
  }
}

export async function putProductDetailDisableApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data}/disable`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postProductDetailApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putProductDetailApi({
  data,
  productId,
}: {
  data: FormData;
  productId: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${productId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductExcelApi(
  data: ProductManagementListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel/download/hq`, {
      responseType: 'blob',
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}
