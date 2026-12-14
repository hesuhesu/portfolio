import { z } from 'zod';
import dayjs from 'dayjs';

export const StatisticsManufacturerMarginSearchParamSchema = z.object({
  franchiseId: z.preprocess((val) => {
    if (val === '') {
      return null;
    } else if (typeof val !== 'string') {
      return String(val);
    } else {
      return val;
    }
  }, z.string().nullable()),
  manufacturerId: z.preprocess((val) => {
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
export type StatisticsManufacturerMarginSearchParamType = z.infer<
  typeof StatisticsManufacturerMarginSearchParamSchema
>;
export const defaultStatisticsManufacturerSearchParamMargin: StatisticsManufacturerMarginSearchParamType =
  {
    franchiseId: null,
    manufacturerId: null,
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    page: 1,
    size: 10,
  };

export const StatisticsManufacturerElementSchema = z.object({
  avgHqPrice: z.number(),
  avgMarginAmount: z.number(),
  avgMarginRate: z.number(),
  avgSalePrice: z.number(),
  centerName: z.string(),
  franchiseId: z.number(),
  manufacturerId: z.number(),
  manufacturerName: z.string(),
  productId: z.number(),
  productName: z.string(),
  remark: z.string(),
});
export type StatisticsManufacturerElementType = z.infer<
  typeof StatisticsManufacturerElementSchema
>;
export const defaultStatisticsManufacturerElement: StatisticsManufacturerElementType =
  {
    avgHqPrice: 0,
    avgMarginAmount: 0,
    avgMarginRate: 0,
    avgSalePrice: 0,
    centerName: '',
    franchiseId: 0,
    manufacturerId: 0,
    manufacturerName: '',
    productId: 0,
    productName: '',
    remark: '',
  };

export const StatisticsManufacturerMapSummarySchema = z.object({
  totalHqPrice: z.number(),
  totalMarginAmount: z.number(),
  totalMarginRate: z.number(),
  totalSalePrice: z.number(),
});
export type StatisticsManufacturerMapSummaryType = z.infer<
  typeof StatisticsManufacturerMapSummarySchema
>;
export const defaultStatisticsManufacturerMapSummary: StatisticsManufacturerMapSummaryType =
  {
    totalHqPrice: 0,
    totalMarginAmount: 0,
    totalMarginRate: 0,
    totalSalePrice: 0,
  };

export const StatisticsManufacturerMapSchema = z.object({
  datas: z.array(StatisticsManufacturerElementSchema),
  total: z.number(),
  totalData: StatisticsManufacturerMapSummarySchema,
});
export type StatisticsManufacturerMapType = z.infer<
  typeof StatisticsManufacturerMapSchema
>;
export const defaultStatisticsManufacturerMap: StatisticsManufacturerMapType = {
  datas: [],
  total: 0,
  totalData: defaultStatisticsManufacturerMapSummary,
};
