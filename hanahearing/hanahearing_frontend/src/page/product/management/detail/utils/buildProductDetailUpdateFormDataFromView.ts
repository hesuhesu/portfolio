import dayjs from 'dayjs';
import { toLocalDateStringOrNull } from '../../../../../common/utils/formatDay';
import {
  ProductManagementDetailMapType,
  ProductManagementModifySchema,
} from '../../interface/detail';

export type ProductDetailPromotionToggleOpts = {
  /** 지정 시 S 프로모션 여부 덮어쓰기 */
  isPromotion?: boolean;
  /** 지정 시 H(제조사) 프로모션 여부 덮어쓰기 */
  isManufacturerPromotion?: boolean;
};

/** 상품 상세(읽기 전용) 데이터로 수정 API용 FormData를 만든다. 프로모션 토글 등 부분 갱신에 사용. */
export function buildProductDetailUpdateFormDataFromView(
  productDetail: ProductManagementDetailMapType,
  userId: number,
  opts: ProductDetailPromotionToggleOpts = {},
): { formData: FormData } | { error: string } {
  const pd = productDetail.productDetailData;

  const nextIsPromotion = opts.isPromotion ?? pd.isPromotion ?? false;
  const nextIsManufacturerPromotion =
    opts.isManufacturerPromotion ?? pd.isManufacturerPromotion ?? false;

  const fileListSorted = [
    ...(productDetail.filesByType['MANUAL'] ?? []),
    ...(productDetail.filesByType['EXE'] ?? []),
    ...(productDetail.filesByType['CERT'] ?? []),
  ].sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());

  const thumb = productDetail.filesByType['THUMBNAIL']?.at(0) ?? null;

  const metaJsonList: {
    fileKey: string;
    fileType: string;
    description: string;
  }[] = [];
  if (thumb) {
    metaJsonList.push({
      fileKey: thumb.fileKey,
      fileType: thumb.fileType,
      description: thumb.description ?? '',
    });
  }
  fileListSorted.forEach((fmj) => {
    metaJsonList.push({
      fileKey: fmj.fileKey,
      fileType: fmj.fileType,
      description: fmj.description ?? '',
    });
  });

  const filesRcf = [...(thumb ? [thumb] : []), ...fileListSorted];

  const outputString = pd.hearingAidOutput
    ? pd.hearingAidOutput
        .split('|')
        .filter((el) => el && el !== '')
        .join('|')
    : '';

  const d = {
    categoryId: pd.categoryId,
    manufacturerId: pd.manufacturerId,
    platformId: pd.platformId,
    productName: pd.productName,
    productNameKor: String(pd.productNameKor ?? '').trim(),
    productCode: pd.productCode,
    marginRate: pd.marginRate,
    marginAmount: pd.marginAmount,
    ownBrand: pd.ownBrand,
    taxType: pd.taxType,
    remarks: pd.remarks,
    returnableMonths: pd.returnableMonths ?? null,
    available: pd.available,
    canSubsidy: pd.canSubsidy ?? false,
    stdCode: pd.stdCode,
    // 프로모션만 바꿀 때도 주문 필요 여부를 유지. 없으면 필요
    orderRequired: pd.orderRequired ?? true,
    hqPrice: pd.hqPrice,
    phPrice: pd.phPrice,
    franchisePrice: pd.franchisePrice,
    newFranchisePrice: pd.newFranchisePrice,
    specialPrice1: pd.specialPrice1,
    specialPrice2: pd.specialPrice2,
    promotionPrice: pd.promotionPrice,
    // API/폼 is* ↔ Zod promotion* 둘 다 채움
    promotion: nextIsPromotion,
    isPromotion: nextIsPromotion,
    manufacturerPromotion: nextIsManufacturerPromotion,
    isManufacturerPromotion: nextIsManufacturerPromotion,
    // 프로모션 on/off만 바꿀 때도 DB에 저장된 기간은 유지(종료 시 null로 덮어쓰지 않음)
    promotionStartDate: toLocalDateStringOrNull(pd.promotionStartDate),
    promotionEndDate: toLocalDateStringOrNull(pd.promotionEndDate),
    manufacturerPromotionPrice: pd.manufacturerPromotionPrice,
    manufacturerPromotionStartDate: toLocalDateStringOrNull(
      pd.manufacturerPromotionStartDate,
    ),
    manufacturerPromotionEndDate: toLocalDateStringOrNull(
      pd.manufacturerPromotionEndDate,
    ),
    standardName: pd.standardName,
    productUnit: pd.productUnit,
    hearingAidType: pd.hearingAidType,
    hearingAidTypeKor: pd.hearingAidTypeKor,
    battery: pd.battery,
    chargingType: pd.chargingType,
    hearingAidOutput: outputString,
    warrantyPeriod: pd.warrantyPeriod,
    description: pd.description,
    spec: pd.spec,
    manual: pd.manual,
    thumbnail: thumb,
    thumbnailMetaJson: thumb,
    fileMetaJson: metaJsonList,
    files: filesRcf,
    hearingAidOutputList: pd.hearingAidOutput
      ? pd.hearingAidOutput.split('|').filter((el) => el && el !== '')
      : [],
    currentOutput: pd.currentOutput,
    alias: pd.alias ?? '',
  };

  const parse = ProductManagementModifySchema.safeParse(d);
  if (!parse.success) {
    const err = parse.error?.issues?.at(0);
    return { error: err?.message ?? '입력값을 확인해주세요.' };
  }

  const parseData = parse.data;
  const fd = new FormData();
  fd.append(
    'req',
    new Blob([JSON.stringify(parseData)], { type: 'application/json' }),
  );
  fd.append('userId', String(userId));
  parseData.files?.map((f) => fd.append('files', f));

  return { formData: fd };
}
