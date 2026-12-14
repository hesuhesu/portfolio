import React from 'react';
import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../common/hooks/useModal';
import { useTranslation } from 'react-i18next';

const AddModal = ({ handleSubmit }: { handleSubmit: () => void }) => {

  const { t } = useTranslation();

  const { resetModal } = useModal();

  const handlePost = async () => {
    handleSubmit();
    resetModal(1);
    // const res = await postV1GymInquiryCreate(data);
    //
    // if (res.status === 200) {
    //   showToast({ string: '공지가 정상적으로 등록되었습니다.', type: 0 });
    //   handlePosted();
    // } else {
    //   showToast({
    //     string: res.data?.data?.message,
    //     type: 1,
    //   });
    // }
    //
    // resetModal(1);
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
        <h3 style={{ fontWeight: '700' }}>{t('noEditAfterInquiry')}</h3>
        <div className="btn_wrapper">
          <button className="btn btn-secondary w-64px" onClick={handleClose}>
            {t('cancelButt')}
          </button>
          <button className="btn btn-primary w-95px" onClick={handlePost}>
            {t('register')}
          </button>
        </div>
      </div>
    </Modal.Body>
  );
};

export default AddModal;
