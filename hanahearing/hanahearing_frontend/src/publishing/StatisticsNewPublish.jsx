import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import TabContent from 'react-bootstrap/TabContent';
import { useState } from 'react';
import { FooterPublish } from './common/FooterPublish';
import { Tooltip } from 'react-tooltip';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import Datepicker from '../common/component/datepicker/Datepicker';
import StatsChartPublish1 from './common/stats_charts/StatsChartPublish1';
import StatsChartPublish2 from './common/stats_charts/StatsChartPublish2';
import StatsChartPublish3 from './common/stats_charts/StatsChartPublish3';
import StatsChartPublish4 from './common/stats_charts/StatsChartPublish4';
import StatsChartPublish5 from './common/stats_charts/StatsChartPublish5';
import StatsChartTab3Publish1 from './common/stats_charts/StatsChartTab3Publish1';
import StatsChartTab3Publish2 from './common/stats_charts/StatsChartTab3Publish2';
import StatsChartTab4Publish1 from './common/stats_charts/StatsChartTab4Publish1';
import StatsChartTab5Publish1 from './common/stats_charts/StatsChartTab5Publish1';
import StatsChartTab5Publish2 from './common/stats_charts/StatsChartTab5Publish2';
import StatsChartTab6Publish1 from './common/stats_charts/StatsChartTab6Publish1';
import StatsChartTab6Publish2 from './common/stats_charts/StatsChartTab6Publish2';
import StatsChartTab6Publish3 from './common/stats_charts/StatsChartTab6Publish3';

export const StatisticsNewPublish = () => {
  const [key, setKey] = useState('tab1');
  const [isAccordionOpen, setIsAccordionOpen] = useState(true);
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      <Modal
        className="my_modal modal_560"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>청구 상세</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">채널 목록</div>
          <div className="channel_list_wrap">
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <li className="channel_item">채널 {i + 1}</li>
              ))}
            </ul>
            <button className="btn btn-light color-3 btn_md channel_list_btn">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/channel_mov.svg'}
                className=""
              />
            </button>
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <li className="channel_item">플랫폼 {i + 1}</li>
              ))}
            </ul>
          </div>

          <div className="table_heading mt-20px mb-15px color-000 f-15">
            이름변경/삭제
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '80px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>현재명</th>
                  <th>수정명</th>
                  <th>수정적용</th>
                  <th>삭제</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">채널</td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td>
                    <button className="btn btn-light color-2 w-75p btn_xs m-auto">
                      적용
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-danger color-4 w-75p btn_xs m-auto">
                      삭제
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="text-center">플랫폼</td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td>
                    <button className="btn btn-light color-2 w-75p btn_xs m-auto">
                      적용
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-danger color-4 w-75p btn_xs m-auto">
                      삭제
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="mod_footer_c">
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
        </Modal.Footer>
      </Modal>

      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'통계'}
            b_text1={'매출입 통계'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">매출입 통계</h3>

              <div className="flex-start-between flex-wrap">
                <Tabs
                  className="my_tabs mb-20px"
                  activeKey={key}
                  onSelect={(k) => setKey(k)}
                >
                  <Tab eventKey="tab1" title="직영데이터입력"></Tab>
                  <Tab eventKey="tab2" title="직영 비용구조분석"></Tab>
                  <Tab eventKey="tab3" title="직영광고분석"></Tab>
                  <Tab eventKey="tab4" title="가맹점 모니터링"></Tab>
                  <Tab eventKey="tab5" title="가맹점비교"></Tab>
                  <Tab eventKey="tab6" title="손익분석"></Tab>
                </Tabs>
                {key == 'tab1' && (
                  <div className="frm_row mb-20px">
                    <button className="btn btn-primary color-3 w-106px btn_md ms-5px">
                      데이터 업로드
                    </button>
                    <button className="btn btn-light color-3 w-130px btn_md ms-5px">
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/ico_download.svg'
                        }
                        alt=""
                        className="me-5px"
                      />
                      데이터 다운로드
                    </button>
                    <button className="btn btn-light color-3 w-120px btn_md ms-5px">
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/ico_download.svg'
                        }
                        alt=""
                        className="me-5px"
                      />
                      샘플 다운로드
                    </button>
                  </div>
                )}
              </div>

              {key == 'tab1' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="flex-end-between">
                      <div className="row w-100">
                        <div className="col-md-3 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              직영점
                            </label>
                            <select className="form-select w-200px">
                              <option>000직영점</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_search.svg'
                            }
                            alt=""
                          />
                          검색
                        </button>
                      </div>
                    </div>
                  </div>
                  <TabContent>
                    <div
                      className={`myaccordion mb-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <h3 className="card_heading">입력 정보</h3>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="table_stats f-15">기본정보</div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>가맹점</th>
                                <td className="px-5px">
                                  <select className="form-select">
                                    <option>000가맹점</option>
                                  </select>
                                </td>
                                <th>센터명</th>
                                <td className="px-5px">
                                  <select className="form-select">
                                    <option>000센터</option>
                                  </select>
                                </td>
                                <th>가맹점</th>
                                <td className="px-5px">
                                  <Datepicker />
                                </td>
                                <th>
                                  매출<span className="f-12">(만원)</span>
                                </th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>
                                  물류비용<span className="f-12">(만원)</span>
                                </th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="table_stats f-15">인건비</div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>인건비1</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인건비2</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인건비3</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인건비4</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인건비5</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                              <tr>
                                <th>인센티브1</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인센티브2</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인센티브3</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인센티브4</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인센티브5</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="table_stats f-15">기타비용</div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>임차료</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>운영비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>차량비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>복리후생</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>감가상각</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                              <tr>
                                <th>로열티</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>기타</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th></th>
                                <td className="px-5px"></td>
                                <th></th>
                                <td className="px-5px"></td>
                                <th></th>
                                <td className="px-5px"></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="flex-center-between mb-10px">
                          <div className="table_stats f-15 mb-0">광고비</div>
                          <button
                            className="btn btn-light color-2 w-84px btn_xs ms-5px"
                            onClick={() => {
                              handleShowModal1();
                            }}
                          >
                            항목 편집
                          </button>
                        </div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>채널명</th>
                                <td className="px-5px" colSpan={3}>
                                  <div className="frm_row">
                                    <select className="form-select mw-190px">
                                      <option>강남센터</option>
                                    </select>
                                    <input
                                      type="text"
                                      className="form-control ms-5px"
                                    />
                                  </div>
                                </td>
                                <th>
                                  플랫폼<span className="required">*</span>
                                </th>
                                <td className="px-5px" colSpan={3}>
                                  <div className="frm_row">
                                    <select className="form-select mw-190px">
                                      <option>강남센터</option>
                                    </select>
                                    <input
                                      type="text"
                                      className="form-control ms-5px"
                                    />
                                  </div>
                                </td>
                                <th>금액</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                              <tr>
                                <th></th>
                                <td className="px-5px" colSpan={3}></td>
                                <th></th>
                                <td className="px-5px" colSpan={3}></td>
                                <th>합계</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="myaccordion_toolbar flex-center-end">
                          <button className="btn btn-primary color-3 w-90px btn_md">
                            저장
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="filter_wrap lbl_120">
                      <div className="flex-end-between">
                        <div className="row w-100">
                          <div className="col-md-3 col-12">
                            <div className="frm_row">
                              <label
                                htmlFor=""
                                className="form-label frm_label"
                              >
                                점포명
                              </label>
                              <select className="form-select w-200px">
                                <option>강남점</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-3 col-12">
                            <div className="frm_row">
                              <label
                                htmlFor=""
                                className="form-label frm_label"
                              >
                                기간
                              </label>
                              <RangeDatepicker
                                className={'w-135px'}
                                classNameEnd={'w-135px'}
                              />
                            </div>
                          </div>
                          <div className="col-md-3 col-12">
                            <div className="frm_row">
                              <label
                                htmlFor=""
                                className="form-label frm_label"
                              >
                                매출액(백만원)
                              </label>
                              <input
                                type="text"
                                className="form-control w-200px"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_search.svg'
                              }
                              alt=""
                            />
                            검색
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className={`myaccordion active mb-20px`}>
                      <div className="myaccordion_header">
                        <h3 className="card_heading">비용 항목</h3>
                        <div className="myaccordion_toolbar"></div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="table_stats f-15">기본정보</div>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>상품매출원가</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인건비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>임차료</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>운영비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>차량/운반비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                              <tr>
                                <th>복리후생비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>인센티브2</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>지급수수료</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>감가상각비</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                                <th>기타 비용</th>
                                <td className="px-5px">
                                  <input
                                    type="text"
                                    className="form-control text-end"
                                  />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    <div className={`myaccordion active`}>
                      <div className="myaccordion_header">
                        <h3 className="card_heading">입력 데이터 목록</h3>
                        <div className="myaccordion_toolbar"></div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="d-flex flex-row gap-20px">
                          <div className="left">
                            <div className="table_scroll mb-15px">
                              <table className="table table-bordered my_table">
                                <colgroup>
                                  <col style={{ width: '178px' }} />
                                  <col style={{ width: '140px' }} />
                                  <col style={{ width: '160px' }} />
                                  <col style={{ width: '160px' }} />
                                  <col style={{ width: '160px' }} />
                                  <col style={{ width: '140px' }} />
                                  <col style={{ width: '90px' }} />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th>점포명</th>
                                    <th>년월</th>
                                    <th>매출액</th>
                                    <th>총매입</th>
                                    <th>순이익</th>
                                    <th>상세보기</th>
                                    <th>삭제</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                    (item) => (
                                      <tr
                                        className={`pointer ${item == 0 ? 'grey' : ''}`}
                                        onClick={() =>
                                          setIsOpen((prev) => !prev)
                                        }
                                      >
                                        <td>강남점</td>
                                        <td className="text-center">2026-08</td>
                                        <td className="text-end">135.73M</td>
                                        <td className="text-end">139.21M</td>
                                        <td
                                          className={`text-end ${item == 0 ? 't-green' : 't-red'}`}
                                        >
                                          {item == 0 ? '5.28M' : '-3.48M'}
                                        </td>
                                        <td>
                                          <button
                                            className="btn btn_sm w-104px btn btn-light h-30px m-auto detail_btn"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setIsOpen((prev) => !prev);
                                            }}
                                          >
                                            <img
                                              src={
                                                process.env.PUBLIC_URL +
                                                '/assets/icons/detail_btn.svg'
                                              }
                                              alt=""
                                              style={{
                                                transform: isOpen
                                                  ? 'rotate(180deg)'
                                                  : 'rotate(0deg)',
                                              }}
                                            />
                                            {isOpen ? '상세접기' : '상세보기'}
                                          </button>
                                        </td>
                                        <td>
                                          <button className="btn btn-danger btn_sm w-54px h-30px m-auto">
                                            삭제
                                          </button>
                                        </td>
                                      </tr>
                                    ),
                                  )}
                                </tbody>
                              </table>
                            </div>
                            <div className="pagination-container">
                              <ul>
                                <li className="pg_nav disabled">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/pg_first_disabled.png'
                                    }
                                    alt="First Page"
                                    className=""
                                  />
                                </li>
                                <li className="pg_nav disabled">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/pg_prev_disabled.png'
                                    }
                                    alt="Previous Page"
                                    className=""
                                  />
                                </li>
                                <li className="active">1</li>
                                <li className="">2</li>
                                <li className="">3</li>
                                <li className="">4</li>
                                <li className="">5</li>
                                <li className="pg_nav">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/pg_next.png'
                                    }
                                    alt="Next Page"
                                    className=""
                                  />
                                </li>
                                <li className="pg_nav">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/pg_last.png'
                                    }
                                    alt="Last Page"
                                    className=""
                                  />
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="detail_table">
                            {!isOpen ? (
                              <div className="before_detail">
                                <p>
                                  점포명을 클릭하시면
                                  <br />
                                  비용항목, 광고비 상세내역을 확인하실 수
                                  있습니다.
                                </p>
                              </div>
                            ) : (
                              <div className="d-flex flex-row gap-20px">
                                <div className="left">
                                  <div className="table_stats f-15">
                                    비용 항목
                                  </div>
                                  <div className="table_scroll">
                                    <table className="table table-bordered my_table mw-unset">
                                      <colgroup>
                                        <col style={{ width: '120px' }} />
                                        <col style={{ width: '120px' }} />
                                      </colgroup>
                                      <tbody>
                                        <tr className="borderline-top">
                                          <th>상품매출원가</th>
                                          <td className="text-end">88.23M</td>
                                        </tr>
                                        <tr>
                                          <th>인건비</th>
                                          <td className="text-end">23.81M</td>
                                        </tr>
                                        <tr>
                                          <th>임차료</th>
                                          <td className="text-end">6.00M</td>
                                        </tr>
                                        <tr>
                                          <th>운영비</th>
                                          <td className="text-end">3.16M</td>
                                        </tr>
                                        <tr>
                                          <th>차량/운반비</th>
                                          <td className="text-end">1.61M</td>
                                        </tr>
                                        <tr>
                                          <th>복리후생비</th>
                                          <td className="text-end">0.77M</td>
                                        </tr>
                                        <tr>
                                          <th>지급수수료</th>
                                          <td className="text-end">1.58M</td>
                                        </tr>
                                        <tr>
                                          <th>감가상각비</th>
                                          <td className="text-end">0.75M</td>
                                        </tr>
                                        <tr>
                                          <th>기타</th>
                                          <td className="text-end">1.47M</td>
                                        </tr>
                                        <tr>
                                          <th></th>
                                          <td className="text-end"></td>
                                        </tr>
                                        <tr>
                                          <th></th>
                                          <td className="text-end"></td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                                <div className="right">
                                  <div className="table_stats f-15">
                                    광고비 <span className="col_line">|</span>
                                    11.83M
                                  </div>
                                  <div className="table_scroll">
                                    <table className="table table-bordered my_table mw-unset">
                                      <colgroup>
                                        <col style={{ width: '120px' }} />
                                        <col style={{ width: '120px' }} />
                                      </colgroup>
                                      <tbody>
                                        <tr className="borderline-top">
                                          <th>구글SA</th>
                                          <td className="text-end">88.23M</td>
                                        </tr>
                                        <tr>
                                          <th>구글SA운영비</th>
                                          <td className="text-end">23.81M</td>
                                        </tr>
                                        <tr>
                                          <th>파워링크</th>
                                          <td className="text-end">6.00M</td>
                                        </tr>
                                        <tr>
                                          <th>브랜드컨텐츠</th>
                                          <td className="text-end">3.16M</td>
                                        </tr>
                                        <tr>
                                          <th>메타DA</th>
                                          <td className="text-end">1.61M</td>
                                        </tr>
                                        <tr>
                                          <th>메타DA운영비</th>
                                          <td className="text-end">0.77M</td>
                                        </tr>
                                        <tr>
                                          <th>유튜브DA</th>
                                          <td className="text-end">1.58M</td>
                                        </tr>
                                        <tr>
                                          <th>유튜브DA운영비</th>
                                          <td className="text-end">0.75M</td>
                                        </tr>
                                        <tr>
                                          <th>자사블관리</th>
                                          <td className="text-end">1.47M</td>
                                        </tr>
                                        <tr>
                                          <th>영상/디자인</th>
                                          <td className="text-end">0.34M</td>
                                        </tr>
                                        <tr>
                                          <th>기타</th>
                                          <td className="text-end">0.23M</td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab2' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="row w-100">
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                      </div>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                  <TabContent>
                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          월별 비용 항목별 추이
                          <span className="sub_point">스택차트</span>
                        </h3>
                        <div className="myaccordion_toolbar">
                          <span className="f-12 color-70 f-regular">
                            단위 만원
                          </span>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartPublish1 />
                        </div>
                      </div>
                    </div>

                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          매출 대비 비용 비율 추이
                        </h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartPublish2 />
                        </div>
                      </div>
                    </div>

                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">센터별 비용 구조 비교</h3>
                        <div className="myaccordion_toolbar">
                          <div className="frm_row">
                            <label
                              htmlFor=""
                              className="form-label frm_label w-fit me-20px"
                            >
                              개수
                            </label>
                            <select className="form-select w-80px">
                              <option>8</option>
                            </select>
                          </div>
                          <div className="frm_row ms-50px">
                            <label
                              htmlFor=""
                              className="form-label frm_label w-fit me-20px"
                            >
                              페이지
                            </label>
                            <select className="form-select w-80px">
                              <option>8</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="d-flex flex-row gap-20px">
                          <div className="charts_bg_wrap">
                            <StatsChartPublish3 />
                          </div>
                          <div className="charts_bg_wrap">
                            <StatsChartPublish4 />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          센터별 비용 구조 상세
                          <span className="sub_point">6개월 평균</span>
                        </h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="d-flex flex-row gap-20px">
                          <div className="charts_bg_wrap pd-30">
                            <StatsChartPublish5 />
                          </div>
                          <div className="charts_bg_wrap pd-30">
                            <StatsChartPublish5 />
                          </div>
                          <div className="charts_bg_wrap pd-30">
                            <StatsChartPublish5 />
                          </div>
                          <div className="charts_bg_wrap pd-30">
                            <StatsChartPublish5 />
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab3' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="row w-100">
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                      </div>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                  <TabContent>
                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">광고 채널별 총 지출</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab3Publish1 />
                        </div>
                      </div>
                    </div>
                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">월별 광고비 추이</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab3Publish2 />
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab4' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="row w-100">
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                      </div>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                  <TabContent>
                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          가맹점 전체 본사 수익 분석
                          <span className="sub_point">27개점</span>
                        </h3>
                        <div className="myaccordion_toolbar">
                          <div className="frm_row">
                            <label
                              htmlFor=""
                              className="form-label frm_label w-fit me-20px"
                            >
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/ico_up.svg'
                                }
                                alt=""
                                className="me-4px"
                              />
                              차순
                            </label>
                            <select className="form-select w-120px">
                              <option>영업이익</option>
                              <option>물류마진</option>
                              <option>로열티</option>
                              <option>매출</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap pd-30">
                          <div className="chart_title">
                            <div
                              className="guide_tooltip_icon"
                              data-tooltip-id="table-tooltip"
                              data-tooltip-content={`물류마진 : 가맹점의 매입금 – 제조사 공급가\n로열티 : 가맹점이 상품 매입마다 로열티가 포함됨\n본사 영업이익 : 물류마진 + 로열티 + 광고비\n가맹점 매출 : 고객에게 판매한 매출액`}
                            >
                              !
                            </div>
                            영업이익 =
                            <span>(물류마진 + 로열티 + 가맹점 매출)</span>
                          </div>
                          <StatsChartTab4Publish1 />
                        </div>
                      </div>
                    </div>

                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          가맹점 본사 총 영업이익
                          <span className="sub_point">물류 마진 + 로열티</span>
                        </h3>
                        <div className="myaccordion_toolbar">
                          <span className="f-12 color-70 f-regular">
                            단위 만원
                          </span>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="table_scroll">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th rowSpan={2}>
                                  <div className="table_sort_wrap">
                                    기여도
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th rowSpan={2}>
                                  <div className="table_sort_wrap">
                                    가맹점명
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th colSpan={4}>
                                  <div className="table_sort_wrap">
                                    본사 물류 수익
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th rowSpan={2}>
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="제품당 본부로 지급하는 금액"
                                    >
                                      !
                                    </div>
                                    로열티
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th rowSpan={2}>
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="로열티 + 물류마진"
                                    >
                                      !
                                    </div>
                                    본사 영업이익
                                    <span className="f-12">(합계)</span>
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                              </tr>
                              <tr>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="가맹점이 본사로부터 매입하는 금액"
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      본사 물류 납품액
                                      <span className="f-12">
                                        (본사 → 가맹)
                                      </span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="본사가 제조사로부터 매입하는 금액"
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      매입액
                                      <span className="f-12">
                                        (제조사 → 본사)
                                      </span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="납품액 – 매입액"
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      물류마진
                                      <span className="f-12">(납품-매입)</span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="물류마진 / 본사물류납품액(2) * 100"
                                    >
                                      !
                                    </div>
                                    마진액
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="text-center">1</td>
                                <td className="text-start">강북삼양</td>
                                <td className="text-end">8.4</td>
                                <td className="text-end">6.3</td>
                                <td className="text-end">2.1</td>
                                <td className="text-end">25%</td>
                                <td className="text-end">
                                  <div className="d-flex flex-row align-items-center justify-content-end gap-10px ">
                                    <span className="pill_status color-7 h-30px">
                                      연동
                                    </span>
                                    0.6
                                  </div>
                                </td>
                                <td className="text-end">2.7</td>
                              </tr>
                              <tr>
                                <td className="text-center">2</td>
                                <td className="text-start">수원영통</td>
                                <td className="text-end">8.4</td>
                                <td className="text-end">6.3</td>
                                <td className="text-end">2.1</td>
                                <td className="text-end">25%</td>
                                <td className="text-end">
                                  <div className="d-flex flex-row align-items-center justify-content-end gap-10px ">
                                    <span className="pill_status color-7 h-30px">
                                      연동
                                    </span>
                                    0.6
                                  </div>
                                </td>
                                <td className="text-end">2.7</td>
                              </tr>
                              <tr className="sum">
                                <td colSpan={2} className="f-bold text-center">
                                  합계(27개점)
                                </td>
                                <td className="text-end">147.3</td>
                                <td className="text-end">110.5</td>
                                <td className="text-end">36.8</td>
                                <td className="text-end">25%</td>
                                <td className="text-end">8.</td>
                                <td className="text-end f-bold">44.8</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          상태 모니터링
                          <span className="sub_point">지점매입 분석</span>
                        </h3>
                        <div className="myaccordion_toolbar">
                          <span className="f-12 color-70 f-regular">
                            단위 만원
                          </span>
                        </div>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="table_scroll">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>
                                  <div className="table_sort_wrap">
                                    순위
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="sorting sorting_down">
                                  가맹점명
                                </th>
                                <th>
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="가맹점이 고객에게 판매한 매출액의 합 (판매, 수리, 체험)"
                                    >
                                      !
                                    </div>
                                    고객 판매 매출
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th>
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="가맹점에서 본사로부터 상품 매입금액"
                                    >
                                      !
                                    </div>
                                    본사 물류 납품액
                                    <span className="f-12">(합계)</span>
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content={`매출액 대비 본사로부터 매입한 금액의 비율\n본사물류납품액(6) / 고객판매매출(5) * 100`}
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      본사 매입률
                                      <span className="f-12">(금액기준)</span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="고객판매매출액 / 판매상품 개수"
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      ASP
                                      <span className="f-12">(평균단가)</span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th className="p-6px">
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="본사로부터 주문해서 매입한 보청기 수 / 고객에게 판매한 개수"
                                    >
                                      !
                                    </div>
                                    <div className="d-flex flex-column">
                                      <div className="d-flex flex-row">
                                        본사 납품비율
                                        <span className="f-12">(수량기준)</span>
                                      </div>
                                      <span className="f-12">
                                        본사납품댓수/고객판매
                                      </span>
                                    </div>

                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                                <th>
                                  <div className="table_sort_wrap">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content={`정상 80% 이상\n주의 60~80%\n위험 60% 미만`}
                                    >
                                      !
                                    </div>
                                    상태
                                    <div className="sort_wrap">
                                      <div className="up">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-up.svg'
                                          }
                                        />
                                      </div>
                                      <div className="down">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/sort-down.svg'
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="text-center">24</td>
                                <td className="text-start">강북삼양</td>
                                <td className="text-end">11.0</td>
                                <td className="text-end">3.3</td>
                                <td className="text-end">30%</td>
                                <td className="text-end">1.8</td>
                                <td className="text-end f-bold">
                                  <div className="d-flex flex-row align-items-center justify-content-end">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="5대/6대"
                                    >
                                      !
                                    </div>
                                    83%
                                  </div>
                                </td>
                                <td className="text-center">
                                  <span className="pill_status color-8 h-30px">
                                    정상
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td className="text-center">13</td>
                                <td className="text-start">광주광산</td>
                                <td className="text-end">11.0</td>
                                <td className="text-end">3.3</td>
                                <td className="text-end">30%</td>
                                <td className="text-end">1.8</td>
                                <td className="text-end f-bold">
                                  <div className="d-flex flex-row align-items-center justify-content-end">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="5대/6대"
                                    >
                                      !
                                    </div>
                                    70%
                                  </div>
                                </td>
                                <td className="text-center">
                                  <span className="pill_status color-9 h-30px">
                                    주의
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td className="text-center">25</td>
                                <td className="text-start">구로고척</td>
                                <td className="text-end">11.0</td>
                                <td className="text-end">3.3</td>
                                <td className="text-end">30%</td>
                                <td className="text-end">1.8</td>
                                <td className="text-end f-bold">
                                  <div className="d-flex flex-row align-items-center justify-content-end">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="5대/6대"
                                    >
                                      !
                                    </div>
                                    50%
                                  </div>
                                </td>
                                <td className="text-center">
                                  <span className="pill_status color-3 h-30px">
                                    위험
                                  </span>
                                </td>
                              </tr>
                              <tr className="sum">
                                <td colSpan={2} className="f-bold text-center">
                                  합계(27개점)
                                </td>
                                <td className="text-end">491.0</td>
                                <td className="text-end">147.3</td>
                                <td className="text-end">30%</td>
                                <td className="text-end">1.7</td>
                                <td className="text-end f-bold">
                                  <div className="d-flex flex-row align-items-center justify-content-end">
                                    <div
                                      className="guide_tooltip_icon"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="5대/6대"
                                    >
                                      !
                                    </div>
                                    96%
                                  </div>
                                </td>
                                <td className="text-center">-</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab5' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="row w-100">
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                      </div>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                  <TabContent>
                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">점포별 평균 매출 비교</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab5Publish1 />
                        </div>
                      </div>
                    </div>
                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">직영매출순익비교</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab5Publish2 />
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab6' && (
                <>
                  <div className="filter_wrap lbl_120 mb-16px">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="row w-100">
                        <div className="col-md-3 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              구분
                            </label>
                            <select className="form-select w-200px">
                              <option>직영점</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-5 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              기간
                            </label>
                            <RangeDatepicker
                              className={'w-135px'}
                              classNameEnd={'w-135px'}
                              showButtons={true}
                            />
                          </div>
                        </div>
                        <div className="col-md-3 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              월간/주간
                            </label>
                            <select className="form-select w-100px">
                              <option>월간</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                  <TabContent>
                    <div className="tab6_top">
                      <article className="tab6_top_item blue">
                        <div className="top_sec">
                          <b>총 매출액</b>단위 만원
                        </div>
                        <div className="bottom">
                          <div className="icon" />
                          <div className="price">
                            <b>1,234</b>원
                          </div>
                        </div>
                      </article>
                      <article className="tab6_top_item green">
                        <div className="top_sec">
                          <b>총 비용</b>단위 만원
                        </div>
                        <div className="bottom">
                          <div className="icon" />
                          <div className="price">
                            <b>1,234</b>원
                          </div>
                        </div>
                      </article>
                      <article className="tab6_top_item orange">
                        <div className="top_sec">
                          <b>총 순수익</b>단위 만원
                        </div>
                        <div className="bottom">
                          <div className="icon" />
                          <div className="price">
                            <b>1,234</b>원
                          </div>
                        </div>
                      </article>
                      <article className="tab6_top_item yellow">
                        <div className="top_sec">
                          <b>이익률</b>단위 퍼센트
                        </div>
                        <div className="bottom">
                          <div className="icon" />
                          <div className="price">
                            <b>10.2</b>%
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="myaccordion active mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">매출 및 비용 추이</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab6Publish1 />
                        </div>
                      </div>
                    </div>
                    <div className="myaccordion active  mb-20px">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">순이익 추이</h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab6Publish2 />
                        </div>
                      </div>
                    </div>
                    <div className="myaccordion active">
                      <div className="myaccordion_header">
                        <h3 className="card_heading">
                          월간 / 주간 4단계 손익 추이
                        </h3>
                      </div>
                      <div className="myaccordion_content light">
                        <div className="charts_bg_wrap">
                          <StatsChartTab6Publish3 />
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
