import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetOrdersFranchiseIdExcelDownloadApiForm,
  GetOrdersFranchiseIdListApiForm,
} from '../../page/order/interface/management';
import {
  PostOrdersFranchiseIdApiForm,
  PostOrdersFranchiseIdOrdersIdPaymentApiForm,
  PostOrdersPgPaymentsCancelPartApiForm,
  PostOrdersPgPaymentsCancelWholeApiForm,
  PostOrdersPgPaymentsInitApiForm,
  PostOrdersProductListFranchiseIdApiForm,
} from '../../page/order/interface/register';
import { PostOrderDepositPaymentApiForm } from '../../page/order/interface/register';

const url = 'api/orders';

// get

export async function getOrdersFranchiseIdOrdersIdPaymentApi(
  franchiseId: number | null,
  ordersId: number | null,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${franchiseId}/${ordersId}/payment`, {});
}

export async function getOrdersFranchiseIdOrdersIdApi(
  franchiseId: number,
  ordersId: number,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${franchiseId}/${ordersId}`, {});
}

export async function getOrdersFranchiseIdOrdersIdOrdersItemIdDocumentApi(
  franchiseId: number | null,
  ordersId: number | null,
  ordersItemId: number | null,
): Promise<DefaultResType> {
  return await baseApi.get(
    `${url}/${franchiseId}/${ordersId}/${ordersItemId}/document`,
    {},
  );
}

export async function getOrdersProductAidTypeProductCategoryIdManufacturerIdApi(
  productCategoryId: number,
  manufacturerId: number,
): Promise<DefaultResType> {
  return await baseApi.get(
    `${url}/product/aid-type/${productCategoryId}/${manufacturerId}`,
    {},
  );
}

export async function getOrdersProductAidPlatformProductCategoryIdManufacturerIdApi(
  productCategoryId: number,
  manufacturerId: number,
): Promise<DefaultResType> {
  return await baseApi.get(
    `${url}/product/aid-platform/${productCategoryId}/${manufacturerId}`,
    {},
  );
}

export async function getOrdersProductAidOutputProductCategoryIdManufacturerIdApi(
  productCategoryId: number,
  manufacturerId: number,
): Promise<DefaultResType> {
  return await baseApi.get(
    `${url}/product/aid-output/${productCategoryId}/${manufacturerId}`,
    {},
  );
}

export async function getOrdersProductAidManufacturerApi(): Promise<DefaultResType> {
  return await baseApi.get(`${url}/product/aid-manufacturer`, {});
}

export async function getOrdersProductAidCategoryApi(): Promise<DefaultResType> {
  return await baseApi.get(`${url}/product/aid-category`, {});
}

// post
export async function postOrdersFranchiseIdApi(
  franchiseId: number | null,
  data: PostOrdersFranchiseIdApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/${franchiseId}`, data);
}

export async function postOrdersFranchiseIdOrdersIdPaymentApi(
  franchiseId: number,
  ordersId: number,
  data: PostOrdersFranchiseIdOrdersIdPaymentApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/${franchiseId}/${ordersId}/payment`, data);
}

export async function getOrdersFranchiseIdListApi(
  data: GetOrdersFranchiseIdListApiForm,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${data?.franchiseId}/list`, {
    params: data,
  });
}

export async function postOrdersFranchiseIdDocumentFilesApi(
  franchiseId: number,
  data: any,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/${franchiseId}/document-files`, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

export async function postOrdersProductListFranchiseIdApi(
  franchiseId: number,
  data: PostOrdersProductListFranchiseIdApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/product/list/${franchiseId}`, data);
}

export async function postOrdersPgPaymentsInitApi(
  data: PostOrdersPgPaymentsInitApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/pg/payments/init`, data);
}

export async function postOrdersPgPaymentsCancelWholeApi(
  data: PostOrdersPgPaymentsCancelWholeApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/pg/payments/cancel/whole`, data);
}

export async function postOrdersPgPaymentsCancelPartApi(
  data: PostOrdersPgPaymentsCancelPartApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/pg/payments/cancel/part`, data);
}

export async function postOrdersPgPaymentsApprovalApi(
  data: PostOrdersProductListFranchiseIdApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/pg/payments/approval`, data);
}

export async function postOrdersIdCheckApi(
  ordersId: number,
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/${ordersId}/check`, {});
}

// delete
export async function deleteOrdersFranchiseIdOrdersIdApi(
  franchiseId: number,
  ordersId: number,
): Promise<DefaultResType> {
  return await baseApi.delete(`${url}/${franchiseId}/${ordersId}`);
}

export async function postOrderDepositPaymentApi(
  franchiseId: number,
  ordersId: number,
  data: PostOrderDepositPaymentApiForm,
): Promise<DefaultResType> {
  return await baseApi.post(
    `${url}/${franchiseId}/${ordersId}/deposit-payment`,
    data,
  );
}

export async function getOrdersFranchiseIdExcelDownloadApi(
  data: GetOrdersFranchiseIdExcelDownloadApiForm,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${data?.franchiseId}/excel-download`, {
    params: data,
    responseType: 'blob',
  });
}
