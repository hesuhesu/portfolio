import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

const CouponExchangeModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title="쿠폰 교환"
        className="maxw-328px"
        children={
          <>
            <div className="line_wrap br_d9 pd-20px flex_col_center">
              <img
                alt="수리 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_fix-grey.svg`}
                aria-hidden="true"
              />
              <b className="f-18px lh-140 mt-16px mb-6px">무상 수리 쿠폰</b>
              <p className="f-14px lh-140 t-grey mb-20px">
                보청기 수리 1회 무상 제공
              </p>
              <span className="fw-700 f-16px lh-140 t-orange4 mb-8px">
                1,000P 차감
              </span>
              <p className="f-14px lh-140">잔여 포인트 : 1,450P</p>
            </div>
          </>
        }
        footer={
          <div className="flex_row_center g-12px">
            <ModalBtnPublish btnText="취소" className="grey" />
            <ModalBtnPublish btnText="교환" className="color1" />
          </div>
        }
      />
    </>
  );
};

export default CouponExchangeModalPublish;
