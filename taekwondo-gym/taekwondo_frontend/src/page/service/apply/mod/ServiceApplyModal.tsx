import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1GymServiceApply } from "../../../../hooks/stamp_subscribe_service_register/usePostV1GymServiceApply";
import { gymInfo, jwtInfo } from "../../../../common/state";
import { useAtomValue } from "jotai";
import { useTranslation } from 'react-i18next';

const ServiceApplyModal = () => {

  const { t } = useTranslation();

  const { resetModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const { mutate: postV1GymServiceApply } = usePostV1GymServiceApply(t('serviceApplicationComplete'));

  const handleClose = () => resetModal(1);
  const handleApply = () => {
    postV1GymServiceApply({
      g_master_id: jwt?.sub ?? null,
      gym_id: gym?.gymId ?? null
    }, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) resetModal(1);
      }
    });
  }

  return <>
    <Modal.Body className="custom_popup list_screen_failed_popup">
      <button
        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
        onClick={handleClose}
      >
        <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
      </button>

      <div className="custom_popup_body">
        <h2 className="mb-0">{t('serviceApplyLabel')}</h2>
        <div className="custom_popup_detail">
          <p>
            {t('freeTrialInfo1')}
            <br />
            {t('freeTrialInfo1')}
            <br />
            {t('freeTrialInfo1')}&nbsp;
            <a href="" className="a-line-none">
              {t('freeTrialInfo1')}
            </a>
            {t('freeTrialInfo1')}
          </p>
        </div>
        <div className="custom_table_btn pt30">
          <button className="all_btn light_blue_btn width_64 height_46" onClick={handleClose}>{t('cancelButt')}</button>
          <button
            className="all_btn blue_btn width_95 height_46 ml10"
            onClick={handleApply}
          >
            {t('applyButt')}
          </button>
        </div>
      </div>
    </Modal.Body>
  </>
}

export default ServiceApplyModal;