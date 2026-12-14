import { z } from 'zod';
import { FileTypeSchema } from '../../../../common/types/file';

// ProductManagementListSearchParam
export const ProductManagementListSearchParamSchema = z.object({
  franchiseId: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  categoryId: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  manufacturerId: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  platformId: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  typeValue: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  outputValue: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  /** 보청기 구분: CH=충전형, BA=배터리형 (백엔드 chargingType) */
  chargingType: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  productName: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  serialNumber: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  isPromotion: z.preprocess((v) => {
    if (v === 'true') return true;
    if (v === 'false') return null;
    if (v === false) return null;
    return v;
  }, z.boolean().nullable()),
  isSubsidy: z.preprocess((v) => {
    if (v === 'true') return true;
    if (v === 'false') return null;
    if (v === false) return null;
    return v;
  }, z.boolean().nullable()),
  page: z.number(),
  size: z.number(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
  searchType: z.preprocess(
    (v) => (typeof v === 'string' ? Number(v) : v),
    z.number(),
  ),
  manufacturerName: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
});
export type ProductManagementListSearchParamType = z.infer<
  typeof ProductManagementListSearchParamSchema
>;

export const defaultProductManagementListSearchParam: ProductManagementListSearchParamType =
  {
    franchiseId: null,
    categoryId: null,
    manufacturerId: null,
    platformId: null,
    typeValue: null,
    outputValue: null,
    chargingType: null,
    productName: null,
    serialNumber: null,
    isPromotion: null,
    isSubsidy: null,
    page: 1,
    size: 10,
    sortBy: null,
    sortDir: null,
    searchType: 1,
    manufacturerName: null,
  };

// ProductManagementListFilterFranchise
export const ProductManagementListFilterFranchiseSchema = z.object({
  franchiseId: z.number(),
  centerName: z.string(),
});
export const ProductManagementListFilterFranchiseListSchema = z.array(
  ProductManagementListFilterFranchiseSchema,
);
export type ProductManagementListFilterFranchiseType = z.infer<
  typeof ProductManagementListFilterFranchiseSchema
>;
export type ProductManagementListFilterFranchiseListType = z.infer<
  typeof ProductManagementListFilterFranchiseListSchema
>;

// ProductManagementListFilterCategory
export const ProductManagementListFilterCategorySchema = z.object({
  productCategoryId: z.string(),
  productCategoryName: z.string(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterCategoryListSchema = z.array(
  ProductManagementListFilterCategorySchema,
);
export type ProductManagementListFilterCategoryType = z.infer<
  typeof ProductManagementListFilterCategorySchema
>;
export type ProductManagementListFilterCategoryListType = z.infer<
  typeof ProductManagementListFilterCategoryListSchema
>;

// ProductManagementListFilterManufacturer
export const ProductManagementListFilterManufacturerSchema = z.object({
  manufacturerId: z.string(),
  manufacturerName: z.string(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterManufacturerListSchema = z.array(
  ProductManagementListFilterManufacturerSchema,
);
export type ProductManagementListFilterManufacturerType = z.infer<
  typeof ProductManagementListFilterManufacturerSchema
>;
export type ProductManagementListFilterManufacturerListType = z.infer<
  typeof ProductManagementListFilterManufacturerListSchema
>;

// ProductManagementListFilterPlatform
export const ProductManagementListFilterPlatformSchema = z.object({
  platformId: z.number(),
  platformName: z.string(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterPlatformListSchema = z.array(
  ProductManagementListFilterPlatformSchema,
);
export type ProductManagementListFilterPlatformType = z.infer<
  typeof ProductManagementListFilterPlatformSchema
>;
export type ProductManagementListFilterPlatformListType = z.infer<
  typeof ProductManagementListFilterPlatformListSchema
>;

// ProductManagementListFilterType
export const ProductManagementListFilterTypeSchema = z.object({
  hearingAidTypeId: z.string(),
  hearingAidType: z.string(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterTypeListSchema = z.array(
  ProductManagementListFilterTypeSchema,
);
export type ProductManagementListFilterTypeType = z.infer<
  typeof ProductManagementListFilterTypeSchema
>;
export type ProductManagementListFilterTypeListType = z.infer<
  typeof ProductManagementListFilterTypeListSchema
>;

// ProductManagementListFilterOutput
export const ProductManagementListFilterOutputSchema = z.object({
  hearingAidOutputId: z.string(),
  hearingAidOutput: z.string(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterOutputListSchema = z.array(
  ProductManagementListFilterOutputSchema,
);
export type ProductManagementListFilterOutputType = z.infer<
  typeof ProductManagementListFilterOutputSchema
>;
export type ProductManagementListFilterOutputListType = z.infer<
  typeof ProductManagementListFilterOutputListSchema
>;

// ProductManagementListFilterBattery
export const ProductManagementListFilterBatterySchema = z.object({
  hearingAidBatteryId: z.any(),
  hearingAidBattery: z.any(),
  deleteFlag: z.boolean(),
});
export const ProductManagementListFilterBatteryListSchema = z.array(
  ProductManagementListFilterBatterySchema,
);
export type ProductManagementListFilterBatteryType = z.infer<
  typeof ProductManagementListFilterBatterySchema
>;
export type ProductManagementListFilterBatteryListType = z.infer<
  typeof ProductManagementListFilterBatteryListSchema
>;

// ProductManagementListMap
export const ProductManagementListMapSchema = z.object({
  total: z.number(),
  items: z.array(z.lazy(() => ProductManagementListElementSchema)), // 밑에 있음
});
export type ProductManagementListMapType = z.infer<
  typeof ProductManagementListMapSchema
>;

export const defaultProductManagementListMap: ProductManagementListMapType = {
  total: 0,
  items: [],
};

// ProductManagementListElement
export const ProductManagementListElementSchema = z.object({
  productData: z.object({
    productId: z.number().nullable(),
    productCode: z.string().nullable(),
    categoryId: z.number().nullable(),
    categoryName: z.string().nullable(),
    manufacturerId: z.number().nullable(),
    manufacturerName: z.string().nullable(),
    platformId: z.number().nullable(),
    platformName: z.string().nullable(),
    productName: z.string().nullable(),
    hqPrice: z.number().nullable(),
    phPrice: z.number().nullable(),
    franchisePrice: z.number().nullable(),
    newFranchisePrice: z.number().nullable(),
    specialPrice1: z.number().nullable(),
    specialPrice2: z.number().nullable(),
    promotionPrice: z.number().nullable(),
    promotion: z.boolean().nullable(),
    promotionStartDate: z.string().nullish(),
    promotionEndDate: z.string().nullish(),
    available: z.boolean().nullable(),
    canSubsidy: z.boolean().nullable(),
    updatedAt: z.string().nullable(), // YYYY-MM-DD 형태의 LocalDate는 string으로 처리
    hearingAidTypeKor: z.string().nullable(),
    hearingAidTypeKorName: z.string().nullable(),
    hearingAidType: z.string().nullable(),
    hearingAidTypeName: z.string().nullable(),
    battery: z.string().nullable(),
    batteryName: z.string().nullable(),
    warrantyPeriod: z.number().nullable(),
    hearingAidOutput: z.string().nullable(),
    hearingAidOutputNameList: z.array(z.string()).nullable(),
    serialNumberList: z.array(z.string()).nullable(),
    phPriceMargin: z.number().nullable(),
    franchisePriceMargin: z.number().nullable(),
    newFranchisePriceMargin: z.number().nullable(),
    specialPrice1Margin: z.number().nullable(),
    specialPrice2Margin: z.number().nullable(),
    promotionPriceMargin: z.number().nullable(),
    phPricePromotionCostMargin: z.number().nullable().optional(),
    franchisePricePromotionCostMargin: z.number().nullable().optional(),
    newFranchisePricePromotionCostMargin: z.number().nullable().optional(),
    specialPrice1PromotionCostMargin: z.number().nullable().optional(),
    specialPrice2PromotionCostMargin: z.number().nullable().optional(),
    promotionPricePromotionCostMargin: z.number().nullable().optional(),
  }),
  thumbnail: FileTypeSchema.nullable(),
});
export type ProductManagementListElementType = z.infer<
  typeof ProductManagementListElementSchema
>;
