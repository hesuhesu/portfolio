import { HeaderPublish } from './common/HeaderPublish';
import Modal from 'react-bootstrap/Modal';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import AudiogramChartPublish from './AudiogramChartPublish';

export const CustomerInquiryPublish2 = () => {
  const [showModal15, setShowModal15] = useState(true);
  const handleCloseModal15 = () => setShowModal15(false);
  const handleShowModal15 = () => setShowModal15(true);

  return (
    <>
      <Modal
        className="my_modal modal_926"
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
              <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                <Tab eventKey="R" title="R">
                  <div className="chartlg_outer">
                    <div className="left">
                      <div className="chartlg">
                        <AudiogramChartPublish
                          labelsFontSize={12}
                          titlesFontSize={14}
                        />
                      </div>
                      <div className="audiogrm_tble_caption">
                        오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.
                      </div>
                    </div>
                    <div className="right">
                      <div className="dot_colors">
                        <ul>
                          <li>
                            <div className="box box1"></div>
                            <div>
                              <span>정상청력</span>
                            </div>
                            불필요
                          </li>
                          <li>
                            <div className="box box2"></div>
                            <div>
                              <span>경도난청</span>
                            </div>
                            부분적으로 필요
                          </li>
                          <li>
                            <div className="box box3"></div>
                            <div>
                              <span>중도난청</span>
                            </div>
                            대부분의 상황에서 필요
                          </li>
                          <li>
                            <div className="box box4"></div>
                            <div>
                              <span>중고도난청</span>
                            </div>
                            모든 상황에서 필요
                          </li>
                          <li>
                            <div className="box box5"></div>
                            <div>
                              <span>고도난청</span>
                            </div>
                            모든 상황에서 필요
                          </li>
                          <li>
                            <div className="box box6"></div>
                            <div>
                              <span>심도난청</span>
                            </div>
                            인공와우 수술 고려
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="L" title="L"></Tab>
              </Tabs>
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
