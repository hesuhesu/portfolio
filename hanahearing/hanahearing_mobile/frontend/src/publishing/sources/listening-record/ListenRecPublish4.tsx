import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const ListenRecPublish4 = () => {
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

      <div className="check_progress_wrap flex_col g-12px mb-34px">
        <div className="flex_row_between_center">
          <span className="fw-600 f-16px lh-140">청취 기록</span>
          <span className="fw-600 f-16px lh-140">1/12</span>
        </div>
        <div className="check_progress_bar">
          <span className="progress" style={{ width: 'calc(100% /12' }} />
        </div>
      </div>

      <div className="flex_center_center g-12px mb-13px">
        <span className="point fw-600 f-16px lh-140 t-center">착용여부</span>
      </div>

      <div className="flex_col_between flex-1">
        <fieldset className="question_sec mb-20px">
          <legend className="f-32px mb-50px">
            지금 보청기를
            <br />
            착용하고 계신가요?
          </legend>
          <div className="flex_col g-12px">
            <label className="q_item">
              <span className="q_text">⭕ 네, 착용 중이에요 </span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
            <label className="q_item">
              <span className="q_text">❌ 아니오</span>
              <input
                type="radio"
                name="radio"
                className="circle_check view_none"
              />
            </label>
          </div>
        </fieldset>

        <div className="flex_row_center g-15px">
          <button className="color1 q-btn next">다음</button>
        </div>
      </div>
    </>
  );
};

export default ListenRecPublish4;
