import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';

function SelectedVideoImagePromotionCertificate() {

    // screen reload popop
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);
    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };
    // screen reload popup

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
            </div>

            <Modal
                className="pm_deletion_popup management_screen_popup selected_img_popup"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt="close"
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button>

                    <div className='custom_popup_body'>
                        <div className='popup_heading'>
                            <h2 className='mb-0 pb-0 w-100'>
                                전자 승급증 이미지 및 영상 업로드
                            </h2>
                            <p>이미지 기준 최대 3장, 동영상은 화질 및 길이에 따라서 2분 영상이 업로드 가능 합니다.
                            </p>
                        </div>


                        <div className='custom_popup_detail'>
                            <div className='upload_promotion_cirtificate'>
                                <div className='upload_promotion_cirtificate_row'>
                                    <div className='upload_promotion_cirtificate_row_inner'>
                                        <div className='upload_promotion_cirtificate_left'>
                                            <h4>이미지 프리뷰</h4>
                                            <div className='uploading_video_img_box'>
                                                <div className='uploading_video_img_box_inner'>
                                                    <div className='uploading_video_img_icon cross_icon'>
                                                        <img
                                                            alt=" "
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/uploading_img1.png`}
                                                        /> 
                                                    </div>  
                                                </div>
                                            </div>
                                        </div>
                                        <div className='upload_promotion_cirtificate_right'>
                                            <div className='upload_promotion_cirtificate_right_detail'>
                                                <div className='upload_instructions'>
                                                    <ul>
                                                        <li>
                                                            <span>- 지원 형식: JPG, PNG, (GIF 및 WEBP 미지원)</span>
                                                        </li>
                                                        <li>
                                                            <span>- 권장 비율: 4 : 3 (가로 400 x 새로 300 px)</span>
                                                        </li>
                                                        <li>
                                                            <span>- 파일용량: 3MB 이하</span>
                                                        </li>
                                                        <li>
                                                            <span>- 최대 업로드 수: 최대 3장</span>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className='uploading_img_group'>
                                                    <ul>
                                                        <li>
                                                            <div className='uploading_img_group_box'>
                                                                <div className='uploading_img_group_box_icon'>
                                                                    <img
                                                                        alt=""
                                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/uploading_img2.png`}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='uploading_img_group_box'>
                                                                <div className='uploading_img_group_box_icon'>
                                                                    <img
                                                                        alt=""
                                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/uploading_img3.png`}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className='uploading_img_group_box'>
                                                                <div className='uploading_img_group_box_icon'>
                                                                    <img
                                                                        alt=""
                                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/uploading_img1.png`}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='upload_promotion_cirtificate_row'>
                                    <div className='upload_promotion_cirtificate_row_inner'>
                                        <div className='upload_promotion_cirtificate_left'>
                                            <h4>동영상 프리뷰</h4>
                                            <div className='uploading_video_img_box'>
                                                <div className='uploading_video_img_box_inner'>
                                                    <div className='uploading_video_img_icon position-relative'>
                                                        <img
                                                            alt=""
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/uploading_img1.png`}
                                                        />
                                                        <span class="popup_time height_25 width_50 fs16 ">8:26</span>
                                                    </div>
                                                    {/* <h4>도영상 업로드</h4> */}
                                                </div>
                                            </div>
                                        </div>
                                        <div className='upload_promotion_cirtificate_right'>
                                            <div className='upload_promotion_cirtificate_right_detail d-block'>
                                                <div className='upload_instructions'>
                                                    <ul>
                                                        <li>
                                                            <span>- 지원 형식: AVI, MOV, MP4</span>
                                                        </li>
                                                        <li>
                                                            <span>- 권장 비율: 16:9 혹은 4:3</span>
                                                        </li>
                                                        <li>
                                                            <span>- 파일용량: 128MB 이하</span>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className='pt40'>
                                                    <button className='all_btn height_46 width_125'>동영상 교체</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className='custom_table_btn pt30'>
                            <button className='all_btn light_blue_btn width_64 height_46'>취소</button>
                            <button className='all_btn blue_btn width_64 height_46 ml10'>발급</button>
                        </div>

                    </div>
                </Modal.Body>
            </Modal>
        </div >
    )
}
export default SelectedVideoImagePromotionCertificate;