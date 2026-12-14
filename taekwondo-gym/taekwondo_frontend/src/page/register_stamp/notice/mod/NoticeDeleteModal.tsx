import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../common/hooks/useModal';
import { deleteV1GymNotice } from '../../../../api/stamp_admin_management';
import { showToastAtom } from '../../../../common/state';
import { useSetAtom } from 'jotai/index';
import { DeleteV1GymNoticeApiForm } from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const NoticeDeleteModal = ({
  data,
  handleDeleted,
}: {
  data: DeleteV1GymNoticeApiForm;
  handleDeleted: (seq: number | null) => void;
}) => {

  const { t } = useTranslation();

  const { resetModal } = useModal();
  const showToast = useSetAtom(showToastAtom);

  const handleCancel = () => {
    resetModal(1);
  };

  const handleDelete = async () => {
    const res = await deleteV1GymNotice({
      seq: data?.seq,
      gym_id: data?.gym_id,
      g_master_id: data?.g_master_id,
    });

    if (res?.status === 200) {
      showToast({ string: t('noticeDeleteSuccess'), type: 0 });
      handleDeleted(data?.seq);
    } else {
      showToast({ string: '공지사항을 삭제하는데 실패하였습니다.', type: 1 });
    }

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
          <h3 style={{ fontWeight: '700' }}>{t('noticeDeleteFail')}</h3>
          <div className="btn_wrapper">
            <button className="btn btn-secondary w-64px" onClick={handleCancel}>
              {t('cancelButt')}
            </button>
            <button className="btn btn-primary w-95px" onClick={handleDelete}>
              {t('delButt2')}
            </button>
          </div>
        </div>
      </Modal.Body>
    </>
  );
};

export default NoticeDeleteModal;
