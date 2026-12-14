import { z } from 'zod';
import dayjs from 'dayjs';

export const StatisticsFranchiseMarginSearchParamSchema = z.object({
  manufacturerId: z.preprocess((val) => {
    if (val === '') {
      return null;
    } else if (typeof val !== 'string') {
      return String(val);
    } else {
      return val;
    }
  }, z.string().nullable()),
  franchiseId: z.preprocess((val) => {
    if (val === '') {
      return null;
    } else if (typeof val !== 'string') {
      return String(val);
    } else {
      return val;
    }
  }, z.string().nullable()),
  startDate: z.string(),
  endDate: z.string(),
  page: z.number(),
  size: z.number(),
});
export type StatisticsFranchiseMarginSearchParamType = z.infer<
  typeof StatisticsFranchiseMarginSearchParamSchema
>;
export const defaultStatisticsFranchiseSearchParamMargin: StatisticsFranchiseMarginSearchParamType =
  {
    manufacturerId: null,
    franchiseId: null,
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    page: 1,
    size: 10,
  };

export const StatisticsFranchiseElementSchema = z.object({
  centerName: z.string(),
  franchiseId: z.number(),
  totalHqPrice: z.number(),
  totalMarginAmount: z.number(),
  totalMarginRate: z.number(),
  totalSalePrice: z.number(),
  remark: z.string(),
});
export type StatisticsFranchiseElementType = z.infer<
  typeof StatisticsFranchiseElementSchema
>;
export const defaultStatisticsFranchiseElement: StatisticsFranchiseElementType =
  {
    centerName: '',
    franchiseId: 0,
    totalHqPrice: 0,
    totalMarginAmount: 0,
    totalMarginRate: 0,
    totalSalePrice: 0,
    remark: '',
  };

export const StatisticsFranchiseMapSchema = z.object({
  datas: z.array(StatisticsFranchiseElementSchema),
  total: z.number(),
});
export type StatisticsFranchiseMapType = z.infer<
  typeof StatisticsFranchiseMapSchema
>;
export const defaultStatisticsFranchiseMap: StatisticsFranchiseMapType = {
  datas: [],
  total: 0,
};
