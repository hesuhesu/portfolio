import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const ListenRecPublish5 = () => {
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

      <div className="check_progress_wrap flex_col g-12px mb-21px">
        <div className="flex_row_between_center">
          <span className="fw-600 f-16px lh-140">청취 기록</span>
          <span className="fw-600 f-16px lh-140">1/12</span>
        </div>
        <div className="check_progress_bar">
          <span className="progress" style={{ width: 'calc(100% / 6' }} />
        </div>
      </div>

      <div className="flex_col_between flex-1">
        <fieldset className="question_sec">
          <legend className="f-32px">지금 어디에 계세요?</legend>
          <div className="flex_col g-12px">
            <label className="q_item">
              <span className="q_text">🏠 집 안</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
            <label className="q_item">
              <span className="q_text">🍽️ 식당/카페</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
            <label className="q_item">
              <span className="q_text">🏥 병원/관공서</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
            <label className="q_item">
              <span className="q_text">🌳 야외/거리</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
            <label className="q_item">
              <span className="q_text">🏢 직장/모임</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
          </div>
        </fieldset>

        <div className="flex_row_center g-15px mt-20px">
          <button className="grey q-btn prev">이전</button>
          <button className="color1 q-btn next">다음</button>
        </div>
      </div>
    </>
  );
};

export default ListenRecPublish5;
