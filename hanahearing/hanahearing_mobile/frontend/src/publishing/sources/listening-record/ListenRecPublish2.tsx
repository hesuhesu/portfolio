import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const ListenRecPublish2 = () => {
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
        menu3="연습 완료"
        className="mb-34px"
      />

      <div className="flex_col_center mb-24px">
        <img
          alt="연습 완료 아이콘"
          src={`${import.meta.env.BASE_URL}assets/images/img_note1.png`}
          aria-hidden="true"
        />
        <b className="f-24px lh-140 t-center mt-24px mb-15px">연습 완료!</b>
        <p className="f-16px lh-140 t-orange mb-15px">
          이렇게 기록하시면 돼요 👏
        </p>
        <p className="f-16px lh-140 t-grey t-center">
          기록이 쌓일수록
          <br />
          <b>더 정확한 소리 맞춤</b>에 큰 도움이 됩니다!
        </p>
      </div>

      <article className="shadow_wrap blue pd-24px mb-16px">
        <img
          alt="기록 아이콘"
          src={`${import.meta.env.BASE_URL}assets/images/img_document.png`}
          aria-hidden="true"
          className="d-block"
        />
        <b className="f-18px lh-140 mt-10px mb-6px">
          이 기록은 담당 원장님께 전달됩니다.
        </b>
        <p className="f-15px lh-140">
          기록이 쌓일수록{' '}
          <b>
            더 정확한 소리 맞춤에
            <br />
          </b>
          <br />
          <b>큰 도움이 됩니다!</b>
          <br />
          <br />
          <span className="t-grey f-15px lh-140">
            다양한 환경에서 꾸준히 기록해 주세요.
          </span>
        </p>
      </article>

      <article className="shadow_wrap pd-16px mb-20px">
        <b className="f-18px lh-140 flex_row_center g-9px mb-16px">
          <span className="badge orange">연습</span>응답 미리보기
        </b>

        <ul className="line_list">
          <li>
            <span className="line_title">착용 여부</span>
            <span className="line_result">착용 중</span>
          </li>
          <li>
            <span className="line_title">청취 환경</span>
            <span className="line_result">병원/관공서</span>
          </li>
          <li>
            <span className="line_title">청취 활동</span>
            <span className="line_result">1:1 대화</span>
          </li>
          <li>
            <span className="line_title">어음이해도</span>
            <span className="line_result">대부분 들음 (61~80%)</span>
          </li>
        </ul>
      </article>

      <p className="fw-600 f-18px lh-140 mb-16px">📋 연습 체크리스트</p>
      <section className="start_wrap">
        <button className="starting_btn g-20px done">
          <div className="flex_row_center g-20px">
            <div className="s_icon icon2" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">청취 상태 기록 연습</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                <span className="point d-block">✓ 연습 완료</span>
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
        <button className="starting_btn g-20px">
          <div className="flex_row_center g-20px">
            <div className="s_icon icon3" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">첫 착용 적용 가이드</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                보청기 적응법을 배워보세요.
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
      </section>
    </>
  );
};

export default ListenRecPublish2;
