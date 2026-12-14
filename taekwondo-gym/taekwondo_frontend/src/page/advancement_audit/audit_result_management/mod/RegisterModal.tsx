import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    ChartOptions,
    Plugin,
    Chart,
    Tick
} from 'chart.js';
import { Modal } from "react-bootstrap";
import { Radar } from "react-chartjs-2";
import { useModal } from '../../../../common/hooks/useModal';
import { PostV1StudentResultSelectSaveFormInfo } from '../../../../interface/student_audit_management';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import ImageModal from './ImageModal';
import { usePostV1PromSystemList } from '../../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { PostV1PromSystemListFormItem } from '../../../../interface/stamp_advancement_management';
import { useTranslation } from 'react-i18next';

// Register ChartJS components
ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
);

const tickLabelOffsetPlugin: Plugin<'radar'> = {
    id: 'tickLabelOffset',
    beforeDraw: (chart: Chart<'radar'>) => {
        const { ctx, scales } = chart;
        const scale = scales.r;
        const opts = (scale.options as import('chart.js').RadialLinearScaleOptions).ticks;

        ctx.save();
        ctx.fillStyle = opts.color as string;
        const fontObj = typeof opts.font === 'object' && opts.font !== null ? opts.font as { weight?: string; size?: number } : {};
        ctx.font = `${fontObj.weight || 'normal'} ${fontObj.size || 12}px Pretendard`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        scale.ticks.forEach((tick: Tick) => {
            if (tick.value === 0 || tick.value === 100) return;

            const yOffset = (chart.options.plugins as any).tickLabelOffset?.yOffset || 0;
            const radialScale = scale as import('chart.js').RadialLinearScale;
            const dist = radialScale.getDistanceFromCenterForValue(tick.value) + yOffset;
            const x = radialScale.xCenter;
            const y = radialScale.yCenter - dist;

            ctx.fillText(String(tick.label), x, y);
        });

        ctx.restore();
    },
};

ChartJS.register(tickLabelOffsetPlugin);

const RegisterModal = ({ selectedItems }: { selectedItems: Set<PostV1StudentResultSelectSaveFormInfo> }) => {

    const { t } = useTranslation();

    const { resetModal, handleModal } = useModal();
    const [textEditMode, setTextEditMode] = useState<boolean>(false);
    const [text, setText] = useState<string>(t('trainingSummary1'));
    const [copyText, setCopyText] = useState<string>('');

    const { data: postV1PromSystemList } = usePostV1PromSystemList({
        search_dan_yn: 'N',
        search_poom_yn: 'N',
        search_geub_yn: 'N',
        gym_id: Array.from(selectedItems)[0]?.GYM_ID,
        g_master_id: Array.from(selectedItems)[0]?.G_MASTER_ID
    });

    const [bdgImg, setBdgImg] = useState<string | null>(null);

    useEffect(() => {
        if (!selectedItems || !postV1PromSystemList?.bdg_tmp_list) return;

        const matched = postV1PromSystemList.bdg_tmp_list.find((item: PostV1PromSystemListFormItem) =>
            item.DAN === Array.from(selectedItems)[0]?.RESULT_DAN &&
            item.POOM === Array.from(selectedItems)[0]?.RESULT_POOM &&
            item.GEUB === Array.from(selectedItems)[0]?.RESULT_GEUB
        );

        setBdgImg(matched?.BDG_IMG ?? null);

        if (selectedItems.size > 1) {
            setText(t('trainingSummary2'));
        }
    }, [selectedItems, postV1PromSystemList]);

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
        if (selectedItems.size === 1) {
            const item = Array.from(selectedItems)[0];
            const labels: string[] = [];
            const fullLabels: string[] = [];
            const scores: number[] = [];

            if (Array.isArray(item.ITEM_LIST)) {
                for (const i of item.ITEM_LIST) {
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
                    },
                ],
                fullLabels, // 커스텀 추가
            };
        }

        return {
            labels: ['-', '-', '-', '-', '-'],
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
                    fill: false,
                },
            ],
            fullLabels: ['-', '-', '-', '-', '-'],
        };
    }, [selectedItems]);


    const radarOptions: ChartOptions<'radar'> = {
        scales: {
            r: {
                min: 0,
                max: 100,
                angleLines: {
                    display: false,
                    color: 'red',
                    lineWidth: 1,
                },
                ticks: {
                    display: false,
                    stepSize: 20,
                    backdropColor: 'transparent',
                    color: '#FFFFFF',
                    font: {
                        size: 9,
                        weight: 400,
                    },
                    callback: function (value: string | number): string {
                        if (typeof value === 'number' && value === 0) return '';
                        return String(value);
                    },
                },
                grid: {
                    color: '#FFFFFF',
                    lineWidth: 1,
                    circular: false,
                    offset: true,
                },
                pointLabels: {
                    color: '#FFFFFF',
                    font: {
                        size: 10,
                        family: "'Pretendard', sans-serif",
                        weight: 700,
                    },
                    padding: 16,
                    callback: function (label) {
                        const truncated = truncateLabel(label, 6);
                        if (typeof truncated === 'string') {
                            return truncated.split('\n');
                        }
                        return truncated;
                    },
                },
            },
        },
        plugins: {
            legend: {
                display: false,
            },
            tickLabelOffset: {
                yOffset: 6,
            },
        },
    };

    const handleClose = () => resetModal(1);

    const handleTextEditOn = () => {
        setTextEditMode(true);
        setCopyText(text);
    }

    const handleTextEditSave = () => {
        setText(copyText);
        setCopyText('');
        setTextEditMode(false);
    }

    const handleImageModal = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup management_screen_popup',
            contents: <ImageModal selectedItems={selectedItems} text={text} />,
            type: '',
            depth: 2
        })
    }

    return (
        <Modal.Body className="custom_popup">
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt="close"
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className="custom_popup_body">
                <div className="popup_heading">
                    <h2 className="mb-0 pb-0">{t('eCertificate')} {selectedItems?.size > 1 && t('bulk')} {t('issue')}</h2>
                    {selectedItems.size > 1 &&
                        <p>
                            {t('trainingContentComment1')} <span>{t('trainingContentComment2')}</span>&nbsp;
                            {t('trainingContentComment3')} <br />
                            {t('trainingContentComment4')}
                        </p>
                    }
                </div>
                {textEditMode === false ?
                    <>
                        <div className="custom_popup_detail">
                            <div className="management_screen_popup_content">
                                <div className="management_screen_popup_content_li">
                                    <div className={`ms_popup_content_box ${Array.from(selectedItems)[0].GYM_USER_POOM !== 0 ? 'ms_popup_content_box_bg_red' : Array.from(selectedItems)[0].GYM_USER_DAN === 0 && 'ms_popup_content_box_bg_light'}`}>
                                        <div className="ms_popup_content_box_info">
                                            <div className="ms_popup_content_box_img">
                                                <img alt="" src={`${import.meta.env.VITE_API_URL}/api/v1/common/gym-bdg-tmp-view?gym_id=${Array.from(selectedItems)[0]?.GYM_ID}&bdg_nm=${bdgImg}`} />
                                                {/* <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/ms_popup_box_img.png`}
                                                /> */}
                                            </div>
                                            <div className="ms_trainee_detail">
                                                <div className="ms_trainee_detail_row">
                                                    <span>{t('name')}</span>
                                                    <h4>{selectedItems?.size === 1 ? Array.from(selectedItems)[0].GYM_USER_NAME : '-'}</h4>
                                                </div>
                                                <div className="ms_trainee_detail_row">
                                                    <span>{t('origin')}</span>
                                                    {/* <h4>T-NECT</h4> */}
                                                    <h4>{selectedItems?.size === 1 ? Array.from(selectedItems)[0].RESULT_GYM_NAME : '-'}</h4>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="ms_trainee_detail_row pb-0">
                                                        <span>{t('qualificationDate')}</span>
                                                        <h4>{selectedItems?.size === 1 ? dayjs(Array.from(selectedItems)[0].RESULT_YMD).format('YYYY. MM. DD') : '-'}</h4>
                                                    </div>
                                                    <div className="ms_trainee_detail_row pb-0">
                                                        <span>{t('issueDate')}</span>
                                                        <h4>{dayjs().format('YYYY. MM. DD')}</h4>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="ms_trainee_detail_text">
                                                <p>
                                                    {t('certificateSentence', {
                                                        dan:
                                                            selectedItems?.size === 1 && Array.from(selectedItems)[0].GYM_USER_DAN !== 0
                                                                ? ` ${Array.from(selectedItems)[0].GYM_USER_DAN}${t('dan')}`
                                                                : '',
                                                        poom:
                                                            selectedItems?.size === 1 && Array.from(selectedItems)[0].GYM_USER_POOM !== 0
                                                                ? ` ${Array.from(selectedItems)[0].GYM_USER_POOM}${t('poom')}`
                                                                : '',
                                                        geub:
                                                            selectedItems?.size === 1 && Array.from(selectedItems)[0].GYM_USER_GEUB !== 0
                                                                ? ` ${Array.from(selectedItems)[0].GYM_USER_GEUB}${t('geub')}`
                                                                : selectedItems?.size > 1
                                                                    ? ' - '
                                                                    : ''
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="management_screen_popup_content_li ms_batch_issue_right_li">
                                    <div className={`training_content_box ${Array.from(selectedItems)[0].GYM_USER_POOM !== 0 ? 'training_content_box_bg_red' : Array.from(selectedItems)[0].GYM_USER_DAN === 0 && 'ms_popup_content_box_light'}`}>
                                        <div className="ms_batch_issue_header" >
                                            <strong style={{ color: (Array.from(selectedItems)[0].GYM_USER_DAN === 0 && Array.from(selectedItems)[0].GYM_USER_POOM === 0) ? '#010101' : undefined }}>{t('trainingContent')}</strong>
                                            <p style={{ color: (Array.from(selectedItems)[0].GYM_USER_DAN === 0 && Array.from(selectedItems)[0].GYM_USER_POOM === 0) ? '#010101' : undefined }}>{text}</p>
                                        </div>
                                        <div className="ms_batch_issue_body">
                                            <div className="training_content_row">
                                                <strong className="pb10">{t('examScoreResult')}</strong>
                                                <div className="training_content_box_img">
                                                    <Radar
                                                        data={radarData}
                                                        options={radarOptions}
                                                        style={{ width: '100%', height: '100%' }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="training_detail">
                                                <div className="training_detail_row">
                                                    <div className="training_detail_li">
                                                        <span>{t('gMasterName')}</span>
                                                    </div>
                                                    <div className="training_detail_li">
                                                        <strong>{selectedItems?.size === 1 ? Array.from(selectedItems)[0].RESULT_GYM_MASTER_NAME : '-'}</strong>
                                                    </div>
                                                </div>
                                                <div className="training_detail_row">
                                                    <div className="training_detail_li">
                                                        <span>{t('gMasterDan')}</span>
                                                    </div>
                                                    <div className="training_detail_li">
                                                        <strong>{selectedItems?.size === 1 ? Array.from(selectedItems)[0].RESULT_GYM_MASTER_DAN : '-'}</strong>
                                                    </div>
                                                </div>
                                                <div className="training_detail_row">
                                                    <div className="training_detail_li">
                                                        <span>{t('gMasterDanNo')}</span>
                                                    </div>
                                                    <div className="training_detail_li">
                                                        <strong>{selectedItems?.size === 1 ? Array.from(selectedItems)[0].RESULT_GYM_MASTER_DAN_NO : '-'}</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="custom_table_btn pt30">
                            <button className="all_btn light_blue_btn width_64 height_46" onClick={handleClose}>
                                {t('cancelButt')}
                            </button>
                            <button className="all_btn dark_blue_btn width_127 height_46 ml10" onClick={handleTextEditOn}>
                                {t('editTrainingContent')}
                            </button>
                            <button className="all_btn blue_btn width_171 height_46 ml10" onClick={handleImageModal}>
                                {t('nextMedia')}
                            </button>
                        </div>
                    </> : <>
                        <div className='custom_popup_detail'>
                            <div className='management_screen_popup_content'>
                                <div className='management_screen_popup_content_li training_content_modified_li'>
                                    <h4> {t('changeTrainingContentOptional')} </h4>

                                    <div className='training_content_modified_text_box'>
                                        <textarea
                                            value={copyText}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (val.length <= 52) {
                                                    setCopyText(val);
                                                }
                                            }}
                                            placeholder={t('enterTrainingContent')}
                                            className="training_content_textarea"
                                            rows={6}
                                            style={{
                                                width: '100%',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                border: '1px solid #ccc',
                                                resize: 'none',
                                                fontSize: '14px',
                                                lineHeight: '1.5',
                                            }}
                                        />
                                        <div className='training_content_modified_text_limit' style={{ textAlign: 'right', marginTop: '4px', fontSize: '12px', color: '#888' }}>
                                            <span>{copyText.length}/52</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='management_screen_popup_content_li ms_batch_issue_right_li'>
                                    <div className={`training_content_box ${Array.from(selectedItems)[0].GYM_USER_POOM !== 0 ? 'training_content_box_bg_red' : Array.from(selectedItems)[0].GYM_USER_DAN === 0 && 'ms_popup_content_box_light'}`}>
                                        <div className='ms_batch_issue_header border-0'>
                                            <strong style={{ color: (Array.from(selectedItems)[0].GYM_USER_DAN === 0 && Array.from(selectedItems)[0].GYM_USER_POOM === 0) ? '#010101' : undefined }}>{t('trainingContent')}</strong>
                                            <p style={{ color: (Array.from(selectedItems)[0].GYM_USER_DAN === 0 && Array.from(selectedItems)[0].GYM_USER_POOM === 0) ? '#010101' : undefined }}>{text}</p>
                                        </div>
                                        <div className='ms_batch_issue_body'>
                                            <div className='training_content_row'>
                                                <strong className='pb10'>{t('examScoreResult')}</strong>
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
                                                        <strong>{t('exampleName')}</strong>
                                                    </div>
                                                </div>
                                                <div className='training_detail_row'>
                                                    <div className='training_detail_li'>
                                                        <span>{t('gMasterDan')}</span>
                                                    </div>
                                                    <div className='training_detail_li'>
                                                        <strong>{t('exampleDan')}</strong>
                                                    </div>
                                                </div>
                                                <div className='training_detail_row'>
                                                    <div className='training_detail_li'>
                                                        <span>{t('gMasterDanNo')}</span>
                                                    </div>
                                                    <div className='training_detail_li'>
                                                        <strong>{t('exampleDanNo')}</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='custom_table_btn pt30'>
                            <button className='all_btn light_blue_btn width_64 height_46' onClick={() => setTextEditMode(false)}>{t('cancelButt')}</button>
                            <button className='all_btn blue_btn width_127 height_46 ml10' onClick={handleTextEditSave}>{t('saveTrainingContent')}</button>
                        </div>
                    </>
                }
            </div>
        </Modal.Body >
    );
};

export default RegisterModal;
