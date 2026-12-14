import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { useListeningRecordCompleteConfetti } from '@/page/listening-record/hooks/useListeningRecordCompleteConfetti';

const ListenRecPublish6 = () => {
  useListeningRecordCompleteConfetti();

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
        menu3="기록 완료"
      />

      <div className="flex_col_center mb-24px">
        <img
          alt="완료 아이콘"
          src={`${import.meta.env.BASE_URL}assets/icons/checkmark_ani.svg`}
          width={188}
        />
        <span className="fw-700 f-20px lh-140 t-center point mb-20px">
          🎉 기록 완료! 🎉
        </span>
        <span className="d-day red ptb-10px plr-18px mb-9px">
          {' '}
          7일 연속 기록 중!
        </span>
        <p className="fw-600 f-16px lh-140 t-center t-79">
          일주일 연속! 정말 대단하세요!
        </p>
      </div>

      <article className="shadow_wrap yellow coin_sec flex_col_center g-5px ptb-15px mb-20px">
        <img
          alt="적립금 이미지1"
          src={`${import.meta.env.BASE_URL}assets/images/coin.png`}
          aria-hidden="true"
          className="coin_img1"
        />
        <img
          alt="적립금 이미지2"
          src={`${import.meta.env.BASE_URL}assets/images/coin1.png`}
          aria-hidden="true"
          className="coin_img2"
        />
        <img
          alt="적립금 이미지3"
          src={`${import.meta.env.BASE_URL}assets/images/coin2.png`}
          aria-hidden="true"
          className="coin_img3"
        />

        <span className="t-orange2 fw-700 f-14px lh-140">오늘의 적립</span>
        <p className="t-orange3 lh-140">
          <b className="f-24px mr-5px">+ 200</b>원
        </p>
      </article>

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
          <div className="star_icon" aria-hidden="true" />
          오늘의 기록 요약
        </b>

        <ul className="line_list">
          <li>
            <span className="line_title">착용 여부</span>
            <span className="line_result">잠시 미착용</span>
          </li>
          <li>
            <span className="line_title">장소</span>
            <span className="line_result">병원/관공서</span>
          </li>
          <li>
            <span className="line_title">청취 활동</span>
            <span className="line_result">통화</span>
          </li>
          <li>
            <span className="line_title">소음</span>
            <span className="line_result">많음</span>
          </li>
          <li>
            <span className="line_title">거슬리는 소리</span>
            <span className="line_result">바람/물 소리</span>
          </li>
          <li>
            <span className="line_title">기술소리</span>
            <span className="line_result">잘 안 들림</span>
          </li>
          <li>
            <span className="line_title">이해도</span>
            <span className="line_result">대부분 들음</span>
          </li>
          <li>
            <span className="line_title">청취 어려움</span>
            <span className="line_result">매우 어려움</span>
          </li>
          <li>
            <span className="line_title">만족도</span>
            <span className="line_result">😀 매우 만족</span>
          </li>
          <li>
            <span className="line_title">기분</span>
            <span className="line_result">😀 매우 좋음</span>
          </li>
          <li>
            <span className="line_title">미착용 이유</span>
            <span className="line_result">불편함</span>
          </li>
          <li>
            <span className="line_title">착용 시 노음</span>
            <span className="line_result">많이 있음</span>
          </li>
        </ul>
      </article>
    </>
  );
};

export default ListenRecPublish6;
