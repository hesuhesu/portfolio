import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import TotalTraineeChart from './TotalTraineeChart';
import PromotionExamPassRate3MonthChart from './PromotionExamPassRate3MonthChart';
import PassingExaminationChart from './PassingExaminationChart';
import MonthlyAttendanceStatusChart from './MonthlyAttendanceStatusChart';
import DashboardScreenTable from './DashboardScreenTable';
import CurrentStatusTraineesGrade from './CurrentStatusTraineesGrade';


function DashboardScreenPopup() {
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);

    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);

    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="dashboard_screen">
                        <div className="dashboard_screen_content">
                            <div className="row">
                                <div className="col-12 col-md-4 pe-0">
                                    <div className="dashboard_screen_box">
                                        <div className="dashboard_screen_heading pb30">
                                            <h2>전체 수련생 수</h2>
                                        </div>
                                        <TotalTraineeChart />
                                    </div>
                                </div>
                                <div className="col-12 col-md-4 pl20 pe-0">
                                    <div className="dashboard_screen_box">
                                        <div className="dashboard_screen_heading">
                                            <h2>다음 승급 예정일</h2>
                                        </div>
                                        <div className="promotion_date_info">
                                            <div className="promotion_date_box">
                                                <div className="promotion_date_box_icon">
                                                    <img src="/assets/icons/calendar_blue_icon.png" alt="" />
                                                </div>
                                                <h4>2025년 05월 20일 화요일</h4>
                                            </div>
                                        </div>
                                        <div className="dashboard_screen_days">
                                            <h3>D-100일</h3>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-center">
                                            <button className="all_btn light_blue_btn height_40 width_101 p10">승급일 설정</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 col-md-4 pl20">
                                    <div className="dashboard_screen_box">
                                        <div className="dashboard_screen_heading">
                                            <h2>승급 대상자 출석수</h2>
                                        </div>
                                        <div className="promotion_date_info">
                                            <div className="promotion_date_box">
                                                <div className="promotion_date_box_icon">
                                                    <img src="/assets/icons/profile_blue_icon.png" alt="" />
                                                </div>
                                                <h4>승급 대상자 최소 출석 기준</h4>
                                            </div>
                                        </div>
                                        <div className="dashboard_screen_days">
                                            <h3>25회</h3>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-center">
                                            <button className="all_btn light_blue_btn height_40 width_101 p10">출석수 설정</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="row pt20">
                                <div className="col-12 col-md-6 pe-0">
                                    <div className="dashboard_screen_box pb10">
                                        <div className="dashboard_screen_heading pb20 border_bottom">
                                            <h2>최근 3개월 승급 심사 합격률</h2>
                                        </div>
                                        <PromotionExamPassRate3MonthChart />
                                    </div>
                                </div>
                                <div className="col-12 col-md-6 pl20">
                                    <div className="dashboard_screen_box pb10">
                                        {/* <div className="dashboard_screen_heading pb20 border_bottom">
                                            <h2>최근 3개월 승급 심사 합격 현황 fff</h2>
                                        </div> */}
                                        <div className='chart_title_border'>
                                            <PassingExaminationChart /> 
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="row pt20">
                                <div className="col-12 col-md-12">
                                    <div className="dashboard_screen_box pb20">
                                        <div className="dashboard_screen_heading pb6 border_bottom d-flex justify-content-between align-items-center">
                                            <h2>월별 출석 현황</h2>
                                            <div className="form_row width_160 height_46">
                                                <select className="form-select formSelectField">
                                                    <option>2025년</option>
                                                    <option>2025년</option>
                                                </select>
                                            </div>
                                        </div>
                                        <MonthlyAttendanceStatusChart />
                                    </div>
                                </div>
                            </div>
                            <div className="row pt20">
                                <div className="col-12 col-md-12">
                                    <div className="dashboard_screen_box">
                                        <DashboardScreenTable />
                                    </div>
                                </div>
                            </div>

                            <div className="row pt20">
                                <div className="col-12 col-md-12">
                                    <div className="dashboard_screen_box pb10">
                                        <div className="dashboard_screen_heading pb20 border_bottom d-flex justify-content-between align-items-center">
                                            <h2>품계별 수련생 현황</h2>
                                        </div>
                                        <CurrentStatusTraineesGrade />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                className="pm_deletion_popup dashboard_screen_popup"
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
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                    </button>

                    <div className='custom_popup_body'>
                        <h2 className='mb-0'>
                            출석일수 설정
                        </h2>

                        <div className='custom_popup_detail_text'>
                            <p>승급 대상자 최소 출석일수를 설정 할 수 있습니다. <br />
                                등록된 출석일수를 출석한 수련생은 <br />
                                자동으로 승급 대상자에 포함 됩니다.</p>
                        </div>
                        <div className='custom_popup_info_with_btn'>
                            <p>승급심사 대상자 최소 출석기준 <button className='all_btn d-inline-flex'>20</button> 회</p>
                        </div>

                        <div className='custom_table_btn pt-0'>
                            <button className='all_btn blue_btn width_95'>저장 하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default DashboardScreenPopup;