import '../../login.css';
import { useState } from 'react';
import BarChartVertical from './BarChartVertical'; 
import MobileHomeSlider from './partials/MobileHomeSlider';

function MobileHomePublish() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="mobile_wrapper width_360px">
                <div className="mobile_wrapper_inner"> 
                    <div className="mob_top_icon_main">
                        <div className='mob_top_icon'>
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo_mob_home.svg`} alt="" />
                        </div>
                       
                    </div>

                    <div className="mob_mid_content">
                        <div className="mob_home_top">
                            <img className="tk_icon_home" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/t_icon_1_1.png`} alt="" />
                            <div className="whitebox">
                                <h4>체인버스태권도,<br />
                                    <span>에이미</span> 님!</h4>
                            </div> 
                        </div> 
                        

                         <MobileHomeSlider /> 
                        <div className="attendance_gauge">
                            <div className='mob_box_heading'>
                                <div className='mob_box_heading_icon'>
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon1_mob_box_heading.png`} alt="" /> 
                                </div>
                                <h4>승급 심사 출석 게이지</h4> 
                            </div> 
                            <div className="whitebox attendance_gauge_progress_box">
                                <div className='attendance_gauge_progress_header'>
                                    <span>출석한 날</span>
                                    <span>남은 출석일</span>
                                </div>
                                 <div className='attendance_gauge_progress_bar'>
                                     <div class="progress">
                                         <div class="progress-bar w-50" role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>  

                                <div className='attendance_gauge_progress_footer'>
                                    <strong>10일</strong>
                                    <strong>30일</strong>
                                </div> 
                            </div>
                        </div>

                        <div className='check_attendance'>
                            <div className='mob_box_heading'>
                                <div className='mob_box_heading_icon'>
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon1_mob_box_heading.png`} alt="" /> 
                                </div>
                                <h4>출석체크하기</h4> 
                            </div>

                            <div className="whitebox qr_size_box_main">  
                                <div className='qr_size_box'>
                                    <h4>QR 크기 1 : 1 / 270 : 270</h4>
                                </div>
                                <div className='qr_code_valid_time'>
                                    <p>QR코드 유효시간 <span>02:00</span></p> 
                                </div>
                            </div>
                        </div> 

                        <div className='latest_notice'>
                            <div className='mob_box_heading'>
                                <div className='mob_box_heading_icon'>
                                    <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/notification_icon.png`} alt="" /> 
                                </div>
                                <h4>최신 공지</h4> 
                            </div>
                            <div className='latest_notice_content'>
                                <div className='latest_notice_content_left'>
                                    <h4>2025년 8월 여름 축제를 위한 학무 봄에게 안내드립니다. (9월 출제에 참가 분들은 무시해 주세요.)</h4>
                                    <p>공지 작성일 : 2025 / 05 / 22</p>
                                </div>
                                <div className='latest_notice_content_right'>
                                    <div className='latest_notice_img'>
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/latest_notice_img.png`} alt="" />  
                                    </div> 
                                </div>
                            </div>
                        </div>
                    </div> 
                    <div className='mob_btm_menu_main'>
                        <div className="mob_btm_menu">
                            <ul>
                                <li role="button">홈</li>
                                <li role="button" className="active">출석 현황</li>
                                <li role="button">결제</li>
                                <li role="button">승급증</li>
                                <li role="button">내정보</li>
                            </ul>  
                        </div>
                        <div className='mob_btm_menu_bar_main'>
                            <div className='mob_btm_menu_bar'></div>
                        </div> 
                    </div> 
                </div>
            </div>
        </>
    );
}

export default MobileHomePublish;