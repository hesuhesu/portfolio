import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

const PointExchangeModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title="포인트 환전"
        className="maxw-328px"
        children={
          <>
            <article className="shadow_wrap earn_card ver2 mb-16px">
              <span className="fw-700 f-18px lh-140 t-orange3 g-8px">
                보유 포인트
              </span>
              <b className="f-24px lh-140 t-right t-brown">
                2,450<span className="f-15px fw-700 t-brown ml-4px">P</span>
              </b>
            </article>

            <div className="flex_col w-100 g-12px">
              <label className="flex_col w-100 g-8px">
                <span className="fw-600 lh-140 t-grey3">은행</span>
                <select className="my_select" defaultValue="placeholder">
                  <option value="placeholder" disabled>
                    은행을 선택하세요.
                  </option>
                  <option value="">은행1</option>
                </select>
              </label>

              <label className="flex_col w-100 g-8px">
                <span className="fw-600 lh-140 t-grey3">계좌명</span>
                <input
                  type="text"
                  className="my_input"
                  placeholder="예금주명 입력"
                />
              </label>

              <label className="flex_col w-100 g-8px">
                <span className="fw-600 lh-140 t-grey3">계좌번호</span>
                <input
                  type="text"
                  className="my_input"
                  placeholder="- 없이 입력"
                />
              </label>

              <label className="flex_col w-100 g-8px">
                <span className="fw-600 lh-140 t-grey3">환전할 포인트</span>
                <input
                  type="text"
                  className="my_input"
                  placeholder="환전할 포인트 입력"
                />
              </label>

              <p className="f-14px lh-140 t-grey">
                1P = 1원 · 최소 500P부터 환전 가능
              </p>
            </div>
          </>
        }
        footer={
          <div className="flex_row_center g-12px">
            <ModalBtnPublish btnText="취소" className="grey" />
            <ModalBtnPublish btnText="환전신청" className="color1" />
          </div>
        }
      />
    </>
  );
};

export default PointExchangeModalPublish;
