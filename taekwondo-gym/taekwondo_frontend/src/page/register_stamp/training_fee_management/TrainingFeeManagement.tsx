import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const TrainingFeeManagement = () => {
    // custome option box
    const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
    const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});

    const toggleDropdown = (id: string) => {
        setOpenDropdownId((prev) => (prev === id ? null : id));
    };

    const handleOptionClick = (id: string, value: string) => {
        setSelectedOptions((prev) => ({ ...prev, [id]: value }));
        setOpenDropdownId(null);
    };

    const [showPopup1, setShowPopup1] = useState(false);
    const handleOpen = () => setShowPopup1(true);
    const handleClose = () => setShowPopup1(false);
    return (
        <>
            {/* <Modal
        className="pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast"
        show={showPopup1}
        onHide={handleClose}
        backdrop={true}
        centered
      >
        <Modal.Body className="custom_popup list_screen_failed_popup">
          <button
            className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
            onClick={handleClose}
          >
            <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
          </button>

          <div className="custom_popup_body">
            <h2 className="mb-0">결제 대상에서 삭제</h2>
            <div className="custom_popup_detail">
              <p>
                결제 대상에서 삭제할 경우, 이번 달 수련생 관리에서 해당 수련생이 더 이상 보이지 않게
                됩니다. 
                <br /> <br />
                만약 앞으로도 결제 대상이 아닐 경우, 수련생 상태를 “휴관생”으로 바꾸거나 [수련생
                관리]에서 삭제해 주세요.
              </p>
            </div>
            <div className="custom_table_btn pt30">
              <button className="all_btn light_blue_btn width_64 height_46">취소</button>
              <button className="all_btn red_btn width_127 height_46 ml10">결제 대상 삭제</button>
            </div>
          </div>
        </Modal.Body>
      </Modal> */}

            <div className="body-box">
                <div className="blue_top_dashboard">
                    <div className="content_wrapper_middle x1141px">
                        <h1 className="blue_top_heading">매출 대시보드</h1>
                        <div className="salesdash_boxes_wrapper">
                            <div className="salesdash_box">
                                <h4>월별 매출 현황</h4>
                                <div className="nav_box">
                                    <button className="btn btn-default p-0">
                                        <img
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav1.png`}
                                            alt=""
                                        />
                                    </button>
                                    <div>2025년 4월 총 매출</div>
                                    <button className="btn btn-default p-0">
                                        <img
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_nav2.png`}
                                            alt=""
                                        />
                                    </button>
                                </div>
                                <div className="box_amt">
                                    <span>₩</span>0
                                </div>
                            </div>
                            <div className="salesdash_box">
                                <h4 className="mb-40px">이번달 납부 현황</h4>
                                <div className="salesdash_amt">
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon1.png`}
                                        alt=""
                                    />
                                    <div>
                                        <span>₩</span>0
                                    </div>
                                </div>
                            </div>
                            <div className="salesdash_box">
                                <select className="form-select h-38px mb-17px">
                                    <option>공통 항목별 납부 현황</option>
                                </select>
                                <div className="salesdash_amt">
                                    <img
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/salesdash_icon2.png`}
                                        alt=""
                                    />
                                    <div>
                                        <span>₩</span>0
                                    </div>
                                </div>
                            </div>
                            <div className="salesdash_box">
                                <div>
                                    <h4>
                                        결제 비용 설정{' '}
                                        <button className="btn btn-default p-0 float-end">
                                            <img
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_gear.png`}
                                                alt=""
                                            />
                                        </button>
                                    </h4>
                                    <p className="mt-15px">
                                        톱니바퀴 아이콘을 누르시고,
                                        <br />
                                        수련생이 결제해야 할 항목별 비용을 설정해 주세요.
                                        <br />
                                        수련생 앱에서 결제 시 항목별로 청구 됩니다.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="salesdash_filter_row">
                            <div className="salesdash_filter_filters">
                                <div className="frm_row">
                                    <label className="form-label">이름</label>
                                    <input placeholder="이름 입력" className="form-control w-178px" />
                                </div>
                                <div className="frm_row">
                                    <label className="form-label">납부일</label>
                                    <div className="filter_date_range">
                                        <div className="inputWithIcon">
                                            <input
                                                type="date"
                                                placeholder="연도-월-일"
                                                className="form-control inputField"
                                            />
                                        </div>
                                        <span>-</span>
                                        <div className="inputWithIcon">
                                            <input
                                                type="date"
                                                placeholder="연도-월-일"
                                                className="form-control inputField"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="frm_row">
                                    <label className="form-label">납부 방법</label>
                                    <select className="form-select w-116px">
                                        <option>방법 선택</option>
                                        <option>앱 결제</option>
                                        <option>직접 결제/기타</option>
                                    </select>
                                </div>
                                <div className="frm_row">
                                    <label className="form-label">상태</label>
                                    <select className="form-select w-116px">
                                        <option>상태 선택</option>
                                        <option>금액 확정 전</option>
                                        <option>납부 대기 중</option>
                                        <option>납부 완료</option>
                                        <option>납부일 지연</option>
                                        <option>환불</option>
                                    </select>
                                </div>
                            </div>
                            <div className="salesdash_filter_btns">
                                <button className="btn btn-light w-110px h-46px">검색 초기화</button>
                                <button className="btn btn-dark w-95px h-46px">검색 하기</button>
                            </div>
                        </div>

                        <div className="table_scroll mt-30px">
                            <div className="d-flex justify-content-end mb-10px">
                                <button className="all_btn blue_btn width_95" onClick={handleOpen}>
                                    선택 삭제
                                </button>
                                <button className="all_btn blue_btn width_127 ms-10px">선택 금액 확정</button>
                            </div>
                            <table className="table my_table my_table_color">
                                <colgroup>
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                    <col style={{ width: '12.5%' }} />
                                </colgroup>
                                <thead>
                                    <tr>
                                        <th>
                                            <label htmlFor="" className="tick_custom_checkbox mt-5px">
                                                <input type="checkbox" />
                                                <span className="tick_checkmark"></span>
                                            </label>
                                        </th>
                                        <th>이름</th>
                                        <th>결제일</th>
                                        <th>결제 정보</th>
                                        <th>결제 금액</th>
                                        <th>납부 방법</th>
                                        <th>납부 관리</th>
                                        <th>상태 / 납부 요청</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            <label htmlFor="" className="tick_custom_checkbox mt-5px">
                                                <input type="checkbox" />
                                                <span className="tick_checkmark"></span>
                                            </label>
                                        </td>
                                        <td>홍길동</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>-</td>
                                        <td>-</td>
                                        <td>
                                            <button className="all_btn blue_btn height_38 width_104 fs14 p10 m-auto">
                                                금액 확정
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>-</td>
                                        <td>길동홍</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>-</td>
                                        <td>
                                            <div className="customSelectWrapper height_38 width_104 m-auto">
                                                <div
                                                    className="selectedOption sel2"
                                                    onClick={() => toggleDropdown('dropdown1')}
                                                >
                                                    {selectedOptions['dropdown1'] || '미납'}
                                                    <div className="select_icon">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select_dark.png`}
                                                        />
                                                    </div>
                                                </div>

                                                {openDropdownId === 'dropdown1' && (
                                                    <div className="formSelectField_options">
                                                        <ul>
                                                            <li>
                                                                <div className="options_box op2">
                                                                    <div
                                                                        className="options_box_li"
                                                                        onClick={() => handleOptionClick('dropdown1', '직접 결제 ')}
                                                                    >
                                                                        직접 결제
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>납부대기</td>
                                    </tr>
                                    <tr>
                                        <td>-</td>
                                        <td>동홀길</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>앱 결제</td>
                                        <td>
                                            <div className="customSelectWrapper height_38 width_104 m-auto">
                                                <div
                                                    className="selectedOption sel2 color_blue"
                                                    onClick={() => toggleDropdown('dropdown2')}
                                                >
                                                    {selectedOptions['dropdown2'] || '납부 완료'}
                                                    <div className="select_icon">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select_blue.png`}
                                                        />
                                                    </div>
                                                </div>

                                                {openDropdownId === 'dropdown2' && (
                                                    <div className="formSelectField_options">
                                                        <ul>
                                                            <li>
                                                                <div className="options_box op2">
                                                                    <div
                                                                        className="options_box_li color_red"
                                                                        onClick={() => handleOptionClick('dropdown2', '환불 처리 ')}
                                                                    >
                                                                        환불 처리
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>-</td>
                                    </tr>
                                    <tr>
                                        <td>-</td>
                                        <td>Panama Jay Ru...</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>앱 결제</td>
                                        <td>
                                            <div className="customSelectWrapper height_38 width_104 m-auto">
                                                <div
                                                    className="selectedOption sel2 color_red"
                                                    onClick={() => toggleDropdown('dropdown3')}
                                                >
                                                    {selectedOptions['dropdown3'] || '환불 처리'}
                                                    <div className="select_icon">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select_red.png`}
                                                        />
                                                    </div>
                                                </div>

                                                {openDropdownId === 'dropdown3' && (
                                                    <div className="formSelectField_options">
                                                        <ul>
                                                            <li>
                                                                <div className="options_box op2">
                                                                    <div
                                                                        className="options_box_li color_blue"
                                                                        onClick={() => handleOptionClick('dropdown3', '납부 완료 ')}
                                                                    >
                                                                        납부 완료
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <button className="all_btn red_btn height_38 width_104 fs14 p10 m-auto">
                                                환불 확정
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <label htmlFor="" className="tick_custom_checkbox mt-5px">
                                                <input type="checkbox" />
                                                <span className="tick_checkmark"></span>
                                            </label>
                                        </td>
                                        <td>Grace Copper</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>앱 결제</td>
                                        <td>-</td>
                                        <td className="color_red">환불 완료</td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <label htmlFor="" className="tick_custom_checkbox mt-5px">
                                                <input type="checkbox" />
                                                <span className="tick_checkmark"></span>
                                            </label>
                                        </td>
                                        <td>中野光塩</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td className="color_red">납부일 지연</td>
                                        <td>
                                            <div className="customSelectWrapper height_38 width_104 m-auto">
                                                <div
                                                    className="selectedOption sel2"
                                                    onClick={() => toggleDropdown('dropdown4')}
                                                >
                                                    {selectedOptions['dropdown4'] || '미납'}
                                                    <div className="select_icon">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select_dark.png`}
                                                        />
                                                    </div>
                                                </div>

                                                {openDropdownId === 'dropdown4' && (
                                                    <div className="formSelectField_options">
                                                        <ul>
                                                            <li>
                                                                <div className="options_box op2">
                                                                    <div
                                                                        className="options_box_li"
                                                                        onClick={() => handleOptionClick('dropdown4', '직접 결제 ')}
                                                                    >
                                                                        직접 결제
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="tbl_btn_icons">
                                                <button className="btn btn-default p-0">
                                                    <img
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                        alt=""
                                                    />
                                                </button>
                                                <button className="btn btn-default p-0">
                                                    <img
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                        alt=""
                                                    />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <label htmlFor="" className="tick_custom_checkbox mt-5px">
                                                <input type="checkbox" checked />
                                                <span className="tick_checkmark"></span>
                                            </label>
                                        </td>
                                        <td>홍길동</td>
                                        <td>2025.06.30</td>
                                        <td>
                                            <a href="">보기 / 수정</a>
                                        </td>
                                        <td>₩500,000</td>
                                        <td>-</td>
                                        <td>-</td>
                                        <td>
                                            <button className="all_btn blue_btn height_38 width_104 fs14 p10 m-auto">
                                                금액 확정
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TrainingFeeManagement;