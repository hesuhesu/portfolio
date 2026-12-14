export type FileInfo = {
  insuranceAccessoryFileId: number;
  fileKey: string;
  fileUrl: string;
  fileOrgName: string;
  createdAt: string;
  updatedAt: string;
};

export interface PaymentClaimInfo {
  insurancePaymentClaimId: number;
  type: 'INDIVIDUAL' | 'BUSINESS';
  accountType: 'SUBSCRIBER' | 'SELLER' | 'BENEFICIARY';

  // 급여를 받을 사람
  form1Name: string;
  form1Jumin: string;
  form1Tel: string;
  form1Phone: string;
  form1Disable: string;
  form1DisableDegree: string;

  // 보조기기 정보
  form2Name: string;
  form2BuyDt: string;
  form2Model: string;
  form2Company: string;
  form2MadeDt: string;
  form2Serial: string;
  form2Code: string;

  // 급여를 받을 사람 외 청구인
  form3Name?: string;
  form3Jumin?: string;
  form3Relation?: string;
  form3Tel?: string;
  form3Phone?: string;
  form3CompanyName?: string;
  form3CompanyNumber?: string;
  form3Representative?: string;
  form3CompanyTel?: string;
  form3CompanyPhone?: string;

  // 구입처
  form4Name?: string;
  form4Representative?: string;
  form4Number?: string;
  form4Tel?: string;
  form4Address?: string;

  // 금액 정보
  form5Standard1: string;
  form6Notice1: string;
  form7Amount1: string;
  form8Amount1: string;
  form9Amount1: string;
  form5Standard2: string;
  form6Notice2: string;
  form7Amount2: string;
  form8Amount2: string;
  form9Amount2: string;
  form5Standard3: string;
  form6Notice3: string;
  form7Amount3: string;
  form8Amount3: string;
  form9Amount3: string;
  form5Standard4: string;
  form6Notice4: string;
  form7Amount4: string;
  form8Amount4: string;
  form9Amount4: string;

  // 계좌 정보
  form10Account?: string;
  form10AccountType?: string | null;
  form10Bank?: string;
  form10Number?: string | null;
  form10Owner?: string;

  // 청구인 정보
  form11Name: string;
  form11Jumin: string;
  form11Relation: string;
  form11Phone: string;
  form11Date: string;
  form11SignFileKey?: string;
  form11SignFileUrl?: string;
  form11SignFileOrgName?: string;
  form11SignUpdatedAt?: string;

  // 서명 파일
  signFileKey?: string;
  signFileUrl?: string;
  signFileOrgName?: string;
  signUpdatedAt?: string;

  // 완성된 청구서 파일
  fileKey?: string;
  fileUrl?: string;
  fileOrgName?: string;
  fileUpdatedAt?: string;

  writtenDay?: string | null;
  writtenMonth?: string | null;
  writtenYear?: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface StandardContractInfo {
  insuranceStandardContractId: number;
  contractDt: string;

  // 갑(수급자) 정보
  form1Name: string;
  form1BirthDate: string;
  form1PhoneNumber: string;
  form1Address: string;
  form1SignFileUrl?: string;
  form1SignFileKey?: string;
  form1SignFileOrgName?: string;
  form1SignFileUpdatedAt?: string;

  // 을(판매자) 정보
  form2Name: string;
  form2BusinessNumber: string;
  form2OwnerName: string;
  form2PhoneNumber: string;
  form2Address: string;
  form2SignFileUrl?: string;
  form2SignFileKey?: string;
  form2SignFileOrgName?: string;
  form2SignFileUpdatedAt?: string;

  // 병(대리인) 정보
  form3Name?: string;
  form3Relationship?: string;
  form3BirthDate?: string;
  form3PhoneNumber?: string;
  form3Address?: string;
  form3SignFileUrl?: string;
  form3SignFileKey?: string;
  form3SignFileOrgName?: string;
  form3SignFileUpdatedAt?: string;

  // 완성된 계약서 파일
  fileKey?: string;
  fileUrl?: string;
  fileOrgName?: string;
  fileUpdatedAt?: string;

  createdAt: string;
  updatedAt: string;

  rightModel?: string;
  rightPrice?: string;
  rightManufacturer?: string;
  rightType?: string;

  leftModel?: string;
  leftPrice?: string;
  leftManufacturer?: string;
  leftType?: string;

  total?: string;

  signFileKey?: string | null;
  signFileOrgName?: string | null;
  signFileUrl?: string | null;
  signUpdatedAt?: string;

  form11SignFileUrl?: string;
  form11SignFileKey?: string;
  form11SignFileOrgName?: string;
}

export interface AuthorizationInfo {
  insuranceAuthorizationId: number;
  insuranceAccessoryId?: number | null;
  contractDt: string;

  // 파일 정보
  fileKey?: string | null;
  fileOrgName?: string | null;
  fileUpdatedAt?: string;
  fileUrl?: string | null;
  signFileKey?: string | null;
  signFileOrgName?: string | null;
  signFileUrl?: string | null;
  signUpdatedAt?: string;

  // 갑(수급자) 정보
  form1Jumin?: string | null;
  form1LegalBirthDate?: string;
  form1LegalName?: string;
  form1LegalRelation?: string;
  form1Name: string;
  form1PhoneNumber: string;
  form1SmsAgree: boolean;

  // 을(판매자) 정보
  form2BusinessNumber: string;
  form2Name: string;
  form2OwnerName: string;
  form2PhoneNumber: string;

  // 비고
  form3Remark?: string;

  createdAt: string;
  updatedAt: string;
  writtenDate?: string;
}

export interface InsuranceAccessoryDetailRes {
  // 기본 정보
  insuranceAccessoryId: number;
  saleId: number;
  productName: string;
  customerId: number;
  customerName: string;
  customerAlias?: string;
  createdAt: string;
  updatedAt: string;

  // 파일 정보
  prescriptionFile?: FileInfo[];
  prescriptionTestFile?: FileInfo[];
  paymentReceiptFile?: FileInfo[];
  taxInvoiceFile?: FileInfo[];
  hearingAidBarcodeFile?: FileInfo[];
  identificationFile?: FileInfo[];
  inspectionConfirmationFile?: FileInfo[];
  otherDocumentsFile?: FileInfo[];

  paymentClaimFile?: FileInfo;
  standardContractFile?: FileInfo;
  authorizationFile?: FileInfo;

  // 지급청구서 정보
  paymentClaim?: PaymentClaimInfo;

  // 표준계약서 정보
  standardContract?: StandardContractInfo;

  // 위임장 정보
  authorization?: AuthorizationInfo;
}

export interface DeviceSuitableManagementClaimInfo {
  createdAt: string;
  datedd: string;
  datemm: string;
  dateyyyy: string;
  delegate?: string;

  form1Jumin: string;
  form1Name: string;
  form1Phone: string;

  form2BuyDt: string;
  form2Comp: string;
  form2CorpNo: string;
  form2Jejo: string;
  form2Model: string;
  form2RL: string;

  form3Addr: string;
  form3Ceo: string;
  form3CorpNo: string;
  form3Name: string;
  form3Phone: string;

  form4Chasu: string;

  form5Change: string;
  form5Option: string;

  form6Dt1: string;
  form6Dt2: string;
  form6Dt3: string;
  form6Dt4: string;

  form7Name: string;
  form7Name1: string;
  form7Name2: string;
  form7Name3: string;
  form7Name4: string;

  form7OX1: string;
  form7OX2: string;
  form7OX3: string;
  form7OX4: string;

  form7Text1: string;
  form7Text2: string;
  form7Text3: string;
  form7Text4: string;

  form8Price: string;
  form9MySpend: string;
  form10Charge: string;

  form11Account: string;
  form11AccountName: string;
  form11Bank: string;
  form11JuminCorpNo: string;
  form11Option: string;

  form12Ceo: string;
  form12Jumin: string;
  form12Name: string;
  form12Phone: string;
  form12Relation: string;

  insuranceDocumentId: number;
  insuranceSuitableManagementClaimId: number;

  signFileKey1: string;
  /** (변경후)적합관리 제공 업소 대표자 서명 - 직영점(hh)이면 ceo_stamp, 아니면 유저 저장 서명 */
  signFileKey3?: string;
  signFileKey2?: string;
  signFileUrl2?: string;
  delegateSignFileKey2?: string;
  delegateSignFileUrl2?: string;
  signFileOrgName: string;
  signFileUrl: string;
  signName: string;
  signUpdatedAt: string;

  updatedAt: string;
}

export const TabKeyName: { [key: string]: string } = {
  prescriptionFile: '처방전',
  prescriptionTestFile: '처방전 검사지',
  paymentReceiptFile: '본인부담 영수증',
  taxInvoiceFile: '세금계산서(선택)',
  hearingAidBarcodeFile: '보청기 바코드',
  paymentClaimFile: '지급 청구서',
  standardContractFile: '표준계약서',
  authorizationFile: '위임장(선택)',
  identificationFile: '신분증',
  inspectionConfirmationFile: '검수 확인서',
  otherDocumentsFile: '기타서류',
};

export const FILE_FIELD_TO_PARAM_MAP = {
  prescriptionFile: 'PRESCRIPTION' as const,
  prescriptionTestFile: 'PRESCRIPTION_TEST' as const,
  paymentReceiptFile: 'PAYMENT_RECEIPT' as const,
  taxInvoiceFile: 'TAX_INVOICE' as const,
  hearingAidBarcodeFile: 'HEARING_AID_BARCODE' as const,
  identificationFile: 'IDENTIFICATION' as const,
  inspectionConfirmationFile: 'INSPECTION_CONFIRMATION' as const,
  otherDocumentsFile: 'OTHER_DOCUMENTS' as const,
  paymentClaimFile: 'PAYMENT_CLAIM' as const,
  standardContractFile: 'STANDARD_CONTRACT' as const,
  authorizationFile: 'AUTHORIZATION' as const,
} as const;

// 보청기

export const DeviceTabKeyName: { [key: string]: string } = {
  hearingTestFile: '청력검사지',
  fittingReportFile: '피팅리포트',
  paymentReceiptFile: '자부담 영수증',
  taxInvoiceFile: '세금계산서(선택)',
  suitableManagementClaimFile: '후기 적합관리 급여 청구서(1차)',
  suitableManagementClaimSecondFile: '후기 적합관리 급여 청구서(2차)',
  suitableManagementClaimThirdFile: '후기 적합관리 급여 청구서(3차)',
  suitableManagementClaimFourthFile: '후기 적합관리 급여 청구서(4차)',
  authorizationFile: '위임장(선택)',
  identificationFile: '신분증',
  otherDocumentsFile: '기타서류',
};

export const DEVICE_FILE_FIELD_TO_PARAM_MAP = {
  hearingTestFile: 'HEARING_TEST' as const,
  fittingReportFile: 'FITTING_REPORT' as const,
  paymentReceiptFile: 'PAYMENT_RECEIPT' as const,
  taxInvoiceFile: 'TAX_INVOICE' as const,
  suitableManagementClaimFile: 'SUITABLE_MANAGEMENT_CLAIM' as const,
  suitableManagementClaimSecondFile:
    'SUITABLE_MANAGEMENT_CLAIM_SECOND' as const,
  suitableManagementClaimThirdFile: 'SUITABLE_MANAGEMENT_CLAIM_THIRD' as const,
  suitableManagementClaimFourthFile:
    'SUITABLE_MANAGEMENT_CLAIM_FOURTH' as const,
  authorizationFile: 'AUTHORIZATION' as const,
  identificationFile: 'IDENTIFICATION' as const,
  otherDocumentsFile: 'OTHER_DOCUMENTS' as const,
} as const;

export interface InsuranceDeviceDetailRes {
  insuranceDocumentId: number;
  saleId: number;
  customerId: number;
  customerName: string;
  customerAlias?: string;
  productId: number;
  productName: string;

  authorization: AuthorizationInfo;
  authorizationFile: FileInfo;
  franchiseId: number;
  hearingTestFile: FileInfo | FileInfo[];
  fittingReportFile: FileInfo | FileInfo[];
  paymentReceiptFile: FileInfo | FileInfo[];
  taxInvoiceFile: FileInfo | FileInfo[];
  suitableManagementClaim: DeviceSuitableManagementClaimInfo;
  suitableManagementClaimSecond: DeviceSuitableManagementClaimInfo;
  suitableManagementClaimThird: DeviceSuitableManagementClaimInfo;
  suitableManagementClaimFourth: DeviceSuitableManagementClaimInfo;
  suitableManagementClaimFile: FileInfo;
  suitableManagementClaimSecondFile: FileInfo;
  suitableManagementClaimThirdFile: FileInfo;
  suitableManagementClaimFourthFile: FileInfo;
  identificationFile: FileInfo | FileInfo[];
  /** 백엔드 다건 목록(원본 필드명) */
  hearingTestFiles?: FileInfo[];
  fittingReportFiles?: FileInfo[];
  paymentReceiptFiles?: FileInfo[];
  taxInvoiceFiles?: FileInfo[];
  identificationFiles?: FileInfo[];
  /** 기타서류(다건) — 액세서리 상세와 동일하게 배열로 취급 */
  otherDocumentsFile?: FileInfo[];

  createdAt: string;
  updatedAt: string;
}

export interface InsuranceSuitableManagementClaim {
  insuranceSuitableManagementClaimId: number;
  insuranceDocumentId: number;
  delegate?: string;

  createdAt: string;
  updatedAt: string;

  datedd: string;
  datemm: string;
  dateyyyy: string;

  form1Jumin: string;
  form1Name: string;
  form1Phone: string;

  form2BuyDt: string;
  form2Comp: string;
  form2CorpNo: string;
  form2Jejo: string;
  form2Model: string;
  form2RL: string;

  form3Addr: string;
  form3Ceo: string;
  form3CorpNo: string;
  form3Name: string;
  form3Phone: string;

  form4Chasu: string;

  form5Change: string;
  form5Option: string;

  form6Dt1: string;
  form6Dt2: string;
  form6Dt3: string;
  form6Dt4: string;

  form7Name: string;
  form7Name1: string;
  form7Name2: string;
  form7Name3: string;
  form7Name4: string;

  form7OX1: string;
  form7OX2: string;
  form7OX3: string;
  form7OX4: string;

  form7Text1: string;
  form7Text2: string;
  form7Text3: string;
  form7Text4: string;

  form8Price: string;
  form9MySpend: string;
  form10Charge: string;

  form11Account: string;
  form11AccountName: string;
  form11Bank: string;
  form11JuminCorpNo: string;
  form11Option: string;

  form12Ceo: string;
  form12Jumin: string;
  form12Name: string;
  form12Phone: string;
  form12Relation: string;

  signFileKey: string;
  signFileOrgName: string;
  signFileUrl: string;
  signName: string;
  signUpdatedAt: string | null;

  // 파일 정보
  fileKey?: string | null;
  fileOrgName?: string | null;
  fileUpdatedAt?: string;
  fileUrl?: string | null;
}
export interface InsuranceIdFranchiseIdFaxRes {
  sendKey: string;
  fittingOrder: number;
  status: string;
  transmittedAt: string;
}
