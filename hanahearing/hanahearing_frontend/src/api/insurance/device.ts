import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { AuthorizationReq } from './accessory';

// accessory랑 같이 씀
export async function postInsuranceIdFranchiseIdApi(
  franchiseId: number,
  insuranceId: number,
  data: FaxReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `api/insurance/${insuranceId}/franchise/${franchiseId}/fax`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getInsuranceIdFranchiseIdFaxApi(
  franchiseId: number,
  insuranceId: number,
  sendKey: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `api/insurance/${insuranceId}/franchise/${franchiseId}/fax`,
      {
        params: { sendKey },
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getInsuranceFranchiseIdFaxNumberApi(
  franchiseId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `api/insurance/franchise/${franchiseId}/fax-number`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putInsuranceFranchiseIdFaxNumberApi(
  franchiseId: number,
  faxNumber: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(
      `api/insurance/franchise/${franchiseId}/fax-number`,
      null,
      { params: { faxNumber } },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

const url = 'api/insurance/device';

export async function getInsuranceDeviceSearchApi(data: {
  franchiseId: number | null;
  manufacturerId: number | null;
  productId: number | null;
  page: number;
  size: number;
  sortBy?: string | null;
  sortDir?: string | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getInsuranceDeviceDetailApi(
  insuranceDocumentId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${insuranceDocumentId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postInsuranceDeviceUploadFileApi(
  insuranceDocumentId: number,
  data: InsuranceDeviceUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (Array.isArray(data.files) && data.files.length > 0) {
      data.files.forEach((file) => {
        formData.append('files', file);
      });
    }
    if (data.file) {
      formData.append('file', data.file);
    }
    return await baseApi.post(
      `${url}/${insuranceDocumentId}/files?fileType=${data.fileType}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postInsuranceDevicePdfApi(
  insuranceDocumentId: number,
  fileType: InsuranceDeviceFileType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${insuranceDocumentId}/pdf?fileType=${fileType}`,
    );
  } catch (err: any) {
    throw err;
  }
}

export async function putInsuranceDeviceUploadFileApi(
  insuranceDocumentId: number,
  data: InsuranceDeviceUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (Array.isArray(data.files) && data.files.length > 0) {
      data.files.forEach((file) => {
        formData.append('files', file);
      });
    }
    if (data.file) {
      formData.append('file', data.file);
    }
    return await baseApi.put(
      `${url}/${insuranceDocumentId}/files?fileType=${data.fileType}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteInsuranceDeviceUploadFileApi(
  insuranceDocumentId: number,
  data: InsuranceDeviceUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const fileKeyQuery = data.fileKey
      ? `&fileKey=${encodeURIComponent(data.fileKey)}`
      : '';
    return await baseApi.delete(
      `${url}/${insuranceDocumentId}/files?fileType=${data.fileType}${fileKeyQuery}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function patchDeviceAuthorizationApi(
  insuranceDocumentId: number,
  data: AuthorizationReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${insuranceDocumentId}/authorization`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function patchInsuranceDeviceDelegateApi(
  insuranceDocumentId: number,
  data: { delegate: string },
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${insuranceDocumentId}/delegate`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function patchDeviceSuitableManagementClaimApi(
  insuranceDocumentId: number,
  data: DeviceSuitableManagementClaimReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${insuranceDocumentId}/suitable-management-claim`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postInsuranceDeviceSignApi(
  insuranceDocumentId: number,
  fileType: InsuranceDeviceFileType,
  sign: File,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (sign) {
      formData.append('sign', sign);
    }
    return await baseApi.post(
      `${url}/${insuranceDocumentId}/sign?fileType=${fileType}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export interface InsuranceDeviceUploadFileParamType {
  fileType: InsuranceDeviceFileType;
  files?: File[];
  file?: File;
  fileKey?: string;
}

export interface FaxReq {
  fileKeys: string[];
  insuranceType: string;
  resendReason: String;
}

export interface DeviceAuthorizationReq {
  delegator: {
    subName: string;
    subJumin: string;
    deputyName: string;
    deputyBirthDate: string;
    deputyRelation: string;
    phoneNumber: string;
    isAgreeSMS: boolean;
  };
  seller: {
    companyName: string;
    companyNumber: string;
    representativeName: string;
    telephoneNumber: string;
    address: string;
  };
  remark?: string;
  delegationDate: string;
}
export interface Recipient {
  name: string;
  jumin: string;
  phoneNumber: string;
}

export interface HearingAidDevice {
  model: string;
  serialNumber: string;
  side: string;
  manufacturer: string;
  businessNumber: string;
  purchaseDate: string;
}

export interface ManagementProvider {
  name: string;
  businessNumber: string;
  representative: string;
  address: string;
  phoneNumber: string;
}

export interface ManagementChange {
  change: string;
  option: string;
}

export interface ManagementDates {
  date1: string;
  date2: string;
  date3: string;
  date4: string;
}

export interface ManagementServices {
  serviceText1: string;
  serviceText2: string;
  serviceText3: string;
  serviceText4: string;
  serviceOX1: string;
  serviceOX2: string;
  serviceOX3: string;
  serviceOX4: string;
  serviceName1: string;
  serviceName2: string;
  serviceName3: string;
  serviceName4: string;
  totalServiceName: string;
}

export interface BankAccount {
  accountOption: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  holderJuminOrBusinessNumber: string;
}

export interface Claimant {
  name: string;
  jumin: string;
  relation: string;
  phoneNumber: string;
  representative: string;
}

export interface DeviceSuitableManagementClaimReq {
  degree: number | string; // 적합관리청구서 차수: 1, 2, 3, 4
  recipient: Recipient;
  hearingAidDevice: HearingAidDevice;
  managementProvider: ManagementProvider;
  managementChange: ManagementChange;
  managementDates: ManagementDates;
  managementServices: ManagementServices;
  servicePrice: string;
  selfPaymentAmount: string;
  claimAmount: string;
  bankAccount: BankAccount;
  claimant: Claimant;
  documentYear: string;
  documentMonth: string;
  documentDay: string;
  signerName: string;
  contractDate?: string;
  delegate: string;
}

export type InsuranceDeviceFileType =
  | 'HEARING_TEST'
  | 'FITTING_REPORT'
  | 'PAYMENT_RECEIPT'
  | 'TAX_INVOICE'
  | 'SUITABLE_MANAGEMENT_CLAIM'
  | 'SUITABLE_MANAGEMENT_CLAIM_SECOND'
  | 'SUITABLE_MANAGEMENT_CLAIM_THIRD'
  | 'SUITABLE_MANAGEMENT_CLAIM_FOURTH'
  | 'AUTHORIZATION'
  | 'IDENTIFICATION'
  | 'OTHER_DOCUMENTS'
  | 'SUITABLE_MANAGEMENT_CLAIM_SIGN'
  | 'SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN'
  | 'SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN'
  | 'SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN'
  | 'SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN'
  | 'SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND'
  | 'SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD'
  | 'SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH'
  | 'AUTHORIZATION_SIGN';
