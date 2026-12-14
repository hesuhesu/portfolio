import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { ProductCategoryEditType } from '../../page/product/category/interface';

const url = 'api/product-tree';

export async function getProductCategoryAllApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/all`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductCategoryApi(
  key: 'manufacturer' | 'platform' | 'type' | 'output' | 'battery',
  id: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${key}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

// manufacturer 수정 시 이 API 대신 putProductManufacturerApi 사용
export async function putProductCategoryApi(
  key: 'manufacturer' | 'platform' | 'type' | 'output' | 'battery',
  id: number,
  data: ProductCategoryEditType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${key}/${id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putProductManufacturerApi(
  id: number,
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/manufacturer/${id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteProductCategoryApi(
  key: 'manufacturer' | 'platform' | 'type' | 'output' | 'battery',
  id: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${key}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

// manufacturer 등록 시 이 API 대신 postProductManufacturerApi 사용
export async function postProductCategoryApi(
  key: 'manufacturer' | 'platform' | 'type' | 'output' | 'battery',
  data: ProductCategoryEditType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${key}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postProductManufacturerApi(
  data: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/manufacturer`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getProductCategoryExcelApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}
