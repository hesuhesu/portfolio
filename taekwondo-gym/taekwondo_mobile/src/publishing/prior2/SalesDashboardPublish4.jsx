import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";
import { useState } from "react";
import Modal from 'react-bootstrap/Modal';

function SalesDashboardPublish4() {
    const [show, setShow] = useState(true);
    const handleClose = () => setShow(false);
    // const handleShow = () => setShow(true);
    return <>
        <Modal className="my_modal md" show={show} onHide={handleClose} centered>
            <Modal.Body>
                <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                <h3>수련생 결제 정보</h3>

                <div className="row gx-30px">
                    <div className="col-6">
                        <div className="frm_row">
                            <label className="form-label">수련생명</label>
                            <input placeholder="" className="form-control" value="Robert Smith Pambula" />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="frm_row">
                            <label className="form-label">생년월일</label>
                            <div className="input-group">
                                <span className="input-group-text date m-0" role="button">
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                                </span>
                                <input type="text" className="form-control ps-0 border-start-0" value={"1980.12.31"} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-25px gx-30px">
                    <div className="col-6">
                        <div className="frm_row">
                            <label className="form-label">전화번호</label>
                            <input placeholder="" className="form-control" value="01012344567" />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="frm_row">
                            <label className="form-label">결제일</label>
                            <div className="input-group">
                                <input type="text" className="form-control border-end-0" />
                                <span className="input-group-text bg_fff fw-700" role="button">일</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-25px gx-30px">
                    <div className="col-12">
                        <div className="frm_row">
                            <label className="form-label">메모</label>
                            <input placeholder="내용을 입력해주세요 (최대 60자)" className="form-control" />
                        </div>
                    </div>
                </div>

                <div className="table_scroll mb-20px mt-25px">
                    <table className="table my_table">
                        <colgroup>
                            <col style={{ width: "33.33%" }} />
                            <col style={{ width: "33.33%" }} />
                            <col />
                        </colgroup>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>항목명</th>
                                <th>항목별 결제금액</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>수련비</td>
                                <td>₩500,000</td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>식비</td>
                                <td>₩500,000</td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>시험비</td>
                                <td>₩500,000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="box_total">
                    <label className="form-label">총 납부 금액</label>
                    <div><span>₩</span>100,000,000</div>
                </div>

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
export default SalesDashboardPublish4;