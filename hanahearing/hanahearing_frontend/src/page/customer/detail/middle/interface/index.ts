import { z } from 'zod';
import {
  ProductManagementDetailMapSchema,
  ProductManagementDetailSchema,
} from '../../../../product/management/interface/detail';

// 카드 검색 필터
export const CustomerMiddleCardSearchParamSchema = z.object({
  customerId: z.string(),
  tab: z.number(),
  keyword: z.string(),
});
export type CustomerMiddleCardSearchParamType = z.infer<
  typeof CustomerMiddleCardSearchParamSchema
>;
export const defaultCustomerMiddleCardSearchParam: CustomerMiddleCardSearchParamType =
  {
    customerId: '0',
    tab: 0,
    keyword: '',
  };

// 카드 보유 보청기 정보
export const CustomerMiddleCardOwnedHearingAidInfoSchema = z.object({
  customerHearingAidId: z.string().nullable(),
  productId: z.number().nullable(),
  productDetailData: ProductManagementDetailSchema.nullable(),
  serialNumber: z.string().nullable(),
  side: z.string().nullable(),
  remarks: z.string().nullable(),
  useFlag: z.boolean().nullable(),
  canSubsidy: z.string().nullable(),
  saleId: z.number().nullable(),
  manufacturer: z.string(),
  customerId: z.string().nullable(),
});
export type CustomerMiddleCardOwnedHearingAidInfoType = z.infer<
  typeof CustomerMiddleCardOwnedHearingAidInfoSchema
>;
export const defaultCustomerMiddleCardOwnedHearingAidInfo: CustomerMiddleCardOwnedHearingAidInfoType =
  {
    customerHearingAidId: null,
    productId: null,
    productDetailData: null,
    serialNumber: null,
    side: null,
    remarks: null,
    useFlag: null,
    canSubsidy: null,
    saleId: null,
    manufacturer: '',
    customerId: null,
  };

// 카드 수리 / 보청기
export const CustomerMiddleRepairSchema = z.object({
  customerHearingAidId: z.string().nullable(),
  productId: z.number().nullable(),
  productDetailData: ProductManagementDetailMapSchema.nullable(),
  serialNumber: z.string().nullable(),
  side: z.string().nullable(),
  remarks: z.string().nullable(),
  useFlag: z.boolean().nullable(),
  canSubsidy: z.string().nullable(),
  saleId: z.number().nullable(),
  manufacturer: z.string(),
  customerId: z.string().nullable(),
});
export type CustomerMiddleRepairSchemaInfoType = z.infer<
  typeof CustomerMiddleRepairSchema
>;
export const defaultCustomerMiddleRepairSchemaInfo: CustomerMiddleRepairSchemaInfoType =
  {
    customerHearingAidId: null,
    productId: null,
    productDetailData: null,
    serialNumber: null,
    side: null,
    remarks: null,
    useFlag: null,
    canSubsidy: null,
    saleId: null,
    manufacturer: '',
    customerId: null,
  };

// 카드 상담
export const CustomerMiddleConsultationSchema = z.object({
  consultationId: z.number().nullable(), // Long => number, nullable 허용 여부 필요에 따라 조정
  customerId: z.number().nullable(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  customerBirth: z.string(),
  franchiseId: z.number().nullable(),
  franchiseName: z.string().nullable(),
  managerId: z.number().nullable(),
  managerName: z.string().nullable(),
  consultationDate: z.string().nullable(),
  hearingAidInfoId: z.string().nullable(),
  hearingAidInfoList: z
    .array(CustomerMiddleCardOwnedHearingAidInfoSchema)
    .nullable(),
  type1: z.string().nullable(),
  type2: z.string().nullable(),
  title: z.string().nullable(),
  complain: z.string().nullable(),
  action: z.string().nullable(),
  record: z.string().nullable(),
  plan: z.string().nullable(),
  /** 통화 AI 분류가 채운 상담 요약(상담 본문 초안). */
  consultationSummary: z.string().nullable().optional(),
  /** middle 카드 API 상담 본문(origin_record_text → content). */
  content: z.string().nullable().optional(),
  audiogram: z.unknown().nullable().optional(),
  transcript: z.string().nullable().optional(),
  reportPreviewText: z.string().nullable().optional(),
  consultationFile: z.any().nullable().optional(),
  audiogramImageFile: z.any().nullable().optional(),
  createdDate: z.string().datetime().nullable(), // LocalDateTime => ISO string
  dataType: z.literal('consultation'),
  isSkipSend: z.boolean().optional(),
});
export type CustomerMiddleConsultationType = z.infer<
  typeof CustomerMiddleConsultationSchema
>;
export const defaultCustomerMiddleConsultation: CustomerMiddleConsultationType =
  {
    consultationId: null,
    customerId: null,
    customerName: '',
    customerBirth: '',
    franchiseId: null,
    franchiseName: null,
    managerId: null,
    managerName: null,
    consultationDate: '',
    hearingAidInfoId: '',
    hearingAidInfoList: [],
    type1: '',
    type2: '',
    title: '',
    complain: '',
    action: '',
    record: '',
    plan: '',
    consultationSummary: '',
    content: '',
    audiogram: null,
    transcript: '',
    reportPreviewText: '',
    consultationFile: null,
    audiogramImageFile: null,
    createdDate: null,
    dataType: 'consultation',
    isSkipSend: false,
  };

// 카드 예약
export const CustomerMiddleReserveSchema = z.object({
  reserveId: z.number(),
  customerId: z.number(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  customerBirth: z.string(),
  managerId: z.number(),
  managerName: z.string(),
  franchiseId: z.number(),
  franchiseName: z.string(),
  reserveAt: z.string(),
  reserveEndAt: z.string(),
  purpose: z.number(),
  purposeName: z.string(),
  status: z.number(),
  statusName: z.string(),
  content: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  hearingAidIdList: z.array(z.number()),
  hearingAidInfoList: z.array(CustomerMiddleCardOwnedHearingAidInfoSchema),
  dataType: z.literal('reserve'),
  createdDate: z.string().datetime().nullable(), // LocalDateTime => ISO string
  isSkipSend: z.boolean().optional(),
});
export type CustomerMiddleReserveType = z.infer<
  typeof CustomerMiddleReserveSchema
>;
export const defaultCustomerMiddleReserve: CustomerMiddleReserveType = {
  reserveId: 0,
  customerId: 0,
  customerName: '',
  customerBirth: '',
  managerId: 0,
  managerName: '',
  franchiseId: 0,
  franchiseName: '',
  reserveAt: '',
  reserveEndAt: '',
  purpose: 1,
  purposeName: '',
  status: 1,
  statusName: '',
  content: '',
  createdAt: '',
  updatedAt: '',
  hearingAidIdList: [],
  hearingAidInfoList: [],
  dataType: 'reserve',
  createdDate: null,
  isSkipSend: false,
};

// 카드 금액
export const CustomerMiddlePaymentItemInfoSchema = z.object({
  salesPurchaseHistoryId: z.number(),
  payType: z.string(),
  payMethod: z.string(),
  payAmount: z.number(),
  paidAmountTax: z.number().nullable(),
  paidAmountNoTax: z.number().nullable(),
  payApprovalNo: z.string().nullable(),
  payDate: z.string(),
  cancellationDate: z.string().nullable(),
  payInstallmentMonth: z.string(),
  payStatus: z.boolean(),
  payStatusName: z.string(),
  payUniqueNo: z.string().nullable(),
  paymentType: z.number(),
  paymentTypeName: z.string(),
});

export type PaymentItemInfoType = z.infer<
  typeof CustomerMiddlePaymentItemInfoSchema
>;

export const defaultCustomerMiddlePaymentItemInfo: PaymentItemInfoType = {
  salesPurchaseHistoryId: 0,
  payType: '',
  payMethod: '',
  payAmount: 0,
  paidAmountTax: null,
  paidAmountNoTax: null,
  payApprovalNo: null,
  payDate: '',
  cancellationDate: null,
  payInstallmentMonth: '00',
  payStatus: false,
  payStatusName: '',
  payUniqueNo: null,
  paymentType: 0,
  paymentTypeName: '',
};

// 카드 예약 시간 검증
export const CustomerMiddleReserveValidSchema = z.object({
  reserveId: z.number(),
  franchiseId: z.number(),
  reserveAt: z.string(),
  reserveEndAt: z.string(),
});
export type CustomerMiddleReserveValidType = z.infer<
  typeof CustomerMiddleReserveValidSchema
>;
export const defaultCustomerMiddleReserveValid: CustomerMiddleReserveValidType =
  {
    reserveId: 0,
    franchiseId: 0,
    reserveAt: '',
    reserveEndAt: '',
  };

// AI 상담
export const InquirySchema = z.object({
  customerId: z.number(),
  examDate: z.string(),
  customerAge: z.string().optional(),
  customerGender: z.string().optional(),
  mainComplaint: z.string().optional(),
  occupationEnvironment: z.string().optional(),
  previousExperience: z.string().optional(),
  specialNotes: z.string().optional(),
  hearingFindings: z.string().optional(),
});

export type InquiryType = z.infer<typeof InquirySchema>;

export const defaultInquiry: InquiryType = {
  customerId: 0,
  examDate: '',
  customerAge: '',
  customerGender: '',
  mainComplaint: '',
  occupationEnvironment: '',
  previousExperience: '',
  specialNotes: '',
  hearingFindings: '',
};

export const InquiryReqSchema = z.object({
  customerId: z.number(),
  limit: z.number(),
  pageNo: z.number(),
});
export type InquiryReqType = z.infer<typeof InquiryReqSchema>;
export const defaultInquiryReqSchema: InquiryReqType = {
  customerId: 0,
  limit: 10,
  pageNo: 1,
};

export const InquiryItemSchema = z.object({
  customerConsultId: z.number(),
  customerId: z.number(),
  examDate: z.string(),
  customerAge: z.string().optional(),
  customerGender: z.string().optional(),
  mainComplaint: z.string().optional(),
  occupationEnvironment: z.string().optional(),
  previousExperience: z.string().optional(),
  specialNotes: z.string().optional(),
  hearingFindings: z.string().optional(),
  resultCount: z.number().optional(),
  deleteFlag: z.string().optional(),
  regAt: z.string().optional(),
  modAt: z.string().optional(),
  title: z.string().optional(),
});

export const InquiryListchema = z.object({
  list: z.array(InquiryItemSchema),
  totalCount: z.number(),
});

export type InquiryItemType = z.infer<typeof InquiryItemSchema>;
export type InquiryListType = z.infer<typeof InquiryListchema>;

export const defaultInquiryItem: InquiryItemType = {
  customerConsultId: 0,
  customerId: 0,
  examDate: '',
  customerAge: '',
  customerGender: '',
  mainComplaint: '',
  occupationEnvironment: '',
  previousExperience: '',
  specialNotes: '',
  hearingFindings: '',
  resultCount: 0,
  deleteFlag: '',
  regAt: '',
  modAt: '',
  title: '',
};

export const defaultInquiryResponse: InquiryListType = {
  list: [defaultInquiryItem],
  totalCount: 0,
};
