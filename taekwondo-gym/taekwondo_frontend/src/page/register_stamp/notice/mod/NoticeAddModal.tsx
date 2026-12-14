import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import {
  deleteV1GymNotice,
  postV1GymNotice,
  postV1GymUpdateApi,
} from '../../../../api/stamp_admin_management';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useSetAtom } from 'jotai/index';
import { useAtomValue } from 'jotai';
import { PostV1GymNoticeApiForm } from '../../../../interface/stamp_admin_management';
import { usePostV1GymNotice } from '../../../../hooks/stamp_admin_management/usePostV1GymNotice';
import { useTranslation } from 'react-i18next';

const NoticeAddModal = ({
  data,
  handlePosted,
}: {
  data: PostV1GymNoticeApiForm;
  handlePosted: () => {};
}) => {

  const { t } = useTranslation();

  const { resetModal } = useModal();

  const mutation = usePostV1GymNotice(data, handlePosted);

  const handlePost = async () => {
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
          <h3 style={{ fontWeight: '700' }}>{t('confirmNoticePost')}</h3>
          <div className="btn_wrapper">
            <button className="btn btn-secondary w-64px" onClick={handleClose}>
              {t('cancelButt')}
            </button>
            <button className="btn btn-primary w-95px" onClick={handlePost}>
              {t('register2')}
            </button>
          </div>
        </div>
      </Modal.Body>
    </>
  );
};

export default NoticeAddModal;
