import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

const CouponDetailModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        className="maxw-328px plr-0px pt-0px"
        title={
          <>
            <div className="gradient_header">
              <img
                alt="수리 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_fix-white.svg`}
                aria-hidden="true"
              />
              <b className="f-24px lh-140 t-white mt-16px mb-12px">
                무상 수리 쿠폰
              </b>
              <p className="f-14px lh-140 t-c2">유효기간: 2026.06.15까지</p>
            </div>
          </>
        }
        closeButtonColor="white"
        children={
          <div className="pt-4px plr-20px">
            <p className="fw-700 lh-140 t-grey t-center">쿠폰 코드</p>
            <article className="line_wrap skyblue flex_center_center mt-16px mb-10px">
              <strong className="f-24px lh-140 t-center">HH-ABCD-5678</strong>
            </article>
            <p className="f-14px lh-140 t-grey t-center">
              센터 방문 시 직원에게 이 화면을 보여주세요.
            </p>
          </div>
        }
        footer={
          <div className="plr-20px">
            <ModalBtnPublish btnText="사용완료 처리" className="color1" />
          </div>
        }
      />
    </>
  );
};

export default CouponDetailModalPublish;
