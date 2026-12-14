import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  FittingOrderManagementSearchFilterForm,
  InsuranceDocumentReq,
} from '../../page/bill/interface/management';

const url = 'api/insurance/fitting-order-management';

export async function getFittingOrderManagementIdApi(
  insuranceAccessoryId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${insuranceAccessoryId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getFittingOrderManagementCustomerIdApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/customer/${customerId}/purchased-products`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postFittingOrderManagementSearchApi(
  data: FittingOrderManagementSearchFilterForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/insurance-documents/search`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postFittingOrderManagementDocumentsApi(
  data: InsuranceDocumentReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/insurance-documents`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteFittingOrderManagementDocumentApi(
  id: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/insurance-documents`, {
      data: { list: id },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putFittingOrderManagementDocumentApi(
  data: InsuranceDocumentReq[],
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/insurance-documents`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
