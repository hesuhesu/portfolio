import HeaderPublish from "../../prior2/common2/HeaderPublish";
import MainMenuPublish from "../../prior2/common2/MainMenuPublish";
import CurrentStatusTraineesGrade from "./CurrentStatusTraineesGrade";
import DashboardScreenTable from "./DashboardScreenTable";
import MonthlyAttendanceStatusChart from "./MonthlyAttendanceStatusChart";
import PassingExaminationChart from "./PassingExaminationChart";
import PromotionExamPassRate3MonthChart from "./PromotionExamPassRate3MonthChart";
import TotalTraineeChart from "./TotalTraineeChart";




function DashboardScreen() {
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

                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calendar_blue_icon.png`}
                                                    />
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
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/profile_blue_icon.png`}
                                                    />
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
                                        <div className="chart_title_border">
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
                            {/* table row */}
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
        </div>
    )
}

export default DashboardScreen;