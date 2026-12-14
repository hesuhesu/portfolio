import dayjs from 'dayjs';

export interface PostOrdersProductListFranchiseIdApiForm {
  limit?: number;
  pageNo?: number;
  productCategoryId: number; // 보청기 종류 Id
  manufacturerId: number; // 제조사 종류 Id
  platformName: string; // 브랜드 종류 Id
  hearingAidType: string; // 타입 종류 Id
  hearingAidOutput: string; // 출력 종류 Id
  isPromotion: boolean; // 프로모션 여부
  keyword: string;
  isSubsidy: boolean; // 보조금 여부
  /** 보청기 구분: CH=충전형, BA=배터리형 */
  chargingType?: string;
  /** true면 주문이 필요한 상품만. 주문등록 상품추가에서만 사용 */
  onlyOrderRequired?: boolean;
}

export const defaultPostOrdersProductListFranchiseIdApiForm: PostOrdersProductListFranchiseIdApiForm =
  {
    limit: 10,
    pageNo: 1,
    productCategoryId: 0,
    manufacturerId: 0,
    platformName: '',
    hearingAidType: '',
    hearingAidOutput: '',
    isPromotion: false,
    keyword: '',
    isSubsidy: false,
    chargingType: '',
  };

export interface PostOrdersApiForm1 {
  ordersNumber: string;
  userName: string;
  orderDate: string;
  state: string;
  centerName: number | null;
  franchiseId: number | null;
  handlerName: string;
}

export const defaultPostOrdersApiForm1: PostOrdersApiForm1 = {
  ordersNumber: '주문 시 주문번호가 자동 생성됩니다.',
  userName: '',
  orderDate: dayjs().format('YYYY-MM-DD'),
  state: '1',
  centerName: null,
  franchiseId: null,
  handlerName: '',
};

export interface PostOrdersFranchiseIdApiForm {
  ordersItemReqList: OrdersItemReq[];
}

export const defaultOrdersItemDocumentReq: OrdersItemDocumentReq = {
  orderType: '',
  orderDate: dayjs().format('YYYY-MM-DD'),
  isAssistanceApplied: 'N',
  deliveryRequestDate: dayjs().format('YYYY-MM-DD'),
  orderCompanyName: '',
  orderCompanyContact: '',
  customerName: '',
  customerBirthdate: dayjs().format('YYYY-MM-DD'),
  hasHearingAidExperience: '무',
  isModified: false,

  // 청력 정보 (옵셔널)
  htr125: '',
  htl125: '',
  htr250: '',
  htl250: '',
  htr500: '',
  htl500: '',
  htr1000: '',
  htl1000: '',
  htr1500: '',
  htl1500: '',
  htr2000: '',
  htl2000: '',
  htr3000: '',
  htl3000: '',
  htr4000: '',
  htl4000: '',
  htr6000: '',
  htl6000: '',
  htr8000: '',
  htl8000: '',

  // 귓속형
  productNameRight: '',
  productNameLeft: '',
  shellType: 'CIC',
  batteryRight: '50',
  batteryLeft: '50',
  batteryOutput: 'CIC',
  ventRight: '1',
  ventLeft: '1',
  isVentManufacturerRecommended: 'Y',
  ventLength: 'Med',
  shellColor: 'Beige',
  faceplateColor: 'Beige',
  handleType: '보통',
  optionChoice: '',
  waxGuard: '',
  accessories: '',

  // 공통
  deliveryMethod: '택배',
  additionalRequests: '',
  orderAttachmentFile: '',
  fileNameL: '',
  fileDataL: '',
  fileNameR: '',
  fileDataR: '',

  // 이어몰드형 (RIC)
  ricShellType1: '',
  ricShellType2: '',
  ricKernelLength: '',
  ricCoatingType: '',
  ricShellColor: '',
  // 왼쪽 라벨 값. 기존 ric_receiver
  ricReceiver: '',
  // 오른쪽 라벨 값. ric_receiver_2
  ricReceiver2: '',
  ricWaxGuard: '',

  // 이어몰드형 (BTE)
  bteShellType1: '',
  bteShellType2: '',
  bteKernelLength: '',
  bteTubeType: '',
  ventType: '일반형(스탠다드)',
  ventSize: 'AOV(최적음향 벤트, 청력도 필수)',
  ventL: '',
  ventR: '',
  handleLength: 'U 형태',
  directHandleLength: '',

  // 오픈형
  openColor: '',
  openReceiverOutput: '',
  openReceiverLength: '',
  openReceiverDirection: '',
  openShellType: '',
  openShellSize: '',
  openBatteryType: '',
  openBteType: '',
};

export const defaultOrdersItemReq: OrdersItemReq = {
  productCode: '',
  manufacturerName: '',
  productCategoryName: '',
  hearingAidTypeKor: '',
  productName: '',
  earSide: '-', // 기본은 미지정
  purchaseUnitPrice: 0,
  quantity: 1,
  purchaseTotalPrice: 0,
  ordersItemDocumentReq: defaultOrdersItemDocumentReq,
  isOrderDocumentNeeded: false,
  stockQuantity: 0,
  count: 0, // 해당 상품 주문서 작성 횟수
  sortingNumber: '', // 분류 번호

  productIndex: 0,
  productId: 0,
  manufacturerId: 0,
  categoryId: 0,
  ordersState: '접수', // 초기 상태

  hearingAidRoyalty: 0,
};

export interface OrdersItemDocumentReq {
  // 공통 필드
  isModified?: boolean;
  orderType: string; // 귀고리형, 귀속형, 이어몰드형 등
  orderDate: string; // 주문서 작성일
  isAssistanceApplied: string; // 보조금 신청 여부 (Y/N)
  deliveryRequestDate: string; // 출고 요청일
  orderCompanyName: string; // 주문업체명
  orderCompanyContact: string; // 주문업체 연락처
  customerName: string; // 고객명
  customerBirthdate: string; // 고객 생년월일
  hasHearingAidExperience: string; // 보청기 착용 경험 여부 (유/무)

  // 청력 정보
  htr125: string;
  htl125: string;
  htr250: string;
  htl250: string;
  htr500: string;
  htl500: string;
  htr1000: string;
  htl1000: string;
  htr1500: string;
  htl1500: string;
  htr2000: string;
  htl2000: string;
  htr3000: string;
  htl3000: string;
  htr4000: string;
  htl4000: string;
  htr6000: string;
  htl6000: string;
  htr8000: string;
  htl8000: string;

  // 귓속형
  productNameRight?: string;
  productNameLeft?: string;
  shellType?: string;
  batteryRight?: string;
  batteryLeft?: string;
  batteryOutput?: string;
  ventRight?: string;
  ventLeft?: string;
  isVentManufacturerRecommended?: string; // Y / N
  ventLength?: string;
  shellColor?: string;
  faceplateColor?: string;
  handleType?: string;
  optionChoice?: string;
  waxGuard?: string;
  accessories?: string;

  // 공통
  deliveryMethod?: string;
  additionalRequests?: string;
  orderAttachmentFile?: string; // binary
  fileNameL?: string;
  fileDataL?: any;
  fileNameR?: string;
  fileDataR?: any;

  // 이어몰드형 (RIC)
  ricShellType1?: string;
  ricShellType2?: string;
  ricKernelLength?: string;
  ricCoatingType?: string;
  ricShellColor?: string;
  // 왼쪽 라벨. orders_item_document.ric_receiver
  ricReceiver?: string;
  // 오른쪽 라벨. orders_item_document.ric_receiver_2
  ricReceiver2?: string;
  ricWaxGuard?: string;

  // 이어몰드형 (BTE)
  bteShellType1?: string;
  bteShellType2?: string;
  bteKernelLength?: string;
  bteTubeType?: string;
  ventType?: string;
  ventSize?: string;
  ventL?: string;
  ventR?: string;
  handleLength?: string;
  directHandleLength?: string;

  // 오픈형
  openColor?: string; // 오픈형 / 색상
  openReceiverOutput?: string; // 오픈형 / 리시버 출력
  openReceiverLength?: string; // 오픈형 / 리시버 길이
  openReceiverDirection?: string; // 오픈형 / 리시버 방향
  openShellType?: string; // 오픈형 / 돔 종류
  openShellSize?: string; // 오픈형 / 돔 크기
  openBatteryType?: string; // 오픈형 / 충전기 타입
  openBteType?: string; // 오픈형 / 이어몰드 제작
}

export interface OrdersItemReq {
  productCode: string;
  manufacturerName: string;
  productCategoryName: string;
  hearingAidTypeKor: string; // 귀고리형, 귀속형, 이어몰드형 등
  productName: string; // 상품 이름
  earSide: string; // 착용 귀 방향 (예: Lt / Rt / -)
  purchaseUnitPrice: number; // 구매 단가
  quantity: number; // 수량
  purchaseTotalPrice: number; // 구매 총 가격
  ordersItemDocumentReq: OrdersItemDocumentReq | null; // 주문서 정보
  isOrderDocumentNeeded: boolean;
  stockQuantity: number; // 잔고
  count: number; // 해당 상품 주문서 작성 횟수

  sortingNumber: string; // 분류 번호
  productIndex: number; // 상품 index
  productId: number; // 상품 ID
  manufacturerId: number; // 제조사 ID
  categoryId: number; // 카테고리 ID
  ordersState: string; // 제품 별 발주 상세 상태
  saleDetailId?: number; // 선결제 품목 ID (판매 선결제)
  experienceDetailId?: number; // 체험 선결제 품목 ID

  hearingAidRoyalty?: number;
}

export interface PostOrdersFranchiseIdOrdersIdPaymentApiForm {
  paymentPrice: number;
  paymentMethod: string;
  paymentStatus: string;
  remainingDeposit: number;
  taxInvoiceIssued: string;
}

export interface PostOrdersPgPaymentsInitApiForm {
  ordersId: number;
  goodnameList: string[];
  price: string;
}

export interface PostOrdersPgPaymentsApprovalApi {
  resultCode: string;
  resultMsg: string;
  mid: string;
  orderNumber: string;
  idc_name: string;
  authUrl: string;
  authToken: string;
  timestamp: string;
  signature: string;
  verification: string;
  charset: string;
  format: string;
  netCancelUrl: string;
  merchantData: string;
  ordersId: number;
}

export const defaultPostOrdersPgPaymentsApprovalApi: PostOrdersPgPaymentsApprovalApi =
  {
    resultCode: '',
    resultMsg: '',
    mid: '',
    orderNumber: '',
    idc_name: '',
    authUrl: '',
    authToken: '',
    timestamp: '',
    signature: '',
    verification: '',
    charset: '',
    format: '',
    netCancelUrl: '',
    merchantData: '',
    ordersId: 0,
  };

export interface PostOrdersPgPaymentsCancelWholeApiForm {
  ordersId: number;
  isWhole: boolean;
  price: number;
  reason: string;
}

export const defaultPostOrdersPgPaymentsCancelWholeApiForm: PostOrdersPgPaymentsCancelWholeApiForm =
  {
    ordersId: 0,
    isWhole: false,
    price: 0,
    reason: '',
  };

export interface PostOrdersPgPaymentsCancelPartApiForm {
  ordersId: number;
  isWhole: boolean;
  price: number;
  reason: string;
}

export const defaultPostOrdersPgPaymentsCancelPartApiForm: PostOrdersPgPaymentsCancelPartApiForm =
  {
    ordersId: 0,
    isWhole: false,
    price: 0,
    reason: '',
  };

// 예치금 결제 통합 처리 API
export interface PostOrderDepositPaymentApiForm {
  paymentAmount: number;
  userId: number;
  issueTaxInvoice: boolean;
  taxInvoiceReason?: string;
}

export interface OrderDepositPaymentRes {
  ordersId: number;
  paymentId: number;
  depositTransactionId: number;
  remainingDeposit: number;
  taxInvoiceIssued: string;
  taxInvoiceNo?: string;
  paymentStatus: string;
  paymentMethod: string;
  paymentAmount: number;
}

export type PresaleType = 'SALE' | 'EXPERIENCE';

export interface PresaleItem {
  presaleType: PresaleType;
  saleId?: number;
  experienceId?: number;
  saleDetailId?: number;
  experienceDetailId?: number;
  saleCode?: string;
  saleDate: string;
  customerId: number;
  customerName: string;
  customerPhone: string;
  platformId?: number;
  platformName?: string;
  productId: number;
  productName: string;
  manufacturerName: string;
  side: string;
  salePrice?: number;
  paidAmount?: number;
  unpaidAmount?: number;
  depositPrice?: number;

  // Product 정보 (주문 생성 시 필요)
  productCode: string;
  hearingAidTypeKor: string;
  hearingAidType: string;
  productPrice: number; // 구매 단가용
  productCategoryName: string;
  productCategoryId: number;
  manufacturerId: number;
  isOrderDocumentNeeded: boolean;
}

/** 선결제 목록 행 식별 키 */
export const getPresaleItemKey = (item: PresaleItem): string =>
  `${item.presaleType}-${item.saleDetailId ?? item.experienceDetailId ?? ''}`;

/** 주문 품목이 판매/체험 선결제 연결인지 */
export const isPresaleOrderItem = (item: OrdersItemReq): boolean =>
  !!(item.saleDetailId || item.experienceDetailId);
