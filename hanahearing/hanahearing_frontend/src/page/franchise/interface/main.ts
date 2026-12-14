import dayjs from 'dayjs';

export interface NewGetFranchiseForm {
  franchiseId: number;
  centerName: string;
  franchiseCode: string;
}

export interface FranchiseForm {
  franchiseId: number;
  centerName: string;
  documentCenterName: string;
  franchiseCode: string;
  name: string;
  phone: string;
  email: string;
  contractStatus: string;
  registrationNumber: string;
  birthDate: string; // ISO 날짜 문자열 (예: "2025-04-15")
  zipcode: string;
  address1: string;
  address2: string;
  contractOpenDate: string; // ISO 날짜 문자열
  contractWritableDate: string; // ISO 날짜 문자열
  infoOpenDate: string; // ISO 날짜 문자열
  currentStatusOpenDate: string; // ISO 날짜 문자열
  adFee: number;
  adFeeRegDate: string; // ISO 날짜 문자열
  royaltyFee: number;
  royaltyFeeRegDate: string; // ISO 날짜 문자열
  erpFee: number;
  erpFeeRegDate: string; // ISO 날짜 문자열
  etcFee: number;
  etcFeeRegDate: string; // ISO 날짜 문자열
  adFeeEndDate: string; // ISO 날짜 문자열
  royaltyFeeEndDate: string; // ISO 날짜 문자열
  erpFeeEndDate: string; // ISO 날짜 문자열
  etcFeeEndDate: string; // ISO 날짜 문자열
  cmsRegisteredDate: string; // ISO 날짜 문자열
  certificate1: string;
  certificate2: string;
  license1: string;
  license2: string;
  repairPayment: string;
  repairDelivery: string;
  repairTraining: string;
  boothPayment: string;
  boothDelivery: string;
  contractDeposit: number;
  soundproofBoothFee: number;
  speaker360Fee: number;
  scanner3dFee: number;
  drawing3dFee: number;
  hearingTesterFee: number;
  hiproAirlinkFee: number;
  contractDate: string;
  remark: string;
  franchiseBank: string;
  bankCode: string;
  isDeleted: boolean;
  refundBank: string;
  refundBankCode: string;
  authorityList: string[];
  franchiseTel: string[];
  franchiseTelName: string; // 임시로 수정 가능한 영역
  hearingAidRoyaltyAccept: boolean;
  hearingAidRoyalty: number;
  catId: string;
  /** 가맹구분: HANA=하나히어링, CARE=케어히어링 */
  franchiseBrand: 'HANA' | 'CARE';
}

export const defaultFranchiseForm: FranchiseForm = {
  franchiseId: 0,
  centerName: '',
  documentCenterName: '',
  franchiseCode: 'S',
  name: '',
  phone: '',
  email: '',
  contractStatus: '3',
  registrationNumber: '',
  birthDate: '', // 예: '2025-04-15'
  zipcode: '',
  address1: '',
  address2: '',
  contractOpenDate: '',
  contractWritableDate: '',
  infoOpenDate: '',
  currentStatusOpenDate: '',
  adFee: 0,
  adFeeRegDate: '',
  royaltyFee: 0,
  royaltyFeeRegDate: '',
  erpFee: 0,
  erpFeeRegDate: '',
  etcFee: 0,
  etcFeeRegDate: '',
  adFeeEndDate: '',
  royaltyFeeEndDate: '',
  erpFeeEndDate: '',
  etcFeeEndDate: '',
  cmsRegisteredDate: '',
  certificate1: '',
  certificate2: '',
  license1: '',
  license2: '',
  repairPayment: '',
  repairDelivery: '',
  repairTraining: '',
  boothPayment: '',
  boothDelivery: '', // Add default value for boothDelivery
  contractDeposit: 0,
  soundproofBoothFee: 0,
  speaker360Fee: 0,
  scanner3dFee: 0,
  drawing3dFee: 0,
  hearingTesterFee: 0,
  hiproAirlinkFee: 0,
  contractDate: dayjs().format('YYYY-MM-DD'),
  remark: '',
  franchiseBank: '',
  bankCode: '',
  isDeleted: false,
  refundBank: '',
  refundBankCode: '',
  authorityList: ['PDF', 'EXCEL'],
  franchiseTel: [],
  franchiseTelName: '',
  hearingAidRoyaltyAccept: false,
  hearingAidRoyalty: 0,
  catId: '',
  franchiseBrand: 'HANA',
};

export interface FranchiseListForm {
  franchiseId: string;
  centerName: string;
}

export interface FranchiseUserForm {
  userId: number;
  loginId: string;
  name: string;
  mobilePhone: string;
  email: string;
  role: string;
  isDeleted: boolean;
  registeredAt: string;
  userFranchiseList: FranchiseUsers[];
  isBoardExcluded?: boolean;
  manufacturerIds?: number[];
}

export interface FranchiseUsers {
  userFranchiseId: number;
  userId: number;
  franchiseId: number;
}

export const defaultFranchiseUser: FranchiseUserForm = {
  userId: 0,
  loginId: '',
  name: '',
  mobilePhone: '',
  email: '',
  role: '',
  isDeleted: false,
  registeredAt: '',
  userFranchiseList: [
    {
      userFranchiseId: 0,
      userId: 0,
      franchiseId: 0,
    },
  ],
  manufacturerIds: [],
};

// 개별 항목을 나타내는 인터페이스
export interface BirthdayItem {
  franchiseId: number;
  centerName: string;
  name: string;
  contractStatus: string;
  contractStatusName: string;
  contractDate: string;
  birthDate: string; // ISO 형식의 날짜 문자열
  dday: string;
}

// API 응답의 전체 구조
export interface GetFranchiseContractForm {
  list: BirthdayItem[];
  totalCount: number;
}

export interface PointCashExchangeItem {
  pointCashExchangeId: number;
  requestedAt: string;
  franchiseId: number;
  centerName: string;
  customerId: number;
  customerName: string;
  customerAlias?: string;
  exchangePoints: number;
  bank: string;
  accountName: string;
  accountNumber: string;
  status: string;
}

export interface GetPointCashExchangeListForm {
  list: PointCashExchangeItem[];
  totalCount: number;
}

export interface GetPointCashExchangeSearchForm {
  franchiseId: number;
  year: number;
  month: number;
}

export interface PutFranchiseFranchiseIdBarobill {
  franchiseId: number | null;
  barobillContactId: string;
  barobillCorpNum: string;
  barobillCertKey: string;
  barobillContactName: string;
}
export const defaultPutFranchiseFranchiseIdBarobill: PutFranchiseFranchiseIdBarobill =
  {
    franchiseId: null,
    barobillContactId: '',
    barobillCorpNum: '',
    barobillCertKey: '',
    barobillContactName: '',
  };

export interface PostFranchiseUserApiForm {
  /** (본점) 유저 등록 */
  loginId: string;
  name: string;
  password: string;
  mobilePhone: string;
  email: string;
  role: string;
  franchiseId: number;
  manufacturerIds?: number[];
}
export const defaultPostFranchiseUserApiForm: PostFranchiseUserApiForm = {
  loginId: '',
  name: '',
  password: '',
  mobilePhone: '',
  email: '',
  role: '1',
  franchiseId: 9999,
  manufacturerIds: [],
};

export interface GetFranchiseBankCodeForm {
  bankCodeId: number;
  code: string;
  name: string;
}

export interface GetFranchiseFranchiseIdBarobillForm {
  franchiseBarobillId: number;
  franchiseId: number;
  barobillContactId: string;
  barobillCorpNum: string;
  barobillCertKey: string;
  barobillContactName: string;
}

export interface GetFranchiseStatementForm {
  transactionStatementBasicId: number; // 거래명세 기본 ID
  businessNumber: string; // 사업자 등록번호
  companyName: string; // 회사명
  representativeName: string; // 대표자명
  companyAddress: string; // 회사 주소
  businessType: string; // 업종
  businessItem: string; // 업태
  managerName: string; // 담당자명
  connectNo: string; // 연락처
  zipcode: string;
}

export interface PostFranchiseStatementApiForm {
  transactionStatementBasicId: number; // 거래명세 기본 ID
  businessNumber: string; // 사업자 등록번호
  companyName: string; // 회사명
  representativeName: string; // 대표자명
  companyAddress: string; // 회사 주소
  businessType: string; // 업종
  businessItem: string; // 업태
  managerName: string; // 담당자명
  connectNo: string; // 연락처
  zipcode?: string;
}
export const defaultPostFranchiseStatementApiForm: PostFranchiseStatementApiForm =
  {
    transactionStatementBasicId: 0,
    businessNumber: '',
    companyName: '',
    representativeName: '',
    companyAddress: '',
    businessType: '',
    businessItem: '',
    managerName: '',
    connectNo: '',
  };

export interface PostFranchiseFranchiseIdAligoApiForm {
  franchiseAligoInfoId: number | null;
  franchiseId: number | null;
  aligoId: string;
  aligoKey: string;
}
export const defaultPostFranchiseFranchiseIdAligoApiForm: PostFranchiseFranchiseIdAligoApiForm =
  {
    franchiseAligoInfoId: null,
    franchiseId: null,
    aligoId: '',
    aligoKey: '',
  };

/** 가맹점 STT/LLM API 키 */
export interface PostFranchiseFranchiseIdSttKeyApiForm {
  franchiseSttKeyId: number | null;
  franchiseId: number | null;
  chatgptKey: string;
  geminiKey: string;
  claudeKey: string;
}
export const defaultPostFranchiseFranchiseIdSttKeyApiForm: PostFranchiseFranchiseIdSttKeyApiForm =
  {
    franchiseSttKeyId: null,
    franchiseId: null,
    chatgptKey: '',
    geminiKey: '',
    claudeKey: '',
  };
