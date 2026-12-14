export interface CustomerInfo {
  email: string;
  customerId: number;
  franchiseId: number;
  franchiseName: string;
  code: string;
  name: string;
  alias: string;
  type: string; // 필요 시 '1' | '2' | '3' 등으로 제한 가능
  birth: string; // ISO 8601
  gender: string; // 'male' | 'female' 등으로 제한 가능
  disability: string;
  isBeneficiary: boolean;
  remarks: string;
  referralSource: string;
  referralSourceDetail: string;
  isActive: boolean;
  forceInsert: boolean;
  chargeUserId: number; // 담당자 ID
  chargeUserName: string; // 담당자 이름
  appPoint: number;
}
export interface CustomerAddress {
  customerAddressId: number;
  addressType: string; // '집' | '사무실' | '보호자' 등
  address: string;
  defaultFlag: boolean;
  mailReceivableFlag: boolean;
  zipcode: string;
}
export interface CustomerPhoneNumber {
  customerPhoneNumberId: number;
  phoneType: string; // enum 가능
  number: string;
  defaultFlag: boolean;
}
export interface CustomerExtraInfo {
  customerExtraInfoId: number;
  infoType: number;
  infoValue: string;
}

export interface ProductDetail {
  productId: number;
  categoryId: number;
  categoryName: string;
  manufacturerId: number;
  manufacturerName: string;
  platformId: number;
  platformName: string;
  productName: string;
  productCode: string;
  available: boolean;
  ownBrand: boolean;
  canSubsidy?: boolean;
  remarks: string;
  taxType: string;
  registrationDate: string; // ISO 8601 형식의 문자열
  serialNumberList: string[] | null;
  stockQuantity: number;
  isPromotion: boolean;
  updatedAt: string; // ISO 8601 형식의 문자열
  hqPrice: number;
  newFranchisePrice: number;
  franchisePrice: number;
  specialPrice1: number;
  specialPrice2: number;
  phPrice: number;
  promotionPrice: number;
  newFranchisePriceMargin: number | null;
  franchisePriceMargin: number | null;
  specialPrice1Margin: number | null;
  specialPrice2Margin: number | null;
  phPriceMargin: number | null;
  promotionPriceMargin: number | null;
  standardName: string;
  hearingAidOutput: string;
  hearingAidOutputName: string[];
  hearingAidType: string;
  hearingAidTypeName: string;
  hearingAidTypeKor: string;
  chargingType: string;
  battery: string;
  batteryName: string;
  warrantyPeriod: number;

  // customer_hearing_aid/sale_detail에서 내려오는 판매/보증 정보가
  // productDetailData 내부로 들어오는 구조로 맞춘다.
  saleDate?: string;
  salePrice?: string;

  productUnit: string;
  description: string;
  spec: string;
  manual: string;
}
export interface CustomerHearingAid {
  customerHearingAidId?: number; // 보유/사용중 보청기는 있음, T 보청기(체험)는 없음
  experienceDetailId?: number; // T 보청기(체험) 목록 행 식별용
  experienceId?: number;
  productId: number;
  customerId: number;
  serialNumber: string;
  side: string; // 'Lt' | 'Rt' 등
  remarks: string;
  useFlag: boolean;
  canSubsidy: boolean;
  saleId: number;
  salePrice?: string;
  saleDate?: string;
  warrantyPeriod?: number;
  productDetailData: {
    productDetailData: ProductDetail | null; // 제품 상세 정보
    filesByType: any;
  };
}
export interface CustomerFile {
  customerFileId: number;
  customerId: number;
  fileKey: string;
  fileUrl: string;
  fileOrgname: string;
  fileType: string;
  createdAt: string; // yyyy-MM-dd
}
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

export interface CustomerTermsAgreement {
  customerTermsAgreementId: number;
  customerId: number;
  agreedAt: string; // ISO 8601 형식의 문자열
  agreeType: string;
  /** 필수 동의 Y/N */
  requireAgree?: string | null;
  /** 선택동의1 Y/N */
  optional1Agree?: string | null;
  /** 선택동의2 Y/N */
  optional2Agree?: string | null;
}

/** 모바일 앱코드 요약 (고객 상세 moAppCode) */
export interface MoAppCodeSummary {
  appCodeId: number;
  code: string;
  termsAgreedAt?: string | null;
  tutorialEmaCompletedAt?: string | null;
  tutorialGuideCompletedAt?: string | null;
  createdAt?: string | null;
}

export interface IssueMoAppCodeResponse {
  appCodeId: number;
  customerId: number;
  code: string;
}

export interface IssueMoAppOtpResponse {
  otp: string;
  expiresAt: string;
}

export interface GetCustomerCustomerIdForm {
  /** 고객 상세 조회 [응답]  */
  customerInfo: CustomerInfo; // 고객 기본 정보
  moAppCode?: MoAppCodeSummary | null;
  customerTermsAgreement: CustomerTermsAgreement | null;
  customerAddressList: CustomerAddress[]; // 주소
  customerPhoneNumberList: CustomerPhoneNumber[]; // 전화번호
  customerExtraInfoList: CustomerExtraInfo[]; // 추가 정보
  customerHearingAidList: CustomerHearingAid[]; // 보청기 정보
  customerExperienceHearingAidList: CustomerHearingAid[]; // T 착용
  customerProfilePhoto: CustomerFile;
  audioGramFile: CustomerFile;
  /** 개인정보 동의 서명 이미지 (file_type=6) */
  customerSignFile?: CustomerFile | null;
  leftEarPhotoFile: LeftEarPhotoFile[];
  rightEarPhotoFile: RightEarPhotoFile[];
  photoFile: CustomerFile[]; // 파일 정보
}

export interface CustomerHearingAidForm {
  customerHearingAidId: number;
  productId: number;
  serialNumber: string;
  side: string;
  remarks: string;
  useFlag: boolean;
  canSubsidy: boolean;
  saleId: number;
  customerId: number;
  salePrice: string;
  saleDate: string;
  warrantyPeriod: number;
}
export interface CustomerPhoneNumber {
  customerPhoneNumberId: number;
  phoneType: string;
  number: string;
  defaultFlag: boolean;
}
export interface CustomerAddress {
  customerAddressId: number;
  addressType: string;
  address: string;
  defaultFlag: boolean;
  mailReceivableFlag: boolean;
}
export interface CustomerExtraInfo {
  customerExtraInfoId: number;
  infoType: number;
  infoValue: string;
}
export type Gender = 'male' | 'female';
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
    customerHearingAidList: [
      {
        customerHearingAidId: 0,
        productId: 0,
        serialNumber: '',
        side: 'Lt',
        remarks: '',
        useFlag: false,
        canSubsidy: false,
        saleId: 0,
        customerId: 0,
        productDetailData: {
          productDetailData: null,
          filesByType: {},
        },
      },
    ],
    customerPhoneNumberList: [
      {
        customerPhoneNumberId: 0,
        phoneType: 'mobile',
        number: '',
        defaultFlag: true,
      },
    ],
    customerAddressList: [
      {
        customerAddressId: 0,
        addressType: '집',
        address: '',
        defaultFlag: true,
        mailReceivableFlag: true,
        zipcode: '',
      },
    ],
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
  fullName?: string; // 선택적 필드, 상품 이름을 저장할 수 있음
}
export const defaultPostCustomerCustomerHearingAidApiForm: PostCustomerCustomerHearingAidApiForm =
  {
    customerHearingAidId: null,
    productId: null,
    customerId: null,
    serialNumber: '',
    side: 'Rt',
    remarks: '',
    useFlag: true,
    canSubsidy: false,
    saleId: null,
    fullName: '', // 기본값은 빈 문자열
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
  };
