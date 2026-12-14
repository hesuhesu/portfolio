import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const ListenRecPublish1 = () => {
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
          <span className="fw-600 f-16px lh-140">청력 자가 검사</span>
          <span className="fw-600 f-16px lh-140">1/5</span>
        </div>
        <div className="check_progress_bar">
          <span className="progress" style={{ width: 'calc(100% / 5' }} />
        </div>
        <p className="f-12px t-grey lh-140">
          체험용 검사입니다. 정확한 결과는 매장 방문 검사로 확인하세요.
        </p>
      </div>

      <div className="flex_center_center g-12px mb-13px">
        <span className="point fw-600 f-16px lh-140 t-center">질문 1</span>
        <span className="badge orange">여러 항목 선택 가능</span>
      </div>

      <div className="flex_col_between flex-1">
        <fieldset className="question_sec">
          <legend>
            조용한 곳에서 대화 중 상대의 말을 다시 묻는 일이 있나요?
          </legend>
          <div className="flex_col g-12px">
            <label className="q_item">
              <span className="q_text">전혀 없다</span>
              <input type="checkbox" className="circle_check" />
            </label>
            <label className="q_item">
              <span className="q_text">가끔 없다</span>
              <input type="checkbox" className="circle_check" />
            </label>
            <label className="q_item">
              <span className="q_text">자주 있다</span>
              <input type="checkbox" className="circle_check" />
            </label>
            <label className="q_item">
              <span className="q_text">매주 자주 있다</span>
              <input type="checkbox" className="circle_check" />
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

export default ListenRecPublish1;
