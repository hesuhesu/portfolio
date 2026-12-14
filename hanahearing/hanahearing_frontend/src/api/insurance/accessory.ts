import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { InsuranceDeviceFileType } from './device';

const url = 'api/insurance/accessory';

export async function getInsuranceAccessorySearchApi(data: {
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

export async function getInsuranceAccessoryDetailApi(
  insuranceAccessoryId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${insuranceAccessoryId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postInsuranceAccessoryUploadFileApi(
  insuranceAccessoryId: number,
  data: InsuranceAccessoryUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (data.files && data.files.length > 0) {
      data.files.forEach((file) => formData.append('files', file));
    } else if (data.file) {
      formData.append('file', data.file);
    }
    return await baseApi.post(
      `${url}/${insuranceAccessoryId}/files?fileType=${data.fileType}`,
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

export async function postInsuranceAccessorySignApi(
  insuranceAccessoryId: number,
  fileType: InsuranceAccessoryFileType,
  sign: File,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (sign) {
      formData.append('sign', sign);
    }
    return await baseApi.post(
      `${url}/${insuranceAccessoryId}/sign?fileType=${fileType}`,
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
export async function postInsuranceAccessoryIdPrintStandardContractApi(
  insuranceAccessoryId: number,
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${insuranceAccessoryId}/print/standard-contract?saleId=${saleId}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postInsuranceAccessoryIdPrintPaymentClaimApi(
  insuranceAccessoryId: number,
  saleId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${insuranceAccessoryId}/print/payment-claim?saleId=${saleId}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}
export async function putInsuranceAccessoryUploadFileApi(
  insuranceAccessoryId: number,
  data: InsuranceAccessoryUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (data.files && data.files.length > 0) {
      data.files.forEach((file) => formData.append('files', file));
    } else if (data.file) {
      formData.append('file', data.file);
    }
    return await baseApi.put(
      `${url}/${insuranceAccessoryId}/files?fileType=${data.fileType}`,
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

export async function deleteInsuranceAccessoryUploadFileApi(
  insuranceAccessoryId: number,
  data: InsuranceAccessoryUploadFileParamType,
): Promise<DefaultResType> {
  try {
    const fileKeyQuery = data.fileKey ? `&fileKey=${data.fileKey}` : '';
    return await baseApi.delete(
      `${url}/${insuranceAccessoryId}/files?fileType=${data.fileType}${fileKeyQuery}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function patchStandardContractApi(
  insuranceAccessoryId: number,
  data: StandardContractReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${insuranceAccessoryId}/standard-contract`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putPaymentClaimApi(
  insuranceAccessoryId: number,
  data: PaymentClaimReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${insuranceAccessoryId}/payment-claim`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function patchAuthorizationApi(
  insuranceAccessoryId: number,
  data: AuthorizationReq,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${insuranceAccessoryId}/authorization`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}
export async function postInsuranceAccessoryPdfApi(
  insuranceAccessoryId: number,
  fileType: InsuranceAccessoryFileType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${insuranceAccessoryId}/pdf?fileType=${fileType}`,
    );
  } catch (err: any) {
    throw err;
  }
}

export interface PaymentClaimReq {
  recipient: {
    name: string;
    jumin: string;
    homePhoneNumber: string;
    mobilePhoneNumber: string;
    disabilityName: string;
    disabilityDegree: string;
  };
  assistiveDevice: {
    name: string;
    purchaseDate: string;
    modelName: string;
    manufacturer: string;
    manufactureDate: string;
    productSerialNo: string;
    standardCode: string;
  };
  claimant: {
    family: {
      name: string;
      jumin: string;
      relation: string;
      homePhoneNumber: string;
      mobilePhoneNumber: string;
    };
    seller: {
      companyName: string;
      companyNumber: string;
      representativeName: string;
      representative: string;
      telephoneNumber: string;
      phoneNumber: string;
      businessNo: string;
      mobilePhoneNumber: string;
      address: string;
    };
  };
  purchaseInfo: {
    companyName: string;
    representative: string;
    businessNo: string;
    phoneNumber: string;
    address: string;
  };
  standardAmount1: string;
  notifiedAmount1: string;
  actualPurchaseAmount1: string;
  selfPaymentAmount1: string;
  claimAmount1: string;
  standardAmount2: string;
  notifiedAmount2: string;
  actualPurchaseAmount2: string;
  selfPaymentAmount2: string;
  claimAmount2: string;
  standardAmount3: string;
  notifiedAmount3: string;
  actualPurchaseAmount3: string;
  selfPaymentAmount3: string;
  claimAmount3: string;
  standardAmount4: string;
  notifiedAmount4: string;
  actualPurchaseAmount4: string;
  selfPaymentAmount4: string;
  claimAmount4: string;
  bankAccount: {
    accountType: 'SUBSCRIBER' | 'SELLER' | 'BENEFICIARY' | null;
    bankName: string;
    accountNo: string;
    accountHolder: string;
    juminOrBusinessNo: string;
  };
  form11Name: string;
  form11Jumin: string;
  form11Relation: string;
  form11Phone: string;

  contractYear: string;
  contractMonth: string;
  contractDay: string;
  contractDate?: string;
}

interface DeviceInfo {
  model: string;
  price: string;
  manufacturer: string;
  type: string;
}

interface Person {
  name: string;
  birthDate: string;
  address: string;
  phoneNumber: string;
}

interface Seller {
  companyName: string;
  companyNumber: string;
  representativeName: string;
  telephoneNumber: string;
  address: string;
}

interface Deputy {
  name: string;
  relation: string;
  birthDate: string;
  phoneNumber: string;
  address: string;
}

export interface StandardContractReq {
  right: DeviceInfo;
  left: DeviceInfo;
  total: string;
  contractDt: string;
  recipient: Person;
  seller: Seller;
  deputy: Deputy;
}

export interface AuthorizationReq {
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
    name: string;
    businessNumber: string;
    representativeName: string;
    telephoneNumber: string;
    phoneNumber: string;
  };
  remark?: string;
  delegationDate: string;
  writtenDate: string;
}

export interface InsuranceAccessoryUploadFileParamType {
  fileType:
    | 'PRESCRIPTION'
    | 'PRESCRIPTION_TEST'
    | 'PAYMENT_RECEIPT'
    | 'TAX_INVOICE'
    | 'HEARING_AID_BARCODE'
    | 'PAYMENT_CLAIM'
    | 'STANDARD_CONTRACT'
    | 'AUTHORIZATION'
    | 'IDENTIFICATION'
    | 'INSPECTION_CONFIRMATION'
    | 'INSPECTION_CONFIRMATION_TEST'
    | 'OTHER_DOCUMENTS'
    | 'PAYMENT_CLAIM_RECIPIENT_SIGN'
    | 'PAYMENT_CLAIM_CLAIMANT_SIGN'
    | 'STANDARD_CONTRACT_RECIPIENT_SIGN'
    | 'STANDARD_CONTRACT_SELLER_SIGN'
    | 'STANDARD_CONTRACT_DEPUTY_SIGN'
    | 'AUTHORIZATION_SIGN';
  file?: File;
  files?: File[];
  fileKey?: string;
}

export type InsuranceAccessoryFileType =
  | 'PRESCRIPTION'
  | 'PRESCRIPTION_TEST'
  | 'PAYMENT_RECEIPT'
  | 'TAX_INVOICE'
  | 'HEARING_AID_BARCODE'
  | 'IDENTIFICATION'
  | 'INSPECTION_CONFIRMATION'
  | 'INSPECTION_CONFIRMATION_TEST'
  | 'OTHER_DOCUMENTS'
  | 'PAYMENT_CLAIM'
  | 'STANDARD_CONTRACT'
  | 'AUTHORIZATION';
