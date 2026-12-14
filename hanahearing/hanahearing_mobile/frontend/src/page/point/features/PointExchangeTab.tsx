import type { GiftItem, MyGiftCoupon } from '@/api/point';
import {
  CASH_EXCHANGE_MIN_POINTS,
  formatPointAmount,
  isCashExchangeGift,
  resolveGiftIcon,
} from '../constants/pointPolicy';
import { formatCouponExpiry } from '../utils/pointWeekCalendar';

type PointExchangeTabProps = {
  gifts: GiftItem[];
  coupons: MyGiftCoupon[];
  isGiftLoading: boolean;
  isCouponLoading: boolean;
  isRedeeming: boolean;
  redeemError: string | null;
  onOpenCashExchange: (gift: GiftItem) => void;
  onOpenCouponExchange: (gift: GiftItem) => void;
  onOpenCouponDetail: (coupon: MyGiftCoupon) => void;
};

/** 포인트 교환 탭 — 기프트 카탈로그·내 쿠폰함 */
function PointExchangeTab({
  gifts,
  coupons,
  isGiftLoading,
  isCouponLoading,
  isRedeeming,
  redeemError,
  onOpenCashExchange,
  onOpenCouponExchange,
  onOpenCouponDetail,
}: PointExchangeTabProps) {
  const availableCoupons = coupons.filter((coupon) => coupon.available);

  return (
    <>
      <span className="point_title noicon mb-16px">포인트 교환</span>
      {redeemError ? (
        <p className="input-error t-center mb-12px" role="alert">
          {redeemError}
        </p>
      ) : null}

      <div className="flex_col g-16px mb-20px">
        {isGiftLoading ? (
          <p className="f-14px lh-140 t-grey t-center">불러오는 중...</p>
        ) : gifts.length === 0 ? (
          <p className="f-14px lh-140 t-grey t-center">
            교환 가능한 상품이 없습니다.
          </p>
        ) : (
          gifts.map((gift, index) => {
            const iconFile = resolveGiftIcon(gift.code, index);
            const isCashExchange = isCashExchangeGift(gift.code);
            const actionLabel = isCashExchange ? '환전하기' : '교환하기';

            return (
              <article
                key={gift.giftId}
                className="line_wrap br_d9 ptb-16px plr-22px"
              >
                <div className="flex_row_center g-20px mb-14px">
                  <img
                    alt={`${gift.name} 아이콘`}
                    src={`${import.meta.env.BASE_URL}assets/icons/${iconFile}`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">{gift.name}</b>
                    <p className="f-14px lh-140 t-grey">{gift.description}</p>
                  </div>
                </div>
                <div className="flex_row_between_center">
                  {isCashExchange ? (
                    <p className="f-14px lh-140 t-grey">
                      {formatPointAmount(CASH_EXCHANGE_MIN_POINTS)}P 이상
                      환전가능합니다
                    </p>
                  ) : (
                    <div className="left fw-700 lh-140 t-orange4">
                      {formatPointAmount(gift.price)}P
                    </div>
                  )}
                  <button
                    type="button"
                    className="mini_btn navy"
                    disabled={!gift.redeemable || isRedeeming}
                    onClick={() =>
                      isCashExchange
                        ? onOpenCashExchange(gift)
                        : onOpenCouponExchange(gift)
                    }
                  >
                    {actionLabel}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      <span className="point_title noicon mb-16px">내 쿠폰함</span>
      <div className="flex_col g-16px">
        {isCouponLoading ? (
          <p className="f-14px lh-140 t-grey t-center">불러오는 중...</p>
        ) : availableCoupons.length === 0 ? (
          <p className="f-14px lh-140 t-grey t-center">
            사용 가능한 쿠폰이 없습니다.
          </p>
        ) : (
          availableCoupons.map((coupon) => {
            const iconFile = resolveGiftIcon(coupon.giftCode ?? '', 1);
            return (
              <button
                key={coupon.giftCouponId}
                type="button"
                className="line_wrap br_d9 ptb-16px plr-22px flex_row_between_center"
                onClick={() => onOpenCouponDetail(coupon)}
              >
                <div className="flex_row_center g-20px">
                  <img
                    alt="쿠폰 아이콘"
                    src={`${import.meta.env.BASE_URL}assets/icons/${iconFile}`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">{coupon.giftName}</b>
                    <p className="f-14px lh-140 t-grey word_wrap t-left">
                      유효기간: {formatCouponExpiry(coupon.expiredAt)}
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
            );
          })
        )}
      </div>
    </>
  );
}

export default PointExchangeTab;
