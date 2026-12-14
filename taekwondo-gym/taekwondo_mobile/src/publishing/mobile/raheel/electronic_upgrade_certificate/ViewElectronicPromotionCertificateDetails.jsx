import React, { useEffect, useState } from 'react'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../../../../login.css';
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
import SwipperSlider from '../../partials/SwipperSlider';

// Register ChartJS components
ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

function ViewElectronicPromotionCertificateDetails() {  
        const radarData = {
            labels: [
                '기본 동작 F',
                ['격', '파', 'B'], // 
                '겨루기 A',
                '줄넘기 A',
                ['품', '세', 'C']
            ],
            datasets: [
                {
                    label: '수련 평가',
                    data: [40, 55, 95, 80, 40],
                    tension: 0,
                    backgroundColor: 'rgba(255, 255, 255, 0.4)',
                    borderColor: 'rgba(255, 255, 255, 1)',
                    borderWidth: 4,
                    pointBackgroundColor: '#353535',
                    pointRadius: 2,
                    pointBorderWidth: 2,
                    pointBorderColor: '#FFFFFF',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#353535',
                    fill: true
                }
            ]
        };
    
        const radarOptions = {
            scales: {
                r: {
                    angleLines: {
                        display: false,
                        color: 'red',
                        lineWidth: 1.5
                    },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: {
                        stepSize: 20,
                        display: false,
                        backdropColor: 'transparent',
                        color: '#FFFFFF',
                        z: 10,
                        font: {
                            size: 9,
                            weight: '400'
                        },
                        callback: function (value) {
                            return '' + value;
                        }
                    },
                    grid: {
                        color: '#FFFFFF',
                        lineWidth: 1
                    },
                    pointLabels: {
                        color: '#FFFFFF',
                        font: {
                            size: 12,
                            family: "'Pretendard', sans-serif",
                            weight: '700'
                        },
                        padding: 12
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tickLabelOffset: {
                    yOffset: 6  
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



        // slider

        // useEffect(() => {
        //     const carouselEl = document.querySelector('#mobileHomeSlider');
        //     if (carouselEl && window.bootstrap) {
        //       new window.bootstrap.Carousel(carouselEl);
        //     }
        //   }, []);



        // slider
    return (
        <>
            <div className="mobile_wrapper width_360px">
                <div className="mobile_wrapper_inner promotion_certificate_mob_home">  
                    <div className="mob_top_icon_main d-flex align-items-center">
                        <div className='mob_top_icon'>
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/nav_left_icon.svg`} alt="" />
                        </div> 
                        <h4>태권도 전자 승급증</h4>
                    </div>

                    <div className="mob_mid_content">
                        <div className='management_screen_popup_content'>
                            <div className='management_screen_popup_content_li w-100'>
                                <div className='training_content_box training_content_box_bg_red'>
                                    <div className='training_content_row'>
                                        <strong>수련내용</strong>
                                        <p>2달간 태극 1장~8장의 품새를 모두 습득하였으며, <br />
                                            총 30시간의 수련을 완료하였습니다.</p>
                                    </div>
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
                        <div className='popup_social'>
                            <div className='popup_social_inner'>
                                <div className='popup_social_li popup_social_video_li'>
                                    <div className='popup_social_detail'>
                                        <h4>도장에서 업로드 한 동영상</h4>
                                        <div className='popup_social_img'>
                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_video_img.png`}
                                            />
                                            <span className='popup_time'>8:26</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='popup_social_li pl26'>
                                    <div className='popup_social_img_group'>
                                        <h4>도장에서 업로드 한 이미지</h4> 
                                         <SwipperSlider />
                                    </div> 
                                </div>
                            </div>
                        </div> 

                        <div className='certificate_download'>
                            <div className='certificate_download_li'>
                                <div className='certificate_download_btn'>
                                    <strong>증명서 다운로드</strong>
                                    <div className='certificate_download_icon'> 
                                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/download_icon.png`} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className='certificate_download_li'>
                                <button className='all_btn blue_btn width_90 height_46'>공유하기</button>
                            </div>
                        </div>
                    </div> 
                    <div className='mob_btm_menu_main'>
                        <div className="mob_btm_menu">
                            <ul>
                                <li role="button">홈</li>
                                <li role="button" className="active">출석 현황</li>
                                <li role="button">결제</li>
                                <li role="button">승급증</li>
                                <li role="button">내정보</li>
                            </ul>  
                        </div>
                        <div className='mob_btm_menu_bar_main'>
                            <div className='mob_btm_menu_bar'></div>
                        </div> 
                    </div> 
                </div>
            </div>
        </>
    );
}

export default ViewElectronicPromotionCertificateDetails;