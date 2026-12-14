import { ProductManagementListElementType } from '../../../../product/management/interface/list';

export interface CustomerInfo {
  customerId: number;
  franchiseId: number;
  code: string;
  name: string;
  type: string; // 필요 시 '1' | '2' | '3' 등으로 제한 가능
  birth: string; // ISO 8601
  gender: string; // 'male' | 'female' 등으로 제한 가능
  disability: number;
  isBeneficiary: boolean;
  remarks: string;
  referralSource: string;
  referralSourceDetail: string;
  isActive: boolean;
}
export interface CustomerAddress {
  customerAddressId?: number;
  addressType: string; // '집' | '사무실' | '보호자' 등
  addressDetail: string;
  address: string;
  zipcode: string;
  defaultFlag: boolean;
  mailReceivableFlag: boolean;
}
export interface CustomerPhoneNumber {
  customerPhoneNumberId?: number;
  phoneType: string; // enum 가능
  number: string;
  defaultFlag: boolean;
}
export interface CustomerExtraInfo {
  customerExtraInfoId?: number;
  infoType?: number;
  infoValue: string;
}
export interface CustomerHearingAid {
  customerHearingAidId: number | null;
  productId: number | null;
  customerId: number | null;
  serialNumber: string;
  side: string; // 'Lt' | 'Rt' 등
  remarks: string;
  useFlag: boolean;
  canSubsidy: boolean;
  saleId: number | null;
  productDetailData: ProductManagementListElementType | null;
}
export const defaultCustomerHearingAid: CustomerHearingAid = {
  customerHearingAidId: null,
  productId: null,
  customerId: null,
  serialNumber: '',
  side: 'Lt',
  remarks: '',
  useFlag: true,
  canSubsidy: false,
  saleId: null,
  productDetailData: null,
};

export interface CustomerFile {
  customerFileId: number;
  customerId: number;
  fileKey: string;
  fileUrl: string;
  fileOrgname: string;
  fileType: string;
  createdAt: string; // yyyy-MM-dd
}
export type Gender = 'male' | 'female';

export interface LeftEarPhotoFile {
  customerFileId: number;
  customerId: number;
  fileKey: string;
  fileUrl: string;
  fileOrgname: string;
  fileType: string;
  createdAt: string; // yyyy-MM-dd
}
export interface RightEarPhotoFile {
  customerFileId: number;
  customerId: number;
  fileKey: string;
  fileUrl: string;
  fileOrgname: string;
  fileType: string;
  createdAt: string; // yyyy-MM-dd
}
export interface GetCustomerCustomerIdForm {
  /** 고객 상세 조회 [응답]  */
  customerInfo: CustomerInfo; // 고객 기본 정보
  customerAddressList: CustomerAddress[]; // 주소
  customerPhoneNumberList: CustomerPhoneNumber[]; // 전화번호
  customerExtraInfoList: CustomerExtraInfo[]; // 추가 정보
  customerHearingAidList: CustomerHearingAid[]; // 보청기 정보
  customerProfilePhoto: CustomerFile;
  audioGramFile: CustomerFile;
  leftEarPhotoFile: LeftEarPhotoFile[];
  rightEarPhotoFile: RightEarPhotoFile[];
  photoFile: CustomerFile[]; // 파일 정보
}

export interface PostCustomerApiForm {
  /** 고객 등록 [요청] */
  customerId: number | null;
  isActive: boolean;
  name: string;
  alias: string;
  code: string;
  customerType: string;
  birth: string;
  gender: string;
  disability: number;
  isBeneficiary: boolean;
  email: string;
  remarks: string;
  chargeUserId: number | null;
  referralSource: string;
  referralSourceDetail: string;
  franchiseId: number | null;
  customerHearingAidList: CustomerHearingAid[];
  customerPhoneNumberList: CustomerPhoneNumber[];
  customerAddressList: CustomerAddress[];
  customerExtraInfoList: CustomerExtraInfo[];
  profilePhoto: File | null | Blob;
  forceInsert: boolean;
}
export const defaultPostCustomerApiForm: PostCustomerApiForm = {
  customerId: null,
  isActive: true,
  name: '',
  alias: '',
  code: '',
  customerType: '2',
  birth: '1950-01-01',
  gender: '1',
  disability: 0,
  isBeneficiary: false,
  email: '',
  remarks: '',
  referralSource: '',
  referralSourceDetail: '',
  chargeUserId: null,
  franchiseId: null,
  customerHearingAidList: [],
  customerPhoneNumberList: [],
  customerAddressList: [],
  customerExtraInfoList: [],
  profilePhoto: null,
  forceInsert: false, // 최초는 false 이후 생성은 true 로 변경
};

export interface PostCustomerCustomerIdApiForm {
  /** 고객 수정 [요청] */
  customerId: number;
  isActive: boolean;
  name: string;
  code: string;
  customerType: string;
  birth: string;
  gender: Gender;
  disability: number;
  isBeneficiary: boolean;
  email: string;
  remarks: string;
  referralSource: string;
  referralSourceDetail: string;
  franchise: number;
  customerHearingAidList: CustomerHearingAid[];
  customerPhoneNumberList: CustomerPhoneNumber[];
  customerAddressList: CustomerAddress[];
  customerExtraInfoList: CustomerExtraInfo[];
  profilePhoto: string;
}
export const defaultPostCustomerCustomerIdApiForm: PostCustomerCustomerIdApiForm =
  {
    customerId: 0,
    isActive: true,
    name: '',
    code: '',
    customerType: '1',
    birth: new Date().toISOString(),
    gender: 'male',
    disability: 0,
    isBeneficiary: false,
    email: '',
    remarks: '',
    referralSource: '',
    referralSourceDetail: '',
    franchise: 0,
    customerHearingAidList: [],
    customerPhoneNumberList: [],
    customerAddressList: [],
    customerExtraInfoList: [],
    profilePhoto: '',
  };

export interface PostCustomerFileCustomerIdFileTypeApiForm {
  /** 고객 첨부파일 등록 [요청] */
  customerId: number | null;
  fileType: string;
  files: File[] | null;
}
export const defaultPostCustomerFileCustomerIdFileTypeApiForm: PostCustomerFileCustomerIdFileTypeApiForm =
  {
    customerId: null,
    fileType: '',
    files: null,
  };

export interface PostCustomerCustomerHearingAidApiForm {
  /** 고객 보청기 등록 [요청] */
  customerHearingAidId: number | null;
  productId: number | null;
  customerId: number | null;
  serialNumber: string;
  side: string;
  remarks: string;
  useFlag: boolean;
  canSubsidy: boolean;
  saleId: number | null;
  fullname?: string; // Optional field for full name
}
export const defaultPostCustomerCustomerHearingAidApiForm: PostCustomerCustomerHearingAidApiForm =
  {
    customerHearingAidId: null,
    productId: null,
    customerId: null,
    serialNumber: '',
    side: '',
    remarks: '',
    useFlag: true,
    canSubsidy: true,
    saleId: null,
    fullname: '', // Default value for full name
  };

export interface PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm {
  /** 고객 보청기 수정(상태변경 포함) [요청] */
  customerHearingAidId: number | null;
  productId: number | null;
  customerId: number | null;
  serialNumber: string;
  side: string;
  remarks: string;
  useFlag: boolean;
  canSubsidy: boolean;
  saleId: number | null;
  fullname?: string; // Optional field for full name
}
export const defaultPostCustomerCustomerHearingAidCustomerHearingAidIdApiForm: PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm =
  {
    customerHearingAidId: null,
    productId: null,
    customerId: null,
    serialNumber: '',
    side: '',
    remarks: '',
    useFlag: true,
    canSubsidy: true,
    saleId: null,
    fullname: '', // Default value for full name
  };

export interface GetCustomerChargeFranchiseIdApiForm {
  /** 담당자 list 조회 [요청] */
  franchiseId: number | null;
  limit: number;
  pageNo: number;
}
export const defaultGetCustomerChargeFranchiseIdApiForm: GetCustomerChargeFranchiseIdApiForm =
  {
    franchiseId: null,
    limit: 10,
    pageNo: 1,
  };

export interface userFranchiseListItem {
  userId: number;
  franchiseId: number;
  franchiseBank: string;
}
export interface GetCustomerChargeFranchiseIdFormItem {
  userId: number;
  loginId: string;
  name: string;
  mobilePhone: string;
  role: string;
  roleName: string;
  userFranchiseList: userFranchiseListItem[];
}
export interface GetCustomerChargeFranchiseIdForm {
  /** 담당자 list 조회 [응답] */
  list: GetCustomerChargeFranchiseIdFormItem[];
  totalCount: number;
}
