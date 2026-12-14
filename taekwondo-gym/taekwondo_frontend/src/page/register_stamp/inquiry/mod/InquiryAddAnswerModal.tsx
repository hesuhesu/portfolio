import React from 'react';
import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';
import { postV1StudentInquiryAnswer } from '../../../../api/stamp_admin_management';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { GetV1StudentInquiryResForm } from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const InquiryAddAnswerModal = ({
  data,
  handlePostedAnswer,
  answer,
}: {
  data: GetV1StudentInquiryResForm;
  handlePostedAnswer: (seq: number) => void;
  answer: string | null;
}) => {

  const { t } = useTranslation();

  const { resetModal } = useModal();
  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  const showToast = useSetAtom(showToastAtom);

  const handleClose = () => resetModal(1);

  const handlePost = async () => {
    const res = await postV1StudentInquiryAnswer({
      seq: data?.seq,
      gym_id: gym?.gymId || '',
      g_master_id: jwt?.sub || '',
      answer: answer || '',
    });

    console.log(res);

    if (res.status === 200) {
      showToast({ string: t('answerRegisterSuccess'), type: 0 });
      handlePostedAnswer(data?.seq);
    } else {
      showToast({ string: t('answerRegisterFail'), type: 1 });
    }

    resetModal(1);
  };

  return (
    <Modal.Body className="custom_popup list_screen_failed_popup">
      <button
        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
        onClick={handleClose}
      >
        <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
      </button>
      <div className="custom_popup_body">
        <h2 className="mb-0 line_height_34 pb-0" style={{ fontWeight: '700' }}>
          {t('answerEditNotAllowed')}
        </h2>

        <div className="custom_table_btn">
          <button className="all_btn light_blue_btn width_64 height_46" onClick={handleClose}>
            {t('cancelButt')}
          </button>
          <button className="all_btn blue_btn width_95 height_46 ml10" onClick={handlePost}>
            {t('register')}
          </button>
        </div>
      </div>
    </Modal.Body>
  );
};

export default InquiryAddAnswerModal;
