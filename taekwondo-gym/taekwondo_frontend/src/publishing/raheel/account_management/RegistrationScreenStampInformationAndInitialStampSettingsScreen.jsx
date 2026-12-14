
import React, { useState } from 'react';   
import MainMenuPublish from '../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../prior2/common2/HeaderPublish';


function RegistrationScreenStampInformationAndInitialStampSettingsScreen() {
 
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="initial_stamp account_management_main">
                        <h2 className='pb-0'>계정 목록</h2> 
                        <div className="is_search_sec pt-0"> 
                            <div className="is_search_sec_inner">
                                <div className="is_ss_icon_content">
                                    <div className="is_ss_icon">
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                                        />
                                    </div>
                                    <h4 className='mb-0'>등록되어 있는 관리자/사범이 없습니다.</h4>

                                    <button className='all_btn blue_btn width_171 m-auto'>관리자/사범 등록하기</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>  
            </div>
        </div>
    )
}

export default RegistrationScreenStampInformationAndInitialStampSettingsScreen;