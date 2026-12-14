import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';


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
// Register ChartJS components
ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

function TrainingContentModified() {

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
                    padding: 0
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
                                전자 승급증 발급 하기
                            </h2>

                            <p>일괄 발급하기 전, 전자 승급증에 반영될 <span>“수련 내용”</span> 을
                                <br /> 수정할 수 있습니다. 수정을 안 하실 경우, default 문구로 반영됩니다.
                            </p>
                        </div>
                        <div className='custom_popup_detail'>
                            <div className='management_screen_popup_content'>
                                <div className='management_screen_popup_content_li training_content_modified_li'>
                                    <h4>수련 내용 작성 (선택 사항)</h4>

                                    <div className='training_content_modified_text_box'>
                                        <p>텍스트 입력 테스트 중</p>
                                        <div className='training_content_modified_text_limit'>
                                            <span>12/100</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='management_screen_popup_content_li ms_batch_issue_right_li'>
                                    <div className='training_content_box training_content_box_bg_red'>
                                        <div className='ms_batch_issue_header border-0'>
                                            <strong>수련내용</strong>
                                            <p>텍스트 입력 테스트 중</p>
                                        </div>
                                        <div className='ms_batch_issue_body'>
                                            <div className='training_content_row'>
                                                <strong className='pb10'>심사 점수 결과</strong>
                                                <div className='training_content_box_img'>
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
                            <button className='all_btn blue_btn width_127 height_46 ml10'>수련 내용 저장</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div >
    )
}
export default TrainingContentModified;