import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { useState } from 'react';

const ListenRecPublish3 = () => {
  const [isReading, setIsReading] = useState(false);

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
        menu3="보청기 가이드"
        className="mb-16px"
      />

      <div className="check_progress_wrap flex_col g-12px mb-21px">
        <div className="flex_row_between_center">
          <span className="fw-600 f-16px lh-140">보청기 가이드</span>
          <span className="fw-600 f-16px lh-140">1/4</span>
        </div>
        <div className="check_progress_bar">
          <span className="progress" style={{ width: 'calc(100% / 4' }} />
        </div>
        <p className="f-12px t-grey lh-140">
          모든 가이드를 확인하면 청취 기록을 시작할 수 있습니다.
        </p>
      </div>

      <article className="shadow_wrap flex_col_center mb-14px">
        <img
          alt="보청기 아이콘"
          src={`${import.meta.env.BASE_URL}assets/icons/hear_icon.svg`}
          aria-hidden="true"
        />
        <b className="f-24px lh-140 mt-16px mb-15px">보청기란?</b>
        <p className="lh-140 word_wrap t-center">
          보청기는 작은 소리를 또렷하게 증폭해 일상 대화를 편하게 만들어주는
          의료기기입니다. 처음에는 주변 소리가 크게 들려 어색할 수 있지만, 매일
          조금씩 사용하며 적응 기간을 갖는 것이 중요합니다.
        </p>
      </article>

      <div className="flex_col_between flex-1">
        <button
          className={isReading ? 'tts_btn run' : 'tts_btn'}
          onClick={() => setIsReading((prev) => !prev)}
        >
          {isReading ? '읽는 중...' : '읽어드릴게요'}
        </button>

        <div className="flex_row_center g-15px mt-20px">
          <button className="grey q-btn prev">이전</button>
          <button className="color1 q-btn next">다음</button>
        </div>
      </div>
    </>
  );
};

export default ListenRecPublish3;
