import BarChartHorizontal from './BarChartHorizontal';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';

export const SurveyResultPublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'게시판'}
            b_text1={'게시판'}
            b_text2={'설문지 관리'}
            b_text3={'설문지 응답 결과'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">설문지 응답 결과</h3>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading2 mb-20px">예시 설문</h3>
                  <div className="divider"></div>
                  <textarea className="form-control grey_bg" rows={4}>
                    예시 설문 설명입니다.
                  </textarea>
                </div>
              </div>
              <div className="flex-center-between my-15px">
                <div className="table_stats m-0">
                  응답 5<span>18</span>건
                </div>
                <button className="btn btn-primary w-90px btn_md px-0">
                  응답 결과
                </button>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading2">객관식 질문 1</h3>
                  <div className="divider"></div>
                  <div className="table_stats m-0">
                    응답 <span>5</span>건
                  </div>
                  <div className="survey_barchart_outer">
                    <BarChartHorizontal />
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading2">드롭다운 질문 1</h3>
                  <div className="divider"></div>
                  <div className="table_stats m-0">
                    응답 <span>5</span>건
                  </div>
                  <div className="survey_barchart_outer">
                    <BarChartHorizontal />
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <div className="flex-center-between  mb-20px">
                    <h3 className="card_heading2">단답형 질문 1</h3>
                    <select className="form-select w-160px">
                      <option>단답형 질문</option>
                    </select>
                  </div>
                  <div className="divider"></div>
                  <div className="table_stats">
                    응답 <span>5</span>건
                  </div>
                  <div className="table_scroll h-340px">
                    <ul className="list_qtitles">
                      <li>
                        <div className="item_qtitle">단단협 응답 1</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 2</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 3</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 4</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 5</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 6</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 7</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 8</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 8</div>
                      </li>
                      <li>
                        <div className="item_qtitle">단단협 응답 10</div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
