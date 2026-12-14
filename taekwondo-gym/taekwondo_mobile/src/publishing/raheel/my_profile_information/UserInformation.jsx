import React, { useState } from 'react';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import PasswordChangeFlow1 from './passward/PasswordChangeFlow1';
import PasswordChangeFlow2 from './passward/PasswordChangeFlow2';
import PasswordChangeFlow3 from './passward/PasswordChangeFlow3';
import PasswordChangeFlow4 from './passward/PasswordChangeFlow4';
import NumberChangeFlow1 from './passward/NumberChangeFlow1';
import NumberChangeFlow2 from './passward/NumberChangeFlow2';

function UserInformation() {

    const [showPassword, setShowPassword] = useState(false);
    const togglePassword = () => setShowPassword(!showPassword);

    // showPasswordChangeFlow1
    const [showPasswordChangeFlow1, setShowPasswordChangeFlow1] = useState(false);

    const handleOpenPasswordChangeFlow1 = () => setShowPasswordChangeFlow1(true);
    const handleClosePasswordChangeFlow1 = () => setShowPasswordChangeFlow1(false);
    // showPasswordChangeFlow1

    // showPasswordChangeFlow2
    const [showPasswordChangeFlow2, setShowPasswordChangeFlow2] = useState(false);

    const handleOpenPasswordChangeFlow2 = () => setShowPasswordChangeFlow2(true);
    const handleClosePasswordChangeFlow2 = () => setShowPasswordChangeFlow2(false);
    // showPasswordChangeFlow2

    // showPasswordChangeFlow3
    const [showPasswordChangeFlow3, setShowPasswordChangeFlow3] = useState(false);

    const handleOpenPasswordChangeFlow3 = () => setShowPasswordChangeFlow3(true);
    const handleClosePasswordChangeFlow3 = () => setShowPasswordChangeFlow3(false);
    // showPasswordChangeFlow3

    // showPasswordChangeFlow4
    const [showPasswordChangeFlow4, setShowPasswordChangeFlow4] = useState(false);

    const handleOpenPasswordChangeFlow4 = () => setShowPasswordChangeFlow4(true);
    const handleClosePasswordChangeFlow4 = () => setShowPasswordChangeFlow4(false);
    // showPasswordChangeFlow4

    // showNumberChangeFlow1
    const [showNumberChangeFlow1, setShowNumberChangeFlow1] = useState(false);

    const handleNumberChangeFlow1 = () => setShowNumberChangeFlow1(true);
    const handleCloseNumberChangeFlow1 = () => setShowNumberChangeFlow1(false);
    // showNumberChangeFlow1

    // showNumberChangeFlow2
    const [showNumberChangeFlow2, setShowNumberChangeFlow2] = useState(false);

    const handleNumberChangeFlow2 = () => setShowNumberChangeFlow2(true);
    const handleCloseNumberChangeFlow2 = () => setShowNumberChangeFlow2(false);
    // showNumberChangeFlow2

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className='user_information_main'>
                        <div className="user_info_content_parent">
                            <div className='user_info_content'>
                                <div className="user_info_content_left">
                                    <div className="user_info_cl_content">
                                        <div className="user_info_img">
                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/user_profile_img.png`}
                                            />
                                            <div className="edit_icon">

                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_icon.svg`}
                                                />
                                            </div>
                                        </div>
                                        <div className="user_info_cl_content_text">
                                            <h2>홍길동</h2>
                                            <p>test@assembrix.co.kr</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="user_info_content_right">
                                    <div className="user_info_form">
                                        <div className="row">
                                            <div className="col-12 col-md-12">
                                                <div className="form_row">
                                                    <label className="form-label form_lable">내 이메일 (변경불가)</label>
                                                    <input type="text" className="form-control inputField bg_gray2"
                                                        placeholder="test@assembrix.co.kr" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row pt24">
                                            <div className="col-12 col-md-12">
                                                <div className="form_row_with_btn">
                                                    <div className="form_row">
                                                        <label className="form-label form_lable">비밀번호 입력</label>
                                                        <div className="password_input_wrapper">
                                                            <input
                                                                type={showPassword ? 'text' : 'password'}
                                                                className="form-control inputField inputField_passward"
                                                                placeholder="Password"
                                                            /> 
                                                            <img
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                                                alt="Toggle visibility"
                                                                className="eye_icon"
                                                                onClick={togglePassword}
                                                            />
                                                        </div>
                                                    </div>
                                                    <button className="all_btn light_blue_btn width_95 ">변경 하기</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row pt24">
                                            <div className="col-12 col-md-12">
                                                <div className="form_row_with_btn">
                                                    <div className="form_row">
                                                        <label className="form-label form_lable">전화번호</label>
                                                        <input
                                                            type="text"
                                                            className="form-control inputField"
                                                            placeholder="0103254165"
                                                        />
                                                    </div>
                                                    <button onClick={handleOpenPasswordChangeFlow1} className="all_btn light_blue_btn width_95 ">변경 하기</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='row pt24'>
                                            <div className='col-12 col-md-12'>
                                                <div className="row align-items-end">
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <div className='lable_dot d-flex align-items-center pb10'>
                                                                <label className="form-label form_lable pb-0">성</label>
                                                                <div className="lable_require_dot" />
                                                            </div>
                                                            <input
                                                                type="text"
                                                                placeholder="홍"
                                                                className="form-control inputField"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <div className='lable_dot d-flex align-items-center pb10'>
                                                                <label className="form-label form_lable pb-0">이름</label>
                                                                <div className="lable_require_dot" />
                                                            </div>
                                                            <input
                                                                type="text"
                                                                placeholder="길동"
                                                                className="form-control inputField"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='row pt24'>
                                            <div className='col-12 col-md-12'>
                                                <div className="row align-items-end">
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <div className='lable_dot d-flex align-items-center pb10'>
                                                                <label className="form-label form_lable pb-0">성별</label>
                                                                <div className="lable_require_dot" />
                                                            </div>
                                                            <select className="form-select formSelectField">
                                                                <option>남</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <div className='lable_dot d-flex align-items-center pb10'>
                                                                <label className="form-label form_lable pb-0">생년월일</label>
                                                                <div className="lable_require_dot" />
                                                            </div>
                                                            <div className="inputWithIcon">
                                                                <input
                                                                    type="text"
                                                                    placeholder="1970.01.23"
                                                                    className="form-control inputField"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='row pt24'>
                                            <div className='col-12 col-md-12'>
                                                <div className="row align-items-end">
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <label className="form-label form_lable">품계</label>
                                                            <select className="form-select formSelectField">
                                                                <option>2단</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="col-12 col-md-6">
                                                        <div className="form_row">
                                                            <label className="form-label form_lable">내 단 번호</label>
                                                            <div className="input_text_no">
                                                                <input
                                                                    type="text"
                                                                    placeholder="1970.01.23"
                                                                    className="form-control inputField"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <PasswordChangeFlow1
                        showPasswordChangeFlow1={showPasswordChangeFlow1}
                        onClosePasswordChangeFlow1={handleClosePasswordChangeFlow1}
                    />

                    <PasswordChangeFlow2 showPasswordChangeFlow2={showPasswordChangeFlow2}
                        onClosePasswordChangeFlow2={handleClosePasswordChangeFlow2}
                    />

                    <PasswordChangeFlow3 showPasswordChangeFlow3={showPasswordChangeFlow3}
                        onClosePasswordChangeFlow3={handleClosePasswordChangeFlow3}
                    />
                    <PasswordChangeFlow4 showPasswordChangeFlow4={showPasswordChangeFlow4}
                        onClosePasswordChangeFlow4={handleClosePasswordChangeFlow4}
                    />

                    <NumberChangeFlow1 showNumberChangeFlow1={showNumberChangeFlow1}
                        onCloseNumberChangeFlow1={handleCloseNumberChangeFlow1}
                    />

                    <NumberChangeFlow2 showNumberChangeFlow2={showNumberChangeFlow2}
                        onCloseNumberChangeFlow2={handleCloseNumberChangeFlow2}
                    />

                    <div className='d-flex gap-3'>
                        <button className='btn btn-primary' onClick={handleOpenPasswordChangeFlow2}>OpenPasswordChangeFlow2</button>
                        <button className='btn btn-primary' onClick={handleOpenPasswordChangeFlow3}>OpenPasswordChangeFlow3</button>
                        <button className='btn btn-primary' onClick={handleOpenPasswordChangeFlow4}>OpenPasswordChangeFlow4</button>
                        <button className='btn btn-primary' onClick={handleNumberChangeFlow1}>NumberChangeFlow1</button>
                        <button className='btn btn-primary' onClick={handleNumberChangeFlow2}>NumberChangeFlow2</button>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default UserInformation;