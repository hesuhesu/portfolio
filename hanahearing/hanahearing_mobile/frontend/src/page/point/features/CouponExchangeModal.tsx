import type { GiftItem } from '@/api/point';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';
import {
  COUPON_DETAIL_ICON_BY_CODE,
  GIFT_CODE,
  formatPointAmount,
} from '../constants/pointPolicy';

type CouponExchangeModalProps = {
  isOpen: boolean;
  gift: GiftItem | null;
  pointBalance: number;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/** 쿠폰 교환 확인 모달 */
function CouponExchangeModal({
  isOpen,
  gift,
  pointBalance,
  isSubmitting,
  onClose,
  onConfirm,
}: CouponExchangeModalProps) {
  if (!gift) return null;

  const iconFile =
    COUPON_DETAIL_ICON_BY_CODE[gift.code]?.grey ??
    COUPON_DETAIL_ICON_BY_CODE[GIFT_CODE.REPAIR_COUPON].grey;
  const remainingBalance = Math.max(pointBalance - gift.price, 0);

  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      title="쿠폰 교환"
      className="maxw-328px"
      children={
        <div className="line_wrap br_d9 pd-20px flex_col_center">
          <img
            alt={`${gift.name} 아이콘`}
            src={`${import.meta.env.BASE_URL}assets/icons/${iconFile}`}
            aria-hidden="true"
          />
          <b className="f-18px lh-140 mt-16px mb-6px">{gift.name}</b>
          <p className="f-14px lh-140 t-grey mb-20px">{gift.description}</p>
          <span className="fw-700 f-16px lh-140 t-orange4 mb-8px">
            {formatPointAmount(gift.price)}P 차감
          </span>
          <p className="f-14px lh-140">
            잔여 포인트 : {formatPointAmount(remainingBalance)}P
          </p>
        </div>
      }
      footer={
        <div className="flex_row_center g-12px">
          <ModalBtnPublish btnText="취소" className="grey" onClick={onClose} />
          <ModalBtnPublish
            btnText={isSubmitting ? '교환 중...' : '교환'}
            className="color1"
            onClick={onConfirm}
          />
        </div>
      }
    />
  );
}

export default CouponExchangeModal;
