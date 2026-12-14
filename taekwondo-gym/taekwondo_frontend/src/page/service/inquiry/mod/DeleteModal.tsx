import { useTranslation } from 'react-i18next';
import { useDeleteV1GymInquiry } from '../../../../hooks/service_admin_management/useDeleteV1GymInquiry';
import { useModal } from '../../../../common/hooks/useModal';
import { Modal } from 'react-bootstrap';

const DeleteModal = ({
  inqSeq,
  handleDeleted,
}: {
  inqSeq: number | null;
  handleDeleted: () => void;
}) => {
  const { t } = useTranslation();

  const { resetModal } = useModal();

  const mutation = useDeleteV1GymInquiry(inqSeq, handleDeleted);

  const handleDelete = async () => {
    mutation.mutate();
    resetModal(1);
  };

  const handleClose = () => {
    resetModal(1);
  };

  return (
    <Modal.Body>
      <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}>
        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" />
      </button>
      <div className="modal_alert_wrap h-184px mh-unset align-items-center justify-content-center">
        <h3 style={{ fontWeight: '700' }}>
          {t('confirmDeleteInquiry1')}
          <br />
          {t('confirmDeleteInquiry2')}
        </h3>
        <div className="btn_wrapper">
          <button className="btn btn-secondary w-64px" onClick={handleClose}>
            {t('cancelButt')}
          </button>
          <button className="btn btn-primary w-95px" onClick={handleDelete}>
            {t('delButt2')}
          </button>
        </div>
      </div>
    </Modal.Body>
  );
};

export default DeleteModal;
