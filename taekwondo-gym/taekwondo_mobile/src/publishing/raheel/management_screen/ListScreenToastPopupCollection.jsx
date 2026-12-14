import React, { useState } from 'react';
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';
function ListScreenToastPopupCollection() {

    // Show the success toast message
    const [showSuccess, setShowSuccess] = useState(false);
    const handleSubmit = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
        }, 9000);
    };
    // Show the success toast message 

    const [showDownload, setShowDownload] = useState(false);
    const handleDownload = () => {
        setShowDownload(true);
        setTimeout(() => {
            setShowDownload(false);
        }, 7000);
    };

    const [showCopied, setShowCopied] = useState(false);
    const handleCopied = () => {
        setShowCopied(true);
        setTimeout(() => {
            setShowCopied(false);
        }, 7000);
    };



    // custome option box 
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const [selectedOptions, setSelectedOptions] = useState({});

    const toggleDropdown = (id) => {
        setOpenDropdownId(prev => (prev === id ? null : id));
    };

    const handleOptionClick = (id, value) => {
        setSelectedOptions(prev => ({ ...prev, [id]: value }));
        setOpenDropdownId(null);
    };


    // show box on click a tag
    const [activeBox, setActiveBox] = useState(null);

    const toggleBox = (boxId) => {
        setActiveBox((prev) => (prev === boxId ? null : boxId));
    };


    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="list_screen">
                        <h2 className="filter_heading">심사 결과 조회</h2>
                        <div className="initial_stamp_header">
                            <div className='list_screen_filter'>
                                <div className='list_screen_filter_li'>
                                    <div className='filter_screen_inner'>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>품계</label>
                                            <div className='d-flex gap8'>
                                                <div className="inputWithIcon initial_header_icon w-166px">
                                                    <input
                                                        type="text"
                                                        placeholder="품 / 단 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                                <div className="inputWithIcon initial_header_icon width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="급 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>심사 일자</label>
                                            <div className='d-flex'>
                                                <div className="inputWithIcon pr26 dash_between_inputs width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="날짜 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                                <div className="inputWithIcon width_156">
                                                    <input
                                                        type="text"
                                                        placeholder="날짜 선택"
                                                        className="inputField form-control"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div class="form_row">
                                            <label class="form-label form_lable">합격 여부</label>
                                            <select class="form-select formSelectField width_124">
                                                <option>전체</option>
                                                <option>전체</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className='list_screen_filter_li'>
                                    <div className='filter_screen_inner align-items-end'>
                                        <div className="form_row">
                                            <label className='form-label form_lable'>이름</label>
                                            <input
                                                type="text"
                                                placeholder="대상자 이름 입력"
                                                className="inputField form-control width_228"
                                            />
                                        </div>
                                        <div className="form_row d-flex">
                                            <button className='all_btn'>검색 초기화</button>
                                            <button className='all_btn dark_blue_btn width_95 ml9'>검색 하기</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='list_screen_table'>
                            <div className='d-flex justify-content-end'>
                                <button onClick={handleSubmit} className='all_btn blue_btn width_168'>승급증 일괄 발급하기</button>
                            </div>
                            <div className='table_list'>
                                <table className="table align-middle text-center">
                                    <thead className='table-light table_head'>
                                        <tr className='thead_tr'>
                                            <th className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </th>
                                            <th>합격 여부</th>
                                            <th>이름</th>
                                            <th>품계</th>
                                            <th>심사일</th>
                                            <th>승급증 발급일</th>
                                            <th>승급증 발급현황</th>
                                            <th>공유하기</th>
                                        </tr>
                                    </thead>
                                    <tbody className='table_body'>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox '>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button onClick={handleDownload} className="all_btn blue_btn bg_blue4 width_80 height_38 m-auto p10 fs14">합격</button>
                                            </td>
                                            <td>
                                                <a href="javascript:void(0)" className='table_row_link'>홍길동</a>
                                            </td>
                                            <td>1단</td>
                                            <td>2025.04.04</td>
                                            <td>2025.04.04</td>
                                            <td className="position-relative">
                                                {/* <button onClick={handleCopied} className='all_btn height_38 width_92 fs14 p10 m-auto'>승급증 보기</button> */}
  
                                                <button onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleBox(1);
                                                }} className='all_btn height_38 width_92 fs14 p10 m-auto'>승급증 보기</button> 

                                                {activeBox === 1 && (
                                                    <div className="view_cirtificate">
                                                        <div className="view_cirtificate_inner">
                                                            <ul>
                                                                <li>
                                                                    <div className="view_cirtificate_box">
                                                                        <div className="view_cirtificate_img">
                                                                            <img
                                                                                alt=""
                                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/view_upgrade_icon.png`}
                                                                            />
                                                                        </div>
                                                                        <h4>승급증 보기</h4>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <div className="view_cirtificate_box">
                                                                        <div className="view_cirtificate_img">
                                                                            <img
                                                                                alt=""
                                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/pdf_download_icon.png`}
                                                                            />
                                                                        </div>
                                                                        <h4>증명서 보기</h4>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                            <td>
                                                <div className='flex align-items-center justify-content-center'>
                                                    <button className='list_circle_img me-2'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                        />
                                                    </button>
                                                    <button className='list_circle_img'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                        />
                                                    </button>
                                                </div>

                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button className="all_btn blue_btn bg_blue4 width_80 height_38 m-auto p10 fs14">합격</button>
                                            </td>
                                            <td>윤지영 </td>
                                            <td>2단 28급</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                            <td>
                                                <button className='all_btn light_blue_btn height_38 width_77 fs14 p10 m-auto'>발급하기</button>
                                            </td>
                                            <td>
                                                <div className='flex align-items-center justify-content-center'>
                                                    <button className='list_circle_img me-2'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                        />
                                                    </button>
                                                    <button className='list_circle_img'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <div className="customSelectWrapper height_38 width_80 m-auto">
                                                    <div className="selectedOption" onClick={() => toggleDropdown('dropdown1')}>
                                                        {selectedOptions['dropdown1'] || '불합격'}
                                                        <div className="select_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select.png`}
                                                            />

                                                        </div>
                                                    </div>

                                                    {openDropdownId === 'dropdown1' && (
                                                        <div className="formSelectField_options">
                                                            <ul>
                                                                <li>
                                                                    <div className="options_box">
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown1', '불합격 확정')}
                                                                        >
                                                                            불합격 확정
                                                                        </div>
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown1', '결과 수정하기')}
                                                                        >
                                                                            결과 수정하기
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <div className="options_box">
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown1', '불합격 확정')}
                                                                        >
                                                                            불합격 확정
                                                                        </div>
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown1', '결과 수정하기')}
                                                                        >
                                                                            결과 수정하기
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td>산드라 김 </td>
                                            <td>3단</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                             <td className="color_red">
                                                발급 불가
                                            </td>
                                            <td>
                                                -
                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox '>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button className="all_btn red_btn width_80 height_38 m-auto fs14 ">불합격</button>
                                            </td>
                                            <td>이한나</td>
                                            <td>1단</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                             <td className="color_red">
                                                발급 불가
                                            </td>
                                            <td>
                                                -
                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox ">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button className="all_btn blue_btn bg_blue4 width_80 height_38 m-auto p10 fs14">합격</button>
                                            </td>
                                            <td>최문양
                                            </td>
                                            <td>1단</td>
                                            <td>2025.04.04</td>
                                            <td>2025.04.04</td>
                                            <td className="position-relative">
                                                <button onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleBox(2);
                                                }} className='all_btn height_38 width_92 fs14 p10 m-auto'>승급증 보기</button> 

                                                {activeBox === 2 && (
                                                    <div className="view_cirtificate">
                                                        <div className="view_cirtificate_inner">
                                                            <ul>
                                                                <li>
                                                                    <div className="view_cirtificate_box">
                                                                        <div className="view_cirtificate_img">
                                                                            <img
                                                                                alt=""
                                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/view_upgrade_icon.png`}
                                                                            />
                                                                        </div>
                                                                        <h4>승급증 보기</h4>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <div className="view_cirtificate_box">
                                                                        <div className="view_cirtificate_img">
                                                                            <img
                                                                                alt=""
                                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/pdf_download_icon.png`}
                                                                            />
                                                                        </div>
                                                                        <h4>증명서 보기</h4>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                )}
                                            </td> 
                                            <td>
                                                <div className='flex align-items-center justify-content-center'>
                                                    <button className='list_circle_img me-2'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                        />
                                                    </button>
                                                    <button className='list_circle_img'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                        />
                                                    </button>
                                                </div>

                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button className="all_btn blue_btn bg_blue4 width_80 height_38 m-auto p10">합격</button>
                                            </td>
                                            <td>Hana david park
                                            </td>
                                            <td>2단</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                            <td>
                                                <button className='all_btn light_blue_btn height_38 width_92 fs14 p10 m-auto'>발급하기</button>
                                            </td>
                                            <td>
                                                <div className='flex align-items-center justify-content-center'>
                                                    <button className='list_circle_img me-2'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                        />
                                                    </button>
                                                    <button className='list_circle_img'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                        />
                                                    </button>
                                                </div>

                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox ">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <div className="customSelectWrapper height_38 width_80 m-auto">
                                                    <div className="selectedOption" onClick={() => toggleDropdown('dropdown2')}>
                                                        {selectedOptions['dropdown2'] || '불합격'}
                                                        <div className="select_icon">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select.png`}
                                                            />

                                                        </div>
                                                    </div>

                                                    {openDropdownId === 'dropdown2' && (
                                                        <div className="formSelectField_options">
                                                            <ul>
                                                                <li>
                                                                    <div className="options_box">
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown2', '불합격 확정')}
                                                                        >
                                                                            불합격 확정
                                                                        </div>
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown2', '결과 수정하기')}
                                                                        >
                                                                            결과 수정하기
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <div className="options_box">
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown2', '불합격 확정')}
                                                                        >
                                                                            불합격 확정
                                                                        </div>
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => handleOptionClick('dropdown2', '결과 수정하기')}
                                                                        >
                                                                            결과 수정하기
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td>이장군</td>
                                            <td>3단</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                             <td className="color_red">
                                                발급 불가
                                            </td>
                                            <td>
                                                -
                                            </td>
                                        </tr>
                                        <tr className='tbody_tr'>
                                            <td className='table_row_checkbox'>
                                                <label class="tick_custom_checkbox">
                                                    <input type="checkbox" />
                                                    <span class="tick_checkmark"> </span>
                                                </label>
                                            </td>
                                            <td>
                                                <button className="all_btn red_btn width_80 height_38 m-auto fs14">불합격</button>
                                            </td>
                                            <td>Hana david park</td>
                                            <td>1단</td>
                                            <td>2025.04.04</td>
                                            <td>-</td>
                                             <td className="color_red">
                                                발급 불가
                                            </td>
                                            <td>
                                                -
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                </div>
            </div>



            {showSuccess && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center'>
                    <div className='show_info_text'>

                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        승급증 수련생의 등록 기기 [카카오톡]으로 발송되었습니다.
                    </h4>
                </div>
            )};

            {showDownload && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center top90'>
                    <div className='show_info_text'>

                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        승급증이 PDF로 다운로드 되었습니다. 내컴퓨터 → 다운로드 폴더 에서  <br />
                        확인해 주세요.
                    </h4>
                </div>
            )};

            {showCopied && (
                <div className='successfull_btn show_info_text_main show_success_toast_msg flex align-items-center top170'>
                    <div className='show_info_text'>

                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                        />
                    </div>
                    <h4 className='color_white fs16 fw-400 line_height pl20 mb-0'>
                        승급증 링크가 클립보드에 복사되었습니다.
                    </h4>
                </div>
            )};
        </div >
    )
}
export default ListScreenToastPopupCollection;