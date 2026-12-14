 
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
function OnlinePromotionReviewResults() { 
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="promotion_examination online_promotion_review_result ">
                        <div className="promotion_examination_header">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="promotion_examination_header_links">
                                    <ul>
                                        <li>
                                            <a href="#" className="width_95 active">기본 동작</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_64">품세</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_78">겨루기</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_64">격파</a>
                                        </li>
                                        <li>
                                            <a href="#" className="width_78">줄넘기</a>
                                        </li>

                                    </ul>
                                </div>
                                <div className="promotion_examination_header_btn">
                                    <button className="all_btn blue_btn height_46 width_92">심사 확정</button>
                                </div>
                            </div> 
                        </div> 
                        <div className="promotion_examination_body">
                            <div className="promotion_examination_body_inner">
                                <div className="promotion_examination_body_header">
                                    <p>심사 인원 수<strong>36</strong><span className='color_gray'>명</span></p>

                                    <div className="d-flex align-items-center">
                                        <button className="all_btn height_38 width_144 p10 fs14">심사 대상자 수정하기</button>
                                        <button className="all_btn height_38 width_108 p10 fs14 ml10">일괄 합격 처리</button>
                                    </div>
                                </div>
                                <div className="review_result_class_items">
                                    <p>품계 <span>1품</span> </p>
                                </div>  
                                <div className="promotion_examination_reviewer_list">
                                    <ul>
                                        <li>
                                            <div className="promotion_examination_reviewer_box">
                                                <div className='promotion_examination_reviewer_box_header'>
                                                    <div className="d-flex align-items-center">
                                                        <div className="p_exam_reviewer_box_header">
                                                            <div className="p_exam_reviewer_box_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <h4>홍길동</h4>
                                                        </div>  
                                                        <div className='list_view_birth_date_main'>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>생년월일</span>
                                                                    <strong>1980. 01. 23</strong>
                                                                </div>
                                                            </div>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>현재 품계</span>
                                                                    <strong>1품 12급</strong>
                                                                </div>
                                                            </div> 
                                                        </div> 
                                                    </div>  
                                                    <div className='d-flex align-items-center'>
                                                        <button className='all_btn width_93 height_38 fs14 p10 bg_gray3 border-0'>
                                                            점수
                                                            <span className='color_blue pl10'>16점</span>
                                                        </button>
                                                        <button className='all_btn blue_btn width_53 height_38 fs14 p10 ml10'>합격</button>
                                                    </div>
                                                </div>  
                                                <div className='ls_failed_popup_box_body'>
                                                    <ul>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>기본 동작</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>품세</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>겨루기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>격파</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>줄넘기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box">
                                                <div className='promotion_examination_reviewer_box_header'>
                                                    <div className="d-flex align-items-center">
                                                        <div className="p_exam_reviewer_box_header">
                                                            <div className="p_exam_reviewer_box_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <h4>홍길동</h4>
                                                        </div>  
                                                        <div className='list_view_birth_date_main'>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>생년월일</span>
                                                                    <strong>1980. 01. 23</strong>
                                                                </div>
                                                            </div>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>현재 품계</span>
                                                                    <strong>1품 12급</strong>
                                                                </div>
                                                            </div> 
                                                        </div> 
                                                    </div>  
                                                    <div className='d-flex align-items-center'>
                                                        <button className='all_btn width_93 height_38 fs14 p10 bg_gray3 border-0'>
                                                            점수
                                                            <span className='color_blue pl10'>16점</span>
                                                        </button>
                                                        <button className='all_btn red_btn width_65 height_38 fs14 p10 ml10'>불합격</button>
                                                    </div>
                                                </div>  
                                                <div className='ls_failed_popup_box_body'>
                                                    <ul>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>기본 동작</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>품세</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>겨루기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>격파</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>줄넘기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="promotion_examination_reviewer_box">
                                                <div className='promotion_examination_reviewer_box_header'>
                                                    <div className="d-flex align-items-center">
                                                        <div className="p_exam_reviewer_box_header">
                                                            <div className="p_exam_reviewer_box_img">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/filter_candidates_img.png`}
                                                                />
                                                            </div>
                                                            <h4>홍길동</h4>
                                                        </div>  
                                                        <div className='list_view_birth_date_main'>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>생년월일</span>
                                                                    <strong>1980. 01. 23</strong>
                                                                </div>
                                                            </div>
                                                            <div className='list_view_birth_date_li'>
                                                                <div className="list_view_birth_date">
                                                                    <span>현재 품계</span>
                                                                    <strong>1품 12급</strong>
                                                                </div>
                                                            </div> 
                                                        </div> 
                                                    </div>  
                                                    <div className='d-flex align-items-center'>
                                                        <button className='all_btn width_93 height_38 fs14 p10 bg_gray3 border-0'>
                                                            점수
                                                            <span className='color_blue pl10'>16점</span>
                                                        </button>
                                                        <button className='all_btn red_btn width_65 height_38 fs14 p10 ml10'>불합격</button>
                                                    </div>
                                                </div>  
                                                <div className='ls_failed_popup_box_body'>
                                                    <ul>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>기본 동작</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>품세</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>겨루기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>격파</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='ls_failed_popup_box_body_detail'>
                                                                <h4>줄넘기</h4>
                                                                <div className='alphabet_digits_box_main'>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box active'>
                                                                            <span>A</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>B</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>C</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>D</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className='alphabet_digits_box_li'>
                                                                        <div className='alphabet_digits_box'>
                                                                            <span>E</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>  
                                                    </ul>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
            </div> 
        </div>
    )
}
export default OnlinePromotionReviewResults;