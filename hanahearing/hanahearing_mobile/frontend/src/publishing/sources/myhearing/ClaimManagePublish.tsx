import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import ClaimTimeline from './components/ClaimTimeline';
import MiniProgress from './components/MiniProgress';

const cards = [
  {
    id: 1,
    date: '2026.10.05',
    status: 'done' as const,
    title: '이비인후과 진료',
    subtitle: '청력검사 + 보청기 처방전 발급',
  },
  {
    id: 2,
    date: '2026.10.05',
    status: 'done' as const,
    title: '보청기 구매',
    subtitle: '하나히어링 강남센터 · 리사운드 키 4',
  },
  {
    id: 3,
    date: '2026.10.05',
    status: 'done' as const,
    title: '적합관리 확인서 발급',
    subtitle: '1개월 후 이비인후과 재방문',
  },
  {
    id: 4,
    date: '2026.10.05',
    status: 'active' as const,
    title: '급여 신청서 제출',
    subtitle: '국민건강보험공단 방문 또는 온라인',
  },
  {
    id: 5,
    status: 'pending' as const,
    title: '급여 지급',
    subtitle: '심사 후 계좌 입금 (약 2~4주)',
  },
];

const ClaimManagePublish = () => {
  return (
    <>
      <section className="top_sec ptb-16px flex_row_between_center">
        <a className="prev_nav">나가기</a>
        <CenterInfoBtnPublish />
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="내 청력 · 보청기"
        className="mb-16px"
      />

      <div className="flex_col w-100 g-12px">
        <p className="fw-600 lh-140 d-block">급여 관리</p>

        <section className="shadow_wrap pd-16px">
          <div className="flex_row_between_center mb-16px">
            <span className="hearing_title c1">급여요약</span>
            <span className="plr-12px d-day blue">D-298</span>
          </div>
          <div className="grid_2_wrap g-10px mb-10px">
            <article className="grey_wrap pd-14px flex_col_center g-4px">
              <span className="f-14px lh-140 t-grey">지원한도</span>
              <b className="lh-140">2026.11.20</b>
            </article>
            <article className="grey_wrap pd-14px flex_col_center g-4px">
              <span className="f-14px lh-140 t-grey">재신청 가능일</span>
              <b className="lh-140">2026.11.20</b>
            </article>
          </div>

          <p className="d-block f-14px lh-140 t-grey t-center">
            일반 건강보험 기준 · 5년 1회 · 한쪽 기준
          </p>
        </section>

        <section className="shadow_wrap pd-16px">
          <span className="hearing_title c2 mb-10px">급여 신청 타임라인</span>
          <ClaimTimeline cards={cards} />
        </section>

        <section className="shadow_wrap pd-16px">
          <div className="flex_row_between_center mb-16px">
            <span className="hearing_title c3">서류 체크리스트</span>
            <span className="badge grey">4/7 준비 완료</span>
          </div>

          <div className="flex_col w-100 g-12px">
            <MiniProgress width="40%" barColor="#3D72FF" showHeader={false} />
            {Array.from({ length: 5 }).map((_, i) => (
              <label
                className="line_wrap br_d9 pd-14px flex_row_center g-14px"
                key={i}
              >
                <input type="checkbox" className="my_checkbox circle ver2" />
                <div className="flex_col w-100 g-10px">
                  <div className="flex_row_between">
                    <span className="fw-700 f-18px lh-140 word_wrap">
                      보청기 처방전
                    </span>
                    <div className="claim_badge claim_badge--done">완료</div>
                  </div>
                  <p className="f-14px lh-140 t-grey">이비인후과 발급</p>
                </div>
              </label>
            ))}
          </div>
        </section>

        <div className="guide_wrap orange">
          <div className="guide_title">급여 신청 안내</div>
          <p className="guide_text">
            보청기 구매 후 1개월 이상 착용 후 이비인후과에서 적합관리 확인서를
            발급받아야 합니다. 서류가 모두 준비되면 국민건강보험공단에 방문 또는
            온라인으로 신청하세요.
          </p>
        </div>

        <button className="shadow_wrap ptb-16px flex_row_between_center">
          <div className="flex_row_center g-20px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/ico_document.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">문서함에서 서류 확인</b>
              <p className="f-14px lh-140 t-grey word_wrap t-left">
                보관 중인 서류를 확인하고 다운로드하세요
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
      </div>
    </>
  );
};

export default ClaimManagePublish;
