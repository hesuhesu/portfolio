import { z } from 'zod';
import { ProductManagementDetailSchema } from '../../product/management/interface/detail';
import dayjs from 'dayjs';

export {
  EXPERIENCE_TYPE,
  EXPERIENCE_TYPE_LABEL,
  cardOnlyExperienceStatusLabel,
  experienceTypeNameOf,
  isCardOnlyExperienceType,
} from '../experienceType';
export type { ExperienceTypeCode } from '../experienceType';

// T 재고 정보 (개별 아이템)
export const ExperienceItemSchema = z.object({
  experienceDetailId: z.number().optional(),
  inventoryId: z.number().optional().nullable(),
  productId: z.number(),
  productName: z.string().optional(),
  side: z.string().optional(),
  hideSide: z.string().optional(),
  color: z.string().optional(),
  warrantyPeriod: z.string().optional(),
  payAmount: z.string(),
  hqPrice: z.number().optional(),
  phPrice: z.number().optional(),
  franchisePrice: z.number().optional(),
  newFranchisePrice: z.number().optional(),
  specialPrice1: z.number().optional(),
  specialPrice2: z.number().optional(),
  promotionPrice: z.number().optional(),
  serialNumber: z.string(),
  productDetailData: ProductManagementDetailSchema.nullable(),
  refundType: z.number().optional().nullable(),
  // 공장반품(refundType=2) 시 화면 입력 → remark로 직렬화
  courierCompany: z.string().optional(),
  trackingNumber: z.string().optional(),
  inventoryType: z.string().optional(),
  inventoryTypeName: z.string().optional(),
});
export type ExperienceItemType = z.infer<typeof ExperienceItemSchema>;
export const defaultExperienceItem: ExperienceItemType = {
  experienceDetailId: undefined,
  inventoryId: null,
  productId: 0,
  productName: '',
  side: '',
  hideSide: '',
  color: '',
  warrantyPeriod: '0',
  payAmount: '0',
  hqPrice: 0,
  phPrice: 0,
  franchisePrice: 0,
  newFranchisePrice: 0,
  specialPrice1: 0,
  specialPrice2: 0,
  promotionPrice: 0,
  serialNumber: '',
  productDetailData: null,
  refundType: null,
  courierCompany: '',
  trackingNumber: '',
  inventoryType: '',
  inventoryTypeName: '',
};

// T 기본 데이터 (공통 필드)
export const ExperienceBasicDataSchema = z.object({
  experienceId: z.number().optional(),
  customerId: z.number(),
  franchiseId: z.number(),
  price: z.number(),
  receiptAt: z.string(),
  experienceStartAt: z.string(),
  experienceEndAt: z.string(),
  experienceType: z.string(),
  remark: z.string(),
  managerId: z.number(),
  acceptanceRemoveFlag: z.boolean().optional(),
  idcopyRemoveFlag: z.boolean().optional(),
});
export type ExperienceBasicDataType = z.infer<typeof ExperienceBasicDataSchema>;
export const defaultExperienceBasicData: ExperienceBasicDataType = {
  experienceId: undefined,
  customerId: 0,
  franchiseId: 0,
  price: 0,
  receiptAt: '',
  experienceStartAt: '',
  experienceEndAt: '',
  experienceType: '',
  remark: '',
  managerId: 0,
  acceptanceRemoveFlag: false,
  idcopyRemoveFlag: false,
};

export type ExperienceFile = {
  createdAt: string;
  experienceFileId: number;
  experienceId: number;
  fileKey: string;
  fileOrgName: string;
  fileType: string;
  fileUrl: string;
};
export const FileListSchema = z.object({
  createdAt: z.string(),
  experienceFileId: z.number(),
  experienceId: z.number(),
  fileKey: z.string(),
  fileOrgName: z.string(),
  fileType: z.string(),
  fileUrl: z.string(),
});

export const ExperienceAcceptanceDataSchema = z.object({
  experienceAcceptanceId: z.number().optional(),

  experienceId: z.number().optional(),

  name: z.string().optional(),
  gender: z.string().optional(),

  birth: z.string().optional(), // yyyy-MM-dd

  userTel: z.string().optional(),
  address: z.string().optional(),

  familyTel: z.string().optional(),
  familyType: z.string().optional(),
  familyTypeSelect: z.string().optional(),

  experienceStartAt: z.string().optional(),
  experienceEndAt: z.string().optional(),

  hearingAidModelLeft: z.string().optional(),
  hearingAidModelLeftSerial: z.string().optional(),

  hearingAidModelRight: z.string().optional(),
  hearingAidModelRightSerial: z.string().optional(),

  acceptFlag: z.boolean().optional(),

  agentName: z.string().optional(),
  agentTel: z.string().optional(),
  agentType: z.string().optional(),
  agentTypeSelect: z.string().optional(),

  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),

  consenter: z.string().optional(),
  writtenAt: z.string().optional(),
});

export const ExperienceSchema = z.object({
  basicData: ExperienceBasicDataSchema,
  itemDataList: z.array(ExperienceItemSchema),
  experienceAcceptance: ExperienceAcceptanceDataSchema,
  acceptance: z.instanceof(File).nullable(),
  idcopy: z.instanceof(File).nullable(),
  acceptanceSignature: z.instanceof(File).nullable(),
  acceptanceAgentSignature: z.instanceof(File).nullable(),

  existingFileList: z.array(FileListSchema).nullable(),
  isFirstPaymentDone: z.boolean().optional(),
  isModify: z.boolean().optional(),
});

export type ExperienceType = z.infer<typeof ExperienceSchema>;

export const defaultExperience: ExperienceType = {
  basicData: defaultExperienceBasicData,
  itemDataList: [],
  experienceAcceptance: {},
  acceptance: null,
  idcopy: null,
  acceptanceSignature: null,
  acceptanceAgentSignature: null,

  existingFileList: null,
  isFirstPaymentDone: false,
  isModify: false,
};

export const ProductDetailDataSchema = z
  .object({
    productId: z.number(),
    productName: z.string(),
    taxType: z.string().optional(), // T: 과세, Z: 영세 (백엔드 Product: 1.과세, 2.영세)
    categoryId: z.number(),
    categoryName: z.string(),
    manufacturerId: z.number(),
    manufacturerName: z.string(),
    battery: z.string().optional(),
    batteryName: z.string().optional(),
    chargingType: z.string().optional(),
    chargingTypeName: z.string().optional(),
    hearingAidOutput: z.string().optional(),
    hearingAidOutputName: z.string().nullable().optional(),
    hearingAidType: z.string().optional(),
    hearingAidTypeKor: z.string().optional(),
    hearingAidTypeName: z.string().optional(),
    franchisePrice: z.number().optional(),
    hqPrice: z.number().optional(),
    phPrice: z.number().optional(),
    promotionPrice: z.number().optional(),
    productCode: z.string().optional(),
    remarks: z.string().optional(),
    registrationDate: z.string().optional(),
    thumbnailFileKey: z.string().nullable().optional(),
    newFranchisePrice: z.number().optional(),
    specialPrice1: z.number().optional(),
    specialPrice2: z.number().optional(),
  })
  .nullable();

// 체험 상세 아이템 응답 스키마
export const ExperienceDetailResSchema = z.object({
  experienceDetailId: z.number().optional(),
  inventoryId: z.number(),
  productId: z.number(),
  productName: z.string().optional(),
  side: z.string(),
  hideSide: z.string().optional(),
  color: z.string().optional(),
  warrantyPeriod: z.string().optional(),
  payAmount: z.number(),
  serialNumber: z.string(),
  inventoryType: z.string().optional(),
  // 반품 잔여일(음수=만료) — T 취소 공장반품 disabled에 사용
  returnDday: z.number().nullable().optional(),
  productDetailData: ProductDetailDataSchema,
});
export type ExperienceDetailResType = z.infer<typeof ExperienceDetailResSchema>;

export const ExperienceResSchema = z.object({
  canceledAt: z.string().nullable(),
  createdAt: z.string(),
  createdDateForSort: z.string(),
  customerId: z.number(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  dataType: z.string(),
  experienceAcceptance: ExperienceAcceptanceDataSchema,
  experienceEndAt: z.string(),
  experienceId: z.number(),
  experienceStartAt: z.string(),
  experienceType: z.string(),
  fileList: z.array(FileListSchema),
  franchiseId: z.number(),
  franchiseName: z.string(),
  // 기존 단일 아이템 필드 (하위 호환성)
  inventoryId: z.number(),
  inventoryType: z.string().nullable(),
  price: z.number(),
  productDetailData: ProductDetailDataSchema,
  productId: z.number(),
  serialNumber: z.string(),
  side: z.string(),
  // 다중 아이템 필드 (새로 추가)
  itemDataList: z.array(ExperienceDetailResSchema).optional(),
  managerId: z.number(),
  managerName: z.string(),
  paidAt: z.string().nullable(),
  saleAt: z.string().nullable(),
  saleAmount: z.number().nullable().optional(),
  isDelivered: z.boolean().nullable().optional(),
  deliveredAt: z.string().nullable().optional(),
  paymentItemInfo: z.array(z.any()),
  receiptAt: z.string(),
  remark: z.string(),
  retrieveAt: z.string().nullable(),
  customerBirth: z.string(),
});

export type ExperienceResSchemaType = z.infer<typeof ExperienceResSchema>;
export const defaultExperienceResSchema: ExperienceResSchemaType = {
  canceledAt: null,
  createdAt: '',
  createdDateForSort: '',
  customerId: 0,
  customerName: '',
  dataType: 'experience',
  experienceAcceptance: {},
  experienceEndAt: '',
  experienceId: 0,
  experienceStartAt: '',
  experienceType: '',
  fileList: [],
  franchiseId: 0,
  franchiseName: '',
  inventoryId: 0,
  inventoryType: null,
  managerId: 0,
  managerName: '',
  paidAt: null,
  saleAt: null,
  saleAmount: null,
  isDelivered: null,
  deliveredAt: null,
  paymentItemInfo: [],
  price: 0,
  productDetailData: null,
  productId: 0,
  receiptAt: '',
  remark: '',
  retrieveAt: null,
  serialNumber: '',
  side: '',
  customerBirth: '',
  itemDataList: [],
};

// 단말기 리턴 타입
export const ExperienceVanReceiveDataSchema = z.object({
  serviceCode: z.string().optional(),
  rejectCode: z.string().optional(),
  rejectMessage1: z.string().optional(),
  rejectMessage2: z.string().optional(),
  uniqueTransactionId: z.string().optional(),
  approvalDateTime: z.string().optional(),
  totalAmount: z.string().optional(),
  taxAmount: z.string().optional(),
  approvalNumber: z.string().optional(),
  issuerCode: z.string().optional(),
  acquirerCode: z.string().optional(),
  issuerName: z.string().optional(),
  acquirerName: z.string().optional(),
  merchantNumber: z.string().optional(),
  maskedCardNumber: z.string().optional(),
  installmentMonth: z.string().optional(),
  processNumber: z.string().optional(),
  approvalCatId: z.string().optional(),
  signData: z.string().optional(),
  prMessage: z.string().optional(),
  statusCode: z.string(), // 필수 필드
});
export type ExperienceVanReceiveDataType = z.infer<
  typeof ExperienceVanReceiveDataSchema
>;
// 결제 요청
export const ExperienceRequestPaymentSchema = z.object({
  experienceId: z.number().optional(),
  paidAmount: z.number().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  isSkipSend: z.boolean(),
  paymentType: z.number().optional(),
  installmentMonth: z.string(),
  saleAmount: z.number().optional(),
  requestPaymentReceiveData: ExperienceVanReceiveDataSchema.nullable(),
  correlationId: z.string().optional(),
  clientSource: z.enum(['DESKTOP', 'MOBILE']).optional(),
});
export type ExperienceRequestPaymentType = z.infer<
  typeof ExperienceRequestPaymentSchema
>;
export const defaultExperienceRequestPayment: ExperienceRequestPaymentType = {
  experienceId: undefined,
  paidAmount: 0,
  paidAmountTax: 0,
  paidAmountNoTax: 0,
  isSkipSend: false,
  paymentType: 1,
  installmentMonth: '00',
  saleAmount: undefined,
  requestPaymentReceiveData: null,
};

// 결제 취소(부분 취소) 요청
export const ExperienceCancelPaymentSchema = z.object({
  experienceId: z.number().optional(),
  salesPurchaseHistoryId: z.number().optional(),
  paymentType: z.string().optional(),
  isCancelSkipVan: z.boolean().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  requestPaymentReceiveData: ExperienceVanReceiveDataSchema.nullable(),
});
export type ExperienceCancelPaymentType = z.infer<
  typeof ExperienceCancelPaymentSchema
>;
export const defaultExperienceCancelPayment: ExperienceCancelPaymentType = {
  experienceId: undefined,
  salesPurchaseHistoryId: undefined,
  paymentType: undefined,
  isCancelSkipVan: false,
  paidAmountTax: undefined,
  paidAmountNoTax: undefined,
  requestPaymentReceiveData: null,
};
// 판매 결제 품목 정보
export const ExperiencePayItemSchema = z.object({
  salesPurchaseHistoryId: z.number().nullable(),
  payType: z.string().nullable(),
  paymentType: z.string().nullable(),
  paymentTypeName: z.string().nullable(),
  payMethod: z.string().nullable(),
  payAmount: z.number().nullable(),
  paidAmountTax: z.number().nullable(),
  paidAmountNoTax: z.number().nullable(),
  payDate: z.string().nullable(),
  cancellationDate: z.string().nullable(),
  payStatus: z.boolean(),
  payStatusName: z.string(),
  payInstallmentMonth: z.string().nullable(),
  payApprovalNo: z.string().nullable(),
  payUniqueNo: z.string().nullable(),
});
export type ExperiencePayItemType = z.infer<typeof ExperiencePayItemSchema>;
export const defaultExperiencePayItem: ExperiencePayItemType = {
  salesPurchaseHistoryId: null,
  payType: null,
  paymentType: null,
  paymentTypeName: null,
  payMethod: null,
  payAmount: null,
  paidAmountTax: null,
  paidAmountNoTax: null,
  payDate: null,
  cancellationDate: null,
  payStatus: false,
  payStatusName: '',
  payInstallmentMonth: null,
  payApprovalNo: null,
  payUniqueNo: null,
};
// T 취소(전체 취소) 품목 요청
export const ExperienceRefundItemSchema = z.object({
  inventoryId: z.number().optional(),
  refundType: z.number().optional(),
  /** 공장반품 시 택배사|송장번호|비고 직렬화 값 */
  remark: z.string().optional(),
});
export type ExperienceRefundItemType = z.infer<
  typeof ExperienceRefundItemSchema
>;
export const defaultExperienceRefundItem = {
  inventoryId: null,
  refundType: null,
  remark: undefined,
};

export const ExperienceRefundSchema = z.object({
  experienceId: z.number().optional(),
  refundExperienceItemDataList: z.array(ExperienceRefundItemSchema),
});
export type ExperienceRefundType = z.infer<typeof ExperienceRefundSchema>;
export const defaultExperienceRefund = {
  experienceId: null,
  refundExperienceItemDataList: [],
};

// T 캘린더 조회
export const ExperienceRequestSchema = z.object({
  month: z.string(),
  franchiseId: z.number(),
  id: z.number().optional(),
});
export type ExperienceRequestType = z.infer<typeof ExperienceRequestSchema>;
export const defaultExperienceRequest: ExperienceRequestType = {
  month: dayjs().format('YYYY-MM'),
  franchiseId: 0,
  id: 0,
};
