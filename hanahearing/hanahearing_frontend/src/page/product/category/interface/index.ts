import { z } from 'zod';

export type ProductCategoryElementType = {
  id: number;
  name: string;
  depth: number;
  upperId: number | null;
  upperName: string | null;
  existLower: boolean;
  existLowerLower: boolean;
  type: string;
  lowerCategoryList: ProductCategoryElementType[] | null;
};
export const ProductCategoryElementSchema: z.ZodType<ProductCategoryElementType> =
  z.object({
    id: z.number(),
    name: z.string(),
    depth: z.number(),
    upperId: z.number().nullable(),
    upperName: z.string().nullable(),
    existLower: z.boolean(),
    existLowerLower: z.boolean(),
    type: z.string(),
    lowerCategoryList: z
      .array(z.lazy(() => ProductCategoryElementSchema))
      .nullable(),
  });
export const defaultProductCategoryElement: ProductCategoryElementType = {
  id: 0,
  name: '',
  depth: 1,
  upperId: null,
  upperName: null,
  existLower: false,
  existLowerLower: false,
  type: '',
  lowerCategoryList: [],
};

export const ProductCategoryMapSchema = z.object({
  outputTree: z.array(ProductCategoryElementSchema),
  platformTree: z.array(ProductCategoryElementSchema),
  typeTree: z.array(ProductCategoryElementSchema),
  batteryTree: z.array(ProductCategoryElementSchema),
});
export type ProductCategoryMapType = z.infer<typeof ProductCategoryMapSchema>;
export const defaultProductCategoryMap: ProductCategoryMapType = {
  outputTree: [],
  platformTree: [],
  typeTree: [],
  batteryTree: [],
};

export const ProductCategoryManufacturerSchema = z.object({
  productCategoryId: z.number().nullable(),
  productCategoryName: z.string().nullable(),
  manufacturerId: z.number(),
  manufacturerName: z.string(),
  categoryName: z.string(),
  categoryCode: z.string().nullable(),
  parentCategoryId: z.number().nullable(),
  parentCategoryName: z.string().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),

  logoFile: z
    .object({
      fileKey: z.string(),
      fileUrl: z.string(),
      fileOrgName: z.string(),
      manufacturerId: z.string(),
    })
    .nullable(),
});
export type ProductCategoryManufacturerType = z.infer<
  typeof ProductCategoryManufacturerSchema
>;
export const defaultProductCategoryManufacturer: ProductCategoryManufacturerType =
  {
    productCategoryId: null,
    productCategoryName: null,
    manufacturerId: 0,
    manufacturerName: '',
    categoryName: '',
    categoryCode: null,
    parentCategoryId: null,
    parentCategoryName: null,
    createdAt: null,
    updatedAt: null,

    logoFile: null,
  };

export const ProductCategoryPlatformSchema = z.object({
  manufacturerId: z.coerce.number(),
  manufacturerName: z.string(),
  platformId: z.number(),
  platformName: z.string(),
  categoryName: z.string(),
  categoryCode: z.string().nullable(),
  parentCategoryId: z.coerce.number(),
  parentCategoryName: z.string(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  canSubsidy: z.boolean(),
});
export type ProductCategoryPlatformType = z.infer<
  typeof ProductCategoryPlatformSchema
>;
export const defaultProductCategoryPlatform: ProductCategoryPlatformType = {
  manufacturerId: 0,
  manufacturerName: '',
  platformId: 0,
  platformName: '',
  categoryName: '',
  categoryCode: '',
  parentCategoryId: 0,
  parentCategoryName: '',
  createdAt: '',
  updatedAt: null,
  canSubsidy: false,
};

export const ProductCategoryTypeSchema = z.object({
  manufacturerId: z.coerce.number(),
  manufacturerName: z.string(),
  hearingAidTypeId: z.coerce.number(),
  hearingAidType: z.string(),
  categoryName: z.string(),
  categoryCode: z.string().nullable(),
  parentCategoryId: z.coerce.number(),
  parentCategoryName: z.string(),
  createdAt: z.string(), // ISO 날짜 문자열, 필요시 z.coerce.date()도 가능
  updatedAt: z.string().nullable(),
});
export type ProductCategoryTypeType = z.infer<typeof ProductCategoryTypeSchema>;
export const defaultProductCategoryTypeType: ProductCategoryTypeType = {
  manufacturerId: 0,
  manufacturerName: '',
  hearingAidTypeId: 0,
  hearingAidType: '',
  categoryName: '',
  categoryCode: null,
  parentCategoryId: 0,
  parentCategoryName: '',
  createdAt: '',
  updatedAt: null,
};

export const ProductCategoryOutputSchema = z.object({
  manufacturerId: z.coerce.number(),
  manufacturerName: z.string(),
  hearingAidOutputId: z.coerce.number(),
  hearingAidOutput: z.string(),
  categoryName: z.string(),
  categoryCode: z.string().nullable(),
  parentCategoryId: z.coerce.number(),
  parentCategoryName: z.string(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
});
export type ProductCategoryOutputType = z.infer<
  typeof ProductCategoryOutputSchema
>;
export const defaultProductCategoryOutput: ProductCategoryOutputType = {
  manufacturerId: 0,
  manufacturerName: '',
  hearingAidOutputId: 0,
  hearingAidOutput: '',
  categoryName: '',
  categoryCode: null,
  parentCategoryId: 0,
  parentCategoryName: '',
  createdAt: null,
  updatedAt: '',
};

export const ProductCategoryBatterySchema = z.object({
  manufacturerId: z.coerce.number(),
  manufacturerName: z.string(),
  hearingAidBatteryId: z.coerce.number(),
  hearingAidBattery: z.string(),
  categoryName: z.string(),
  categoryCode: z.string().nullable(),
  parentCategoryId: z.coerce.number(),
  parentCategoryName: z.string(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
});
export type ProductCategoryBatteryType = z.infer<
  typeof ProductCategoryBatterySchema
>;
export const defaultProductCategoryBattery: ProductCategoryBatteryType = {
  manufacturerId: 0,
  manufacturerName: '',
  hearingAidBatteryId: 0,
  hearingAidBattery: '',
  categoryName: '',
  categoryCode: null,
  parentCategoryId: 0,
  parentCategoryName: '',
  createdAt: null,
  updatedAt: '',
};

export const ProductCategoryEditSchema = z.object({
  manufacturerName: z.string(),
  categoryCode: z.string(),
  manufacturerId: z.number(),
  outputValue: z.string(),
  batteryValue: z.string(),
  platformName: z.string(),
  typeValue: z.string(),
  parentCategoryId: z.coerce.number(),
  parentCategoryName: z.string(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
  canSubsidy: z.boolean(),

  logoFile: z
    .object({
      fileKey: z.string(),
      fileUrl: z.string(),
      fileOrgName: z.string(),
      manufacturerId: z.string(),
    })
    .nullable(),
  logo: z.any().nullable(),
});
export type ProductCategoryEditType = z.infer<typeof ProductCategoryEditSchema>;
export const defaultProductCategoryEdit: ProductCategoryEditType = {
  manufacturerName: '',
  categoryCode: '',
  manufacturerId: 0,
  outputValue: '',
  batteryValue: '',
  platformName: '',
  typeValue: '',
  parentCategoryId: 0,
  parentCategoryName: '',
  createdAt: null,
  updatedAt: '',
  canSubsidy: false,

  logoFile: null,
  logo: null,
};
