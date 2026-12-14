import dayjs from 'dayjs';

export interface GetIncomingFranchiseIdOrdersApiForm {
  orderCode: string;
  limit: number;
  pageNo: number;
}
export const defaultGetIncomingFranchiseIdOrdersApiForm: GetIncomingFranchiseIdOrdersApiForm =
  {
    orderCode: '',
    limit: 10,
    pageNo: 1,
  };

export interface InventoryItem {
  inventoryId: number;
  incomingId: number;
  franchiseId: number;
  inventoryStatus: string;
  inventoryType: string;
  outFlag: boolean;
  remarks: string;
  serialNumber: string;
  side: string;
  productId: number;
  ordersItemId: number;
}

export interface PostIncomingApiForm {
  incomingId: number;
  incomingDate: string;
  ordersId: number;
  ordersNumber: string;
  ordersAt: string;
  userName?: string | null;
  userId: number;
  incomingCode: string;
  remark: string;
  franchiseId: number;
  centerName: string;
  inventoryList: InventoryItem[];
  deleted: boolean;
}

export const defaultPostIncomingApiForm: PostIncomingApiForm = {
  incomingId: 0,
  incomingDate: dayjs().format('YYYY-MM-DD'),
  ordersId: 0,
  ordersNumber: '',
  ordersAt: '',
  userName: null,
  userId: 0,
  incomingCode: '',
  remark: '',
  franchiseId: 0,
  centerName: '',
  inventoryList: [],
  deleted: true,
};

export interface OrderItem {
  ordersItemId: number;
  productId: number;
  productName: string;
  productCode: string;
  categoryName: string;
  manufacturerName: string;
  orderedQuantity: number;
  receivedQuantity: number;
  pendingQuantity: number;
  earSide: 'Lt' | 'Rt' | 'Au'; // 가능한 값 제한 (Lt: 왼쪽, Rt: 오른쪽, Au: 양쪽)
  color: string;
}
export interface PendingItem {
  inventoryId: number;
  incomingId: number | null;
  franchiseId: number | null;
  inventoryStatus: string | null;
  inventoryType: string | null;
  outFlag: boolean;
  remarks: string | null;
  serialNumber: string;
  earSide: 'Lt' | 'Rt' | null; // Rt가 존재하므로, 다른 가능성도 고려해 열거형 사용
  productId: number;
  ordersItemId: number;
  productName: string;
  productCode: string | null;
  manufacturerName: string;
  categoryName: string;
  centerName: string | null;
  color: string;
}

export interface GetIncomingOrdersIdOrderItemsForm {
  orderItemList: OrderItem[];
  pendingItemList: PendingItem[];
}
