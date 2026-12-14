import { z } from 'zod';
import { ProductManagementDetailSchema } from '../../product/management/interface/detail';

export const SaleListSearchParamSchema = z.object({
  franchiseId: z.string().nullable(),
  startDate: z.string(),
  endDate: z.string(),
  keyword: z.string(),
  pageNo: z.number(),
  limit: z.number(),
  hearingAidInclude: z.boolean().optional(),
  hearingAidExclude: z.boolean().optional(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});
export type SaleListSearchParamType = z.infer<typeof SaleListSearchParamSchema>;
export const defaultSaleListSearchParam: SaleListSearchParamType = {
  franchiseId: null,
  startDate: '',
  endDate: '',
  keyword: '',
  pageNo: 1,
  limit: 10,
  hearingAidInclude: true,
  hearingAidExclude: true,
  sortBy: null,
  sortDir: null,
};

export const SaleListItemSchema = z.object({
  saleId: z.number().nullable(),
  experienceId: z.number().nullable().optional(),
  franchiseId: z.number().nullable().optional(),
  saleNumber: z.string(),
  productName: z.string(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  saleStatus: z.string().optional(),
  price: z.number(),
  delivered: z.boolean().optional(),
  saleDate: z.string(),
  count: z.number(),
});
export type SaleListItemType = z.infer<typeof SaleListItemSchema>;
export const defaultSaleListItem: SaleListItemType = {
  saleId: null,
  experienceId: null,
  franchiseId: null,
  saleNumber: '',
  productName: '',
  customerName: '',
  saleStatus: 'PENDING',
  price: 0,
  delivered: false,
  saleDate: '',
  count: 0,
};

export const SaleListMapSchema = z.object({
  datas: z.array(SaleListItemSchema),
  total: z.number(),
  totalPrice: z.number().optional(),
});
export type SaleListMapType = z.infer<typeof SaleListMapSchema>;
export const defaultSaleListMap: SaleListMapType = {
  datas: [],
  total: 0,
  totalPrice: 0,
};

export const SaleStatusPriceSchema = z.object({
  status: z.string(),
  totalPrice: z.number(),
});
export type SaleStatusPriceType = z.infer<typeof SaleStatusPriceSchema>;

export const SaleBasicSchema = z.object({
  customerId: z.number(),
  customerName: z.string().optional(),
  customerBirth: z.string(),
  customerPhoneNumber: z.string().optional(),
  franchiseId: z.number(),
  franchiseName: z.string(),
  saleDate: z.string(),
  createdDate: z.string(),
  comment: z.string().optional(),
  saleId: z.number().optional(),
  saleStatus: z.string().optional(),
  saleCode: z.string().optional(),
  managerId: z.number().optional(),
  managerName: z.string().optional(),
  deliveryDate: z.string(),
  delivered: z.boolean().optional(),
  deliveredDate: z.string(),
  signatureOriginal: z.string(),
  signatureUploaded: z.string(),
  isApplied: z.boolean().optional(),
  appliedDate: z.string(),
  signatureApplyOriginal: z.string(),
  signatureApplyUploaded: z.string(),
});
export type SaleBasicType = z.infer<typeof SaleBasicSchema>;
export const defaultSaleBasic: SaleBasicType = {
  customerId: 0,
  customerName: '',
  customerBirth: '',
  customerPhoneNumber: '',
  franchiseId: 0,
  franchiseName: '',
  saleDate: '',
  createdDate: '',
  comment: '',
  saleId: undefined,
  saleStatus: 'PENDING',
  saleCode: '',
  managerId: undefined,
  managerName: '',
  deliveryDate: '',
  delivered: false,
  deliveredDate: '',
  signatureOriginal: '',
  signatureUploaded: '',
  isApplied: false,
  appliedDate: '',
  signatureApplyOriginal: '',
  signatureApplyUploaded: '',
};

// 판매 재고 정보
export const SaleItemSchema = z.object({
  saleDetailId: z.number().optional(),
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
  taxType: z.string().optional(),
  inventoryStatusIncoming: z.string().optional(),
  returnDday: z.number().nullable().optional(),
});
export type SaleItemType = z.infer<typeof SaleItemSchema>;
export const defaultSaleItem: SaleItemType = {
  saleDetailId: undefined,
  inventoryId: null,
  productId: 0,
  productName: '',
  side: '',
  hideSide: '',
  color: '',
  warrantyPeriod: '',
  payAmount: '',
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
  taxType: '',
  inventoryStatusIncoming: undefined,
  returnDday: null,
};

// 판매 결제 품목 정보
export const SalePayItemSchema = z.object({
  saleId: z.number().optional(),
  customerId: z.number().optional(),
  salesPurchaseHistoryId: z.number().nullable(),
  payType: z.string().nullable(),
  paymentType: z.string().nullable(),
  paymentTypeName: z.string().nullable(),
  payMethod: z.string().nullable(),
  payAmount: z.number().nullable(),
  payDate: z.string().nullable(),
  modifiedPayDate: z.string().nullable(),
  cancellationDate: z.string().nullable(),
  payStatus: z.boolean(),
  payStatusName: z.string(),
  payInstallmentMonth: z.string().nullable(),
  payApprovalNo: z.string().nullable(),
  payUniqueNo: z.string().nullable(),
  paidAmountNoTax: z.number().nullable(),
  paidAmountTax: z.number().nullable(),
});
export type SalePayItemType = z.infer<typeof SalePayItemSchema>;
export const defaultSalePayItem: SalePayItemType = {
  saleId: undefined,
  customerId: undefined,
  salesPurchaseHistoryId: null,
  payType: null,
  paymentType: null,
  paymentTypeName: null,
  payMethod: null,
  payAmount: null,
  payDate: null,
  modifiedPayDate: null,
  cancellationDate: null,
  payStatus: false,
  payStatusName: '',
  payInstallmentMonth: null,
  payApprovalNo: null,
  payUniqueNo: null,
  paidAmountNoTax: null,
  paidAmountTax: null,
};

// 판매 결제 정보
export const SalePayItemMapSchema = z.object({
  totalAmount: z.string().nullable(),
  paidAmount: z.string().nullable(),
  unpaidAmount: z.string().nullable(),
  payItemDataList: z.array(SalePayItemSchema),
});
export type SalePayItemMapType = z.infer<typeof SalePayItemMapSchema>;
export const defaultSalePayItemMap: SalePayItemMapType = {
  totalAmount: null,
  paidAmount: null,
  unpaidAmount: null,
  payItemDataList: [],
};

// 판매 (체험 상세는 백엔드가 동일 DTO로 내려주며 detailSource·experienceId로 구분)
export const SaleSchema = z.object({
  basicData: SaleBasicSchema.nullable(),
  itemDataList: z.array(SaleItemSchema),
  payData: SalePayItemMapSchema.nullable(),
  detailSource: z.enum(['SALE', 'EXPERIENCE']).optional(),
  experienceId: z.number().nullable().optional(),
});
export type SaleType = z.infer<typeof SaleSchema>;
export const defaultSale: SaleType = {
  basicData: null,
  itemDataList: [],
  payData: null,
  detailSource: 'SALE',
  experienceId: null,
};

// 판매 재고 선택 검색 파라미터
export const SaleInventorySearchParamSchema = z.object({
  franchiseId: z.preprocess(
    (val) => (typeof val === 'string' ? Number(val) : val),
    z.number(),
  ),
  manufacturerId: z.preprocess(
    (val) => (typeof val === 'string' ? Number(val) : val),
    z
      .number()
      .transform((v) => (v == 0 ? null : v))
      .nullable(),
  ),
  productName: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  typeId: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  /** 보청기 구분: CH=충전형, BA=배터리형 */
  chargingType: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  isOnlyNormal: z.boolean(),
  page: z.number(),
  size: z.number(),
  oic: z.boolean().optional(),
});
export type SaleInventorySearchParamType = z.infer<
  typeof SaleInventorySearchParamSchema
>;
export const defaultSaleInventorySearchParam: SaleInventorySearchParamType = {
  franchiseId: 0,
  manufacturerId: null,
  productName: null,
  typeId: null,
  chargingType: null,
  isOnlyNormal: true,
  page: 1,
  size: 10,
};

// 단말기 리턴 타입
export const SaleVanReceiveDataSchema = z.object({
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
export type SaleVanReceiveDataType = z.infer<typeof SaleVanReceiveDataSchema>;

// 결제 요청
export const SaleRequestPaymentSchema = z.object({
  userId: z.number().optional(),
  saleId: z.number().optional(),
  paidAmount: z.number().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  paymentType: z.number().optional(),
  installmentMonth: z.string(),
  requestPaymentReceiveData: SaleVanReceiveDataSchema.nullable(),
  isSkipSend: z.boolean(),
  correlationId: z.string().optional(),
  clientSource: z.enum(['DESKTOP', 'MOBILE']).optional(),
});
export type SaleRequestPaymentType = z.infer<typeof SaleRequestPaymentSchema>;
export const defaultSaleRequestPayment: SaleRequestPaymentType = {
  userId: undefined,
  saleId: undefined,
  paidAmount: 0,
  paidAmountTax: 0,
  paidAmountNoTax: 0,
  paymentType: 1,
  installmentMonth: '00',
  requestPaymentReceiveData: null,
  isSkipSend: false,
};

// 결제 취소(부분 취소) 요청
export const SaleCancelPaymentSchema = z.object({
  saleId: z.number().optional(),
  customerId: z.number().optional(),
  salesPurchaseHistoryId: z.number().optional(),
  paymentType: z.string().optional(),
  isCancelSkipVan: z.boolean().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  requestPaymentReceiveData: SaleVanReceiveDataSchema.nullable(),
});
export type SaleCancelPaymentType = z.infer<typeof SaleCancelPaymentSchema>;
export const defaultSaleCancelPayment: SaleCancelPaymentType = {
  saleId: undefined,
  customerId: undefined,
  salesPurchaseHistoryId: undefined,
  paymentType: undefined,
  isCancelSkipVan: false,
  paidAmountTax: 0,
  paidAmountNoTax: 0,
  requestPaymentReceiveData: null,
};

// 판매 취소(전체 취소) 품목 요청
export const SaleRefundItemSchema = z.object({
  inventoryId: z.number().optional(),
  refundType: z.number().optional(),
  /** 공장반품 시 택배사|송장번호|비고 직렬화 값 */
  remark: z.string().optional(),
});
export type SaleRefundItemType = z.infer<typeof SaleRefundItemSchema>;
export const defaultSaleRefundItem = {
  inventoryId: null,
  refundType: null,
  remark: undefined,
};

export const SaleRefundSchema = z.object({
  saleId: z.number().optional(),
  customerId: z.number().optional(),
  refundSaleItemDataList: z.array(SaleRefundItemSchema),
});
export type SaleRefundType = z.infer<typeof SaleRefundSchema>;
export const defaultSaleRefund = {
  saleId: null,
  customerId: null,
  refundSaleItemDataList: [],
};
