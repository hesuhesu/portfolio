import dayjs from 'dayjs';
import { z } from 'zod';
import { toLocalDateStringOrNull } from '../../../../common/utils/formatDay';

/** 프로모션 기간 검증용: 빈 값이면 null, 파싱 실패 시 null */
const promotionDay = (raw: unknown) => {
  if (raw == null) {
    return null;
  }
  const t = String(raw).trim();
  if (!t) {
    return null;
  }
  const d = dayjs(t);
  return d.isValid() ? d.startOf('day') : null;
};

// ProductManagementDetailMap
const ProductManagementDetailFileSchema = z.object({
  fileKey: z.string(),
  fileUrl: z.string(),
  fileOrgName: z.string(),
  fileType: z.enum(['THUMBNAIL', 'MANUAL', 'EXE', 'CERT']),
  description: z.string(),
  createdAt: z.string(),
});

export const ProductManagementDetailSchema = z.object({
  productId: z.number(),
  categoryId: z.number(),
  categoryName: z.string(),
  manufacturerId: z.number(),
  manufacturerName: z.string(),
  platformId: z.number(),
  platformName: z.string(),
  productName: z.string(),
  productNameKor: z.string(),
  productCode: z.string(),
  marginRate: z.number(),
  marginAmount: z.number(),
  ownBrand: z.boolean(),
  canSubsidy: z.boolean(),
  stdCode: z.string().nullable(),
  // null/미응답은 주문 필요로 본다
  orderRequired: z.boolean().nullish(),
  remarks: z.string(),
  returnableMonths: z.number().nullable(),
  taxType: z.enum(['T', 'Z']),
  registrationDate: z.string(), // ISO 문자열로 파싱
  serialNumberList: z.string(),
  stockQuantity: z.number(),
  isPromotion: z.boolean(),
  promotionStartDate: z.string().nullish(),
  promotionEndDate: z.string().nullish(),
  isManufacturerPromotion: z.boolean(),
  manufacturerPromotionStartDate: z.string().nullish(),
  manufacturerPromotionEndDate: z.string().nullish(),
  updatedAt: z.string(),
  hqPrice: z.number(),
  phPrice: z.number(),
  newFranchisePrice: z.number(),
  franchisePrice: z.number(),
  specialPrice1: z.number(),
  specialPrice2: z.number(),
  promotionPrice: z.number(),
  manufacturerPromotionPrice: z.number(),
  hqPriceMargin: z.number(),
  phPriceMargin: z.number(),
  newFranchisePriceMargin: z.number(),
  franchisePriceMargin: z.number(),
  specialPrice1Margin: z.number(),
  specialPrice2Margin: z.number(),
  promotionPriceMargin: z.number(),
  manufacturerPromotionPriceMargin: z.number(),
  phPricePromotionCostMargin: z.number().nullable().optional(),
  newFranchisePricePromotionCostMargin: z.number().nullable().optional(),
  franchisePricePromotionCostMargin: z.number().nullable().optional(),
  specialPrice1PromotionCostMargin: z.number().nullable().optional(),
  specialPrice2PromotionCostMargin: z.number().nullable().optional(),
  promotionPricePromotionCostMargin: z.number().nullable().optional(),
  standardName: z.string(),
  hearingAidOutput: z.string(),
  hearingAidOutputName: z.string(),
  hearingAidType: z.string(),
  hearingAidTypeName: z.string(),
  hearingAidTypeKor: z.string(),
  chargingType: z.enum(['BA', 'CH']),
  battery: z.string(),
  batteryName: z.string(),
  warrantyPeriod: z.string(),
  productUnit: z.string(),
  description: z.string(),
  spec: z.string(),
  manual: z.string(),
  available: z.boolean(),
  hearingAidOutputList: z.array(z.string()).nullable(),
  currentOutput: z.string().optional(),
  alias: z.string(),
});

export const ProductManagementDetailMapSchema = z.object({
  productDetailData: ProductManagementDetailSchema,
  filesByType: z.record(z.array(ProductManagementDetailFileSchema)),
});
export type ProductManagementDetailMapType = z.infer<
  typeof ProductManagementDetailMapSchema
>;

export const defaultProductManagementDetailMap: ProductManagementDetailMapType =
  {
    productDetailData: {
      productId: 0,
      categoryId: 0,
      categoryName: '',
      manufacturerId: 0,
      manufacturerName: '',
      platformId: 0,
      platformName: '',
      productName: '',
      productNameKor: '',
      productCode: '',
      marginRate: 0,
      marginAmount: 0,
      ownBrand: false,
      canSubsidy: false,
      stdCode: '',
      orderRequired: true,
      remarks: '',
      returnableMonths: null,
      taxType: 'T',
      registrationDate: '',
      serialNumberList: '',
      stockQuantity: 0,
      isPromotion: false,
      promotionStartDate: null,
      promotionEndDate: null,
      isManufacturerPromotion: false,
      manufacturerPromotionStartDate: null,
      manufacturerPromotionEndDate: null,
      updatedAt: '',
      hqPrice: 0,
      phPrice: 0,
      newFranchisePrice: 0,
      franchisePrice: 0,
      specialPrice1: 0,
      specialPrice2: 0,
      promotionPrice: 0,
      manufacturerPromotionPrice: 0,
      hqPriceMargin: 0,
      phPriceMargin: 0,
      newFranchisePriceMargin: 0,
      franchisePriceMargin: 0,
      specialPrice1Margin: 0,
      specialPrice2Margin: 0,
      promotionPriceMargin: 0,
      manufacturerPromotionPriceMargin: 0,
      standardName: '',
      hearingAidOutput: '',
      hearingAidOutputName: '',
      hearingAidType: '',
      hearingAidTypeName: '',
      hearingAidTypeKor: '',
      chargingType: 'BA',
      battery: '',
      batteryName: '',
      warrantyPeriod: '',
      productUnit: '',
      description: '',
      spec: '',
      manual: '',
      available: false,
      hearingAidOutputList: [],
      currentOutput: '',
      alias: '',
    },
    filesByType: {},
  };

// ProductManagementDetailIncomingListSearchParam
export const ProductManagementDetailSubInfoSearchParamSchema = z.object({
  franchiseId: z.number().nullable(),
  productId: z.number(),
  limit: z.coerce.number().int().positive().default(10),
  pageNo: z.coerce.number().int().positive().default(1),
});
export type ProductManagementDetailSubInfoSearchParamType = z.infer<
  typeof ProductManagementDetailSubInfoSearchParamSchema
>;

export const defaultProductManagementDetailSubInfoSearchParam: ProductManagementDetailSubInfoSearchParamType =
  {
    franchiseId: null,
    productId: 0,
    limit: 10,
    pageNo: 1,
  };

// ProductManagementDetailIncomingListMap
export const ProductManagementDetailIncomingListElementSchema = z.object({
  inventoryId: z.number(),
  serialNumber: z.string(),
  inventoryStatusIncoming: z.string(),
  inventoryStatusSale: z.string(),
  inventoryStatusName: z.string(),
  outState: z.string(),
  incomingId: z.number(),
  incomingNo: z.string(),
  incomingDate: z.string(),
  productId: z.number(),
  ordersItemId: z.number(),
});
export type ProductManagementDetailIncomingListElementType = z.infer<
  typeof ProductManagementDetailIncomingListElementSchema
>;
export const ProductManagementDetailIncomingListMapSchema = z.object({
  list: z.array(ProductManagementDetailIncomingListElementSchema),
  totalCount: z.number(),
});
export type ProductManagementDetailIncomingListMapType = z.infer<
  typeof ProductManagementDetailIncomingListMapSchema
>;
export const defaultProductManagementDetailIncomingListMap: ProductManagementDetailIncomingListMapType =
  {
    list: [],
    totalCount: 0,
  };

export const ProductManagementDetailSaleListElementSchema = z.object({
  customerId: z.number(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  delivered: z.boolean().optional(),
  inventoryId: z.number(),
  productId: z.number(),
  saleDate: z.string(),
  saleDetailId: z.number(),
  saleId: z.number(),
  saleStatus: z.string().optional(),
  serialNumber: z.string().optional(),
});
export type ProductManagementDetailSaleListElementType = z.infer<
  typeof ProductManagementDetailSaleListElementSchema
>;
export const defaultProductManagementDetailSaleListElement: ProductManagementDetailSaleListElementType =
  {
    customerId: 0,
    customerName: '',
    delivered: false,
    inventoryId: 0,
    productId: 0,
    saleDate: '',
    saleDetailId: 0,
    saleId: 0,
    saleStatus: '',
    serialNumber: '',
  };

export const ProductManagementDetailSaleListMapSchema = z.object({
  list: z.array(ProductManagementDetailSaleListElementSchema),
  totalCount: z.number(),
});
export type ProductManagementDetailSaleListMapType = z.infer<
  typeof ProductManagementDetailSaleListMapSchema
>;
export const defaultProductManagementDetailSaleListMap: ProductManagementDetailSaleListMapType =
  {
    list: [],
    totalCount: 0,
  };

const ProductManagementModifyFileSchema = z.object({
  fileKey: z.string().optional(),
  fileUrl: z.string().optional(),
  fileOrgName: z.string().optional(),
  fileType: z.enum(['THUMBNAIL', 'MANUAL', 'EXE', 'CERT']),
  description: z.string(),
  createdAt: z.string().optional(),
});
export type ProductManagementModifyFileType = z.infer<
  typeof ProductManagementModifyFileSchema
>;

export const defaultProductManagementModifyFile: ProductManagementModifyFileType =
  {
    fileKey: '',
    // fileUrl: '',
    // fileOrgName: '',
    fileType: 'MANUAL',
    description: '',
    // createdAt: '',
  };

const toNumber = (val: unknown) =>
  typeof val === 'string' && val.trim() !== '' ? Number(val) : val;

export const ProductManagementModifySchema = z
  .object({
    categoryId: z.preprocess(
      (val) => toNumber(val),
      z
        .number()
        .min(1, { message: '카테고리를 선택해주세요.' })
        .refine((val) => !isNaN(val), { message: '올바른 값이 아닙니다.' }),
    ),
    manufacturerId: z.preprocess(
      (val) => toNumber(val),
      z
        .number()
        .min(1, { message: '제조사를 선택해주세요.' })
        .refine((val) => !isNaN(val), { message: '올바른 값이 아닙니다.' }),
    ),
    platformId: z.preprocess(
      (val) => toNumber(val),
      z
        .number()
        .min(1, { message: '플랫폼을 선택해주세요.' })
        .refine((val) => !isNaN(val), { message: '올바른 값이 아닙니다.' }),
    ),

    productName: z.string().nonempty('상품명을 입력해주세요.'),
    productNameKor: z.string(),
    productCode: z.string().nullable(),
    marginRate: z.number().optional(),
    marginAmount: z.number().optional(),
    ownBrand: z.boolean(),
    taxType: z.string(),
    remarks: z.string().nullable(),
    returnableMonths: z.preprocess(
      (val) => {
        if (val === '' || val === null || val === undefined) {
          return null;
        }
        return toNumber(val);
      },
      z
        .number()
        .min(0, { message: '반품가능 개월 수는 0 이상이어야 합니다.' })
        .nullable(),
    ),
    available: z.boolean(),
    promotion: z.boolean(),
    isPromotion: z.boolean(),
    manufacturerPromotion: z.boolean(),
    isManufacturerPromotion: z.boolean(),
    canSubsidy: z.boolean(),
    stdCode: z.string().nullable(),
    // 미입력은 주문 필요. false만 주문 불필요
    orderRequired: z.preprocess(
      (val) => (val == null ? true : val),
      z.boolean(),
    ),

    hqPrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    phPrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    franchisePrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    newFranchisePrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    specialPrice1: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    specialPrice2: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    promotionPrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    promotionStartDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
    ),
    promotionEndDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
    ),
    manufacturerPromotionPrice: z.preprocess(
      (val) => (val === null ? 0 : toNumber(val)),
      z.number().nullable(),
    ),
    manufacturerPromotionStartDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
    ),
    manufacturerPromotionEndDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
    ),

    standardName: z.string().nullable(),
    productUnit: z.union([z.string(), z.number()]).nullable(),
    hearingAidType: z.union([z.string(), z.number()]).nullable(),
    hearingAidTypeKor: z.string().nullable(),
    battery: z.string().nullable(),
    chargingType: z.string().nullable(),
    hearingAidOutput: z.union([z.string(), z.number()]).nullable(),
    warrantyPeriod: z.union([z.string(), z.number()]).nullable(),
    description: z.string().nullable(),
    spec: z.string().nullable(),
    manual: z.string().nullable(),

    thumbnail: z.any().nullable(),
    thumbnailMetaJson: z.custom<ProductManagementModifyFileType>().nullable(),
    fileMetaJson: z.array(ProductManagementModifyFileSchema),
    files: z.array(z.any()),

    hearingAidOutputList: z.array(z.string()).nullable(),
    currentOutput: z.string().optional(),

    alias: z.string(),
  })
  .superRefine((data, ctx) => {
    // 시작·종료가 둘 다 있으면 역전 금지 (프로모션 여부와 무관)
    const start = promotionDay(data.promotionStartDate);
    const end = promotionDay(data.promotionEndDate);
    if (start && end && end.isBefore(start)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'S 프로모션 종료일은 시작일 이후여야 합니다.',
        path: ['promotionEndDate'],
      });
    }
    const mStart = promotionDay(data.manufacturerPromotionStartDate);
    const mEnd = promotionDay(data.manufacturerPromotionEndDate);
    if (mStart && mEnd && mEnd.isBefore(mStart)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'H 프로모션 종료일은 시작일 이후여야 합니다.',
        path: ['manufacturerPromotionEndDate'],
      });
    }
  });
export type ProductManagementModifyType = z.infer<
  typeof ProductManagementModifySchema
>;

export const defaultProductManagementModify: ProductManagementModifyType = {
  categoryId: 0,
  manufacturerId: 0,
  platformId: 0,
  productName: '',
  productNameKor: '',
  productCode: null,
  marginRate: 0,
  marginAmount: 0,
  ownBrand: true,
  taxType: 'Z',
  remarks: null,
  returnableMonths: null,
  available: true,
  promotion: false,
  isPromotion: false,
  manufacturerPromotion: false,
  isManufacturerPromotion: false,
  canSubsidy: true,
  stdCode: '',
  orderRequired: true,

  hqPrice: 0,
  phPrice: 0,
  franchisePrice: 0,
  newFranchisePrice: 0,
  specialPrice1: 0,
  specialPrice2: 0,
  promotionPrice: 0,
  promotionStartDate: null,
  promotionEndDate: null,
  manufacturerPromotionPrice: 0,
  manufacturerPromotionStartDate: null,
  manufacturerPromotionEndDate: null,

  standardName: null,
  productUnit: '',
  hearingAidType: null,
  hearingAidTypeKor: null,
  battery: null,
  chargingType: null,
  hearingAidOutput: null,
  warrantyPeriod: null,
  description: null,
  spec: null,
  manual: null,

  thumbnail: null,
  thumbnailMetaJson: null,
  fileMetaJson: [],
  files: [],

  hearingAidOutputList: [],
  currentOutput: '',

  alias: '',
};
