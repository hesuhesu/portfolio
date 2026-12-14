import { z } from 'zod';

export const RevenuesMonthSearchParamSchema = z.object({
  type: z.number().nullable(),
  franchiseId: z.preprocess((val) => {
    if (typeof val === 'string') return Number(val);
    if (val === '') return null;
    return val;
  }, z.number().nullable()),
  start: z.string(),
  end: z.string(),
  page: z.number(),
  size: z.number(),
});
export type RevenuesMonthSearchParamType = z.infer<
  typeof RevenuesMonthSearchParamSchema
>;
export const defaultRevenuesMonthSearchParam: RevenuesMonthSearchParamType = {
  type: null,
  franchiseId: 0,
  start: '',
  end: '',
  page: 1,
  size: 10,
};

export const RevenuesMonthElementSchema = z.object({
  salesPurchaseHistoryId: z.number().int(),
  franchiseId: z.number().int(),
  franchiseName: z.string(),
  type: z.string(),
  details: z.string(),
  content: z.string(),
  occurredAt: z.string(),
  totalAmount: z.number(),
  remark: z.string(),
});
export type RevenuesMonthElementType = z.infer<
  typeof RevenuesMonthElementSchema
>;
export const defaultRevenuesMonthElement: RevenuesMonthElementType = {
  salesPurchaseHistoryId: 0,
  franchiseId: 0,
  franchiseName: '',
  type: '',
  details: '',
  content: '',
  occurredAt: '',
  totalAmount: 0,
  remark: '',
};

export const RevenuesMonthMapSchema = z.object({
  datas: z.array(RevenuesMonthElementSchema),
  summary: z.object({
    totalPurchaseAmount: z.number(),
    totalSaleAmount: z.number(),
  }),
  total: z.number(),
});
export type RevenuesMonthMapType = z.infer<typeof RevenuesMonthMapSchema>;
export const defaultRevenuesMonthMap: RevenuesMonthMapType = {
  datas: [],
  summary: {
    totalPurchaseAmount: 0,
    totalSaleAmount: 0,
  },
  total: 0,
};
