import HeaderPublish from "./common2/HeaderPublish";
import MainMenuPublish from "./common2/MainMenuPublish";

function SalesDashboardPublish() {
    return <>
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
                                    <div className="box_amt"><span>₩</span>0</div>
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
                                            <input type="date" className="form-control w-137px" />
                                            <span>-</span>
                                            <input type="date" className="form-control w-137px" />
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
                                <table className="table my_table norecords">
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
                                            <td colSpan={6}>
                                                <img className="m-auto" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_norecords.png`} alt="" />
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
export default SalesDashboardPublish;