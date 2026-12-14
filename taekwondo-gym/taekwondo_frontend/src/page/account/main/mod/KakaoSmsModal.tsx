import { Modal } from "react-bootstrap";
import { PostV1GymAdmSelectFormItem } from "../../../../interface/account";
import { useModal } from "../../../../common/hooks/useModal";
import { useTranslation } from 'react-i18next';
import { usePostV1CommonSendKakao } from "../../../../hooks/common/usePostV1CommonSendKakao";
import { usePostV1GymAdmResetSns } from "../../../../hooks/account/usePostV1GymAdmResetSns";
import CommonModal from "../../../../common/mod/CommonModal";
import { showToastAtom } from "../../../../common/state";
import { useSetAtom } from "jotai";

const KakaoSmsModal = ({ type, item }: { type: string, item: PostV1GymAdmSelectFormItem }) => {

    const { t } = useTranslation();

    const { handleModal, resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const { mutate: postV1GymAdmResetSns } = usePostV1GymAdmResetSns();

    const handleClose = () => resetModal(1);
    const handleSend = () => {
        postV1GymAdmResetSns({
            g_master_id: item.G_MASTER_ID,
            gym_id: item.GYM_ID,
            gym_adm_id: item.GYM_ADM_ID,
            sns_se: type === 'kakao' ? 'A' : 'B', // A: 카카오톡, B: 문자
        }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    showToast({
                        string: t('idPwSendSuccess', { method: type === 'kakao' ? t('kakao') : t('sms') }),
                        type: 0,
                    })
                    resetModal(1);

                }
            }
        });
    };

    return <>
        <Modal.Body className="custom_popup list_screen_failed_popup">
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>
            <div className="custom_popup_body">
                <h2 className="mb-0 line_height_34 pb-0">
                    {t('sendLoginInfo1')} <br /> {t('sendLoginInfo2')}
                </h2>

                <div className="custom_popup_detail">
                    <p>
                        {t('loginInfoSent1')} &nbsp;
                    </p>
                    <p>{t('loginInfoSent2')}</p>
                </div>

                <div className="custom_table_btn pt-0">
                    <button className="all_btn light_blue_btn width_64 height_46" onClick={handleClose}>
                        {t('cancelButt')}
                    </button>
                    <button className="all_btn blue_btn width_78 height_46 ml10" onClick={handleSend}>
                        {t('sendButt')}
                    </button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default KakaoSmsModal;