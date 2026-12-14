import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const ListenRecPublish7 = () => {
  return (
    <>
      <section className="top_sec ptb-16px flex_row_between_center">
        <span className="user_name">
          <b>홍길동</b>님
        </span>
        <CenterInfoBtnPublish />
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="청취 기록"
        menu3="기록 작성"
        className="mb-16px"
      />

      <p className="fw-600 f-16px lh-140 flex_row_center g-12px mb-12px">
        청취 기록
        <span className="badge orange">선택</span>
      </p>

      <p className="f-12px lh-140 t-grey mb-16px">
        추가로 남기고 싶은 내용이 있으면 직접 작성하거나 음성으로 녹음해 주세요.
        <br />
        건너뛰어도 됩니다.
      </p>

      <div className="flex_col_between flex-1">
        <div className="flex_col w-100 g-12px">
          <label className="flex_col w-100 g-9px">
            <div className="flex_row_between_center">
              <span className="fw-600 lh-140 t-grey3">자유 기술</span>
              <div className="flex_row_center g-12px">
                <span className="point fw-500 f-13px">✓ 변환완료</span>
                <b className="f-14px lh-140">02:04</b>
              </div>
            </div>
            <article className="voice_recording">
              <div className="flex_row_center g-11px">
                <button className="recording replay" aria-label="재생" />
                <span>✓ 녹음 완료</span>
              </div>
              <button className="h-30px plr-14px br-4px fw-500 f-15px color1">
                다시 녹음
              </button>
            </article>
            <textarea
              className="my_textarea minh-180px"
              placeholder="직접 작성하거나 음성으로 녹음해 주세요."
            />
            <p className="w-100 t-right f-14px t-grey">0/1000</p>
          </label>
        </div>

        <div className="flex_col w-100 g-16px">
          <div className="w-100 flex_row_center g-15px mt-20px">
            <button className="grey q-btn prev">이전</button>
            <button className="color1 q-btn next">저장</button>
          </div>
          <button className="m-auto underline lh-140">건너뛰기</button>
        </div>
      </div>
    </>
  );
};

export default ListenRecPublish7;
