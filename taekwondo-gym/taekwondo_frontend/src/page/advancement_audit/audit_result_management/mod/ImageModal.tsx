import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1StudentResultBdgCreate } from "../../../../hooks/student_advancement_management/usePostV1StudentResultBdgCreate";
import { PostV1StudentAuditSelectResultFormItem, PostV1StudentResultSelectSaveFormInfo } from "../../../../interface/student_audit_management";
import { useState } from "react";
import { globalLoadingAtom, gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { useTranslation } from 'react-i18next';

const ImageModal = ({ selectedItems, text }: { selectedItems: Set<PostV1StudentResultSelectSaveFormInfo>; text: string }) => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const setGlobalLoading = useSetAtom(globalLoadingAtom);
    const { mutate: postV1StudentResultBdgCreate } = usePostV1StudentResultBdgCreate();
    const [images, setImages] = useState<(string | null)[]>([null, null, null]);
    const [video, setVideo] = useState<string | null>(null);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);

    const dataURLtoBlob = (dataurl: string): Blob => {
        const arr = dataurl.split(',');
        const mime = arr[0].match(/:(.*?);/)?.[1] || '';
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) u8arr[n] = bstr.charCodeAt(n);
        return new Blob([u8arr], { type: mime });
    };

    const handleImageUpload = (index: number) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/jpeg,image/png';
        input.onchange = () => {
            const file = input.files?.[0];
            if (!file) return;

            const validTypes = ['image/jpeg', 'image/png'];
            if (!validTypes.includes(file.type)) {
                showToast({
                    string: t('unsupportedImageFormat'),
                    type: 1
                })
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                const updated = [...images];
                updated[index] = reader.result as string;
                setImages(updated);
            };
            reader.readAsDataURL(file);
        };
        input.click();
    };

    const handleImageClick = (index: number) => {
        if (images[index]) {
            setPreviewIndex(index);
        } else {
            handleImageUpload(index);
        }
    };

    const handleImageDoubleClick = (index: number) => {
        const updated = [...images];
        updated[index] = null;
        setImages(updated);
        if (previewIndex === index) setPreviewIndex(null);
    };

    const handleVideoUpload = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'video/mp4,video/avi,video/quicktime'; // quicktime → MOV
        input.onchange = () => {
            const file = input.files?.[0];
            if (!file) return;

            const validTypes = ['video/mp4', 'video/avi', 'video/quicktime'];
            const maxSize = 128 * 1024 * 1024; // 128MB

            if (!validTypes.includes(file.type)) {
                showToast({
                    string: t('unsupportedVideoFormat'),
                    type: 1
                })
                return;
            }

            if (file.size > maxSize) {
                showToast({
                    string: t('videoFileSizeLimit'),
                    type: 1
                })
                return;
            }

            const reader = new FileReader();
            reader.onload = () => setVideo(reader.result as string);
            reader.readAsDataURL(file);
        };
        input.click();
    };

    const handleClose = () => resetModal(2);

    const handleIssue = async () => {
        if (selectedItems.size < 1) return;

        const itemsArray = Array.from(selectedItems);

        setGlobalLoading(true);

        try {
            await Promise.all(
                itemsArray.map((item) => {
                    const formData = new FormData();
                    
                    formData.append('g_master_id', jwt?.sub ?? '');
                    formData.append('gym_id', gym?.gymId ?? '');
                    formData.append('description', text);
                    formData.append('criteria_narrative ',  t("certificateSentence", {
                        dan: Number(item.GYM_USER_DAN) !== 0 ? ` ${Number(item.GYM_USER_DAN)}${t("dan")}` : "",
                        poom: Number(item.GYM_USER_POOM) !== 0 ? ` ${Number(item.GYM_USER_POOM)}${t("poom")}` : "",
                        geub: Number(item.GYM_USER_POOM) !== 0 ? ` ${Number(item.GYM_USER_GEUB)}${t("geub")}` : "",
                        }));
                    formData.append('gym_user_seq', String(item.GYM_USER_SEQ));
                    formData.append('student_id', item.STUDENT_ID);
                    formData.append('audit_result_id', item.AUDIT_RESULT_ID);

                    images.forEach((img, idx) => {
                        if (img) {
                            const blob = dataURLtoBlob(img);
                            formData.append('activity_img_file', blob, `image${idx + 1}.png`);
                            formData.append('activity_img_file_desc', `이미지 설명 ${idx + 1} `);
                        }
                    });

                    if (video) {
                        const videoBlob = dataURLtoBlob(video);
                        formData.append('activity_movie_file', videoBlob, 'video.mp4');
                        formData.append('activity_movie_file_desc', '동영상 설명');
                    }

                    return new Promise<void>((resolve, reject) => {
                        postV1StudentResultBdgCreate(formData as any, {
                            onSuccess: (res) => {
                                if (Number(res?.data?.code) === 1000) {
                                    showToast({
                                        string: t('issuanceCompleted'),
                                        type: 0,
                                    });
                                }
                                resolve();
                            },
                            onError: (err) => {
                                console.error("발급 실패:", err);
                                showToast({
                                    string: t('issuanceFailed'),
                                    type: 1,
                                });
                                reject(err);
                            }
                        });
                    });
                })
            );
        } catch (error) {
            console.error("전체 발급 처리 중 오류:", error);
        } finally {
            setGlobalLoading(false);
            resetModal(2);
            resetModal(1);
        }
    };

    return <>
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
                    <h2 className='mb-0 pb-0 w-100'>
                        {t('uploadEcertificateMedia')}
                    </h2>
                    <p>{t('mediaUploadLimitInfo')}</p>
                </div>

                <div className='custom_popup_detail'>
                    <div className='upload_promotion_cirtificate'>
                        <div className='upload_promotion_cirtificate_row'>
                            <div className='upload_promotion_cirtificate_row_inner'>
                                <div className='upload_promotion_cirtificate_left'>
                                    <h4> {t('imagePreview')} </h4>
                                    <div className='uploading_video_img_box' style={{ position: 'relative' }}>
                                        {previewIndex !== null ?
                                            <div >
                                                <img src={images[previewIndex]!} alt="preview" className="image-preview" />
                                                <button
                                                    className="btn btn-default p-0"
                                                    style={{
                                                        position: 'absolute',
                                                        top: '8px',
                                                        right: '8px',
                                                        width: '24px',
                                                        height: '24px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                    }}
                                                    onClick={() => {
                                                        if (previewIndex !== null) {
                                                            const updated = [...images];
                                                            updated[previewIndex] = null;
                                                            setImages(updated);
                                                            setPreviewIndex(null);
                                                        }
                                                    }}
                                                >
                                                    <img
                                                        alt="close"
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_close.png`}
                                                        style={{
                                                            width: '20px',
                                                            height: '20px',
                                                            pointerEvents: 'none',
                                                        }}
                                                    />
                                                </button>
                                            </div>
                                            :
                                            <div className='uploading_video_img_box_inner'>
                                                <div className='uploading_video_img_icon'>
                                                    <img
                                                        alt="close"
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/image_up_icon.png`}
                                                    />
                                                </div>
                                                <h4>{t('uploadImage')}</h4>
                                            </div>
                                        }
                                    </div>
                                </div>
                                <div className='upload_promotion_cirtificate_right'>
                                    <div className='upload_promotion_cirtificate_right_detail'>
                                        <div className='upload_instructions'>
                                            <ul>
                                                <li>
                                                    <span>{t('supportedImageFormats')}</span>
                                                </li>
                                                <li>
                                                    <span>{t('recommendedAspectRatios')}</span>
                                                </li>
                                                <li>
                                                    <span>{t('fileSizeLimit')}</span>
                                                </li>
                                                <li>
                                                    <span>{t('maxUploadCount')}</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className='uploading_img_group'>
                                            {/* <ul>
                                                <li>
                                                    <div className='uploading_img_group_box'>
                                                        <div className='uploading_img_group_box_icon'>
                                                            <img
                                                                alt=""
                                                                src={`${ import.meta.env.VITE_URL_PATH } /assets/icons / plus_icon.png`}
                                                            />
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='uploading_img_group_box'>
                                                        <div className='uploading_img_group_box_icon'>
                                                            <img
                                                                alt=""
                                                                src={`${ import.meta.env.VITE_URL_PATH } /assets/icons / plus_icon.png`}
                                                            />
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className='uploading_img_group_box'>
                                                        <div className='uploading_img_group_box_icon'>
                                                            <img
                                                                alt=""
                                                                src={`${ import.meta.env.VITE_URL_PATH } /assets/icons / plus_icon.png`}
                                                            />
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul> */}
                                            <ul>
                                                {images.map((img, i) => (
                                                    <li key={i}>
                                                        <div
                                                            className='uploading_img_group_box'
                                                            onClick={() => handleImageClick(i)}
                                                            onDoubleClick={() => handleImageDoubleClick(i)}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            {img ? (
                                                                <img alt={`img - ${i} `} src={img} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8, }} />
                                                            ) :
                                                                <div className='uploading_img_group_box_icon'>
                                                                    <img alt="plus" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/plus_icon.png`} />
                                                                </div>
                                                            }
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='upload_promotion_cirtificate_row'>
                            <div className='upload_promotion_cirtificate_row_inner'>
                                <div className='upload_promotion_cirtificate_left'>
                                    <h4>{t('videoPreview')}</h4>
                                    <div className='uploading_video_img_box'>
                                        {video ? (
                                            <video
                                                controls
                                                width="250"
                                                height="250"
                                                src={video}
                                                style={{
                                                    objectFit: 'contain',
                                                    borderRadius: 8,
                                                    border: '1px solid #ccc',
                                                }}
                                            />
                                        ) : (
                                            <div className='uploading_video_img_box_inner'>
                                                <div className='uploading_video_img_icon'>
                                                    <img
                                                        alt="video-icon"
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/video_play_icon.svg`}
                                                    />
                                                </div>
                                                <h4>{t('uploadVideo')}</h4>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='upload_promotion_cirtificate_right'>
                                    <div className='upload_promotion_cirtificate_right_detail d-block'>
                                        <div className='upload_instructions'>
                                            <ul>
                                                <li>
                                                    <span>{t('supportedVideoFormats')}</span>
                                                </li>
                                                <li>
                                                    <span>{t('recommendedAspectRatios')}</span>
                                                </li>
                                                <li>
                                                    <span>{t('videoFileSizeLimit2')}</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className='pt40'>
                                            <button className='all_btn height_46 width_125' onClick={handleVideoUpload}>{t('video')} {video ? t('replace') : t('attach')}</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleClose}>{t('cancelButt')}</button>
                    <button className='all_btn blue_btn width_64 height_46 ml10' onClick={handleIssue}>{t('issue')}</button>
                </div>

            </div>
        </Modal.Body>
    </>
}

export default ImageModal;