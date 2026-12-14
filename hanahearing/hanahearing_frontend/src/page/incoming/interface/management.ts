import dayjs from 'dayjs';

export interface GetIncomingApiForm {
  keyword: string;
  fromDate: string;
  toDate: string;
  franchiseId: number | null;
  orderCode: string;
  limit: number;
  pageNo: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetIncomingApiForm: GetIncomingApiForm = {
  keyword: '',
  fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  toDate: dayjs().format('YYYY-MM-DD'),
  franchiseId: null,
  orderCode: '',
  limit: 10,
  pageNo: 1,
  sortBy: null,
  sortDir: null,
};

export interface IncomingItem {
  incomingId: number;
  incomingDate: string; // ISO 날짜 형식 (예: "2025-04-21")
  charge: string;
  incomingCode: string;
  orderCode: string | null;
  remark: string;
  centerName: string;
  productSummary: string;
}
export interface GetIncomingForm {
  list: IncomingItem[];
  totalCount: number;
}

export interface GetIncomingIncomingIdForm {
  incomingId: number;
  incomingDate: string;
  ordersId: number;
  userId: number;
  incomingCode: string;
  remark: string;
  createdAt: string | null;
  franchiseId: number;
  orderCode: string;
  orderDate: string;
  charge: string;
  centerName: string;
  inventoryList: {
    inventoryId: number;
    incomingId: number;
    franchiseId: number;
    inventoryStatus: string;
    inventoryType: string;
    outFlag: string | null;
    remarks: string;
    serialNumber: string;
    side: string;
    earSide: string;
    productId: number;
    ordersItemId: number;
    productName: string;
    productCode: string;
    manufacturerName: string;
    franchiseName: string;
    color: string;
  }[];
  deleted: boolean;
}

export interface InventoryItem {
  /** 본부 HQ 입고 API 등에서 신규 행은 null로 전송할 수 있음 */
  inventoryId: number | null;
  incomingId: number | null;
  franchiseId: number | null;
  inventoryStatus: string | null;
  inventoryType: string | null;
  outFlag: boolean;
  remarks: string | null;
  serialNumber: string;
  earSide: 'Lt' | 'Rt' | null; // Rt가 존재하므로, 다른 가능성도 고려해 열거형 사용
  productId: number;
  /** 본부 HQ 입고 API 등에서 주문 품목 없으면 null */
  ordersItemId: number | null;
  productName: string;
  productCode: string | null;
  manufacturerName: string;
  categoryName: string;
  centerName: string | null;
  color: string | null;
}

export interface PostIncomingApiForm {
  categoryName: string;
  incomingId: number;
  incomingDate: string;
  ordersId: number;
  userId: number;
  ordersNumber: string;
  ordersAt: string;
  userName?: string | null;
  incomingCode: string;
  remark: string;
  franchiseId: number;
  centerName: string;
  inventoryList: InventoryItem[];
  deleted: boolean;
  productCode: string;
  manufacturerName: string;
  productName: string;
  earSide: string;
  remarks: string;
  color: string;
}

export const defaultPostIncomingApiForm: PostIncomingApiForm = {
  incomingId: 0,
  incomingDate: dayjs().format('YYYY-MM-DD'),
  ordersId: 0,
  userId: 0,
  incomingCode: '',
  remark: '',
  franchiseId: 0,
  ordersNumber: '',
  ordersAt: '',
  userName: null,
  centerName: '',
  inventoryList: [],
  deleted: false,
  productCode: '',
  manufacturerName: '',
  categoryName: '',
  productName: '',
  earSide: '',
  remarks: '',
  color: '',
};
