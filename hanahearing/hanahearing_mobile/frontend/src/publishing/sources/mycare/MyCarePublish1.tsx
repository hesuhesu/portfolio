import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const MyCarePublish1 = () => {
  return (
    <>
      <section className="top_sec ptb-16px flex_row_between_center">
        <a className="prev_nav">나가기</a>
        <CenterInfoBtnPublish />
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="내 케어"
        menu3="문서함"
        className="mb-16px"
      />

      <p className="fw-600 lh-140 mb-12px d-block">문서함</p>
      <div className="search_wrap">
        <div className="search_icon" aria-hidden="true" />
        <input
          type="text"
          className="my_input search"
          placeholder="서류 검색"
        />
      </div>

      <section
        className="tab_menu_wrap scroll_menu mtb-16px"
        role="tablist"
        aria-label="문서 유형 필터"
      >
        <button
          className="tabmenu_btn active"
          role="tab"
          aria-selected={true}
          aria-controls="document-list"
        >
          전체
        </button>
        <button
          className="tabmenu_btn"
          role="tab"
          aria-selected={false}
          aria-controls="document-list"
        >
          계약서
        </button>
        <button
          className="tabmenu_btn"
          role="tab"
          aria-selected={false}
          aria-controls="document-list"
        >
          급여 서류
        </button>
        <button
          className="tabmenu_btn"
          role="tab"
          aria-selected={false}
          aria-controls="document-list"
        >
          보증서
        </button>
        <button
          className="tabmenu_btn"
          role="tab"
          aria-selected={false}
          aria-controls="document-list"
        >
          영수증
        </button>
        <button
          className="tabmenu_btn"
          role="tab"
          aria-selected={false}
          aria-controls="document-list"
        >
          검사/리포트
        </button>
      </section>

      <section className="shadow_wrap grey grid_3_wrap ptb-12px plr-0px mb-12px">
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-teal">8</b>
          <span className="f-14px lh-140 t-grey">전체 문서</span>
        </div>
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-blue">1</b>
          <span className="f-14px lh-140 t-grey">계약서</span>
        </div>
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-orange3">3</b>
          <span className="f-14px lh-140 t-grey">급여 서류</span>
        </div>
      </section>

      <div className="flex_col g-10px">
        <article className="line_wrap br_d9 ptb-12px plr-16px flex_row_between_center">
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon1.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">보청기 처방전</b>
              <p className="f-14px lh-140 t-grey">2024.10.05 · 245 KB</p>
            </div>
          </div>
          <button className="mini_btn navy">보기</button>
        </article>
        <article className="line_wrap br_d9 ptb-12px plr-16px flex_row_between_center">
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon2.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">세금계산서</b>
              <p className="f-14px lh-140 t-grey">2024.10.05 · 245 KB</p>
            </div>
          </div>
          <button className="mini_btn navy">보기</button>
        </article>
        <article className="line_wrap br_d9 ptb-12px plr-16px flex_row_between_center">
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon3.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">보증서(좌측)</b>
              <p className="f-14px lh-140 t-grey">2024.10.05 · 245 KB</p>
            </div>
          </div>
          <button className="mini_btn navy">보기</button>
        </article>
        <article className="line_wrap br_d9 ptb-12px plr-16px flex_row_between_center">
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon4.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">구매 계약서</b>
              <p className="f-14px lh-140 t-grey">2024.10.05 · 245 KB</p>
            </div>
          </div>
          <button className="mini_btn navy">보기</button>
        </article>
        <article className="line_wrap br_d9 ptb-12px plr-16px flex_row_between_center">
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon5.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">청력 검사 리포트</b>
              <p className="f-14px lh-140 t-grey">2024.10.05 · 245 KB</p>
            </div>
          </div>
          <button className="mini_btn navy">보기</button>
        </article>
      </div>
    </>
  );
};

export default MyCarePublish1;
