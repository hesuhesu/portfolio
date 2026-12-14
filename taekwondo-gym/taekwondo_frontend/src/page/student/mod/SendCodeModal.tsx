import Modal from 'react-bootstrap/Modal';
import { GymUserInfo } from '../../../interface/student_management';
import { useState } from 'react';
import SendCodeSpinner from './SendCodeSpinner';
import { showToastAtom } from '../../../common/state';
import {  useSetAtom } from 'jotai';
import { useModal } from '../../../common/hooks/useModal'; 
import { usePostV1CommonSendKakao } from '../../../hooks/common/usePostV1CommonSendKakao';
import { usePostV1StudentUpdateBySendCode } from '../../../hooks/student_management/usePostV1StudentUpdateBySendCode';
import { gymInfo, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { usePostV1CommonSendSms } from '../../../hooks/common/usePostV1CommonSendSms';
import { useTranslation } from 'react-i18next';




const SendCodeModal = ({ targetList }: { targetList: GymUserInfo[] }) => {

    const { t } = useTranslation();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isSending, setIsSending] = useState(false);
    const totalCount = targetList.length;
    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const { mutateAsync: postV1CommonSendKakao } = usePostV1CommonSendKakao();
    const { mutateAsync: postV1StudentUpdateBySendCode } = usePostV1StudentUpdateBySendCode();
    const { mutateAsync: postV1CommonSendSms } = usePostV1CommonSendSms();
    const gym = useAtomValue(gymInfo);
    const jwt = useAtomValue(jwtInfo);


    // const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  
    const handleSendAll = async (type: 'kakao' | 'sms') => {
        setIsSending(true);

        try {

            for (let i = 0; i < totalCount; i++) {
                const target = targetList[i];

                let res;

                if (type === 'kakao') {
                    res = await postV1CommonSendKakao({
                        kakao_se: 'A',
                        kakao_to: target.GYM_USER_MBL || '',
                        gym_user_invite_code: target.GYM_USER_INVITE_CODE || '',
                    });
                } else if (type === 'sms') {
                    res = await postV1CommonSendSms({
                        sms_to: target.GYM_USER_MBL || '',
                        sms_se: 'E',
                        sms_cert_cd: target.GYM_USER_INVITE_CODE ?? undefined,
                    });
                }
                // const res = await postV1CommonSendKakao({
                //     kakao_se: 'A',
                //     kakao_to: target.GYM_USER_MBL || '',
                //     gym_user_invite_code: target.GYM_USER_INVITE_CODE || '',
                // });

                if (Number(res?.data?.code) !== 1000) {
                    throw new Error(t('bulkInviteAllFailed', {name : target.GYM_USER_NAME}));
                }
                const updateRes = await postV1StudentUpdateBySendCode({
                    gym_id: gym?.gymId || '',
                    g_master_id: jwt?.sub || '',
                    gym_user_seq: target.GYM_USER_SEQ || 0,
                    gym_user_srvc_stts: 'B'
                });

                if (Number(updateRes?.data?.code) !== 1000) {
                    throw new Error(t('updateFailed', {name : target.GYM_USER_NAME}));
                }
                setCurrentIndex(i + 1);
            }

            showToast({
                string: t('sendAllComplete'),
                type: 0,
                delay: 5000,
            });

        } catch (error) {
            showToast({
                string: error instanceof Error ? error.message : t('sendError'),
                type: 1,
            });
        } finally {
            setIsSending(false);
            resetModal(1);
        }
    };


    return (
        <>
            <Modal.Header closeButton className='border-0'></Modal.Header>
                <Modal.Header className='justify-content-center border-0 py-0'>
                <Modal.Title id="contained-modal-title-vcenter" className="popupHeader center">
                    {t('bulkInviteAll')}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="flex flex-col items-center py-4">
                <button
                    className="all_btn blue_btn mb-4"
                    style={{ width: '240px', height: '48px', fontSize: '16px', fontWeight: '600' }}
                    disabled={isSending}
                    onClick={() => handleSendAll('kakao')}
                >
                    {t('sendKakao')}
                </button>
                <button
                    className="all_btn gray_btn"
                    style={{ width: '240px', height: '48px', fontSize: '16px', fontWeight: '600' }}
                    disabled={isSending}
                    onClick={() => handleSendAll('sms')}
                >
                    {t('sendSms')}
                </button>
            </Modal.Body>
             <Modal.Footer className="popup_footer flex justify-content-center border-0">
                {t('bulkInviteInfo')}
            </Modal.Footer>

            {isSending && (
                <SendCodeSpinner fullscreen currentIndex={currentIndex} totalCount={totalCount} />
            )}

           
        </>

    );
}

export default SendCodeModal;
