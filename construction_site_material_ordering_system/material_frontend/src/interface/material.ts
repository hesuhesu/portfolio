// 자재DATA상세 조회api [응답]
export interface GetMaterialMaterialIdForm {
  totalCount: number;
  materialId: number;
  typeName: string;
  supplyName: string;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  spec: string;
  specDetail1: string;
  specDetail2: string;
  specDetail3: string;
  size: string;
  unit: string;
  initialQty: number;
  totalQty: number;
  unitPrice: number;
  vendors: string;
  updater: string;
  updatedAt: string;
  siteId: number;
}

// 자재Data - 자재목록 조회 api [응답]
export interface GetMaterialForm {
  totalCount: number;
  materialId: number;
  typeName: string;
  supplyName: string;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  spec: string;
  specDetail1: string;
  specDetail2: string;
  specDetail3: string;
  size: string;
  unit: string;
  initialQty: number;
  totalQty: number;
  unitPrice: number;
  vendors: string;
  updater: string;
  updatedAt: string;
}

// 자재 데이터 수정 [요청]
export interface PatchMaterialApiForm {
  siteId: number | null;
  materialId: number | null;
  materialTypeId: string;
  supplyTypeId: string;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  spec: string;
  spec1: string;
  spec2: string;
  spec3: string;
  size: string;
  unit: string;
  unitPrice: number;
  initialQty: number;
  totalQty: number;
  vendors: string;
}
export const defaultPatchMaterialApiForm: PatchMaterialApiForm = {
  siteId: null,
  materialId: null,
  materialTypeId: '',
  supplyTypeId: '',
  category1: '',
  category2: '',
  category3: '',
  productName: '',
  spec: '',
  spec1: '',
  spec2: '',
  spec3: '',
  size: '',
  unit: '',
  unitPrice: 0,
  initialQty: 0,
  totalQty: 0,
  vendors: '',
};

// 자재요쳥 - 요청내역 조회 api [요청]
export interface GetMaterialRequestApiForm {
  siteIds: number[];
  gubun: string;
  limit: number;
  pageNo: number;
}
export const defaultGetMaterialRequestApiForm: GetMaterialRequestApiForm = {
  siteIds: [],
  gubun: '1',
  limit: 1000,
  pageNo: 1,
};

// 자재요청 - 요청내역 조회 api [응답]
export interface GetMaterialRequestForm {
  totalCount: number;
  res: GetMaterialRequestFormRes[];
}
export interface GetMaterialRequestFormRes {
  materialRequestId: number;
  requestDate: string;
  lastHistoryDate: string;
  product: string;
  price: string;
  requestTeam: string;
  requester: string;
  status: string;
  usedQuantity: number;
  category1: string;
  category2: string;
  category3: string;
  initialQty: number;
  totalQty: number;
  updatedAt: string;
  createdAt: string;
  materialTypeId: number;
  supplyTypeId: number;
  productName: string;
  spec: string;
  specDetail1: string;
  specDetail2: string;
  specDetail3: string;
  size: string;
  unit: string;
  quantity: number;
  unitPrice: string;
  vendors: string;
  manager: string;
  description?: string;
}

// 요청 상태 변경 이력 조회 [응답]
export interface GetMaterialRequestHistoryIdForm {
  createdAt: string;
  changer: string;
  status: string;
  comment: string;
}

// 자재 요청 상세 조회 [응답]
export interface GetMaterialRequestDetailIdForm {
  materialId: number;
  requestDate: string;
  lastHistoryDate: string;
  status: string;
  requestTeam: string;
  requester: string;
  quantity: number;
  price: string;
  category1: string;
  category2: string;
  category3: string;
  category1Raw?: string;
  category2Raw?: string;
  category3Raw?: string;
  formCategory1?: string;
  formCategory2?: string;
  formCategory3?: string;
  vendors: string;
  description: string;
  materialTypeId: number;
  supplyTypeId: number;
}

// 지급 완료 처리 [요청]
export interface PostMaterialRequestPaymentIdApiForm {
  id: number | null;
  quantity: number;
  comment: string;
}

// 지급 요청 상세 내용 변경 [요청]
export interface PatchMaterialRequestIdApiForm {
  id: number | null;
  vendors: string;
  description: string;
}
export const defaultPatchMaterialRequestIdApiForm: PatchMaterialRequestIdApiForm =
  {
    id: null,
    vendors: '',
    description: '',
  };

// 카테고리로 품목 검색하기 [요청]
export interface GetMaterialSearchApiForm {
  siteId: number | null;
  productName: string;
  category1: string | null;
  category2: string | null;
  category3: string | null;
}
export const defaultGetMaterialSearchApiForm: GetMaterialSearchApiForm = {
  siteId: null,
  productName: '',
  category1: '',
  category2: '',
  category3: '',
};

// 카테고리로 품목 검색하기 [응답]
export interface GetMaterialSearchForm {
  materialId: number;
  typeName: string;
  supplyName: string;
  productName: string;
  spec: string;
  specDetail1: string;
  specDetail2: string;
  specDetail3: string;
  size: string;
  unit: string;
  unitPrice: number;
  vendors: string;
}

// 카테고리 1,2,3으로 자재 DATA 검색하기 | lv2 ~ lv3 [요청]
export interface GetMaterialSearchMaterialApiForm {
  siteId: number | null;
  productName?: string;
  keyword: string;
  category1: string | null;
  category2: string | null;
  category3: string | null;
  searchFail: string;
}
export const defaultGetMaterialSearchMaterialApiForm: GetMaterialSearchMaterialApiForm =
  {
    siteId: null,
    productName: '',
    keyword: '',
    category1: '',
    category2: '',
    category3: '',
    searchFail: 'false',
  };
// 카테고리 1,2,3으로 자재 DATA 검색하기 | lv2 ~ lv3 [응답]
export interface GetMaterialSearchMaterialForm {
  materialId: number;
  typeName: string;
  supplyName: string;
  productName: string;
  category1: string;
  category2: string;
  category3: string;
  spec: string;
  specDetail1: string;
  specDetail2: string;
  specDetail3: string;
  size: string;
  unit: string;
  unitPrice: string;
  vendors: string;
}

// 자재 DATA 카테고리 셀렉트 박스 api [요청]
export interface GetMaterialSearchCategoryApiForm {
  siteId: number | null;
  keyword: string;
  categoryIndex: string;
  category1: string | null;
  category2: string | null;
  searchFail: string;
}
export const defaultGetMaterialSearchCategoryApiForm: GetMaterialSearchCategoryApiForm =
  {
    siteId: null,
    keyword: '',
    categoryIndex: '',
    category1: null,
    category2: null,
    searchFail: 'false',
  };

/** GET /api/material/search/category 응답 항목 */
export interface MaterialSearchCategoryItem {
  category: string;
  totalInitialQty?: number;
}

// 자재 데이터 카테고리 목록 조회 [요청]
export interface GetMaterialCategoryApiForm {
  siteId: number | null;
  category1: string | null;
  category2: string | null;
  categoryNumber: string;
}
export const defaultGetMaterialCategoryApiForm: GetMaterialCategoryApiForm = {
  siteId: null,
  category1: null,
  category2: null,
  categoryNumber: '',
};

// 자재 지급 요청 [요청]
export interface PostMaterialRequestListApiForm {
  siteId: number | null;
  materialId: number | null;
  category1?: string;
  category2?: string;
  category3?: string;
  formCategory1?: string;
  formCategory2?: string;
  formCategory3?: string;
  productName: string;
  requestTeam: string;
  unit: string;
  quantity: number;
  description: string;
}
export const defaultPostMaterialRequestListApiForm: PostMaterialRequestListApiForm =
  {
    materialId: null,
    siteId: null,
    category1: '',
    category2: '',
    category3: '',
    productName: '',
    requestTeam: '',
    unit: '',
    quantity: 0,
    description: '',
  };

// 자재 DATA 최근 업데이트 이력 [응답]
export interface GetMaterialLatestUpdateListForm {
  status: number; // 1 업로드, 2 수정
  updaterName: string;
  updatedAt: string;
}

// 자재 요청 내역 검색 [요청]
export interface GetMaterialRequestSearchApiForm {
  siteIds: number[];
  requestTeam: string;
  status: string;
  categoryOption: string;
  requesterOption: string;
  quantityOption: string;
  amountOption: string;
  keyword: string;
  limit: number;
  pageNo: number;
  gubun: string;
}
export const defaultGetMaterialRequestSearchApiForm: GetMaterialRequestSearchApiForm =
  {
    siteIds: [],
    requestTeam: '',
    status: '',
    categoryOption: 'true',
    requesterOption: 'false',
    quantityOption: 'false',
    amountOption: 'false',
    keyword: '',
    limit: 1000,
    pageNo: 1,
    gubun: '1',
  };
// 자재 요청 내역 검색 [응답]
export interface GetMaterialRequestSearchForm {
  totalCount: number;
  req: GetMaterialRequestSearchFormReq[];
}
export interface GetMaterialRequestSearchFormReq {
  materialRequestId: number;
  requestDate: string;
  lastHistoryDate: string;
  category1: string;
  category2: string;
  category3: string;
  quantity: number;
  usedQuantity: number;
  unit: string;
  price: string;
  requestTeam: string;
  requester: string;
  status: string;
  siteId: number;
  initialQty: number;
  totalQty: number;
}
