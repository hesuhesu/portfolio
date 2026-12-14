import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";




function ViewPaymentHistoryPopup() {

    // screen reload popop
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);
    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);
    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };
    // screen reload popop

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish /> 
            </div>

            <Modal
                className="pm_deletion_popup view_payment_history_popup"
                show={showDashboardScreenPopup}
                onHide={handleCloseDashboardScreenPopup}
                backdrop={true}
                centered
            >
                <Modal.Body className='custom_popup list_screen_failed_popup'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={handleCloseDashboardScreenPopup}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button> 
                    <div className='custom_popup_body'>
                        <h2 className='mb-0'>
                            서비스 신청 내역
                        </h2>
                        <div className='table_list'>
                            <table className="table align-middle text-center">
                                <thead className='table-light table_head'>
                                    <tr className='thead_tr'>
                                        <th>번호</th>
                                        <th>결제일</th>
                                        <th>결제방법</th>
                                        <th>서비스 상품명</th> 
                                        <th>수련생 수</th> 
                                        <th>결제금액</th> 
                                    </tr>
                                </thead>
                                <tbody className='table_body'>
                                    <tr> 
                                        <td>10</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>9</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr>
                                    <tr> 
                                        <td>8</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>7</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>6</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>5</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>4</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>3</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>2</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                    <tr> 
                                        <td>1</td>
                                        <td>2025.06.01</td>
                                        <td>카드 자동 납부</td>
                                        <td>월 정액권</td> 
                                        <td>500명</td> 
                                        <td>₩5,500,000</td> 
                                    </tr> 
                                </tbody>
                            </table>   
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

        </div>
    )
}
export default ViewPaymentHistoryPopup;