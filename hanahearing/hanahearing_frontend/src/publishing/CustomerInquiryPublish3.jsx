import { HeaderPublish } from './common/HeaderPublish';
import Modal from 'react-bootstrap/Modal';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';
import AudiogramChartPublish from './AudiogramChartPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export const CustomerInquiryPublish3 = () => {
  const [showModal15, setShowModal15] = useState(true);
  const handleCloseModal15 = () => setShowModal15(false);
  const handleShowModal15 = () => setShowModal15(true);

  return (
    <>
      <Modal
        className="my_modal modal_1160"
        size="md"
        show={showModal15}
        onHide={handleCloseModal15}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Audiogram</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          <div className="au_modal_outer">
            <div className="au_modal_sidebar">
              <div className="chart_chk_outer">
                <div className="chart">
                  <AudiogramChartPublish
                    labelsFontSize={5}
                    titlesFontSize={6}
                  />
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id="flexRadioCheckDefault3a"
                    checked
                  />
                  <label
                    className="form-check-label"
                    htmlFor="flexRadioCheckDefault3a"
                  >
                    2024-11-30
                  </label>
                </div>
              </div>
              <div className="chart_chk_outer">
                <div className="chart">
                  <AudiogramChartPublish
                    labelsFontSize={5}
                    titlesFontSize={6}
                  />
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id="flexRadioCheckDefault3a"
                    checked
                  />
                  <label
                    className="form-check-label"
                    htmlFor="flexRadioCheckDefault3a"
                  >
                    2024-11-30
                  </label>
                </div>
              </div>
            </div>
            <div className="au_modal_content">
              <div className="chartlg_outer multiple">
                <div className="left">
                  <div className="table_stats">오디오그램</div>
                  <div className="chartlg">
                    <AudiogramChartPublish
                      labelsFontSize={12}
                      titlesFontSize={14}
                    />
                  </div>
                  <div className="audiogrm_tble_caption">
                    오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.
                  </div>

                  <div className="d-flex align-items-center justify-content-between mt-20px">
                    <Tabs defaultActiveKey="R" className="my_tabs">
                      <Tab eventKey="R" title="R"></Tab>
                      <Tab eventKey="L" title="L"></Tab>
                    </Tabs>
                    <div className="flex-center-end">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault1"
                        >
                          FF
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked2"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked2"
                        >
                          Masking
                        </label>
                      </div>
                    </div>
                  </div>
                  <table className="table table-bordered my_table mw-unset w-100">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>기도(click)</th>
                        <td className="p-4px">
                          <input type="text" className="form-control" />
                        </td>
                      </tr>
                      <tr>
                        <th>골도(shift+click)</th>
                        <td className="p-4px">
                          <input type="text" className="form-control" />
                        </td>
                      </tr>
                      <tr>
                        <th>UCL(click)</th>
                        <td className="p-4px">
                          <input type="text" className="form-control" />
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="tbl_heading mt-20px mb-10px">
                    NR표시하는 법
                  </div>
                  <p className="tbl_para">
                    원하는 데시벨 레벨 영역을 클릭합니다.
                    <br />
                    숫자입력란에 데시벨레벨이 입력되면 숫자 뒤에 x를 추가 입력
                    합니다.
                    <br />
                    예) 30dB 레벨을 NR표시하려면 30x를 입력합니다
                  </p>
                </div>
                <div className="right">
                  <div className="table_stats">참고사항 입력</div>
                  <table className="table table-bordered my_table mw-unset w-100">
                    <colgroup>
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '110px' }} />
                      <col style={{ width: '120px' }} />
                      <col style={{ width: '120px' }} />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th className="text-end" colSpan={2}></th>
                        <th className="text-center">R</th>
                        <th className="text-center">L</th>
                      </tr>
                      <tr>
                        <th colSpan={2}>SRT(어음청취역치)</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th colSpan={2}>MCL(최적수준)</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th colSpan={2}>UCL(불쾌수준)</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th className="gbr" rowSpan={2}>
                          WRS
                          <br />
                          (어음인지도)
                        </th>
                        <th>Speech Lv</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>Score</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th className="gbr" rowSpan={2}>
                          WRS
                          <br />
                          in Noise
                        </th>
                        <th>Noise Lv</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>Score</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th colSpan={2}>SRS (문장인지도)</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th rowSpan={2}>
                          SRS
                          <br />
                          in Noise
                        </th>
                        <th>Noise Lv</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-3px">dB</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>Score</th>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                        <td className="p-4px">
                          <div className="flex-center-start">
                            <input
                              type="text"
                              className="form-control  w-90px"
                            />
                            <span className="f-15 color-000 ms-5px">%</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="frm mt-20px">
                    <div className="mb-20px">
                      <label className="lbl_15">청력 검사일</label>
                      <input type="date" className="form-control" />
                    </div>
                    <div className="">
                      <label className="lbl_15">참고사항</label>
                      <textarea
                        className="form-control h-100px resize-none"
                        rows={5}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="flex-center-between">
          <div className="d-flex m-0">
            <button className="btn btn-light color-3  btn_sm w-120px">
              오디오그램 추가
            </button>
            <button className="btn btn-success btn_sm w-54px ms-5px">
              인쇄
            </button>
          </div>
          <div className="d-flex m-0">
            <button className="btn btn-light color-2 btn_sm w-54px">
              수정
            </button>
            <button className="btn btn-danger btn_sm w-54px ms-5px">
              삭제
            </button>
          </div>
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
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'고객조회'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">고객 조회</h3>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
