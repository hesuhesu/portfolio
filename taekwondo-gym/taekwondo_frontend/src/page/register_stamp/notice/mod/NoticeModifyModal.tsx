import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../common/hooks/useModal';
import { patchV1GymNotice } from '../../../../api/stamp_admin_management';
import { showToastAtom } from '../../../../common/state';
import { useSetAtom } from 'jotai/index';
import { PatchV1GymNoticeApiForm } from '../../../../interface/stamp_admin_management';
import { usePatchV1GymNotice } from '../../../../hooks/stamp_admin_management/usePatchV1GymNotice';
import { useTranslation } from 'react-i18next';

const NoticeModifyModal = ({
  data,
  handlePatched,
}: {
  data: PatchV1GymNoticeApiForm;
  handlePatched: () => void;
}) => {

  const { t } = useTranslation();

  const { resetModal } = useModal();

  const mutation = usePatchV1GymNotice(data, handlePatched);

  const handleCancel = () => {
    resetModal(1);
  };

  const handlePatch = async () => {
    mutation.mutate();
    resetModal(1);
  };

  const handleClose = () => {
    resetModal(1);
  };

  return (
    <>
      <Modal.Body>
        <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}>
          <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" />
        </button>
        <div className="modal_alert_wrap h-184px mh-unset align-items-center justify-content-center">
          <h3 style={{ fontWeight: '700' }}>{t('confirmUpdateNotice')}</h3>
          <div className="btn_wrapper">
            <button className="btn btn-secondary w-64px" onClick={handleCancel}>
              {t('cancelButt')}
            </button>
            <button className="btn btn-primary w-95px" onClick={handlePatch}>
              {t('updateButt')}
            </button>
          </div>
        </div>
      </Modal.Body>
    </>
  );
};

export default NoticeModifyModal;
