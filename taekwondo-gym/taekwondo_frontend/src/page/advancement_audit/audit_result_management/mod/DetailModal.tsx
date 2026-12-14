import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap'
import { useTranslation } from 'react-i18next';

import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    ChartOptions
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { useModal } from '../../../../common/hooks/useModal';
import { PostV1StudentResultSelectSaveFormInfo } from '../../../../interface/student_audit_management';
import dayjs from 'dayjs';
import { usePostV1PromSystemList } from '../../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { PostV1PromSystemListFormItem } from '../../../../interface/stamp_advancement_management';
import { useGetV1StudentResultBdgAuditFileView } from '../../../../hooks/student_advancement_management/useGetV1StudentResultBdgAuditFileView';
import BigImageModal from './BigImageModal';

// Extend ChartJS types to include custom plugin option
declare module 'chart.js' {
    interface PluginOptionsByType<TType> {
        tickLabelOffset?: {
            yOffset?: number;
        };
    }
}

// Register ChartJS components
ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const DetailModal = ({ data }: { data: PostV1StudentResultSelectSaveFormInfo }) => {

    const { t } = useTranslation();

    const { resetModal, handleModal } = useModal();
    // const { data: getV1StudentResultBdgImgView } = useGetV1StudentResultBdgImgView(data?.BDG_IMG?.replace(/\.svg$/i, ''));
    const { data: postV1PromSystemList } = usePostV1PromSystemList({
        search_dan_yn: 'N',
        search_poom_yn: 'N',
        search_geub_yn: 'N',
        gym_id: data?.GYM_ID,
        g_master_id: data?.G_MASTER_ID
    });
    const fileResults = useGetV1StudentResultBdgAuditFileView(data?.FILE_LIST ?? []);
    const videoFiles = fileResults.filter(res => res.data?.file.FILE_TYPE.startsWith('video'));
    const imageFiles = fileResults.filter(res => res.data?.file.FILE_TYPE.startsWith('image'));

    // const url = (getV1StudentResultBdgImgView instanceof Blob)
    //     ? URL.createObjectURL(getV1StudentResultBdgImgView)
    //     : undefined;

    const [bdgImg, setBdgImg] = useState<string | null>(null);

    useEffect(() => {
        if (!data || !postV1PromSystemList?.bdg_tmp_list) return;

        const matched = postV1PromSystemList.bdg_tmp_list.find((item: PostV1PromSystemListFormItem) =>
            item.DAN === data.RESULT_DAN &&
            item.POOM === data.RESULT_POOM &&
            item.GEUB === data.RESULT_GEUB
        );

        setBdgImg(matched?.BDG_IMG ?? null);
    }, [data, postV1PromSystemList]);

    // screen reload popup
    const getScoreByStep = (step: string, stepGroup: string): number => {
        if (stepGroup === 'A,B,C,D,F') {
            switch (step) {
                case 'A': return 90;
                case 'B': return 80;
                case 'C': return 70;
                case 'D': return 60;
                case 'F': return 0;
                default: return 0;
            }
        } else if (stepGroup === 'A,B,F') {
            switch (step) {
                case 'A': return 90;
                case 'B': return 75;
                case 'F': return 0;
                default: return 0;
            }
        }
        return 0;
    };

    const truncateLabel = (label: string, maxLen: number) => {
        // 14자 이상이면 ... 처리
        if (label.length > 16) {
            label = label.slice(0, 16) + '..';
        }

        if (label.length <= maxLen) return label;

        const regex = new RegExp(`.{1,${maxLen}}`, "g");
        const parts = label.match(regex) || [];

        // 마지막 줄 trim 처리 (왼쪽 정렬 느낌)
        if (parts.length > 1) {
            const lastIndex = parts.length - 1;
            parts[lastIndex] = parts[lastIndex].trim();
        }

        return parts;
    };

    const radarData = useMemo(() => {
        const labels: string[] = [];
        const fullLabels: string[] = [];
        const scores: number[] = [];

        if (Array.isArray(data.ITEM_LIST)) {
            for (const i of data.ITEM_LIST) {
                const originalLabel = i.RESULT_ITEM || '';
                const label = truncateLabel(originalLabel, 6);
                labels.push(Array.isArray(label) ? label.join('\n') : label);
                fullLabels.push(originalLabel); // 전체 label 저장

                const score = getScoreByStep(i.RESULT_ITEM_SC, i.RESULT_ITEM_STEP);
                scores.push(score);
            }
        }

        return {
            labels,
            datasets: [
                {
                    label: '수련 평가',
                    data: scores,
                    tension: 0,
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255, 255, 255, 1)',
                    borderWidth: 4,
                    pointBackgroundColor: '#353535',
                    pointRadius: 2,
                    pointBorderWidth: 2,
                    pointBorderColor: '#FFFFFF',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#353535',
                    fill: false
                }
            ]
        };
    }, [data?.ITEM_LIST]);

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
                        weight: 400
                    },
                    callback: function (tickValue: string | number, index: number, ticks: any[]) {
                        return '' + tickValue;
                    }
                },
                grid: {
                    color: '#FFFFFF',
                    lineWidth: 1
                },
                pointLabels: {
                    color: '#FFFFFF',
                    font: {
                        size: 10,
                        family: "'Pretendard', sans-serif",
                        weight: 700,
                    },
                    padding: 16,
                    callback: function (label: string) {
                        const truncated = truncateLabel(label, 6);
                        if (typeof truncated === 'string') {
                            return truncated.split('\n');
                        }
                        return truncated;
                    },
                },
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

            const opts = (scale.options as any).ticks;

            ctx.save();
            ctx.fillStyle = opts.color;
            ctx.font = `${opts.font.weight} ${opts.font.size}px Pretendard`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            scale.ticks.forEach((tick) => {
                // ❌ Skip 0 and 100
                if (tick.value === 0) return;

                const yOffset = chart.options.plugins?.tickLabelOffset?.yOffset || 0;
                const dist = (scale as RadialLinearScale).getDistanceFromCenterForValue(tick.value) + yOffset;
                const x = (scale as RadialLinearScale).xCenter;
                const y = (scale as RadialLinearScale).yCenter - dist;

                ctx.fillText(
                    Array.isArray(tick.label)
                        ? tick.label.join(' ')
                        : (tick.label ?? ''),
                    x,
                    y
                );
            });

            ctx.restore();
        }
    });

    const handleBigImageModal = (path: string) => {
        handleModal({
            isOpen: true,
            modalSize: 'lg',
            contents: <BigImageModal path={path} allPath={imageFiles.map(f => f.data?.url ?? '')} />,
            type: '',
            depth: 2
        });
    };
    const handleClose = () => resetModal(1);

    return (
        <Modal.Body className='custom_popup'>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt="close"
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className='custom_popup_body'>
                <div className='popup_heading'>
                    <h2 className='mb-0 pb-0'>
                        {t('eCertificateDetail')}
                    </h2>
                    {/* <p>발급하기 전, 전자 승급증에 반영될 <span>“수련 내용”</span> 을
                        수정할 수 있습니다. <br />
                        수정을 안 하실 경우, default 문구로 반영됩니다.
                    </p> */}
                </div>


                <div className='custom_popup_detail'>
                    <div className='management_screen_popup_content'>
                        <div className='management_screen_popup_content_li'>
                            {/** ms_popup_content_box */}
                            {/**  ms_popup_content_box_bg_red */}
                            {/** ms_popup_content_box_bg_light */}
                            <div className={`ms_popup_content_box ${data?.GYM_USER_POOM !== 0 ? 'ms_popup_content_box_bg_red' : data?.GYM_USER_DAN === 0 && 'ms_popup_content_box_bg_light'}`}>
                                <div className='ms_popup_content_box_info'>
                                    <div className='ms_popup_content_box_img'>
                                        {
                                            bdgImg ?
                                                <img alt="" src={`${import.meta.env.VITE_API_URL}/api/v1/common/gym-bdg-tmp-view?gym_id=${data?.GYM_ID}&bdg_nm=${bdgImg}`} />
                                                :
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/ms_popup_box_img.png`}
                                                />
                                        }
                                    </div>
                                    <div className='ms_trainee_detail'>
                                        <div className='ms_trainee_detail_row'>
                                            <span> {t('name')} </span>
                                            <h4>{data?.GYM_USER_NAME}</h4>
                                        </div>
                                        <div className='ms_trainee_detail_row'>
                                            <span> {t('origin')} </span>
                                            {/* <h4>T-NECT</h4> */}
                                            <h4>{data?.RESULT_GYM_NAME}</h4>
                                        </div>
                                        <div className='d-flex align-items-center justify-content-between'>
                                            <div className='ms_trainee_detail_row pb-0'>
                                                <span> {t('qualificationDate')} </span>
                                                <h4>{dayjs(data?.RESULT_YMD).format('YYYY. MM. DD')}</h4>
                                            </div>
                                            <div className='ms_trainee_detail_row pb-0'>
                                                <span>{t('issueDate')}</span> {/** 수정 필요 */}
                                                <h4>{dayjs(data?.RESULT_YMD).format('YYYY. MM. DD')}</h4>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='ms_trainee_detail_text'>
                                        {/* <p>위 사람은 본 도장의 심사규정에 따라
                                            <br /> 태권도 승급심사에 합격하였기에 <br /> 태권도 2급의 자격이 있음을 인정하여 이 증서를 수여함
                                        </p> */}
                                        <p>
                                            {data?.CRITERIA_NARRATIVE}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='management_screen_popup_content_li'>
                            <div className={`training_content_box ${data?.GYM_USER_POOM !== 0 ? 'training_content_box_bg_red' : data?.GYM_USER_DAN === 0 && 'ms_popup_content_box_light'}`}>
                                <div className='training_content_row'>
                                    <strong>{t('trainingContent')}</strong>
                                    {/* <p>2달간 태극 1장~8장의 품새를 모두 습득하였으며, <br />
                                        총 30시간의 수련을 완료하였습니다.</p> */}
                                    <p>
                                        {data?.DESCRIPTION}
                                    </p>
                                </div>
                                <div className='training_content_row'>
                                    <strong className='pb10'> {t('examScoreResult')} </strong>
                                    <div className='training_content_box_img'>
                                        <Radar data={radarData} options={radarOptions} style={{ width: '100%', height: '100%' }} />
                                    </div>
                                </div>
                                <div className='training_detail'>
                                    <div className='training_detail_row'>
                                        <div className='training_detail_li'>
                                            <span>{t('gMasterName')}</span>
                                        </div>
                                        <div className='training_detail_li'>
                                            <strong>{data?.RESULT_GYM_MASTER_NAME}</strong>
                                        </div>
                                    </div>
                                    <div className='training_detail_row'>
                                        <div className='training_detail_li'>
                                            <span> {t('gMasterDan')} </span>
                                        </div>
                                        <div className='training_detail_li'>
                                            <strong>{data?.RESULT_GYM_MASTER_DAN}{t('dan')}</strong>
                                        </div>
                                    </div>
                                    <div className='training_detail_row'>
                                        <div className='training_detail_li'>
                                            <span> {t('gMasterDanNo')} </span>
                                        </div>
                                        <div className='training_detail_li'>
                                            <strong>No. {data?.RESULT_GYM_MASTER_DAN_NO}</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='popup_social'>
                    <div className='popup_social_inner'>
                        {/* 등록한 동영상 */}
                        <div className='popup_social_li'>
                            <div className='popup_social_detail'>
                                <h4>{t('uploadedVideo')}{videoFiles?.length === 0 && t('none')}</h4>
                                {videoFiles?.length > 0 && (
                                    <div className='popup_social_img' style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        {videoFiles[0]?.data?.url ? (
                                            <video
                                                controls
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                src={videoFiles[0].data.url}
                                            />
                                        ) : (
                                            <img
                                                alt=""
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/image_up_icon.png`}
                                                style={{ width: '40px', height: '40px' }}
                                            />
                                        )}
                                        {/* 썸네일 영상 시간 표시 (예시 고정값, 필요시 추출 로직 가능) */}
                                        {videoFiles.length > 0 && <span className='popup_time'>00:00</span>}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* 등록한 이미지 */}
                        <div className='popup_social_li'>
                            <div className='popup_social_img_group'>
                                <h4>{t('uploadedImage')}{imageFiles?.length === 0 && t('none')}</h4>
                                <div className='popup_social_img_group_inner'>
                                    {Array.from({ length: imageFiles?.length ?? 0 }).map((_, index) => (
                                        <div key={index} className='popup_social_img_group_li'>
                                            <div
                                                className='popup_social_group_img'
                                                onClick={() =>
                                                    handleBigImageModal(
                                                        imageFiles[index]?.data?.url ??
                                                        `${import.meta.env.VITE_URL_PATH}/assets/icons/image_up_icon.png`
                                                    )
                                                }
                                                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                                            >
                                                {imageFiles[index]?.data?.url ? (
                                                    <img alt="" src={imageFiles[index].data.url} />
                                                ) : (
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/image_up_icon.png`}
                                                        style={{ width: '40px', height: '40px' }}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal.Body >
    )
}
export default DetailModal;