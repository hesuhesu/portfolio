import { z } from 'zod';
import dayjs from 'dayjs';

export const RevenuesManagementListSearchParamSchema = z.object({
  franchiseId: z.number(),
  purchaseType: z.preprocess((val) => {
    if (val === '') return null;
    if (typeof val === 'string') return Number(val);
    return val;
  }, z.number().nullable()),
  start: z.string(),
  end: z.string(),
  page: z.number(),
  size: z.number(),
  hearingAidInclude: z.boolean().optional(),
  hearingAidExclude: z.boolean().optional(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});
export type RevenuesManagementListSearchParamType = z.infer<
  typeof RevenuesManagementListSearchParamSchema
>;
export const defaultRevenuesManagementListSearchParam: RevenuesManagementListSearchParamType =
  {
    franchiseId: 0,
    purchaseType: null,
    start: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    end: dayjs().format('YYYY-MM-DD'),
    page: 1,
    size: 10,
    hearingAidInclude: true,
    hearingAidExclude: true,
    sortBy: null,
    sortDir: null,
  };

export const RevenuesManagementDetailSchema = z.object({
  purchaseId: z.number(),
  franchiseId: z.number(),
  franchiseName: z.string().optional(),
  purchaseName: z.string(),
  purchaseType: z.string().min(1, '매입종류를 선택해주세요.'),
  purchaseTypeName: z.string().optional(),
  content: z.string(),
  totalAmount: z.number(),
  occurredAt: z.string().min(1, '일자를 선택해주세요.'),
  registeredBy: z.number(),
});
export type RevenuesManagementDetailType = z.infer<
  typeof RevenuesManagementDetailSchema
>;
export const defaultRevenuesManagementDetail: RevenuesManagementDetailType = {
  purchaseId: 0,
  franchiseId: 0,
  franchiseName: '',
  purchaseName: '',
  purchaseType: '',
  purchaseTypeName: '',
  content: '',
  totalAmount: 0,
  occurredAt: '',
  registeredBy: 0,
};

export const RevenuesManagementDetailMapSchema = z.object({
  datas: z.array(RevenuesManagementDetailSchema),
  total: z.number(),
});
export type RevenuesManagementDetailMapType = z.infer<
  typeof RevenuesManagementDetailMapSchema
>;
export const defaultRevenuesManagementDetailMap: RevenuesManagementDetailMapType =
  {
    datas: [],
    total: 0,
  };
