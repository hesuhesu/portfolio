import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';

// Register ChartJS components
ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

function ElectronicPromotionCertificatesBatchIssue() {

    // screen reload popop
    const [showDashboardScreenPopup, setShowDashboardScreenPopup] = useState(false);


    useEffect(() => {
        setShowDashboardScreenPopup(true);
    }, []);

    const handleCloseDashboardScreenPopup = () => {
        setShowDashboardScreenPopup(false);
    };

    // screen reload popup


    const radarData = {
        labels: [
            '-',
            '-', // 
            '-',
            '-',
            '-'
        ],
        datasets: [
            {
                label: '수련 평가',
                data: [50, 55, 95, 80, 40],
                tension: 0,
                backgroundColor: 'transparent',
                borderColor: 'rgba(0, 0, 0, 0)',
                borderWidth: 0,
                pointRadius: 0,
                pointHoverRadius: 0,
                fill: false
            }
        ]
    };

    const radarOptions = {
        scales: {
            r: {
                min: 0,
                max: 100,
                angleLines: {
                    display: false,
                    color: 'red',
                    lineWidth: 1
                },
                ticks: {
                    display: false, // Hide default ticks
                    stepSize: 20,
                    backdropColor: 'transparent',
                    color: '#FFFFFF',
                    font: {
                        size: 9,
                        weight: '400'
                    },
                    callback: function (value) {
                        return value === 0 ? '' : value;
                    }
                },
                grid: {
                    color: '#FFFFFF',
                    lineWidth: 1,
                    circular: false,
                    offset: true
                },
                pointLabels: {
                    color: '#FFFFFF',
                    font: {
                        size: 12,
                        family: "'Pretendard', sans-serif",
                        weight: '700'
                    },
                    padding: 16
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tickLabelOffset: {
                yOffset: 6 // Adjust vertical position
            }
        }
    };

    ChartJS.register({
        id: 'tickLabelOffset',
        beforeDraw: (chart) => {
            const { ctx, scales } = chart;
            const scale = scales.r;
            const opts = scale.options.ticks;

            ctx.save();
            ctx.fillStyle = opts.color;
            ctx.font = `${opts.font.weight} ${opts.font.size}px Pretendard`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            scale.ticks.forEach((tick) => {
                // ❌ Skip 0 and 100
                if (tick.value === 0 || tick.value === 100) return;

                const yOffset = chart.options.plugins.tickLabelOffset?.yOffset || 0;
                const dist = scale.getDistanceFromCenterForValue(tick.value) + yOffset;
                const x = scale.xCenter;
                const y = scale.yCenter - dist;

                ctx.fillText(tick.label, x, y);
            });

            ctx.restore();
        }
    });




    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
            </div>

            <Modal
                className="pm_deletion_popup management_screen_popup management_screen_popup_batch_issue"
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
                            <h2 className='mb-0 pb-0'>
                                전자 승급증 일괄 발급
                            </h2>

                            <p>일괄 발급하기 전, 전자 승급증에 반영될 <span>"수련 내용"</span> 을
                                <br /> 수정할 수 있습니다. 수정을 안 하실 경우, default 문구로 반영됩니다.
                            </p>
                        </div>
                        <div className='custom_popup_detail'>
                            <div className='management_screen_popup_content'>
                                <div className='management_screen_popup_content_li'>
                                    <div className='ms_popup_content_box ms_popup_content_box_bg_red'>
                                        <div className='ms_popup_content_box_info'>
                                            <div className='ms_popup_content_box_img'>
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/ms_popup_box_img.png`}
                                                />
                                            </div>
                                            <div className='ms_trainee_detail'>
                                                <div className='ms_trainee_detail_row'>
                                                    <span>이름</span>
                                                    <h4>-</h4>
                                                </div>
                                                <div className='ms_trainee_detail_row'>
                                                    <span>발생처</span>
                                                    <h4>국기원 (T-NECT 서비스)</h4>
                                                </div>
                                                <div className='d-flex align-items-center justify-content-between'>
                                                    <div className='ms_trainee_detail_row pb-0'>
                                                        <span>자격 취득일</span>
                                                        <h4>-</h4>
                                                    </div>
                                                    <div className='ms_trainee_detail_row pb-0'>
                                                        <span>발급일자</span>
                                                        <h4>2025. 05. 30</h4>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='ms_trainee_detail_text'>
                                                <p>위 사람은 본 도장의 심사규정에 따라
                                                    <br /> 태권도 승급심사에 합격하였기에 <br /> 태권도 2급의 자격이 있음을 인정하여 이 증서를 수여함
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='management_screen_popup_content_li ms_batch_issue_right_li'>
                                    <div className='training_content_box training_content_box_bg_red'>
                                        <div className='ms_batch_issue_header'>
                                            <strong>수련내용</strong>
                                            <p>2달간 태극 1장~8장의 품새를 모두 습득하였으며, <br />
                                                총 30시간의 수련을 완료하였습니다.</p>
                                        </div>
                                        <div className='ms_batch_issue_body'>
                                            <div className='training_content_row'>
                                                <strong className='pb10'>심사 점수 결과</strong>
                                                <div className='training_content_box_img' >
                                                    <Radar data={radarData} options={radarOptions} style={{ width: '100%', height: '100%' }} />
                                                </div>
                                            </div>
                                            <div className='training_detail'>
                                                <div className='training_detail_row'>
                                                    <div className='training_detail_li'>
                                                        <span>지도자명</span>
                                                    </div>
                                                    <div className='training_detail_li'>
                                                        <strong>홍길동</strong>
                                                    </div>
                                                </div>
                                                <div className='training_detail_row'>
                                                    <div className='training_detail_li'>
                                                        <span>지도자 단</span>
                                                    </div>
                                                    <div className='training_detail_li'>
                                                        <strong>5단</strong>
                                                    </div>
                                                </div>
                                                <div className='training_detail_row'>
                                                    <div className='training_detail_li'>
                                                        <span>지도자 단 번호</span>
                                                    </div>
                                                    <div className='training_detail_li'>
                                                        <strong>No. 12345678</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='custom_table_btn pt30'>
                            <button className='all_btn light_blue_btn width_64 height_46'>취소</button>
                            <button className='all_btn dark_blue_btn width_127 height_46 ml10'>수련 내용 수정</button>
                            <button className='all_btn blue_btn width_171 height_46 ml10'>다음 (영상 및 이미지)</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div >
    )
}
export default ElectronicPromotionCertificatesBatchIssue;