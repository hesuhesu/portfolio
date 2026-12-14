// import '../../../login.css';
import { useState } from 'react';   

function PromotionCertificateFirstAddmission() {  
    return (
        <>
            <div className="mobile_wrapper width_360px">
                <div className="mobile_wrapper_inner promotion_certificate_mob_home">  
                    <div className="mob_top_icon_main d-flex align-items-center">
                        <div className='mob_top_icon'>
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`} alt="" />
                        </div> 
                        <h4>승급증</h4>
                    </div>

                    <div className="mob_mid_content">
                        <div className='pc_mob_home_level'>
                            <h4>나의 태권 레벨 (Lv.)</h4>
                            <div className='pc_mob_home_level_box first_addmission_box'>
                                <p>첫 승급 심사에 도전해서 <br /><span>태권 레벨을 획득하세요!</span></p>
                            </div>
                        </div>

                        <div className='electronic_upgrade_certificate'>
                            <div className='electronic_upgrade_certificate_header'>
                                <div className='electronic_upgrade_certificate_heading'>
                                    {/* <div className='electronic_upgrade_certificate_heading_icon'>
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/prof_dp.png`} alt="" />
                                    </div> */}
                                    <h4>🥋 획득한 전자승급증</h4>
                                </div>
                                <p>전자승급증 이미지를 선택하면 상세 내용을 확인할 수 있어요</p>
                            </div>

                            <div className='electronic_upgrade_certificate_mob_cards'>
                                <div className='electronic_promotion_certificate'>
                                    <div className="pm_paid_certificate_list">
                                        <h4>유급 승급증</h4>
                                        <ul className="p-0">
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img"> 
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img9.svg`}
                                                        />
                                                        <span class="img_inner_text">9급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img8.svg`}
                                                        />
                                                        <span class="img_inner_text">8급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img7.svg`}
                                                        />
                                                        <span class="img_inner_text">7급</span>
                                                    </div>
                                                </div>
                                            </li> 
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img6.svg`}
                                                        />
                                                        <span class="img_inner_text">6급</span>
                                                    </div>
                                                </div>
                                            </li> 
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img5.svg`}
                                                        />
                                                        <span class="img_inner_text">5급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img4.svg`}
                                                        />
                                                        <span class="img_inner_text">4급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img3.svg`}
                                                        />
                                                        <span class="img_inner_text">3급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img2.svg`}
                                                        />
                                                        <span class="img_inner_text">2급</span>
                                                    </div>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="pm_pc_img_box">
                                                    <div className="pm_pc_img">
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/paid_pc_mob_img1.svg`}
                                                        />
                                                        <span class="img_inner_text">1급</span>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div> 
                                </div> 
                                <div className='certificate_of_promotion_title_cards_main'>
                                    <div className="pm_paid_certificate_list">
                                        <h4>유품 승급증</h4>
                                        <ul className="p-0">
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>1품 → 2품 <br />
                                                        (24~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">1품</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10 '>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li>
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>2품 → 3품 <br />
                                                        (24~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">2품</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li>
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>3품 → 4품 <br />
                                                        (36~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">3품</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li> 
                                        </ul>
                                    </div>
                                    <div className="pm_paid_certificate_list">
                                        <h4>유품 승급증</h4>
                                        <ul className="p-0">
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>1단 → 2단 <br />
                                                        (12~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">1단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10 '>전체 보기</button>
                                                    </div>
                                                </div> 
                                            </li>
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>2단 → 3단 <br />
                                                        (24~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">2단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li>
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>3단 → 4단 <br />
                                                        (36~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">3단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li> 
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>4단 → 5단<br />
                                                        (48~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">4단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li> 
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>5단 → 6단<br />
                                                        (60~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">5단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li> 
                                            <li>
                                                <div className='pm_pc_img_box_with_text'>
                                                    <div className='pm_pc_img_box_text'>
                                                        <p>6단 → 7단<br />
                                                        (72~1급)</p>
                                                    </div>
                                                    <div className="pm_pc_img_box">
                                                        <div className="pm_pc_img"> 
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/promotion_mob_dark_img1.svg`}
                                                            />
                                                            <span class="img_inner_text">6단</span>
                                                        </div>
                                                    </div>
                                                    <div className='pm_pc_img_box_btn'>
                                                        <button className='all_btn light_blue_10'>전체 보기 </button>
                                                    </div>
                                                </div> 
                                            </li>
                                        </ul>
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

export default PromotionCertificateFirstAddmission;