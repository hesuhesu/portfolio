import type { MyGiftCoupon } from '@/api/point';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';
import {
  COUPON_DETAIL_ICON_BY_CODE,
  GIFT_CODE,
} from '../constants/pointPolicy';
import { formatCouponExpiry } from '../utils/pointWeekCalendar';

type CouponDetailModalProps = {
  isOpen: boolean;
  coupon: MyGiftCoupon | null;
  isSubmitting: boolean;
  onClose: () => void;
  onUseComplete: () => void;
};

/** 내 쿠폰 상세·코드 표시 모달 */
function CouponDetailModal({
  isOpen,
  coupon,
  isSubmitting,
  onClose,
  onUseComplete,
}: CouponDetailModalProps) {
  if (!coupon) return null;

  const giftCode = coupon.giftCode ?? GIFT_CODE.REPAIR_COUPON;
  const headerIcon =
    COUPON_DETAIL_ICON_BY_CODE[giftCode]?.white ??
    COUPON_DETAIL_ICON_BY_CODE[GIFT_CODE.REPAIR_COUPON].white;

  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      className="maxw-328px plr-0px pt-0px"
      closeButtonColor="white"
      title={
        <div className="gradient_header">
          <img
            alt={`${coupon.giftName} 아이콘`}
            src={`${import.meta.env.BASE_URL}assets/icons/${headerIcon}`}
            aria-hidden="true"
          />
          <b className="f-24px lh-140 t-white mt-16px mb-12px">
            {coupon.giftName}
          </b>
          <p className="f-14px lh-140 t-c2">
            유효기간: {formatCouponExpiry(coupon.expiredAt)}
          </p>
        </div>
      }
      children={
        <div className="pt-4px plr-20px">
          <p className="fw-700 lh-140 t-grey t-center">쿠폰 코드</p>
          <article className="line_wrap skyblue flex_center_center mt-16px mb-10px">
            <strong className="f-24px lh-140 t-center">{coupon.code}</strong>
          </article>
          <p className="f-14px lh-140 t-grey t-center">
            센터 방문 시 직원에게 이 화면을 보여주세요.
          </p>
        </div>
      }
      footer={
        <div className="plr-20px">
          <ModalBtnPublish
            btnText={isSubmitting ? '처리 중...' : '사용완료 처리'}
            className="color1"
            onClick={onUseComplete}
          />
        </div>
      }
    />
  );
}

export default CouponDetailModal;
