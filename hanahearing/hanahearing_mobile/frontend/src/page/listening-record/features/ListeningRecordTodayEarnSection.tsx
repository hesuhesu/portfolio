type ListeningRecordTodayEarnSectionProps = {
  earnedPoints: number;
  milestoneBonusPoints: number;
};

/** 기록 완료 — 오늘 적립 coin_sec (퍼블 ListenRecPublish6) */
function ListeningRecordTodayEarnSection({
  earnedPoints,
  milestoneBonusPoints,
}: ListeningRecordTodayEarnSectionProps) {
  const totalEarn = earnedPoints + milestoneBonusPoints;

  return (
    <article className="shadow_wrap yellow coin_sec flex_col_center g-5px ptb-15px mb-20px">
      <img
        alt=""
        src={`${import.meta.env.BASE_URL}assets/images/coin.png`}
        aria-hidden="true"
        className="coin_img1"
      />
      <img
        alt=""
        src={`${import.meta.env.BASE_URL}assets/images/coin1.png`}
        aria-hidden="true"
        className="coin_img2"
      />
      <img
        alt=""
        src={`${import.meta.env.BASE_URL}assets/images/coin2.png`}
        aria-hidden="true"
        className="coin_img3"
      />

      <span className="t-orange2 fw-700 f-14px lh-140">오늘의 적립</span>
      <p className="t-orange3 lh-140">
        <b className="f-24px mr-5px">+ {totalEarn.toLocaleString('ko-KR')}</b>원
      </p>
    </article>
  );
}

export default ListeningRecordTodayEarnSection;
