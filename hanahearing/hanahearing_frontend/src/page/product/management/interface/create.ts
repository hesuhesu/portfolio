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

const ProductManagementCreateFileSchema = z.object({
  fileKey: z.string().optional(),
  fileUrl: z.string().optional(),
  fileOrgName: z.string().optional(),
  fileType: z.enum(['THUMBNAIL', 'MANUAL', 'EXE', 'CERT']),
  description: z.string(),
  createdAt: z.string().optional(),
});
export type ProductManagementCreateFileType = z.infer<
  typeof ProductManagementCreateFileSchema
>;

export const defaultProductManagementCreateFile: ProductManagementCreateFileType =
  {
    // fileKey: '',
    // fileUrl: '',
    // fileOrgName: '',
    fileType: 'MANUAL',
    description: '',
    // createdAt: '',
  };

const toNumber = (val: unknown) =>
  typeof val === 'string' && val.trim() !== '' ? Number(val) : val;

export const ProductManagementCreateSchema = z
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
    manufacturerPromotion: z.boolean(),
    canSubsidy: z.boolean(),
    stdCode: z.string().nullable(),
    // 미입력은 주문 필요. false만 주문 불필요
    orderRequired: z.preprocess(
      (val) => (val == null ? true : val),
      z.boolean(),
    ),

    hqPrice: z.number(),
    phPrice: z.number(),
    franchisePrice: z.number(),
    newFranchisePrice: z.number(),
    specialPrice1: z.number(),
    specialPrice2: z.number(),
    promotionPrice: z.number(),
    manufacturerPromotionPrice: z.number(),
    promotionStartDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
    ),
    promotionEndDate: z.preprocess(
      (v) => toLocalDateStringOrNull(v),
      z.string().nullable().optional(),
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
    productUnit: z.string().nullable(),
    hearingAidType: z.string().nullable(),
    hearingAidTypeKor: z.string().nullable(),
    battery: z.string().nullable(),
    chargingType: z.string().nullable(),
    hearingAidOutput: z.string().nullable(),
    warrantyPeriod: z.string().nullable(),
    description: z.string().nullable(),
    spec: z.string().nullable(),
    manual: z.string().nullable(),

    thumbnail: z.any().nullable(),
    thumbnailMetaJson: z.custom<ProductManagementCreateFileType>().nullable(),
    fileMetaJson: z.array(ProductManagementCreateFileSchema),
    files: z.array(z.any()),

    hearingAidOutputList: z.array(z.string()).nullable(),
    currentOutput: z.string().optional(),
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
  typeof ProductManagementCreateSchema
>;

export const defaultProductManagementCreate: ProductManagementModifyType = {
  categoryId: 0,
  manufacturerId: 0,
  platformId: 0,
  productName: '',
  productCode: null,
  marginRate: 0,
  marginAmount: 0,
  ownBrand: true,
  taxType: 'T',
  remarks: null,
  returnableMonths: null,
  available: true,
  promotion: false,
  manufacturerPromotion: false,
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
  manufacturerPromotionPrice: 0,
  promotionStartDate: null,
  promotionEndDate: null,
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
};
