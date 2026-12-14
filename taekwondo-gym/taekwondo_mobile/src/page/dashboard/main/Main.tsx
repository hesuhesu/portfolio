import { useEffect, useState } from "react";
import CurrentStatusTraineesGrade from "./features/CurrentStatusTraineesGrade";
import DashboardScreenTable from "./features/DashboardScreenTable";
import MonthlyAttendanceStatusChart from "./features/MonthlyAttendanceStatusChart";
import PassingExaminationChart from "./features/PassingExaminationChart";
import PromotionExamPassRate3MonthChart from "./features/PromotionExamPassRate3MonthChart";
import TotalTraineeChart from "./features/TotalTraineeChart";
import { defaultPostV1DshbInfoApiForm, PostV1DshbInfoApiForm } from "../../../interface/dashboard";
import { gymInfo, jwtInfo } from "../../../common/state";
import { useAtomValue } from "jotai";
import { usePostV1DshbInfo } from "../../../hooks/dashboard/usePostV1DshbIfno";
import { useModal } from "../../../common/hooks/useModal";
import SetDayModal from "./mod/SetDayModal";
import dayjs from "dayjs";

const Main = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const { handleModal } = useModal();
    const [searchParams, setSearchParams] = useState<PostV1DshbInfoApiForm>(defaultPostV1DshbInfoApiForm);
    const { data: postV1DshbInfo } = usePostV1DshbInfo(searchParams);

    useEffect(() => {
        if (!jwt || !gym) return;
        setSearchParams({ ...searchParams, g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null })
    }, [jwt, gym])

    const handleGoToScheduleManagement = () => {
        const newUrl = `${import.meta.env.VITE_URL_PATH}/advancement_management/advancement/schedule/management`;
        window.open(newUrl, '_blank');
    }

    const handleSetDay = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'pm_deletion_popup dashboard_screen_popup',
            contents: <SetDayModal GYM_MIN_ATT_DAYS={postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS} />,
            type: '',
        })
    }

    return <>
        <div className="body-box">
            <div className="dashboard_screen">
                <div className="dashboard_screen_content">
                    <div className="row">
                        <div className="col-12 col-md-4 pe-0">
                            <div className="dashboard_screen_box">
                                <div className="dashboard_screen_heading pb30">
                                    <h2>전체 수련생 수</h2>
                                </div>
                                <TotalTraineeChart STUDENT_ACTIVITY_ON_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_ON_COUNT} STUDENT_ACTIVITY_OFF_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_OFF_COUNT} />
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
                                        <h4>{dayjs(postV1DshbInfo?.info?.PROM_SCH_YMD).format('YYYY년 MM월 DD일 dddd')}</h4>
                                    </div>
                                </div>
                                <div className="dashboard_screen_days">
                                    <h3>
                                        {
                                            postV1DshbInfo?.info?.D_DAY === 'D-0'
                                                ? 'D-DAY'
                                                : postV1DshbInfo?.info?.D_DAY
                                                    ? postV1DshbInfo.info.D_DAY + '일'
                                                    : '-'
                                        }
                                    </h3>
                                </div>
                                <div className="d-flex align-items-center justify-content-center">
                                    <button className="all_btn light_blue_btn height_40 width_101 p10" onClick={handleGoToScheduleManagement}>승급일 설정</button>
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
                                    <h3>{postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS}회</h3>
                                </div>
                                <div className="d-flex align-items-center justify-content-center">
                                    <button className="all_btn light_blue_btn height_40 width_101 p10" onClick={handleSetDay}>출석수 설정</button>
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
                                <PromotionExamPassRate3MonthChart a={postV1DshbInfo?.a} />
                            </div>
                        </div>
                        <div className="col-12 col-md-6 pl20">
                            <div className="dashboard_screen_box pb10">
                                {/* <div className="dashboard_screen_heading pb20 border_bottom">
                                                            <h2>최근 3개월 승급 심사 합격 현황 fff</h2>
                                                        </div> */}
                                <div className="chart_title_border">
                                    <PassingExaminationChart a={postV1DshbInfo?.a} />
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
                                        <select
                                            className="form-select formSelectField"
                                            onChange={(e) =>
                                                setSearchParams({ ...searchParams, target_year: e.target.value })
                                            }
                                        >
                                            {Array.from({ length: 11 }, (_, i) => {
                                                const year = dayjs().year() - i;
                                                return (
                                                    <option key={year} value={year}>
                                                        {year}년
                                                    </option>
                                                );
                                            })}
                                        </select>
                                    </div>
                                </div>
                                <MonthlyAttendanceStatusChart b={postV1DshbInfo?.b} />
                            </div>
                        </div>
                    </div>
                    {/* table row */}
                    <div className="row pt20">
                        <div className="col-12 col-md-12">
                            <div className="dashboard_screen_box">
                                <DashboardScreenTable c={postV1DshbInfo?.c} />
                            </div>
                        </div>
                    </div>
                    <div className="row pt20">
                        <div className="col-12 col-md-12">
                            <div className="dashboard_screen_box pb10">
                                <div className="dashboard_screen_heading pb20 border_bottom d-flex justify-content-between align-items-center">
                                    <h2>품계별 수련생 현황</h2>
                                </div>
                                <CurrentStatusTraineesGrade d={postV1DshbInfo?.d} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}
export default Main;