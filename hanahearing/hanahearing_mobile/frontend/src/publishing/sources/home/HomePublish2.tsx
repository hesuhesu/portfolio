import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import RecordCalendar from '@/publishing/common/components/calender/RecordCalendar';

const HomePublish2 = () => {
  return (
    <>
      <section className="top_sec pt-16px pb-8px flex_row_between_center">
        <span className="user_name">
          <b>홍길동</b>님
        </span>
        <CenterInfoBtnPublish />
      </section>

      <button className="maincard record_start_card mb-16px">
        <div className="record_status_text">
          ⏸ 지금은 청취기록 시간이 아닙니다
        </div>
        <div className="earn_info">최소 150원 적립</div>
        <img
          src={`${import.meta.env.BASE_URL}assets/images/hearingrcimg2.svg`}
          alt="청취 기록 시작 > 지금 기록하고 적립금을 받아보세요."
          className="recordstart_img w-100"
        />
      </button>

      <button className="shadow_wrap earn_card mb-16px">
        <span className="fw-700 f-18px lh-140 t-orange3">적립금</span>
        <div className="flex_row_center g-14px">
          <b className="f-20px lh-140 t-right t-brown">2,450원</b>
          <div className="s_arrow yellow" aria-hidden="true" />
        </div>
      </button>

      <RecordCalendar
        recordedDates={[
          new Date(2026, 5, 9), // 6월 9일 기록완료
          new Date(2026, 5, 3),
        ]}
      />

      <section className="shadow_wrap pd-16px mb-16px mt-12px">
        <div className="flex_row_between_center mb-16px">
          <div className="flex_row_center g-9px">
            <div className="record_icon" aria-hidden="true" />
            <b className="f-18px lh-140">오늘 기록 현황</b>
          </div>
          <div className="badge grey">0/4</div>
        </div>
        <div className="flex_col g-14px">
          <article className="grey_wrap flex_col g-9px pd-16px">
            <div className="flex_row_between_center">
              <div className="flex_row_center g-10px">
                <b className="t-grey3 lh-140">1차</b>
                <span className="fw-700 lh-140">09:00 ~ 10:30</span>
              </div>
              <div className="badge large green">완료</div>
            </div>
            <div className="flex_row_center_wrap g-10px">
              <div className="dot_text skyblue">
                <span className="fw-500 f-14px lh-140">수신</span>
                <b className="f-14px lh-140">09:12</b>
              </div>
              <div className="dot_text yellow">
                <span className="fw-500 f-14px lh-140">시작</span>
                <b className="f-14px lh-140">09:12</b>
              </div>
              <div className="dot_text green">
                <span className="fw-500 f-14px lh-140">완료</span>
                <b className="f-14px lh-140">09:12</b>
              </div>
            </div>
          </article>
          <article className="grey_wrap flex_col g-9px pd-16px">
            <div className="flex_row_between_center">
              <div className="flex_row_center g-10px">
                <b className="t-grey3 lh-140">2차</b>
                <span className="fw-700 lh-140">12:00 ~ 13:30</span>
              </div>
              <div className="badge large brown">진행중</div>
            </div>
            <div className="flex_row_center_wrap g-10px">
              <div className="dot_text skyblue">
                <span className="fw-500 f-14px lh-140">수신</span>
                <b className="f-14px lh-140">12:07</b>
              </div>
              <div className="dot_text yellow">
                <span className="fw-500 f-14px lh-140">시작</span>
                <b className="f-14px lh-140">12:07</b>
              </div>
              <div className="dot_text green">
                <span className="fw-500 f-14px lh-140">완료</span>
                <b className="f-14px lh-140">-</b>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="start_wrap">
        <button className="starting_btn orange">
          <div className="flex_row_center g-14px">
            <div className="s_icon icon4" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">다시 연습하기</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                원장님과 함께 기록 방법을 연습해요.
              </p>
              <p className="f-14px lh-140 t-orange4">
                연습 모드 · 기록되지 않습니다.
              </p>
            </div>
          </div>

          <div className="s_arrow" aria-hidden="true" />
        </button>
      </section>
    </>
  );
};

export default HomePublish2;
