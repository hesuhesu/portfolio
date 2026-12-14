import '../../login.css';
import { useState } from 'react';
import BarChartVertical from './BarChartVertical';

function AttendancePublish() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="mobile_wrapper">
                <div className="w-100">
                    <div className="mob_top_nav">
                        <div className="nav_holder"><button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_top_nav_left.png`} alt="" /></button></div>
                        <div className="title_top_nav">출석 현황</div>
                        <div className="nav_holder"></div>
                    </div>

                    <div className="mob_mid_content">
                        <div className="admission_heading">
                            도장명 태권도장에<br />
                            <span>yyyy년 mm월 dd일</span>에 입관했어요
                        </div>

                        <div className="box_total_attend">
                            <div>현재 누적 출석일</div>
                            <div>100<span>일</span></div>
                        </div>

                        <div className="m_chart_section">
                            <div className="m_chart_top">
                                <div>월별 출석일</div>
                                <select className="form-select w-120px h-46px">
                                    <option>년도</option>
                                </select>
                            </div>

                            <div className="m_chart_outer">
                                <div>
                                    <BarChartVertical />
                                </div>
                            </div>

                        </div>

                        <div className="m_nextpromo_section">
                            <h3>
                                다음 승급일까지<br />
                                <span>37일</span>만 더 출석하면 돼요
                            </h3>

                            <div className="box_outline">
                                <div>
                                    <div>다음 승급일</div>
                                    <div>2024년 12월 28일</div>
                                </div>
                                <div>
                                    <div>필수 출석 일수</div>
                                    <div>40일</div>
                                </div>
                                <div>
                                    <div>누적 출석 일수</div>
                                    <div>3일/40일</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mob_btm_menu">
                        <ul>
                            <li role="button">홈</li>
                            <li role="button" className="active">출석 현황</li>
                            <li role="button">결제</li>
                            <li role="button">승급증</li>
                            <li role="button">내정보</li>
                        </ul>

                    </div>
                </div>
            </div>
        </>
    );
}

export default AttendancePublish;