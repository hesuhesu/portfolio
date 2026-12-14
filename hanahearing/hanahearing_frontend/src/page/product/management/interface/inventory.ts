import { z } from 'zod';

export const InventorySearchParamSchema = z.object({
  franchiseId: z.preprocess(
    (val) => (typeof val === 'string' ? Number(val) : val),
    z.number(),
  ),
  manufacturerId: z.preprocess(
    (val) => (typeof val === 'string' ? Number(val) : val),
    z
      .number()
      .transform((v) => (v == 0 ? null : v))
      .nullable(),
  ),
  inventoryType: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  /** 판매 상태 코드 (InventoryStatusSaleEnum) */
  inventoryStatusSale: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  /** 보청기 구분: CH=충전형, BA=배터리형 */
  chargingType: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  productName: z
    .string()
    .transform((v) => (v == '' ? null : v))
    .nullable(),
  page: z.number(),
  size: z.number(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
  oic: z.boolean().optional(),
  ip: z.boolean().optional(),
});
export type InventorySearchParamType = z.infer<
  typeof InventorySearchParamSchema
>;
export const defaultInventorySearchParam: InventorySearchParamType = {
  franchiseId: 0,
  manufacturerId: null,
  inventoryType: null,
  inventoryStatusSale: null,
  chargingType: null,
  productName: null,
  page: 1,
  size: 10,
  sortBy: null,
  sortDir: null,
};

/**
 * 재고관리 페이지 querystring 기본값.
 * useDynamicSearchParams는 default가 null이면 숫자를 문자열로 파싱하므로 0/'' 사용.
 */
export const defaultInventoryPageSearchParam = {
  franchiseId: 0,
  manufacturerId: 0,
  inventoryType: '',
  inventoryStatusSale: '',
  chargingType: '',
  productName: '',
  page: 1,
  size: 10,
  sortBy: null,
  sortDir: null,
  oic: true,
  ip: true,
};

export type InventoryPageSearchParamType =
  typeof defaultInventoryPageSearchParam;

/** querystring/폼 값을 API용 InventorySearchParam으로 정규화 (oic/ip 고정) */
export function toInventoryApiSearchParam(
  param: InventoryPageSearchParamType | InventorySearchParamType,
): InventorySearchParamType {
  const rawManufacturerId = param.manufacturerId as
    | string
    | number
    | null
    | undefined;
  const sortBy = param.sortBy && param.sortBy !== 'null' ? param.sortBy : null;
  const sortDir =
    param.sortDir === 'asc' || param.sortDir === 'desc' ? param.sortDir : null;
  // null 필드는 ''로 맞춰 schema(z.string()) 통과 — 모달 기본값 대응
  const parsed = InventorySearchParamSchema.safeParse({
    franchiseId: Number(param.franchiseId),
    manufacturerId:
      rawManufacturerId === '' || rawManufacturerId == null
        ? 0
        : Number(rawManufacturerId),
    inventoryType: param.inventoryType ?? '',
    inventoryStatusSale: param.inventoryStatusSale ?? '',
    chargingType: param.chargingType ?? '',
    productName: param.productName ?? '',
    page: Number(param.page) || 1,
    size: Number(param.size) || 10,
    sortBy,
    sortDir,
    oic: true,
    ip: true,
  });
  if (parsed.success) {
    return { ...parsed.data, oic: true, ip: true, sortBy, sortDir };
  }
  // 파싱 실패해도 정렬 키는 유지 — 아니면 헤더 ▲만 켜지고 목록은 기본순으로 고정됨
  return {
    ...defaultInventorySearchParam,
    franchiseId: Number(param.franchiseId) || 0,
    page: Number(param.page) || 1,
    size: Number(param.size) || 10,
    sortBy,
    sortDir,
    oic: true,
    ip: true,
  };
}

export const InventoryStatusParamSchema = z.object({
  inventoryId: z.number(),
  inventoryStatus: z.string(),
  inventoryType: z.string(),
  page: z.number(),
  size: z.number(),
  color: z.string().optional(),
  serialNumber: z.string().optional(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});
export type InventoryStatusParamType = z.infer<
  typeof InventoryStatusParamSchema
>;
export const defaultInventoryStatusParam: InventoryStatusParamType = {
  inventoryId: 0,
  inventoryStatus: '',
  inventoryType: '',
  page: 1,
  size: 10,
  color: '',
  serialNumber: '',
  sortBy: null,
  sortDir: null,
};

export const InventoryElementSchema = z.object({
  manufacturerName: z.string(),
  productName: z.string(),
  productId: z.number(),
  hearingAidType: z.string(),
  hearingAidTypeName: z.string(),
  battery: z.string(),
  serialNumber: z.string(),
  inventoryId: z.number().optional().nullable(),
  inventoryType: z.string(),
  inventoryTypeName: z.string(),
  inventoryStatusIncoming: z.string(),
  inventoryStatusIncomingName: z.string(),
  inventoryStatusSale: z.string(),
  inventoryStatusSaleName: z.string(),
  inventoryRemark: z.string(),
  inventoryOrdersItemId: z.string().nullable(),
  customerName: z.string(),
  customerAlias: z.string().optional(),
  dueTo: z.string(),
  returnDday: z.number().nullable().optional(),
  incomingDate: z.string(),
  color: z.string(),
  warrantyPeriod: z.string().optional(),
  hqPrice: z.number().optional(),
  phPrice: z.number().optional(),
  franchisePrice: z.number().optional(),
  newFranchisePrice: z.number().optional(),
  specialPrice1: z.number().optional(),
  specialPrice2: z.number().optional(),
  promotionPrice: z.number().optional(),
  side: z.string(),
  hearingAidBattery: z.string().optional(),
  taxType: z.string().optional(),
  // 선결제 아이템 생성 시 필요한 필드들
  manufacturerId: z.number().optional(),
  productCategoryId: z.number().optional(),
  productCategoryName: z.string().optional(),
  hearingAidTypeKor: z.string().optional(),
});
export type InventoryElementType = z.infer<typeof InventoryElementSchema>;
export const defaultInventoryElement: InventoryElementType = {
  manufacturerName: '',
  productName: '',
  productId: 0,
  hearingAidType: '',
  hearingAidTypeName: '',
  battery: '',
  serialNumber: '',
  inventoryId: null,
  inventoryType: '',
  inventoryTypeName: '',
  inventoryStatusIncoming: '',
  inventoryStatusIncomingName: '',
  inventoryStatusSale: '',
  inventoryStatusSaleName: '',
  inventoryRemark: '',
  inventoryOrdersItemId: null,
  customerName: '',
  dueTo: '',
  returnDday: null,
  incomingDate: '',
  color: '',
  warrantyPeriod: '',
  hqPrice: 0,
  phPrice: 0,
  franchisePrice: 0,
  newFranchisePrice: 0,
  specialPrice1: 0,
  specialPrice2: 0,
  promotionPrice: 0,
  side: '',
  taxType: '',
  // 선결제 아이템 필드
  manufacturerId: undefined,
  productCategoryId: undefined,
  productCategoryName: '',
  hearingAidTypeKor: '',
};

export const InventoryMapSchema = z.object({
  data: z.array(InventoryElementSchema),
  total: z.number().int(),
});
export type InventoryMapType = z.infer<typeof InventoryMapSchema>;
export const defaultInventoryMap: InventoryMapType = {
  data: [],
  total: 0,
};

export const InventoryHistorySchema = z.object({
  inventoryHistoryId: z.number().int(),
  inventoryId: z.number().int(),
  inventoryStatusIncoming: z.string(),
  inventoryStatusIncomingName: z.string(),
  inventoryStatusSale: z.string(),
  inventoryStatusSaleName: z.string(),
  inventoryType: z.string(),
  inventoryTypeName: z.string(),
  updatedAt: z.string(), // ISO datetime string
  fromFranchiseId: z.number().int().nullable().optional(),
  toFranchiseId: z.number().int().nullable().optional(),
  fromInventoryId: z.number().int().nullable().optional(),
  fromCenterName: z.string().nullable().optional(),
  toCenterName: z.string().nullable().optional(),
});
export type InventoryHistoryType = z.infer<typeof InventoryHistorySchema>;
export const defaultInventoryHistory: InventoryHistoryType = {
  inventoryHistoryId: 0,
  inventoryId: 0,
  inventoryStatusIncoming: '',
  inventoryStatusIncomingName: '',
  inventoryStatusSale: '',
  inventoryStatusSaleName: '',
  inventoryType: '',
  inventoryTypeName: '',
  updatedAt: '',
  fromFranchiseId: null,
  toFranchiseId: null,
  fromInventoryId: null,
  fromCenterName: null,
  toCenterName: null,
};

export const InventoryHistoryMapSchema = z.object({
  datas: z.array(InventoryHistorySchema),
  total: z.number(),
});
export type InventoryHistoryMapType = z.infer<typeof InventoryHistoryMapSchema>;
export const defaultInventoryHistoryMap: InventoryHistoryMapType = {
  datas: [],
  total: 0,
};

export interface GetInventoryExcelDownloadApiForm {
  franchiseId: number | null;
  manufacturerId: number | null;
  inventoryType: string;
  inventoryStatusSale?: string | null;
  chargingType?: string | null;
  productName: string;
  page: string;
  size: string;
  typeId: string;
  oic: string;
  ip: string;
}
