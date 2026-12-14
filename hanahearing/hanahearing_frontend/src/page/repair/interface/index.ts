import { z } from 'zod';
import {
  CustomerMiddlePaymentItemInfoSchema,
  CustomerMiddleRepairSchema,
} from '../../customer/detail/middle/interface';
import { SaleVanReceiveDataSchema } from '../../sales/interface';

export const RepairSchema = z.object({
  repairId: z.number().nullable().optional(),
  customerId: z.number(),
  customerBirth: z.string(),
  managerId: z.number(),
  managerName: z.string(),
  franchiseId: z.number(),
  hearingAidInfoId: z.number(),
  hearingAidInfo: CustomerMiddleRepairSchema.nullable(),
  repairDate: z.string(),
  repairType: z.string(),
  paymentType: z.string(),
  productSymptomsAidStatus: z.string(),
  productSymptomsSoundQuality: z.string(),
  productSymptomsFunction: z.string(),
  productSymptomsShellStatus: z.string(),
  productSymptomsConsultation: z.string(),
  shellReworkColor: z.string(),
  shellReworkSide: z.string(),
  shellReworkOption: z.string(),
  deliveryDate: z.string().nullable().optional(),
  isDelivered: z.boolean().optional(),
  content: z.string().nullable().optional(),
  remark: z.string().nullable().optional(),
  repairPrice: z.string(),
  repairStatus: z.string(),
  repairStatusName: z.string(),
  franchiseName: z.string(),
  repairTypeName: z.string(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  createdDate: z.string(),
  productSymptomsAidStatusName: z.string(),
  productSymptomsSoundQualityName: z.string(),
  productSymptomsFunctionName: z.string(),
  productSymptomsShellStatusName: z.string(),
  productSymptomsConsultationName: z.string(),
  shellReworkColorName: z.string(),
  shellReworkSideName: z.string(),
  shellReworkOptionName: z.string(),
  paymentItemInfo: z.array(CustomerMiddlePaymentItemInfoSchema),
  delivered: z.boolean(),
  paymentTypeName: z.string(),
  receiptDate: z.string(),
});
export type RepairType = z.infer<typeof RepairSchema>;
export const defaultRepair: RepairType = {
  repairId: null,
  customerId: 0,
  customerBirth: '',
  managerId: 0,
  managerName: '',
  franchiseId: 0,
  hearingAidInfoId: 0,
  hearingAidInfo: null,
  repairDate: '',
  repairType: '',
  paymentType: '',
  productSymptomsAidStatus: '',
  productSymptomsSoundQuality: '',
  productSymptomsFunction: '',
  productSymptomsShellStatus: '',
  productSymptomsConsultation: '',
  shellReworkColor: '',
  shellReworkSide: '',
  shellReworkOption: '',
  deliveryDate: null,
  isDelivered: false,
  content: '',
  remark: '',
  repairPrice: '',
  repairStatus: '',
  repairStatusName: '',
  franchiseName: '',
  repairTypeName: '',
  customerName: '',
  createdDate: '',
  productSymptomsAidStatusName: '',
  productSymptomsSoundQualityName: '',
  productSymptomsFunctionName: '',
  productSymptomsShellStatusName: '',
  productSymptomsConsultationName: '',
  shellReworkColorName: '',
  shellReworkSideName: '',
  shellReworkOptionName: '',
  paymentItemInfo: [],
  delivered: false,
  paymentTypeName: '',
  receiptDate: '',
};

// 결제 요청 - 수리
export const RepairRequestPaymentSchema = z.object({
  repairId: z.number().optional(),
  paidAmount: z.number().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  paymentType: z.number().optional(),
  installmentMonth: z.string(),
  requestPaymentReceiveData: SaleVanReceiveDataSchema.nullable(),
  repairDate: z.string().optional(),
  correlationId: z.string().optional(),
  clientSource: z.enum(['DESKTOP', 'MOBILE']).optional(),
});
export type RepairRequestPaymentType = z.infer<
  typeof RepairRequestPaymentSchema
>;
export const defaultRepairRequestPayment: RepairRequestPaymentType = {
  repairId: undefined,
  paidAmount: 0,
  paidAmountTax: 0,
  paidAmountNoTax: 0,
  paymentType: 1,
  installmentMonth: '00',
  requestPaymentReceiveData: null,
};

// 판매 결제 품목 정보 - 수리
export const RepairPayItemSchema = z.object({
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
export type RepairPayItemType = z.infer<typeof RepairPayItemSchema>;
export const defaultRepairPayItem: RepairPayItemType = {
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

// 결제 취소(부분 취소) 요청 - 수리
export const RepairCancelPaymentSchema = z.object({
  repairId: z.number().optional(),
  salesPurchaseHistoryId: z.number().optional(),
  paymentType: z.string().optional(),
  isCancelSkipVan: z.boolean().optional(),
  paidAmountTax: z.number().optional(),
  paidAmountNoTax: z.number().optional(),
  requestPaymentReceiveData: SaleVanReceiveDataSchema.nullable(),
});
export type RepairCancelPaymentType = z.infer<typeof RepairCancelPaymentSchema>;
export const defaultRepairCancelPayment: RepairCancelPaymentType = {
  repairId: undefined,
  salesPurchaseHistoryId: undefined,
  paymentType: undefined,
  isCancelSkipVan: false,
  paidAmountTax: undefined,
  paidAmountNoTax: undefined,
  requestPaymentReceiveData: null,
};

// 판매 취소(전체 취소) 품목 요청
export const RepairRefundItemSchema = z.object({
  inventoryId: z.number().optional(),
  refundType: z.number().optional(),
});
export type RepairRefundItemType = z.infer<typeof RepairRefundItemSchema>;
export const defaultRepairRefundItem = {
  inventoryId: null,
  refundType: null,
};

export const RepairRefundSchema = z.object({
  repairId: z.number().optional(),
});
export type RepairRefundType = z.infer<typeof RepairRefundSchema>;
export const defaultRepairRefund = {
  repairId: null,
};
