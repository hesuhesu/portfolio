export interface GetOrdersFranchiseIdOrdersIdForm {
  ordersData: {
    ordersId: number;
    orderCode: string;
    ordersAt: string; // "YYYY-MM-DD"
    createdAt: string; // ISO 8601 timestamp
    status: string;
    ordersStatusDetail: string;
    franchiseId: number;
    franchiseName: string;
    franchiseTel: string;
    managerId: number;
    managerName: string;
    customerNames: string;
  };
  ordersItemDataList: {
    ordersItemId: number;
    ordersId: number;
    productId: number;
    productCode: string;
    manufacturerId: number;
    manufacturerName: string;
    hearingAidTypeKor: string;
    productName: string;
    earSide: string;
    purchaseUnitPrice: number;
    quantity: number;
    purchaseTotalPrice: number;
    isPresentDocument: boolean;
    categoryName: string;
    sortingNumber: string;
    // 제조사 상품 상태 필드
    processedAt: string | null;
    holdAt: string | null;
    canceledAt: string | null;
    cancelReason: string | null;
    userId: number | null;
    hearingAidRoyalty: number;
    returnDday: number | null;
  }[];
  ordersPaymentData: {
    ordersPaymentId: number | null;
    ordersId: number | null;
    paymentPrice: number | null;
    paymentMethod: string;
    paymentStatus: string;
    paymentAt: string;
    remainingDeposit: number | null;
  };
}
