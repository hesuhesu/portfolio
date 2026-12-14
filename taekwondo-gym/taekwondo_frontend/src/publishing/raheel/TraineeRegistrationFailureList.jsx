import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MainMenuPublish from '../prior2/common2/MainMenuPublish';
import HeaderPublish from '../prior2/common2/HeaderPublish';
import TableHeader from './TableHeader';
import TableAction from './TableAction';
import TableList from './TableList';

function TraineeRegistrationFailureList() {
    const [showFailedTraineeRegistrationsPopup, setShowFailedTraineeRegistrationsPopup] = useState(false);

    useEffect(() => {
        // Show the popup as soon as the page loads
        setShowFailedTraineeRegistrationsPopup(true);
    }, []);

    const handleCloseFailedTraineeRegistrationsPopup = () => {
        setShowFailedTraineeRegistrationsPopup(false);
    };

    return ( 
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="trainee_list_main">
                        {/* <TableHeader /> */}
                        <TableHeader showSuccess={false} showError={false} />
                        <TableAction />
                        <TableList />
                    </div>
                </div>
            </div>  

            {/* Trainee Failer Registration Failure List */}
            <Modal
                className="failed_trainee_reistration_popup"
                show={showFailedTraineeRegistrationsPopup}
                onHide={handleCloseFailedTraineeRegistrationsPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseFailedTraineeRegistrationsPopup}
                    >
                        <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                    </button>

                    <div className='custom_popup_body'>
                        <h2 className='mb-0'>수련생 등록 실패 목록</h2>
                        <div className='custom_popup_detail_text'>
                            <p>
                                어떠 어떠한 이유로 아래 수련생은 등록이 안되었습니다. <br />
                                어떠 어떠한 이유로 아래 수련생은 등록이 안되었습니다. <br />
                                (문구 추후 변경 예정)
                            </p>
                        </div>

                        <div className='table_list custom_popup_table p-0'>
                            <table className="table align-middle text-center mb-0">
                                <thead className='table-light table_head'>
                                    <tr className='thead_tr'>
                                        <th>#</th>
                                        <th>수련생명</th>
                                        <th>등록 실패 사유</th>
                                    </tr>
                                </thead>
                                <tbody className='table_body'>
                                    <tr>
                                        <td>1</td>
                                        <td>Johnny Barbara</td>
                                        <td>error missing email</td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>이한나</td>
                                        <td>error duplicate email</td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>송지원</td>
                                        <td>error missing phone number</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className='custom_table_btn'>
                            <button className='all_btn blue_btn width_64'>확인</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Trainee Failer Registration Failure List */} 
        </div> 
    );
}

export default TraineeRegistrationFailureList;
