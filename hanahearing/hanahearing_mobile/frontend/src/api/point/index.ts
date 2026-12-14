import { baseApi } from '@/common/utils/axiosConfig';

export interface GetMyPointResponse {
  balance: number;
}

export interface PointMilestone {
  targetRounds: number;
  bonusPoints: number;
  remainingRounds: number;
}

export interface GetPointSummaryResponse {
  totalCompletedRounds: number;
  milestones: PointMilestone[];
}

export interface PointHistoryItem {
  pointHistoryId: number;
  title: string;
  subtitle: string;
  timeLabel: string;
  changedAmount: number;
  iconType: 'sun' | 'moon' | 'coupon' | string;
  createdAt: string;
}

export interface GetPointHistoryResponse {
  content: PointHistoryItem[];
  totalElements: number;
  hasMore: boolean;
}

export interface GiftItem {
  giftId: number;
  code: string;
  name: string;
  description: string;
  price: number;
  redeemable: boolean;
}

export interface GetGiftListResponse {
  gifts: GiftItem[];
}

export interface MyGiftCoupon {
  giftCouponId: number;
  giftId: number;
  code: string;
  giftCode: string | null;
  giftName: string;
  giftDescription: string | null;
  expiredAt: string | null;
  used: boolean;
  available: boolean;
}

export interface GetMyGiftCouponsResponse {
  coupons: MyGiftCoupon[];
}

export interface RedeemGiftResponse {
  giftCouponId: number;
  giftName: string;
  deductedPoints: number;
  remainingBalance: number;
  expiredAt: string;
}

export interface CashExchangeRequest {
  bank: string;
  accountName: string;
  accountNumber: string;
  amount: number;
}

export interface CashExchangeResponse {
  exchangedPoints: number;
  remainingBalance: number;
}

export interface UseGiftCouponResponse {
  giftCouponId: number;
  giftName: string;
  usedAt: string;
}

export interface GetPointHistoryParams {
  pageNo?: number;
  limit?: number;
}

export interface GetPointConfigResponse {
  emaCompletePoints: number;
  emaCommentPoints: number;
}

/** 활성 앱코드 적립금 조회 */
export async function getMyPointApi(): Promise<GetMyPointResponse> {
  const res = await baseApi.get<GetMyPointResponse>('api/point/my');
  return res.data;
}

/** 포인트 허브 요약 — 누적 회차·마일스톤 */
export async function getPointSummaryApi(): Promise<GetPointSummaryResponse> {
  const res = await baseApi.get<GetPointSummaryResponse>('api/point/summary');
  return res.data;
}

/** 포인트 적립 정책값 조회 */
export async function getPointConfigApi(): Promise<GetPointConfigResponse> {
  const res = await baseApi.get<GetPointConfigResponse>('api/point/config');
  return res.data;
}

/** 포인트 이력 목록 */
export async function getPointHistoryApi(
  params: GetPointHistoryParams = {},
): Promise<GetPointHistoryResponse> {
  const res = await baseApi.get<GetPointHistoryResponse>('api/point/history', {
    params,
  });
  return res.data;
}

/** 교환 가능 기프트 목록 */
export async function getGiftListApi(): Promise<GetGiftListResponse> {
  const res = await baseApi.get<GetGiftListResponse>('api/gift');
  return res.data;
}

/** 내 쿠폰함 */
export async function getMyGiftCouponsApi(): Promise<GetMyGiftCouponsResponse> {
  const res = await baseApi.get<GetMyGiftCouponsResponse>('api/gift/coupon/my');
  return res.data;
}

/** 기프트 교환 */
export async function postGiftRedeemApi(
  giftId: number,
): Promise<RedeemGiftResponse> {
  const res = await baseApi.post<RedeemGiftResponse>(
    `api/gift/${giftId}/redeem`,
  );
  return res.data;
}

/** 포인트 현금 환전 신청 */
export async function postPointCashExchangeApi(
  payload: CashExchangeRequest,
): Promise<CashExchangeResponse> {
  const res = await baseApi.post<CashExchangeResponse>(
    'api/point/cash-exchange',
    payload,
  );
  return res.data;
}

/** 쿠폰 사용 완료 처리 */
export async function postGiftCouponUseApi(
  giftCouponId: number,
): Promise<UseGiftCouponResponse> {
  const res = await baseApi.post<UseGiftCouponResponse>(
    `api/gift/coupon/${giftCouponId}/use`,
  );
  return res.data;
}
