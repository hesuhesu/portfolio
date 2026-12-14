import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";
import { useState } from "react";
import Modal from 'react-bootstrap/Modal';

function SalesDashboardPublish3() {
    const [show, setShow] = useState(true);
    const handleClose = () => setShow(false);
    // const handleShow = () => setShow(true);
    return <>
        <Modal className="my_modal sm" show={show} onHide={handleClose} centered>
            <Modal.Body>
                <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                <h3>항목 관리</h3>
                <p className="grey_box">
                    항목 관리 설정을 통해 유저 앱에 노출될 항목과 가격을 설정할 수 있습니다.<br />
                    결제 항목은 개인별로 따로 설정할 수는 없지만,<br />
                    유저가 앱에서 결제해야 할 항목을 직접 선택하는 방식으로 운영됩니다.
                </p>
                <div className="table_scroll mb-30px">
                    <table className="table my_table">
                        <colgroup>
                            <col style={{ width: "25%" }} />
                            <col style={{ width: "25%" }} />
                            <col style={{ width: "25%" }} />
                            <col />
                        </colgroup>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>항목명</th>
                                <th>비용</th>
                                <th>항목 삭제</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>수련비</td>
                                <td>₩500,000</td>
                                <td>
                                    <button className="btn btn-light w-53px m-auto">삭제</button>
                                </td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>수련비</td>
                                <td>₩500,000</td>
                                <td>
                                    <button className="btn btn-light w-53px m-auto">삭제</button>
                                </td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>수련비</td>
                                <td>₩500,000</td>
                                <td>
                                    <button className="btn btn-light w-53px m-auto">삭제</button>
                                </td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>수련비</td>
                                <td>₩500,000</td>
                                <td>
                                    <button className="btn btn-light w-53px m-auto">삭제</button>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4}>
                                    <button className="btn btn-default btn_add_item"><img className="me-8px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_add_item.png`} alt="" />항목 추가 하기</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <button className="btn btn-primary m-auto w-95px h-46px">저장 하기</button>

            </Modal.Body>
        </Modal>
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish activeIndex={1} />
                <div className="body-box">
                    <div className="blue_top_dashboard">
                        <div className="content_wrapper_middle x1141px">
                            <h1 className="blue_top_heading">매출 대시보드</h1>
                            <div className="salesdash_boxes_wrapper">
                                <div className="salesdash_box">
                                    <h4>월별 매출 현황</h4>
                                    <div className="nav_box">
                                        <button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav1.png`} alt="" /></button>
                                        <div>2025년 4월 총 매출</div>
                                        <button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav2.png`} alt="" /></button>
                                    </div>
                                    <div className="box_amt"><span>₩</span>100,000,000</div>
                                </div>
                                <div className="salesdash_box">
                                    <h4 className="mb-40px">이번달 납부 현황</h4>
                                    <div className="salesdash_amt">
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon1.png`} alt="" />
                                        <div><span>₩</span>0</div>
                                    </div>
                                </div>
                                <div className="salesdash_box">
                                    <select className="form-select h-38px mb-17px">
                                        <option>항목별 납부 현황</option>
                                    </select>
                                    <div className="salesdash_amt">
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon2.png`} alt="" />
                                        <div><span>₩</span>0</div>
                                    </div>
                                </div>
                                <div className="salesdash_box">
                                    <div>
                                        <h4>결제 비용 설정 <button className="btn btn-default p-0 float-end"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_gear.png`} alt="" /></button></h4>
                                        <p>
                                            수련생이 결제 해야 할<br />
                                            항목별 비용을 설정해 주세요<br />
                                            수련생 앱에서 결제시 항목별로<br />
                                            청구 됩니다
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="salesdash_filter_row">
                                <div className="salesdash_filter_filters">
                                    <div className="frm_row">
                                        <label className="form-label">이름 검색</label>
                                        <input placeholder="이름 입력" className="form-control w-178px" />
                                    </div>
                                    <div className="frm_row">
                                        <label className="form-label">날짜로 검색</label>
                                        <div className="filter_date_range">
                                            <div className="input-group w-140px">
                                                <span className="input-group-text date m-0" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                </span>
                                                <input type="text" className="form-control ps-0 border-start-0" />
                                            </div>
                                            <span>-</span>
                                            <div className="input-group w-140px">
                                                <span className="input-group-text date m-0" role="button">
                                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                                </span>
                                                <input type="text" className="form-control ps-0 border-start-0" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="frm_row">
                                        <label className="form-label">항목 검색</label>
                                        <select className="form-select w-116px">
                                            <option>항목 선택</option>
                                        </select>
                                    </div>
                                    <div className="frm_row">
                                        <label className="form-label">납부 여부</label>
                                        <select className="form-select w-116px">
                                            <option>납부 선택</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="salesdash_filter_btns">
                                    <button className="btn btn-light w-110px h-46px">검색 초기화</button>
                                    <button className="btn btn-dark w-95px h-46px">검색 하기</button>
                                </div>
                            </div>

                            <div className="table_scroll mt-30px">
                                <button className="btn btn-light btn_loadmore"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_loadmore.png`} alt="" />10개를 더 보려면 클릭</button>
                                <table className="table my_table">
                                    <colgroup>
                                        <col style={{ width: "16.66%" }} />
                                        <col style={{ width: "16.66%" }} />
                                        <col style={{ width: "16.66%" }} />
                                        <col style={{ width: "16.66%" }} />
                                        <col style={{ width: "16.66%" }} />
                                        <col style={{ width: "16.66%" }} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th>이름</th>
                                            <th>결제항목</th>
                                            <th>금액</th>
                                            <th>납부일</th>
                                            <th>납부 현황</th>
                                            <th>납부 요청 하기</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>홍길동</td>
                                            <td>모두</td>
                                            <td>₩1,500,000</td>
                                            <td>2025.04.29</td>
                                            <td>납부</td>
                                            <td>-</td>
                                        </tr>
                                        <tr>
                                            <td>Panama Jay Rustin</td>
                                            <td>수련비</td>
                                            <td>₩1,500,000</td>
                                            <td>2025.04.29</td>
                                            <td>납부</td>
                                            <td>-</td>
                                        </tr>
                                        <tr>
                                            <td>길동홍</td>
                                            <td>수련비 외 3건</td>
                                            <td>₩1,200,000</td>
                                            <td>2025.04.27</td>
                                            <td>납부</td>
                                            <td>-</td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>김동홍</td>
                                            <td>모두</td>
                                            <td>₩1,200,000</td>
                                            <td>-</td>
                                            <td>
                                                <select className="form-select w-77px h-38px m-auto">
                                                    <option>미납</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div className="tbl_btn_icons">
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`} alt="" />
                                                    </button>
                                                    <button className="btn btn-default p-0">
                                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`} alt="" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}
export default SalesDashboardPublish3;