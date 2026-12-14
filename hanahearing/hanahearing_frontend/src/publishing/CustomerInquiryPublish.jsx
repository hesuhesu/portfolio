import { HeaderPublish } from './common/HeaderPublish';
import Modal from 'react-bootstrap/Modal';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import AudiogramChartPublish from './AudiogramChartPublish';

export const CustomerInquiryPublish = () => {
  const [toggleDelButton, setToggleDelButton] = useState(false);
  const [tab, setTab] = useState(1);
  const [addEditUser, setAddEditUser] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  const [showModal2, setShowModal2] = useState(false);
  const handleCloseModal2 = () => setShowModal2(false);
  const handleShowModal2 = () => setShowModal2(true);

  const [showModal3, setShowModal3] = useState(false);
  const handleCloseModal3 = () => setShowModal3(false);
  const handleShowModal3 = () => setShowModal3(true);

  const [showModal4, setShowModal4] = useState(false);
  const handleCloseModal4 = () => setShowModal4(false);
  const handleShowModal4 = () => setShowModal4(true);

  const [showModal5, setShowModal5] = useState(false);
  const handleCloseModal5 = () => setShowModal5(false);
  const handleShowModal5 = () => setShowModal5(true);

  const [showModal6, setShowModal6] = useState(false);
  const handleCloseModal6 = () => setShowModal6(false);
  const handleShowModal6 = () => setShowModal6(true);

  const [showModal7, setShowModal7] = useState(false);
  const handleCloseModal7 = () => setShowModal7(false);
  const handleShowModal7 = () => setShowModal7(true);

  const [showModal8, setShowModal8] = useState(false);
  const handleCloseModal8 = () => setShowModal8(false);
  const handleShowModal8 = () => setShowModal8(true);

  const [showModal9, setShowModal9] = useState(false);
  const handleCloseModal9 = () => setShowModal9(false);
  const handleShowModal9 = () => setShowModal9(true);

  const [showModal10, setShowModal10] = useState(true);
  const handleCloseModal10 = () => setShowModal10(false);
  const handleShowModal10 = () => setShowModal10(true);

  const [showModal11, setShowModal11] = useState(false);
  const handleCloseModal11 = () => setShowModal11(false);
  const handleShowModal11 = () => setShowModal11(true);

  const [showModal12, setShowModal12] = useState(false);
  const handleCloseModal12 = () => setShowModal12(false);
  const handleShowModal12 = () => setShowModal12(true);

  const [showModal13, setShowModal13] = useState(false);
  const handleCloseModal13 = () => setShowModal13(false);
  const handleShowModal13 = () => setShowModal13(true);

  const [showModal14, setShowModal14] = useState(false);
  const handleCloseModal14 = () => setShowModal14(false);
  const handleShowModal14 = () => setShowModal14(true);

  const [showModal15, setShowModal15] = useState(false);
  const handleCloseModal15 = () => setShowModal15(false);
  const handleShowModal15 = () => setShowModal15(true);

  const [showModal16, setShowModal16] = useState(false);
  const handleCloseModal16 = () => setShowModal16(false);
  const handleShowModal16 = () => setShowModal16(true);

  const [showModal17, setShowModal17] = useState(false);
  const handleCloseModal17 = () => setShowModal17(false);
  const handleShowModal17 = () => setShowModal17(true);

  const [showModal18, setShowModal18] = useState(false);
  const handleCloseModal18 = () => setShowModal18(false);
  const handleShowModal18 = () => setShowModal18(true);

  return (
    <>
      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal16}
        onHide={handleCloseModal16}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>이경사진</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
            <Tab eventKey="R" title="R"></Tab>
            <Tab eventKey="L" title="L"></Tab>
          </Tabs>
          <div>
            <img
              src={process.env.PUBLIC_URL + '/assets/images/img_demo.png'}
              alt=""
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-danger btn_sm w-60px">삭제</button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal18}
        onHide={handleCloseModal18}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>차트</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <img
              src={process.env.PUBLIC_URL + '/assets/images/img_demo.png'}
              alt=""
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-danger btn_sm w-60px">삭제</button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal15}
        onHide={handleCloseModal15}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>이경사진</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
            <Tab eventKey="R" title="R"></Tab>
            <Tab eventKey="L" title="L"></Tab>
          </Tabs>
          <div className="table_scrollx">
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>파일 업로드</th>
                  <td className="p-4px">
                    <button className="btn btn-light color-2 w-80px btn_sm">
                      첨부파일
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal17}
        onHide={handleCloseModal17}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>차트</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_scrollx">
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>파일 업로드</th>
                  <td className="p-4px">
                    <button className="btn btn-light color-2 w-80px btn_sm">
                      첨부파일
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_926"
        size="md"
        show={showModal14}
        onHide={handleCloseModal14}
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
                      <div className="table_stats mt-20px">참고사항 입력</div>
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
                            <td className="text-end">dB</td>
                            <td className="text-end">dB</td>
                          </tr>
                          <tr>
                            <th colSpan={2}>MCL(최적수준)</th>
                            <td className="text-end">dB</td>
                            <td className="text-end">dB</td>
                          </tr>
                          <tr>
                            <th colSpan={2}>UCL(불쾌수준)</th>
                            <td className="text-end">dB</td>
                            <td className="text-end">dB</td>
                          </tr>
                          <tr>
                            <th className="gbr" rowSpan={2}>
                              WRS
                              <br />
                              (어음인지도)
                            </th>
                            <th>Speech Lv</th>
                            <td className="text-end">100dB</td>
                            <td className="text-end">100dB</td>
                          </tr>
                          <tr>
                            <th>Score</th>
                            <td className="text-end">88%</td>
                            <td className="text-end">88%</td>
                          </tr>
                          <tr>
                            <th className="gbr" rowSpan={2}>
                              WRS
                              <br />
                              in Noise
                            </th>
                            <th>Noise Lv</th>
                            <td className="text-end">dB</td>
                            <td className="text-end">dB</td>
                          </tr>
                          <tr>
                            <th>Score</th>
                            <td className="text-end">%</td>
                            <td className="text-end">%</td>
                          </tr>
                          <tr>
                            <th colSpan={2}>SRS (문장인지도)</th>
                            <td className="text-end">%</td>
                            <td className="text-end">%</td>
                          </tr>
                          <tr>
                            <th rowSpan={2}>
                              SRS
                              <br />
                              in Noise
                            </th>
                            <th>Noise Lv</th>
                            <td className="text-end">dB</td>
                            <td className="text-end">dB</td>
                          </tr>
                          <tr>
                            <th>Score</th>
                            <td className="text-end">%</td>
                            <td className="text-end">%</td>
                          </tr>
                        </tbody>
                      </table>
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
      <Modal
        className="my_modal"
        size="xl"
        show={showModal13}
        onHide={handleCloseModal13}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>재고 검색</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex gap-20px">
            <div className="m_left1">
              <div className="table_stats">
                검색 결과 <span>18</span>건
              </div>
              <div className="table_scrollx">
                <table className="table table-bordered my_table mw-unset w-100">
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '110px' }} />
                    <col style={{ width: '110px' }} />
                    <col />
                    <col style={{ width: '70px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>NO.</th>
                      <th>상품코드</th>
                      <th>제조사</th>
                      <th>상품명</th>
                      <th>수량</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val, index) => (
                      <tr
                        className={
                          index == 0 ? 'grey text-center' : 'text-center'
                        }
                      >
                        <td className="text-center">{val}</td>
                        <td className="text-center">SK 1029</td>
                        <td className="text-center">Starkey</td>
                        <td>Starkey 3 Series 1</td>
                        <td className="text-center">1</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="pagination-container mt-15px">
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
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                      alt="Next Page"
                      className=""
                    />
                  </li>
                  <li className="pg_nav">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                      alt="Last Page"
                      className=""
                    />
                  </li>
                </ul>
              </div>
            </div>
            <div className="m_left2">
              <div className="card_heading mb-15px">재고 상세</div>
              <div className="table_scrollx">
                <table className="table table-bordered my_table mw-unset w-100">
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '110px' }} />
                    <col style={{ width: '110px' }} />
                    <col />
                    <col style={{ width: '70px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>NO.</th>
                      <th>Serial 번호</th>
                      <th>제조사</th>
                      <th>상태</th>
                      <th>입고날짜</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3].map((val, index) => (
                      <tr
                        className={
                          index == 0 ? 'grey text-center' : 'text-center'
                        }
                      >
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">A110-0101</td>
                        <td className="text-center">체험용</td>
                        <td className="text-center">체험중</td>
                        <td className="text-center">2024.02.01</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="pagination-container mt-15px">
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
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                      alt="Next Page"
                      className=""
                    />
                  </li>
                  <li className="pg_nav">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                      alt="Last Page"
                      className=""
                    />
                  </li>
                </ul>
              </div>

              <div className="mt-20px flex-center-between">
                <div className="card_heading mb-15px">재고 이력</div>
                <div className="table_stats">
                  재고이력 <span>0</span>건
                </div>
              </div>
              <div className="table_scrollx">
                <table className="table table-bordered my_table mw-unset w-100">
                  <colgroup>
                    <col style={{ width: '65px' }} />
                    <col style={{ width: '107px' }} />
                    <col style={{ width: '107px' }} />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>NO.</th>
                      <th>구분</th>
                      <th>상태</th>
                      <th>변경일시</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3].map((val, index) => (
                      <tr
                        className={
                          index == 0 ? 'grey text-center' : 'text-center'
                        }
                      >
                        <td className="text-center">1</td>
                        <td className="text-center">대여</td>
                        <td className="text-center">회수</td>
                        <td className="text-center">2024.02.01 22:01:02</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="xl"
        show={showModal12}
        onHide={handleCloseModal12}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>상품 증상 성택</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_stats">상품 증상 정보</div>
          <div className="table_scrollx">
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>보청기 상태</th>
                  <td>
                    <div className="mt-10px mb-15px">
                      <div className="row">
                        <div className="col-3">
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
                              작동 안됨
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3b"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3b"
                            >
                              파손
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3c"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3c"
                            >
                              배터리 소모 많음
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3d"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3d"
                            >
                              간혈적 작동 중단
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-10px">
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3e"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3e"
                            >
                              청소
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              기기점검
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3g"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3g"
                            >
                              기타
                            </label>
                          </div>
                        </div>
                        <div className="col-3"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>음질</th>
                  <td>
                    <div className="mt-10px mb-15px">
                      <div className="row">
                        <div className="col-3">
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
                              소리 약함(출력 약함)
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3b"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3b"
                            >
                              소리 약함(출력 강함)
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3c"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3c"
                            >
                              배소리 울림(저음 강함)
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3d"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3d"
                            >
                              소리 찢어짐(고음 강함)
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-10px">
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3e"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3e"
                            >
                              잡음
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              그 외 음질 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3"></div>
                        <div className="col-3"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>기능</th>
                  <td>
                    <div className="mt-10px mb-15px">
                      <div className="row">
                        <div className="col-3">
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
                              볼륨 조절기 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3b"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3b"
                            >
                              음량 조절장치 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3c"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3c"
                            >
                              배터리 도어핀 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3d"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3d"
                            >
                              하우징 불량
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-10px">
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3e"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3e"
                            >
                              후크 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              손잡이 파손
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              피팅 불량
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              배터리 도어 불량
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>쉘 상태</th>
                  <td>
                    <div className="mt-10px mb-15px">
                      <div className="row">
                        <div className="col-3">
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
                              통증
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3b"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3b"
                            >
                              파손
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3c"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3c"
                            >
                              피드백 발생
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3d"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3d"
                            >
                              크기 작음(헐거움)
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-10px">
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3e"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3e"
                            >
                              크기 큼(튀어나옴)
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              코팅
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              커널 부분 김
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              커널 부분 짧음
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-10px">
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3e"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3e"
                            >
                              벤트 추가
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3f"
                              checked
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3f"
                            >
                              방향 교체
                            </label>
                          </div>
                        </div>
                        <div className="col-3"></div>
                        <div className="col-3"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>보청기 상태</th>
                  <td>
                    <div className="mt-10px mb-15px">
                      <div className="row">
                        <div className="col-3">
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
                              쉘팅
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3b"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3b"
                            >
                              제작됨
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3c"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3c"
                            >
                              고객 지원됨
                            </label>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexRadioCheckDefault3d"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexRadioCheckDefault3d"
                            >
                              수리비 발생시 전화 요망
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_stats mt-20px">셀 재제작 선택</div>
          <div className="table_scrollx">
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>컬러</th>
                  <td>
                    <div className="d-flex gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          레드
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          핑크
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          블랙
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          블루
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          베이지
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>방향 교체</th>
                  <td>
                    <div className="d-flex gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          그대로
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          오른쪽
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          왼쪽
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>제조사별 기본 옵션들 추가</th>
                  <td>
                    <div className="d-flex gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          Two Vent1(1.4mm)
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          On Vent(0.7mm)
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          No Vent(벤트 없음)
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2c"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          IROS(최대)
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-2 btn_sm w-60px">
            저장
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="xl"
        show={showModal11}
        onHide={handleCloseModal11}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>재고 선택</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal">
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    지점명
                  </label>
                  <select className="form-select w-180px">
                    <option>하나히어링 강남점</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    제조사
                  </label>
                  <div className="flex-center-between w-100">
                    <div className="d-flex align-items-center">
                      <select className="form-select w-180px">
                        <option>제조사</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>타입</option>
                      </select>
                      <input
                        type="text"
                        className="form-control w-285px ms-5px"
                        placeholder="상품명"
                      />
                      <div className="form-check ms-15px">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexRadioCheckDefault2c"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2c"
                        >
                          체험/대여 제외
                        </label>
                      </div>
                    </div>
                    <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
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
            </div>
          </div>

          <div className="divider_modal" />

          <div className="flex-center-between mb-15px">
            <div className="table_stats m-0">
              검검색 결과 <span>18</span>건
            </div>
            <select className="form-select w-110px">
              <option>10줄</option>
            </select>
          </div>

          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '100px' }} />
                <col style={{ width: '185px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '153px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '95px' }} />
                <col style={{ width: '135px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={2}>제조사</th>
                  <th rowSpan={2}>제품명</th>
                  <th rowSpan={2}>형태</th>
                  <th rowSpan={2}>R/배터리</th>
                  <th rowSpan={2}>색상</th>
                  <th rowSpan={2}>S.No</th>
                  <th rowSpan={2}>구분</th>
                  <th rowSpan={2}>상태</th>
                  <th colSpan={2}>체험 및 대여</th>
                </tr>
                <tr>
                  <th>성함</th>
                  <th>기한</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr className={item == 0 ? 'grey' : ''}>
                    <td className="text-center">Signia</td>
                    <td>퓨어 C&G 5IX </td>
                    <td className="text-center">RIC</td>
                    <td className="text-center">R</td>
                    <td className="text-center">블랙</td>
                    <td className="text-center">PJJ6275</td>
                    <td className="text-center">상담용</td>
                    <td className="text-center">대기</td>
                    <td className="text-center">-</td>
                    <td className="text-center">-</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination-container mt-15px">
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
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                  className=""
                />
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                  alt="Last Page"
                  className=""
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-2 btn_sm w-60px"
            onClick={handleCloseModal11}
          >
            선택
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="xl"
        show={showModal10}
        onHide={handleCloseModal10}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>판매 취소</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="box_warning_grey">
            <img
              className="icon_malert"
              src={
                process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
              }
              alt=""
            />
            <p> 아래 상품의 판매를 취소하겠습니까?</p>
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col />
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '187px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>상품명</th>
                  <th>시리얼 번호</th>
                  <th>판매가(원)</th>
                  <th>수량</th>
                  <th>결제 완료 금액</th>
                  <th>종류</th>
                  <th>재고 재등록</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Starkey 3 Series 100</td>
                  <td className="text-center">SK0023</td>
                  <td className="text-end">50,000</td>
                  <td className="text-center">1</td>
                  <td className="text-end">440,000</td>
                  <td className="text-center">귀걸이형</td>
                  <td>
                    <div className="d-flex gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault1a"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault1a"
                        >
                          재등록
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault1b"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault1b"
                        >
                          공장 반품
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="sum">
                  <td className="sum text-center color-222" colSpan={6}>
                    취소 금액
                  </td>
                  <td className="sum text-end">440,000</td>
                </tr>
              </tbody>
            </table>
            <div className="table_note_btm">
              <img
                className="me-10px"
                src={process.env.PUBLIC_URL + '/assets/icons/img-cancel.png'}
                alt=""
              />
              모든 결제는 분할결제로 진행됩니다.
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">확인</button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={showModal9}
        onHide={handleCloseModal9}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">판매 취소하시겠습니까?</p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal9();
            }}
          >
            재전송
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal9();
            }}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="xl"
        show={showModal8}
        onHide={handleCloseModal8}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>상품 선택</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal">
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    제조사
                  </label>
                  <select className="form-select w-150px" disabled>
                    <option>Signia</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    브랜드
                  </label>
                  <div className="flex-center-between w-100">
                    <div className="d-flex">
                      <select className="form-select w-180px">
                        <option>브랜드</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>타입</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>출력</option>
                      </select>
                      <input
                        type="text"
                        className="form-control w-285px ms-5px"
                      />
                    </div>
                    <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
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
            </div>
          </div>

          <div className="divider_modal" />

          <div className="table_stats">
            검검색 결과 <span>18</span>건
          </div>

          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col />
                <col style={{ width: '115px' }} />
                <col style={{ width: '96px' }} />
                <col style={{ width: '95px' }} />
                <col style={{ width: '96px' }} />
                <col style={{ width: '95px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>모델명</th>
                  <th>형태</th>
                  <th>채널</th>
                  <th>출력</th>
                  <th>배터리</th>
                  <th>보증</th>
                  <th>재고현황</th>
                  <th>소비자 가격</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr className={item == 0 ? 'grey' : ''}>
                    <td>Signia Horizon 1AX RIC</td>
                    <td className="text-center">Pico RITE 85</td>
                    <td className="text-center">48ch</td>
                    <td className="text-center">139/79</td>
                    <td className="text-center">13A</td>
                    <td className="text-center">24개월</td>
                    <td className="text-end">3</td>
                    <td className="text-end">3,800,000</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination-container mt-15px">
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
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                  className=""
                />
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                  alt="Last Page"
                  className=""
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-2 btn_sm w-60px">
            선택
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="md"
        show={showModal7}
        onHide={handleCloseModal7}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>새 보청기 등록</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_stats">기본정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>보조금대상여부</th>
                  <td className="p-4px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>제조사</th>
                  <td className="p-4px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>시리얼번호</th>
                  <td className="p-4px">
                    <div className="d-flex">
                      <input type="text" className="form-control" disabled />
                      <button
                        className="btn btn-success color-2 w-80px ms-5px"
                        onClick={() => {
                          handleCloseModal7();
                          handleShowModal8();
                        }}
                      >
                        상품선택
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>형태/채널/방향</th>
                  <td className="p-4px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>출력/이득/배터리</th>
                  <td className="p-4px">
                    <div className="d-flex gap-5px">
                      <input type="text" className="form-control" disabled />
                      <input type="text" className="form-control" disabled />
                      <select className="form-select">
                        <option>방향</option>
                      </select>
                    </div>
                  </td>
                </tr>
                <tr className="h-85px">
                  <th>참고</th>
                  <td className="p-4px">
                    <textarea className="form-control h-78px"></textarea>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_600"
        size="md"
        show={showModal6}
        onHide={handleCloseModal6}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>보청기 선택</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px">보청기 정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '60px' }} />
                <col />
                <col style={{ width: '110px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id=""
                    />
                  </th>
                  <th>제조사</th>
                  <th>방향</th>
                  <th>상품명</th>
                  <th>시리얼번호</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map(() => (
                  <tr>
                    <td className="text-center">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id=""
                      />
                    </td>
                    <td className="text-center">Signia</td>
                    <td className="text-center">Lt</td>
                    <td className="text-center">Signia Horizon 1AX RIC</td>
                    <td className="text-center">J3E3892</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="flex-center-between py-0">
          <button
            className="btn btn-primary color-2 btn_sm w-120px"
            onClick={() => {
              handleCloseModal6();
              handleShowModal7();
            }}
          >
            새 보청기 등록
          </button>
          <div className="flex-center-end">
            <button className="btn btn-primary color-3 btn_sm w-60px">
              저장
            </button>
            <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
              취소
            </button>
          </div>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal"
        size="sm"
        show={showModal}
        onHide={handleCloseModal}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>개인정보 동의 요청</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="div_consent">
            <div className="consentbox consent1">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_consent1.png'}
                alt=""
              />
              <button
                className="btn btn-warning w-75px btn_sm"
                onClick={() => {
                  handleCloseModal();
                  handleShowModal3();
                }}
              >
                문자 발송
              </button>
            </div>
            <div className="consentbox consent2">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_consent2.png'}
                alt=""
              />
              <button
                className="btn btn-primary w-75px btn_sm"
                onClick={() => {
                  handleCloseModal();
                  handleShowModal2();
                }}
              >
                서명하기
              </button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">확인</button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => handleCloseModal()}
          >
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal2}
        onHide={handleCloseModal2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>서명하기</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="sign_section">서명</div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn_sm w-60px">저장</button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => handleCloseModal2()}
          >
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="my_modal modal_bill"
        size="md"
        show={showModal3}
        onHide={handleCloseModal3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>서명하기</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="alert_top">
            <img
              className="icon_malert"
              src={
                process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
              }
              alt=""
            />
            <p className="p_malert">
              개인정보 수집 및 이용동의할 번호를 선택해주세요.
              <br />
              선택된 번호로 동의요청 링크를 받을 수 있습니다.
            </p>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  관계
                </label>
                <div className="d-flex">
                  <select className="form-select w-135px">
                    <option>본인</option>
                  </select>
                  <input type="text" className="form-control w-190px ms-5px" />
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary btn_sm w-60px"
            onClick={() => {
              handleCloseModal3();
              handleShowModal4();
            }}
          >
            전송
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => handleCloseModal3()}
          >
            취소
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="modal_alert"
        show={showModal4}
        onHide={handleCloseModal4}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>개인정보 동의 요청 링크 전송</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_next.svg'}
            alt=""
          />
          <p className="p_malert">링크가 전송되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal4();
            }}
          >
            재전송
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal4();
            }}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={showModal5}
        onHide={handleCloseModal5}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">
            선택한 보청기의 착용상태를 변경하시겠습니까?
          </p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal5();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleCloseModal5();
            }}
          >
            확인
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
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'고객조회'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">고객 조회</h3>

              <div className="custinq_wrapper">
                <div className="custinq_sidebar">
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">기본정보</h3>
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-20px">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr className="h-85px">
                              <th>고객정보</th>
                              <td>
                                <div className="custinq_pic">
                                  {/* <div className="male"></div>
                                <div className="female"></div> */}
                                  <div className="default"></div>
                                  <div>
                                    <div className="mb-10px">강영록</div>
                                    <div className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        value=""
                                        id="flexRadioCheckDefault1"
                                        checked
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor="flexRadioCheckDefault1"
                                      >
                                        활성
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>고객구분</th>
                              <td>구매</td>
                            </tr>
                            <tr>
                              <th>생년월일</th>
                              <td>1950.05.30 (만 73세)</td>
                            </tr>
                            <tr>
                              <th>성별</th>
                              <td>남</td>
                            </tr>
                            <tr>
                              <th>장애정도</th>
                              <td>없음</td>
                            </tr>
                            <tr>
                              <th>정보동의</th>
                              <td>
                                <button
                                  className="btn btn-primary color-3 w-130px btn_sm"
                                  onClick={() => handleShowModal()}
                                >
                                  개인정보 동의하기
                                </button>
                                {/* <개인정보 동의> */}
                                {/* 
                              <button className="btn btn-primary color-3 w-130px btn_sm" disable>개인정보 동의하기</button> 
                              */}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-20px">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr className="h-85px">
                              <th>고객정보</th>
                              <td>
                                <div className="custinq_pic">
                                  {/* <div className="male"></div>
                                <div className="female"></div> */}
                                  <div className="default">
                                    <button className="btn btn-default p-0">
                                      <img
                                        className="m-0"
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/icons/icon_edit_pic.png'
                                        }
                                        alt=""
                                      />
                                    </button>
                                  </div>
                                  <div className="pt-0">
                                    <div className="mb-10px">
                                      <input
                                        type="text"
                                        className="form-control"
                                      />
                                    </div>
                                    <div className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        value=""
                                        id="flexRadioCheckDefault1"
                                        checked
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor="flexRadioCheckDefault1"
                                      >
                                        활성
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>고객구분</th>
                              <td>
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>생년월일</th>
                              <td>
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>성별</th>
                              <td>
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>장애정도</th>
                              <td>
                                <select className="form-select">
                                  <option>없음</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>정보동의</th>
                              <td>
                                <button
                                  className="btn btn-primary color-3 w-130px btn_sm"
                                  onClick={() => handleShowModal()}
                                >
                                  개인정보 동의하기
                                </button>
                                {/* <개인정보 동의> */}
                                {/* 
                              <button className="btn btn-primary color-3 w-130px btn_sm" disable>개인정보 동의하기</button> 
                              */}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      <button className="btn btn_md btn-outline-primary w-212px m-auto">
                        보조기기 급여 청구 서류
                      </button>
                    </div>
                  </div>
                  <div className="flex-center-between my-20px">
                    <button
                      className="btn btn_md btn-outline-primary w-90px"
                      onClick={() => setAddEditUser(!addEditUser)}
                    >
                      목록
                    </button>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn_md btn-light color-2 w-60px"
                        onClick={() => setAddEditUser(!addEditUser)}
                      >
                        수정
                      </button>
                      <button className="btn btn_md btn-danger w-90px ms-5px px-0">
                        고객 삭제
                      </button>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">사용중인 보청기</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content">
                      <div
                        className="myaccordion_box mb-10px"
                        role="button"
                        onClick={() => handleShowModal5()}
                      >
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC <span>RIC</span>
                            </div>
                            <div className="line2">(14ch:116/58(MP)-충전형</div>
                          </div>
                        </div>
                        <div className="myaccordion_boxbtm">
                          <div className="line">
                            보증<span>1년 11개월</span>
                          </div>
                          <div className="line">
                            판매<span>2025년 2월 3일(6,500,000)</span>
                          </div>
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                      <div
                        className="myaccordion_box red mb-10px"
                        role="button"
                        onClick={() => handleShowModal5()}
                      >
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC{' '}
                              <span className="red">CIC</span>
                            </div>
                            <div className="line2">(14ch:116/58(MP)-충전형</div>
                          </div>
                        </div>
                        <div className="myaccordion_boxbtm">
                          <div className="line">
                            보증<span>1년 11개월</span>
                          </div>
                          <div className="line">
                            판매<span>2025년 2월 3일(6,500,000)</span>
                          </div>
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">사용중인 보청기</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-light color-3 w-54px btn_xs">
                          추가
                        </button>
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content">
                      <div className="myaccordion_box mb-10px">
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC <span>RIC</span>
                            </div>
                            <div className="line2">(14ch:116/58(MP)-충전형</div>
                          </div>
                        </div>
                        <div className="myaccordion_boxbtm">
                          <div className="line">
                            보증<span>1년 11개월</span>
                          </div>
                          <div className="line">
                            판매<span>2025년 2월 3일(6,500,000)</span>
                          </div>
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                      <div className="myaccordion_box red mb-10px">
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC{' '}
                              <span className="red">CIC</span>
                            </div>
                            <div className="line2">(14ch:116/58(MP)-충전형</div>
                          </div>
                        </div>
                        <div className="myaccordion_boxbtm">
                          <div className="line">
                            보증<span>1년 11개월</span>
                          </div>
                          <div className="line">
                            판매<span>2025년 2월 3일(6,500,000)</span>
                          </div>
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion">
                    <div className="myaccordion_header">
                      <div className="card_heading">체험착용중인 보청기</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content"></div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">관리</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>이메일</th>
                              <td>test@naver.com</td>
                            </tr>
                            <tr>
                              <th>참고사항</th>
                              <td>내용</td>
                            </tr>
                            <tr>
                              <th>가입경로</th>
                              <td>지인소개</td>
                            </tr>
                            <tr>
                              <th>담당매장</th>
                              <td>하나히어링 강남점</td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>이메일</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>참고사항</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>가입경로</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>담당매장</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">연락처</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>연락처1</th>
                              <td>
                                본인<span className="sep_line"></span>
                                010-1234-5678
                              </td>
                            </tr>
                            <tr>
                              <th>연락처2</th>
                              <td>
                                집<span className="sep_line"></span>
                                070-1234-5678
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>연락처1</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>연락처2</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">주소</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th rowSpan={4}>주소1</th>
                              <td>
                                <div className="d-flex align-items-center">
                                  <div>집</div>
                                  <div className="form-check ms-35px">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexRadioCheckDefault2"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2"
                                    >
                                      우편물 수신
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>78865</td>
                            </tr>
                            <tr>
                              <td>
                                서울특별시 금천구 가산디지털1로
                                <br />
                                150
                              </td>
                            </tr>
                            <tr>
                              <td>D동 1908호</td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th rowSpan={4}>주소1</th>
                              <td>
                                <div className="d-flex align-items-center">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexRadioCheckDefault2"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2"
                                    >
                                      우편물 수신
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex">
                                  <input
                                    type="text"
                                    className="form-control"
                                    disabled
                                  />
                                  <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
                                    주소찾기
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">기타정보</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>기타정보1</th>
                              <td>
                                아드님<span className="sep_line"></span>
                                010-1234-5678
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>기타정보1</th>
                              <td className="p-4px">
                                <div className="d-flex align-items-center">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                  <div className="flex-center-end mt-20px">
                    <button className="btn btn-primary color-3 w-90px btn_sm">
                      저장
                    </button>
                    <button className="btn btn-light color-4 w-90px btn_sm ms-5px">
                      취소
                    </button>
                  </div>
                </div>
                <div className="custinq_content">
                  <div className="flex-start-between">
                    <div className="my_btngroup_outer">
                      <ButtonGroup className="my_btngroup">
                        <Button variant="light">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_btngrp_arrow.png'
                            }
                            alt=""
                          />
                        </Button>
                        <Button
                          className={tab == 1 ? 'btn1 active' : 'btn1'}
                          variant="light"
                          onClick={() => setTab(1)}
                        >
                          예약
                        </Button>
                        <Button
                          className={tab == 2 ? 'btn2 active' : 'btn2'}
                          variant="light"
                          onClick={() => setTab(2)}
                        >
                          상담
                        </Button>
                        <Button
                          className={tab == 3 ? 'btn3 active' : 'btn3'}
                          variant="light"
                          onClick={() => setTab(3)}
                        >
                          판매
                        </Button>
                        <Button
                          className={tab == 4 ? 'btn4 active' : 'btn4'}
                          variant="light"
                          onClick={() => setTab(4)}
                        >
                          수리
                        </Button>
                        <Button
                          className={tab == 5 ? 'btn5 active' : 'btn5'}
                          variant="light"
                          onClick={() => setTab(5)}
                        >
                          T
                        </Button>
                        <Button
                          className={tab == 6 ? 'btn6 active' : 'btn6'}
                          variant="light"
                          onClick={() => setTab(6)}
                        >
                          검색
                        </Button>
                      </ButtonGroup>
                    </div>
                  </div>

                  <div className="searchbox_outline">
                    <div className="d-flex align-items-center gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault1"
                        >
                          전체
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2"
                        >
                          예약
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault3"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault3"
                        >
                          상담
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault4"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault4"
                        >
                          판매
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault5"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault5"
                        >
                          수리
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault6"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault6"
                        >
                          체험
                        </label>
                      </div>
                    </div>
                    <div className="frm_row">
                      <input type="text" className="form-control w-280px" />
                      <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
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

                  {tab == 1 && (
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <div className="table_stats mb-15px">기본정보</div>
                        <table className="table table-bordered my_table mw-unset m-0">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>예약 일시</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>보청기 정보</th>
                              <td className="p-5px">
                                <button className="btn btn-success color-2 w-80px btn_sm">
                                  선택하기
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>예약 목적</th>
                              <td className="p-5px">
                                <div className="d-flex gap-20px">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault1"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault1"
                                    >
                                      일반
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault1"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault1"
                                    >
                                      신규상담
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2"
                                    >
                                      착용
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault3"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault3"
                                    >
                                      피팅
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault4"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault4"
                                    >
                                      수리
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr className="h-85px">
                              <th>예약 내용</th>
                              <td className="p-5px">
                                <textarea className="form-control h-74px"></textarea>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="card-footer">
                        <div className="flex-center-end">
                          <button className="btn btn-primary color-3 w-60px btn_sm">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {tab == 2 && (
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <div className="table_stats">기본정보</div>
                        <table className="table table-bordered my_table mw-unset m-0">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>예약 일시</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>보청기 정보</th>
                              <td className="p-5px">
                                <div className="tokens_outer">
                                  <ul className="tokens_list">
                                    <li>
                                      <div>Rt-Signia Horizon 1AX RIC</div>
                                      <button className="btn btn-default p-0">
                                        <img
                                          className="m-0"
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/btn_del_send2.png'
                                          }
                                          alt=""
                                        />
                                      </button>
                                    </li>
                                    <li>
                                      <div>Lt-Signia Horizon 1AX RIC</div>
                                      <button className="btn btn-default p-0">
                                        <img
                                          className="m-0"
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/btn_del_send2.png'
                                          }
                                          alt=""
                                        />
                                      </button>
                                    </li>
                                  </ul>
                                  <button
                                    className="btn btn-success color-2 w-80px btn_sm"
                                    onClick={handleShowModal6}
                                  >
                                    선택하기
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>상담 분류</th>
                              <td className="p-5px">
                                <div className="d-flex">
                                  <select
                                    className="form-select"
                                    value={'방문상담'}
                                  >
                                    <option value="방문상담">방문상담</option>
                                  </select>
                                  <select
                                    className="form-select ms-5px"
                                    value={'일반상담'}
                                    disabled
                                  >
                                    <option value="일반상담">일반상담</option>
                                  </select>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>제목</th>
                              <td className="p-5px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr className="h-267px">
                              <th>상담 내용</th>
                              <td className="p-5px">
                                <textarea className="form-control h-78px"></textarea>
                                <table className="table inner_table mt-10px mb-5px">
                                  <colgroup>
                                    <col style={{ width: '100px' }} />
                                    <col />
                                  </colgroup>
                                  <tbody>
                                    <tr>
                                      <th>Complain</th>
                                      <td className="p-4px">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>Action</th>
                                      <td className="p-4px">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>Record</th>
                                      <td className="p-4px">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                      </td>
                                    </tr>
                                    <tr>
                                      <th>Plan</th>
                                      <td className="p-4px">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="card-footer">
                        <div className="flex-center-end">
                          <button className="btn btn-primary color-3 w-60px btn_sm">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {tab == 3 && (
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <div className="d-flex align-items-end justify-content-between mb-15px">
                          <div className="table_stats m-0">기본정보</div>
                          <button className="btn btn-primary w-80px">
                            상품 주문
                          </button>
                        </div>
                        <table className="table table-bordered my_table mw-unset m-0">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>판매 일시</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>재고 선택</th>
                              <td className="p-5px">
                                <button
                                  className="btn btn-light color-3 w-80px btn_sm"
                                  onClick={handleShowModal11}
                                >
                                  재고 선택
                                </button>
                              </td>
                            </tr>
                            <tr className="borderline">
                              <th>총 판매액/수량</th>
                              <td className="p-5px">
                                <div className="d-flex align-items-center gap-5px">
                                  <input type="text" className="form-control" />
                                  <span className="f-15 color-222">원</span>
                                  <span className="f-15 color-222">/</span>
                                  <input type="text" className="form-control" />
                                  <span className="f-15 color-222">개</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>상품 정보</th>
                              <td className="p-5px">
                                <div className="tokens_outer">
                                  <ul className="tokens_list">
                                    <li>
                                      <div>Rt-Signia Horizon 1AX RIC</div>
                                      <button className="btn btn-default p-0">
                                        <img
                                          className="m-0"
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/btn_del_send2.png'
                                          }
                                          alt=""
                                        />
                                      </button>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>시리얼번호</th>
                              <td className="p-5px">
                                <select className="form-select" value={'선택'}>
                                  <option value="선택">선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>방향</th>
                              <td>
                                <div className="d-flex gap-15px">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2a"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2a"
                                    >
                                      Rt
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2b"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2b"
                                    >
                                      Lt
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>색상</th>
                              <td className="p-5px">
                                <select className="form-select" value={'선택'}>
                                  <option value="선택">선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr className="borderline">
                              <th>보증일</th>
                              <td className="p-5px">
                                <div className="d-flex align-items-center gap-10px">
                                  <select
                                    className="form-select w-280px"
                                    value={'선택'}
                                  >
                                    <option value="선택">선택</option>
                                  </select>
                                  <span className="f-15 color-222">
                                    2024-01-01
                                  </span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>상품 정보</th>
                              <td className="p-5px">
                                <div className="tokens_outer">
                                  <ul className="tokens_list">
                                    <li>
                                      <div>Rt-Signia Horizon 1AX RIC</div>
                                      <button className="btn btn-default p-0">
                                        <img
                                          className="m-0"
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/icons/btn_del_send2.png'
                                          }
                                          alt=""
                                        />
                                      </button>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>시리얼번호</th>
                              <td className="p-5px">
                                <select className="form-select" value={'선택'}>
                                  <option value="선택">선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>방향</th>
                              <td>
                                <div className="d-flex gap-15px">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2a"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2a"
                                    >
                                      Rt
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2b"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2b"
                                    >
                                      Lt
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>색상</th>
                              <td className="p-5px">
                                <select className="form-select" value={'선택'}>
                                  <option value="선택">선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr className="borderline">
                              <th>보증일</th>
                              <td className="p-5px">
                                <div className="d-flex align-items-center gap-10px">
                                  <select
                                    className="form-select w-280px"
                                    value={'선택'}
                                  >
                                    <option value="선택">선택</option>
                                  </select>
                                  <span className="f-15 color-222">
                                    2024-01-01
                                  </span>
                                </div>
                              </td>
                            </tr>
                            <tr className="h-85px">
                              <th>예약 내용</th>
                              <td className="p-5px">
                                <textarea className="form-control h-74px"></textarea>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="flex-center-end mt-20px">
                          <button className="btn btn-primary color-3 w-60px btn_sm">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                            취소
                          </button>
                        </div>

                        <div className="table_stats">결제 정보</div>
                        <table className="table table-bordered my_table mw-unset m-0">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>결제 방식</th>
                              <td>
                                <div className="d-flex gap-15px">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2d"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2d"
                                    >
                                      전액결제
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2e"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2e"
                                    >
                                      분할결제
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>1차 결제 금액</th>
                              <td className="p-4px">
                                <div className="flex-center-between">
                                  <div className="d-flex align-items-center gap-5px">
                                    <input
                                      type="text"
                                      className="form-control w-280px"
                                      value={'500,000'}
                                      disabled
                                    />
                                    <span className="f-15 color-222">원</span>
                                  </div>
                                  <div className="d-flex align-items-center gap-8px">
                                    <span
                                      className="pill_status color-5 h-30px"
                                      role="button"
                                    >
                                      결제완료
                                    </span>
                                    <span className="f-15 color-555">
                                      2025-01-02
                                    </span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>1차 결제 금액</th>
                              <td className="p-4px">
                                <div className="flex-center-between">
                                  <div className="d-flex align-items-center gap-5px">
                                    <input
                                      type="text"
                                      className="form-control w-280px"
                                      value={'500,000'}
                                    />
                                    <span className="f-15 color-222">원</span>
                                  </div>
                                  <button className="btn btn-primary w-60px btn_xs">
                                    결제
                                  </button>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="flex-center-end mt-20px">
                          <button className="btn btn-primary color-3 w-60px btn_sm">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {tab == 4 && (
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <div className="table_stats">기본정보</div>
                        <table className="table table-bordered my_table mw-unset">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>접수 일시</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>보청기 정보</th>
                              <td>
                                <div className="flex-center-between">
                                  <div className="f-15 color-222">
                                    L: Beltone IMP962-DRWC RIE
                                    (14ch:116/58(MP)-충전형)
                                  </div>
                                  <button
                                    className="btn btn-success color-2 w-80px btn_sm"
                                    onClick={handleShowModal11}
                                  >
                                    선택하기
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>수리 분류</th>
                              <td className="p-5px">
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>가격 분류</th>
                              <td className="p-5px">
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>상품 증상/ 셀 재제작</th>
                              <td className="p-5px">
                                <div className="flex-center-between">
                                  {/* <div className="f-15 color-222">L: Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)</div> */}
                                  <button
                                    className="btn btn-success color-2 w-80px btn_sm"
                                    onClick={handleShowModal12}
                                  >
                                    선택하기
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>인도 예정일</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr className="h-85px">
                              <th>코멘트</th>
                              <td className="p-5px">
                                <textarea className="form-control h-74px"></textarea>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="card-footer">
                        <div className="flex-center-end">
                          <button className="btn btn-primary color-3 w-60px btn_sm">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {tab == 5 && (
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <div className="table_stats">기본정보</div>
                        <table className="table table-bordered my_table mw-unset">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>접수 일시</th>
                              <td className="p-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>상품 정보</th>
                              <td>
                                <div className="d-flex">
                                  <button
                                    className="btn btn-light color-3 w-80px btn_sm"
                                    onClick={handleShowModal13}
                                  >
                                    재고 선택
                                  </button>
                                  <button className="btn btn-success color-2 w-80px ms-5px">
                                    상품선택
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr className="borderline">
                              <th>구분 / 선수금</th>
                              <td className="p-5px">
                                <div className="d-flex align-items-center gap-5px">
                                  <input
                                    type="text"
                                    className="form-control"
                                    disabled
                                  />
                                  <span className="f-15 color-222">/</span>
                                  <input
                                    type="text"
                                    className="form-control"
                                    value={'120,000'}
                                  />
                                  <span className="f-15 color-222">원</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>시리얼번호</th>
                              <td className="p-5px">
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>방향</th>
                              <td className="p-5px">
                                <div className="d-flex gap-15px">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2a"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2a"
                                    >
                                      Rt
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      value=""
                                      id="flexRadioCheckDefault2b"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2b"
                                    >
                                      Lt
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>체험기간</th>
                              <td className="p-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="date"
                                    className="form-control w-135px"
                                  />
                                  <span className="mx-5px">~</span>
                                  <input
                                    type="date"
                                    className="form-control w-135px"
                                  />
                                </div>
                              </td>
                            </tr>
                            <tr className="h-85px">
                              <th>코멘트</th>
                              <td className="p-5px">
                                <textarea className="form-control h-74px"></textarea>
                              </td>
                            </tr>
                            <tr>
                              <th>체험 동의서</th>
                              <td className="p-5px">
                                <div className="flex-center-between">
                                  <div className="d-flex">
                                    250201 강영로 체험동의서.pdf
                                    <button className="btn btn-default p-0 ms-8px">
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/icons/icon_btn_del_file.svg'
                                        }
                                        alt=""
                                      />
                                    </button>
                                  </div>
                                  <button className="btn btn-light color-2 w-80px btn_sm">
                                    첨부파일
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>신분증 사본</th>
                              <td className="p-5px">
                                <div className="flex-center-between">
                                  <div className="d-flex">
                                    250201 강영로 체험동의서.pdf
                                    <button className="btn btn-default p-0 ms-8px">
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/icons/icon_btn_del_file.svg'
                                        }
                                        alt=""
                                      />
                                    </button>
                                  </div>
                                  <button className="btn btn-light color-2 w-80px btn_sm">
                                    첨부파일
                                  </button>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="flex-center-end mt-20px">
                          <button className="btn btn-primary color-3 btn_sm w-60px">
                            저장
                          </button>
                          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
                            취소
                          </button>
                        </div>
                        <div className="table_stats">결제 정보</div>
                        <table className="table table-bordered my_table mw-unset">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>결제 방식</th>
                              <td className="p-4px">
                                <select className="form-select" disabled>
                                  <option>전액 결제</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>결제 방식</th>
                              <td className="p-4px">
                                <div className="flex-center-between">
                                  <div className="flex-center-center">
                                    <input
                                      type="text"
                                      className="form-control w-280px"
                                    />
                                    <span className="ms-5px f-15 color-222">
                                      원
                                    </span>
                                  </div>
                                  <button className="btn btn-primary color-3 w-6px btn_sm">
                                    결제
                                  </button>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div className="card mycard lightgreen mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/green_ear.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>체험착용</span>
                                  <span className="green">결제완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="stats_title2">
                            체험 착용 기간 <span>2025.02.01 ~2025.02.10</span>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>
                            <div className="stats_outer mt-20px">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">0원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-primary w-75px btn_xs ms-5px">
                                회수완료
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                결제취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard yellow mt-20px">
                    {toggleDelButton && (
                      <button className="btn btn-danger btn_sm w-54px btn_float">
                        삭제
                      </button>
                    )}
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_orange_cal.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점(착용예약)<span>예약</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            다음날 2차 점검 fuc - 문자 발송
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-primary w-75p btn_xs">
                                방문확인
                              </button>
                              <button className="btn btn-dark w-75p btn_xs ms-5px">
                                방문확인
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                예약취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button
                                className="btn btn-default btn_dd0 btn_xs ms-5px"
                                onClick={() =>
                                  setToggleDelButton(!toggleDelButton)
                                }
                              >
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard blue mt-20px">
                    <button className="btn btn-danger btn_sm w-54px btn_float">
                      삭제
                    </button>
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_blue_chat.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>방문상담</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <div className="resv_heading">
                              방문 상담 제목 들어갈 칸입니다.
                            </div>
                            방문 상담 제목 들어갈 칸입니다.
                            <br />
                            방문 상담 제목 들어갈 칸입니다.
                            <br />
                            방문 상담 제목 들어갈 칸입니다.
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              {/* <button className="btn btn-danger w-54p btn_xs">삭제</button> */}
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard blue mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_blue_cube.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>인도완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">0원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-dark w-105px btn_xs ms-5px">
                                인도완료 취소
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard purple mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_purple_crewdriver.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>인도완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>수리분류</th>
                                  <th>가격분류</th>
                                  <th>수리금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">자사수리</td>
                                  <td className="text-center">
                                    제조사 상담 후 결정
                                  </td>
                                  <td className="text-end">50,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <button className="btn btn-light w-90px btn_xs btn_round ms-auto me-auto mt-15px mb-20px f-12">
                              상세보기
                              <img
                                className="ms-6px"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/btn_dd_blue.png'
                                }
                                alt=""
                              />
                            </button>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">50,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">0원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">50,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-dark w-105px btn_xs ms-5px">
                                인도완료 취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard green mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_green_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="blue">결제 완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">0원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button
                                className="btn btn-primary w-105px btn_xs ms-5px"
                                onClick={handleShowModal2}
                              >
                                인도완료
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard green mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_green_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="blue">결제 완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">0원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button
                                className="btn btn-primary w-105px btn_xs ms-5px"
                                onClick={handleShowModal2}
                              >
                                인도완료
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                          <div className="divider"></div>
                          <div className="table_stats">결제 정보</div>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '200px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr>
                                <th>결제 금액</th>
                                <td>
                                  <div className="mt-12px mb-7px">
                                    <div className="d-flex gap-20px">
                                      <div className="form-check">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          value=""
                                          id="flexRadioCheckDefault21"
                                          checked
                                        />
                                        <label
                                          className="form-check-label"
                                          htmlFor="flexRadioCheckDefault21"
                                        >
                                          신용카드
                                        </label>
                                      </div>
                                      <div className="form-check">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          value=""
                                          id="flexRadioCheckDefault22"
                                        />
                                        <label
                                          className="form-check-label"
                                          htmlFor="flexRadioCheckDefault22"
                                        >
                                          현금
                                        </label>
                                      </div>
                                    </div>
                                    <div className="mt-15px flex-center-between">
                                      <div className="d-flex align-items-center">
                                        <input
                                          type="text"
                                          className="form-control w-250px text-end"
                                          value={'500,000'}
                                        />
                                        <span className="ms-6px">원</span>
                                      </div>
                                      <div className="d-flex align-items-center">
                                        <span>할부개월</span>
                                        <select className="form-select w-80px ms-8px">
                                          <option>일시불</option>
                                        </select>
                                        <button className="btn btn-primary color-3 w-54px btn_xs ms-10px">
                                          결제
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard green mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_green_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="blue">결제 완료</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">0원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button
                                className="btn btn-primary w-105px btn_xs ms-5px"
                                onClick={handleShowModal2}
                              >
                                인도완료
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                          <div className="divider"></div>
                          <div className="table_stats">결제 정보</div>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '200px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr>
                                <th>1차 결제 금액</th>
                                <td className="p-4px">
                                  <div className="flex-center-between">
                                    <div className="d-flex align-items-center">
                                      <input
                                        type="text"
                                        className="form-control w-250px text-endx"
                                        value={'500,000'}
                                        disabled
                                      />
                                      <span className="ms-6px">원</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-8px">
                                      <span
                                        className="pill_status color-5 h-30px"
                                        role="button"
                                      >
                                        결제완료
                                      </span>
                                      <span className="f-15 color-555">
                                        2025-01-02
                                      </span>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <th>2차 결제 금액</th>
                                <td className="p-4px">
                                  <div className="flex-center-between">
                                    <div className="d-flex align-items-center">
                                      <div className="d-flex gap-20px">
                                        <div className="form-check">
                                          <input
                                            className="form-check-input"
                                            type="radio"
                                            value=""
                                            id="flexRadioCheckDefault21"
                                            checked
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexRadioCheckDefault21"
                                          >
                                            신용카드
                                          </label>
                                        </div>
                                        <div className="form-check">
                                          <input
                                            className="form-check-input"
                                            type="radio"
                                            value=""
                                            id="flexRadioCheckDefault22"
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor="flexRadioCheckDefault22"
                                          >
                                            현금
                                          </label>
                                        </div>
                                      </div>
                                      <input
                                        type="text"
                                        className="form-control text-end w-120px ms-12px"
                                        value={'500,000'}
                                      />
                                      <span className="ms-6px">원</span>
                                      <span className="ms-10px">할부개월</span>
                                      <select className="form-select w-80px ms-8px">
                                        <option>일시불</option>
                                      </select>
                                      <button className="btn btn-primary color-3 w-54px btn_xs ms-10px">
                                        결제
                                      </button>
                                    </div>
                                    <div className="d-flex align-items-center"></div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard green mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_green_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="red">결제 전</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">분할결제(1차)</td>
                                  <td className="text-center">현금</td>
                                  <td className="text-end">200,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                                <tr>
                                  <td className="text-center">분할결제(2차)</td>
                                  <td className="text-center">-</td>
                                  <td className="text-end">240,000원</td>
                                  <td className="text-center">결제 전</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">200,000원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">240,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button
                                className="btn btn-dark w-105px btn_xs ms-5px"
                                onClick={handleShowModal9}
                              >
                                인도완료 취소
                              </button>
                              <button
                                className="btn btn-light color-4 w-75p btn_xs ms-5px"
                                onClick={handleShowModal10}
                              >
                                판매취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard grey mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_grey_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span>판매 취소</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">신용카드</td>
                                  <td className="text-end">440,000원</td>
                                  <td className="text-center">결제완료</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box green">
                                <div className="title">미수금</div>
                                <div className="stat">440,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard grey mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_grey_cart.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span>판매 취소</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>결제방식</th>
                                  <th>결제수단</th>
                                  <th>결제금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">분할결제(1차)</td>
                                  <td className="text-center">현금</td>
                                  <td className="text-end">200,000원</td>
                                  <td className="text-center">취소완료</td>
                                </tr>
                                <tr>
                                  <td className="text-center">분할결제(2차)</td>
                                  <td className="text-center">-</td>
                                  <td className="text-end">-</td>
                                  <td className="text-center">결제 전</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">440,000원</div>
                              </div>
                              <div className="stats_box green">
                                <div className="title">미수금</div>
                                <div className="stat">440,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                판매취소
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard purple mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_purple_crewdriver.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="red">결제 전</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>수리분류</th>
                                  <th>가격분류</th>
                                  <th>수리금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">자사수리</td>
                                  <td className="text-center">
                                    제조사 상담 후 결정
                                  </td>
                                  <td className="text-end">50,000원</td>
                                  <td className="text-center">결제 전</td>
                                </tr>
                              </tbody>
                            </table>

                            <button className="btn btn-light w-90px btn_xs btn_round ms-auto me-auto mt-15px mb-20px f-12">
                              상세보기
                              <img
                                className="ms-6px"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/btn_dd_blue.png'
                                }
                                alt=""
                              />
                            </button>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">50,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">0원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">50,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-primary w-105px btn_xs ms-5px">
                                인도완료
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard purple mt-20px">
                    <div className="card-body">
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_purple_crewdriver.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>판매</span>
                                  <span className="red">결제 전</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <table className="table table-bordered my_table mw-unset my_table mb-15px">
                              <colgroup>
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>수리분류</th>
                                  <th>가격분류</th>
                                  <th>수리금액</th>
                                  <th>결제상태</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="text-center">자사수리</td>
                                  <td className="text-center">
                                    제조사 상담 후 결정
                                  </td>
                                  <td className="text-end">50,000원</td>
                                  <td className="text-center">결제 전</td>
                                </tr>
                              </tbody>
                            </table>

                            <table className="table table-bordered my_table mw-unset my_table">
                              <colgroup>
                                <col />
                                <col style={{ width: '25%' }} />
                                <col style={{ width: '25%' }} />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>상품증상</th>
                                  <th>쉘제작옵션</th>
                                  <th>수리내용</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="h-150px">
                                  <td className="valign-top">
                                    <ul className="mt-12px">
                                      <li>
                                        보청기 상태
                                        <br />- 작동안됨
                                      </li>
                                      <li>
                                        음질
                                        <br />- 소리약함(출력약함)
                                      </li>
                                      <li>
                                        기능
                                        <br />- 볼륨조절기불량
                                      </li>
                                    </ul>
                                  </td>
                                  <td className="valign-top ">
                                    <ul className="mt-12px">
                                      <li>
                                        쉘상태
                                        <br />- 통증
                                        <br />- 파손
                                        <br />- 코팅
                                      </li>
                                      <li>
                                        상담요청
                                        <br />- 쉘팅
                                      </li>
                                    </ul>
                                  </td>
                                  <td className="valign-top">
                                    <ul className="mt-12px">
                                      <li>레드</li>
                                      <li>그대로</li>
                                      <li>Two Vent (1.4mm)</li>
                                    </ul>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <button className="btn btn-light w-90px btn_xs btn_round ms-auto me-auto mt-15px mb-20px f-12">
                              상세보기
                              <img
                                className="ms-6px"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/btn_dd_blue.png'
                                }
                                alt=""
                              />
                            </button>

                            <div className="stats_title">
                              인도예정일 <span>2025.02.26</span>
                            </div>

                            <div className="stats_outer">
                              <div className="stats_box black">
                                <div className="title">총 결제 금액</div>
                                <div className="stat">50,000원</div>
                              </div>
                              <div className="stats_box blue">
                                <div className="title">결제 완료 금액</div>
                                <div className="stat">0원</div>
                              </div>
                              <div className="stats_box red">
                                <div className="title">미수금</div>
                                <div className="stat">50,000원</div>
                              </div>
                            </div>
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-light w-75p btn_xs">
                                상세보기
                              </button>
                              <button className="btn btn-primary w-105px btn_xs ms-5px">
                                인도완료
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                              <button className="btn btn-default btn_dd0 btn_xs ms-5px">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/btn_dropdown.png'
                                  }
                                  alt=""
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-20px mt-20px">
                    <div className="card foncard blue">
                      <div className="foncard_top">
                        <div className="foninfo">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_call1.png'
                            }
                            alt=""
                          />
                          <div>
                            010-8480-7821<span>전화 오는 중</span>
                          </div>
                        </div>
                        <button className="btn btn-light btn_fon">
                          외 <span>4</span>건
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/btn_dd_blue.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="foncard_desc">
                        참고 사항 입력
                        <br />
                        참고 사항 입력
                      </div>
                      <div className="foncard_footer">
                        2025.02.26 09:00 AM<span>02-3288-9304</span>
                      </div>
                    </div>
                    <div className="card foncard blue">
                      <div className="foncard_top">
                        <div className="foninfo">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_call1.png'
                            }
                            alt=""
                          />
                          <div>
                            010-8480-7821<span>전화 오는 중</span>
                          </div>
                        </div>
                        <button className="btn btn-light btn_fon">
                          외 <span>4</span>건
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/btn_dd_blue.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                      <div className="foncard_desc">
                        참고 사항 입력
                        <br />
                        참고 사항 입력
                      </div>
                      <div className="foncard_footer">
                        2025.02.26 09:00 AM<span>02-3288-9304</span>
                      </div>
                    </div>
                  </div>
                  <div className="card foncard red mt-20px">
                    <div className="foncard_top">
                      <div className="foninfo">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_call2.png'
                          }
                          alt=""
                        />
                        <div>
                          010-8480-7821<span>부재중</span>
                        </div>
                      </div>
                    </div>
                    <div className="foncard_desc">
                      참고 사항 입력
                      <br />
                      참고 사항 입력
                    </div>
                    <div className="foncard_footer">
                      2025.02.26 09:00 AM<span>02-3288-9304</span>
                    </div>
                  </div>
                  <div className="card foncard lightblue mt-20px">
                    <div className="foncard_top">
                      <div className="foninfo">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_call3.png'
                          }
                          alt=""
                        />
                        <div>
                          010-8480-7821<span>00:10:01</span>
                        </div>
                      </div>
                    </div>
                    <div className="foncard_desc">
                      참고 사항 입력
                      <br />
                      참고 사항 입력
                    </div>
                    <div className="foncard_footer">
                      2025.02.26 09:00 AM<span>02-3288-9304</span>
                    </div>
                  </div>
                </div>
                <div className="custinq_sidebar">
                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">오디오그램</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-light color-3 w-54px btn_xs m-0">
                          추가
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      <div
                        className="audiograph_chart_outer"
                        role="button"
                        onClick={handleShowModal14}
                      >
                        <AudiogramChartPublish
                          labelsFontSize={12}
                          titlesFontSize={14}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion">
                    <div className="myaccordion_header">
                      <div className="card_heading">이경사진</div>
                      <div className="myaccordion_toolbar">
                        <button
                          className="btn btn-light color-3 w-54px btn_xs m-0"
                          onClick={handleShowModal15}
                        >
                          추가
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">이경사진</div>
                      <div className="myaccordion_toolbar">
                        <button
                          className="btn btn-light color-3 w-54px btn_xs m-0"
                          onClick={handleShowModal15}
                        >
                          추가
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="img_scroller">
                                  <div className="scroll_img">
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal15();
                                        handleShowModal16();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal15();
                                        handleShowModal16();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal15();
                                        handleShowModal16();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">차트</div>
                      <div className="myaccordion_toolbar">
                        <button
                          className="btn btn-light color-3 w-54px btn_xs m-0"
                          onClick={handleShowModal17}
                        >
                          추가
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="img_scroller">
                                  <div className="scroll_img">
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal17();
                                        handleShowModal18();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal17();
                                        handleShowModal18();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                    <div
                                      className="img_thumb"
                                      role="button"
                                      onClick={() => {
                                        handleCloseModal17();
                                        handleShowModal18();
                                      }}
                                    >
                                      <img
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/images/send_img80.png'
                                        }
                                        alt=""
                                      />
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">파일​</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="uploadbox_sm">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/uploadbox_icon.png'
                                    }
                                    alt=""
                                  />
                                  <div className="uploadbox_sm_text">
                                    첨부할 파일을 끌어다 놓거나
                                  </div>
                                  <div
                                    className="uploadbox_sm_btn"
                                    role="button"
                                  >
                                    찾아보기
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="myaccordion_footer light">
                      <div className="flex-center-end w-100">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">문자 발송</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content light">
                      <div className="myaccordion_upr">
                        <div className="title">전송 내용</div>
                        <button className="btn btn-light color-3 w-80px">
                          불러오기
                        </button>
                      </div>
                      <div className="myaccordion_outline_content">
                        <div className="scroller">
                          홍길동님 안녕하세요.
                          <br />
                          2025.03.13(목) 수리예약으로 예약이 <br />
                          예정되어있습니다.
                          <br />
                          <br />
                          • 길안내
                          <br />
                          경기 광명시 오리로 973 광천빌딩 3층
                          <br />
                          광명사거리역 2번 출구 앞, 인디안메이드 건물 3층에{' '}
                          <br />
                          있습니다.
                          <br />
                          <br />
                          • 전화문의 02-2616-0058
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                        </div>
                      </div>
                      <div className="div_btn_phone mb-0">
                        <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                          <i className="icon_call"></i>발신번호
                        </label>
                        <div className="btn_phone_field">
                          <input
                            type="text"
                            className="form-control txt_phone"
                            value={'02-567-1234'}
                          />
                          <button className="btn btn-default p-0 ms-8px">
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_edit_phone.png'
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                    </div>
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
