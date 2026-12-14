import { z } from 'zod';

export const ReturnsListSearchParamSchema = z.object({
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
export type ReturnsListSearchParamType = z.infer<
  typeof ReturnsListSearchParamSchema
>;
export const defaultReturnsListSearchParam: ReturnsListSearchParamType = {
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

export const ReturnsListItemSchema = z.object({
  returnsId: z.number(),
  returnsCode: z.string(),
  managerId: z.number(),
  managerName: z.string(),
  saleId: z.number(),
  customerId: z.number(),
  customerName: z.string(),
  franchiseId: z.number(),
  franchiseName: z.string(),
  returnsAt: z.string(),
  returnsAcceptAt: z.string(),
  returnsRejectAt: z.string(),
  returnsDonePostpaidAt: z.string(),
  returnsCancelAt: z.string(),
  returnsStatus: z.string(),
  returnsType: z.string(),
  productName: z.string(),
  amount: z.string(),
  count: z.number(),
});
export type ReturnsListItemType = z.infer<typeof ReturnsListItemSchema>;
export const defaultReturnsListItem: ReturnsListItemType = {
  returnsId: 0,
  returnsCode: '',
  managerId: 0,
  managerName: '',
  saleId: 0,
  customerId: 0,
  customerName: '',
  franchiseId: 0,
  franchiseName: '',
  returnsAt: '',
  returnsAcceptAt: '',
  returnsRejectAt: '',
  returnsDonePostpaidAt: '',
  returnsCancelAt: '',
  returnsStatus: '',
  returnsType: '',
  productName: '',
  amount: '',
  count: 0,
};

export const ReturnsListMapSchema = z.object({
  datas: z.array(ReturnsListItemSchema),
  total: z.number(),
});
export type ReturnsListMapType = z.infer<typeof ReturnsListMapSchema>;
export const defaultReturnsListMap: ReturnsListMapType = {
  datas: [],
  total: 0,
};

export const ReturnsDetailSchema = z.object({
  returnsId: z.number(),
  returnsCode: z.string(),
  managerId: z.number(),
  managerName: z.string(),
  saleId: z.number(),
  experienceId: z.number(),
  franchiseId: z.number(),
  franchiseName: z.string(),
  customerId: z.number(),
  customerName: z.string(),
  handlerId: z.number(),
  handlerName: z.string(),
  saleCode: z.string(),
  saleDate: z.string(),
  returnsAt: z.string().datetime(),
  returnsAcceptAt: z.string().datetime(),
  returnsRejectAt: z.string().datetime(),
  returnsDonePostpaidAt: z.string().datetime(),
  returnsCancelAt: z.string().datetime(),
  returnsStatus: z.string(),
  returnsType: z.string(),
  returnsTypeName: z.string(),
});
export type ReturnsDetailType = z.infer<typeof ReturnsDetailSchema>;
export const defaultReturnsDetail: ReturnsDetailType = {
  returnsId: 0,
  returnsCode: '',
  managerId: 0,
  managerName: '',
  saleId: 0,
  experienceId: 0,
  franchiseId: 0,
  franchiseName: '',
  handlerId: 0,
  handlerName: '',
  customerId: 0,
  customerName: '',
  saleCode: '',
  saleDate: '',
  returnsAt: '',
  returnsAcceptAt: '',
  returnsRejectAt: '',
  returnsDonePostpaidAt: '',
  returnsCancelAt: '',
  returnsStatus: '',
  returnsType: '',
  returnsTypeName: '',
};

export const ReturnsDetailItemSchema = z.object({
  returnsItemId: z.number(),
  inventoryId: z.number(),
  serialNumber: z.string(),
  ordersItemId: z.number(),
  ordersId: z.number(),
  ordersItemPurchaseUnitPrice: z.number(),
  hearingAidRoyalty: z.number(),
  ordersData: z.any(), // GetOrdersDataSchema 사용 시 교체
  productId: z.number(),
  productData: z.any(), // ProductDetailDataSchema 사용 시 교체
  remark: z.string(),
  returnDday: z.number().nullable().optional(),
});
export type ReturnsDetailItemType = z.infer<typeof ReturnsDetailItemSchema>;
export const defaultReturnsDetailItem: ReturnsDetailItemType = {
  returnsItemId: 0,
  inventoryId: 0,
  serialNumber: '',
  ordersItemId: 0,
  ordersId: 0,
  ordersItemPurchaseUnitPrice: 0,
  hearingAidRoyalty: 0,
  ordersData: z.any(), // GetOrdersDataSchema 사용 시 교체
  productId: 0,
  productData: z.any(), // ProductDetailDataSchema 사용 시 교체
  remark: '',
  returnDday: null,
};

/** R 등록 폼 — 비고를 택배사·송장번호·비고 입력란으로 분리 */
export type ReturnsCreateItemFormType = ReturnsDetailItemType & {
  courierCompany: string;
  trackingNumber: string;
  remarkNote: string;
};

export const ReturnsDetailMapSchema = z.object({
  returnsDetailData: ReturnsDetailSchema,
  returnsDetailItemList: z.array(ReturnsDetailItemSchema),
});
export type ReturnsDetailMapType = z.infer<typeof ReturnsDetailMapSchema>;
export const defaultReturnsDetailMap: ReturnsDetailMapType = {
  returnsDetailData: defaultReturnsDetail,
  returnsDetailItemList: [],
};

export const ReturnsUpdateStatusSchema = z.object({
  returnsIdList: z.array(z.number()),
  newStatus: z.number(),
});
export type ReturnsUpdateStatusType = z.infer<typeof ReturnsUpdateStatusSchema>;
export const defaultReturnsUpdateStatus: ReturnsUpdateStatusType = {
  returnsIdList: [],
  newStatus: 0,
};
