// 구매 요청 내역 리스트 조회 [요청]
export interface GetPurchaseApiForm {
  gubun: string;
  limit: number;
  pageNo: number;
  siteIds: number[];
}
export const defaultGetPurchaseApiForm: GetPurchaseApiForm = {
  gubun: '1',
  limit: 1000,
  pageNo: 1,
  siteIds: [],
};
// 구매 요청 내역 리스트 조회 [응답]
export interface GetPurchaseForm {
  totalCount: number;
  res: GetPurchaseResForm[];
}
export interface GetPurchaseResForm {
  purchaseId: number;
  requestDate: string;
  dueDate: string;
  product: string;
  amount: string;
  requestTeam: string;
  requester: string;
  status: string;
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
export interface GetPurchaseHistoryIdForm {
  createdAt: string;
  changer: string;
  status: string;
  comment: string;
}

// 구매 요청 상세 조회 [응답]
export interface GetPurchaseDetailIdForm {
  purchaseId: number;
  requestDate: string;
  dueDate: string;
  status: string;
  quantity: string;
  amount: string;
  requestTeam: string;
  requester: string;
  userName: string;
  destination: string;
  vendors: string;
  description: string;
  category1: string;
  category2: string;
  category3: string;
  category1Raw?: string;
  category2Raw?: string;
  category3Raw?: string;
  formCategory1?: string;
  formCategory2?: string;
  formCategory3?: string;
  materialId: number;
  materialTypeId: number;
  supplyTypeId: number;
}

// 구매 요청 처리 [요청]
export interface PostPurchaseApiForm {
  materialId?: number | null;
  materialRequestId?: number | null;
  requestDate?: string;
  dueDate?: string;
  quantity?: number;
  amount?: number;
  requestTeam?: string;
  requester?: string;
  userName?: string;
  destination?: string;
  vendors?: string;
  description?: string;
  comment?: string;
}
export const defaultPostPurchaseApiForm: PostPurchaseApiForm = {
  materialId: null,
  materialRequestId: null,
  requestDate: '',
  dueDate: '',
  quantity: 0,
  amount: 0,
  requestTeam: '',
  requester: '',
  userName: '',
  destination: '',
  vendors: '',
  description: '',
  comment: '',
};

// 지급 완료 처리 [요청]
export interface PostPurchasePaymentIdApiForm {
  id: number | null;
  quantity: number;
  comment: string;
}
export const defaultPostPurchasePaymentIdApiForm: PostPurchasePaymentIdApiForm =
  {
    id: null,
    quantity: 0,
    comment: '',
  };

// 구매 요청 변경 [요청]
export interface PatchPurchaseIdApiForm {
  id: number | null;
  vendors: string;
  description: string;
}
export const defaultPatchPurchaseIdApiForm: PatchPurchaseIdApiForm = {
  id: null,
  vendors: '',
  description: '',
};

// 구매 요청 처리 [요청]
export interface PostPurchaseListApiForm {
  siteId: number;
  materialId: number | null;
  quantity: number | null;
  category1?: string;
  category2?: string;
  category3?: string;
  formCategory1?: string;
  formCategory2?: string;
  formCategory3?: string;
  productName: string;
  requestTeam?: string;
  unit?: string;
  description: string;
  comment?: string;
  requester?: string;
  requesterUid?: number | null;
}

// 구매 요청 처리 [요청]
export interface PostPurchaseRetryIdApiForm {
  id: number | null;
  quantity: number | null;
  comment: string;
  amount: string;
}

// 구매 요청 검색 [요청]
export interface GetPurchaseSearchApiForm {
  siteIds: number[];
  category: string;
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
export const defaultGetPurchaseSearchApiForm: GetPurchaseSearchApiForm = {
  siteIds: [],
  category: '',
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

// 구매 요청 검색 [응답]
export interface GetPurchaseSearchForm {
  totalCount: number;
  res: GetPurchaseSearchResForm[];
}
export interface GetPurchaseSearchResForm {
  purchaseId: number;
  requestDate: string;
  dueDate: string;
  product: string;
  unit: string;
  category1: string;
  category2: string;
  category3: string;
  quantity: string;
  amount: string;
  requestTeam: string;
  requester: string;
  status: string;
  siteId: number;
  initialQty: number;
  totalQty: number;
  updatedAt: string;
  createdAt: string;
}
