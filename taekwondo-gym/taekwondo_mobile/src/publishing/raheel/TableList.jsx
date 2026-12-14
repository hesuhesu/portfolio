import React, { useState } from 'react';
import ConfirmationAlert from './ConfirmationAlert';
import ViewDetailsPopup from './ViewDetailsPopup';
import InviteConfirmationAlert from './InviteConfirmationAlert';

function TableList() {

    // ConfirmationAlert start
    const [showModal, setShowModal] = useState(false);
    const handleShow = () => setShowModal(true);
    const handleClose = () => setShowModal(false);
    // ConfirmationAlert end

    // showDetailsPopup
    const [showDetailsPopup, setShowDetailsPopup] = useState(false);
    const handleOpenDetailsPopup = () => setShowDetailsPopup(true);
    const handleCloseDetailsPopup = () => setShowDetailsPopup(false);
    // showDetailsPopup



    // show innvite confirmation popup
    const [showInviteConfirm, setShowInviteConfirm] = useState(false);
    const handleOpenInviteConfirm = () => setShowInviteConfirm(true);
    const handleCloseInviteConfirm = () => setShowInviteConfirm(false);

    // show innvite confirmation popup  


    return (
        <div className='table_list'>
            <table className="table align-middle text-center">
                <thead className='table-light table_head'>
                    <tr className='thead_tr'>
                        <th>사진</th>
                        <th>이름</th>
                        <th>품계</th>
                        <th>입관일</th>
                        <th>상태</th>
                        <th>출석 QR</th>
                        <th>출석 관리</th>
                        <th>앱 초대하기</th>
                        <th>상세보기</th>
                    </tr>
                </thead>
                <tbody className='table_body'>
                    <tr>
                        <td>
                            <img width="40" height="40" className="rounded-circle mx-auto d-block"
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                            />
                        </td>
                        <td>Hana david park</td>
                        <td>1단 24급</td>
                        <td>2000.01.23</td>
                        <td className='color_blue'>수련생</td>
                        <td>
                            <button onClick={handleShow}>
                                <img alt="#" width="24" height="24" className="mx-auto d-block"
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                                />
                            </button>
                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button onClick={handleOpenDetailsPopup} className='list_circle_img calender_img'>

                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img me-2'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                    />
                                </button>
                                <button onClick={handleOpenInviteConfirm} className='list_circle_img'>

                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <button className="btn_xm">상세 보기</button>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <img alt="#" width="40" height="40" className="rounded-circle mx-auto d-block"
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img2.png`}
                            />
                        </td>
                        <td>Hana david park</td>
                        <td>1단 24급</td>
                        <td>2000.01.23</td>
                        <td>수련생</td>
                        <td>
                            <button onClick={handleShow}>
                                <img alt="#" width="24" height="24" className="mx-auto d-block"
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                                />
                            </button>
                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button onClick={handleOpenDetailsPopup} className='list_circle_img calender_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img me-2'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                    />
                                </button>
                                <button onClick={handleOpenInviteConfirm} className='list_circle_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <button className="btn_xm">상세 보기</button>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <img width="40" height="40" className="rounded-circle mx-auto d-block"
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                            />
                        </td>
                        <td>Hana david park</td>
                        <td>1단 24급</td>
                        <td>2000.01.23</td>
                        <td className='color_red'>수련생</td>
                        <td>
                            <button onClick={handleShow}>

                                <img alt="#" width="26" height="26" className="mx-auto d-block"
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                                />
                            </button>
                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button onClick={handleOpenDetailsPopup} className='list_circle_img calender_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img me-2'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                    />
                                </button>
                                <button onClick={handleOpenInviteConfirm} className='list_circle_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <button className="btn_xm">상세 보기</button>
                        </td>
                    </tr>
                    {/* forth row */}
                    <tr>
                        <td>
                            <img width="40" height="40" className="rounded-circle mx-auto d-block"
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                            />
                        </td>
                        <td>Hana david park</td>
                        <td>-</td>
                        <td>-</td>
                        <td>휴관생</td>
                        <td>-</td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button onClick={handleOpenDetailsPopup} className='list_circle_img calender_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img me-2'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                    />
                                </button>
                                <button onClick={handleOpenInviteConfirm} className='list_circle_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <button className="btn_xm">상세 보기</button>
                        </td>
                    </tr>
                    {/* fifth row */}
                    <tr>
                        <td>
                            <img width="40" height="40" className="rounded-circle mx-auto d-block"
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                            />
                        </td>
                        <td>Hana david park</td>
                        <td>-</td>
                        <td>-</td>
                        <td className='color_gray50'>이관생</td>
                        <td>-</td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img calender_img'>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <div className='flex align-items-center justify-content-center'>
                                <button className='list_circle_img me-2'> 
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/blur_sms_icon.png`}
                                    />
                                </button>
                                <button className='list_circle_img'> 
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/blur_phone_sms_icon.png`}
                                    />
                                </button>
                            </div>

                        </td>
                        <td>
                            <button>-</button>
                        </td>
                    </tr>

                </tbody>
            </table>

            <ConfirmationAlert show={showModal} onClose={handleClose} />

            <ViewDetailsPopup
                showDetailsPopup={showDetailsPopup}
                onCloseDetailsPopup={handleCloseDetailsPopup}
            />

            <InviteConfirmationAlert
                show={showInviteConfirm}
                onClose={handleCloseInviteConfirm}
            />



        </div>
    )
}

export default TableList;