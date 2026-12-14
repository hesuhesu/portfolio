import { z } from 'zod';
import dayjs from 'dayjs';

export const RevenuesListSearchParamSchema = z.object({
  franchiseId: z.number(),
  startMonth: z.string(),
  endMonth: z.string(),
  page: z.number(),
  size: z.number(),
});
export type RevenuesListSearchParamType = z.infer<
  typeof RevenuesListSearchParamSchema
>;
export const defaultRevenuesListSearchParam: RevenuesListSearchParamType = {
  franchiseId: 0,
  startMonth: dayjs().subtract(6, 'month').format('YYYY-MM'),
  endMonth: dayjs().format('YYYY-MM'),
  page: 1,
  size: 10,
};

export const RevenuesListElementSchema = z.object({
  month: z.string(),
  franchiseID: z.string(),
  franchiseName: z.string(),
  totalSales: z.number(),
  totalPurchase: z.number(),
  profit: z.number(),
});
export type RevenuesListElementType = z.infer<typeof RevenuesListElementSchema>;
export const defaultRevenuesListElement: RevenuesListElementType = {
  month: '',
  franchiseID: '',
  franchiseName: '',
  totalSales: 0,
  totalPurchase: 0,
  profit: 0,
};

export const RevenuesListMapSchema = z.object({
  datas: z.array(RevenuesListElementSchema),
  total: z.number(),
});
export type RevenuesListMapType = z.infer<typeof RevenuesListMapSchema>;
export const defaultRevenuesListMap: RevenuesListMapType = {
  datas: [],
  total: 0,
};
