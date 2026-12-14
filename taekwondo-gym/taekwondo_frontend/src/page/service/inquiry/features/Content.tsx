import React from 'react';
import { GetV1GymInquiryListRes } from '../../../../interface/service_admin_management';
import { useModal } from '../../../../common/hooks/useModal';
import DeleteModal from '../mod/DeleteModal';
import { useTranslation } from 'react-i18next';
import { useGetV1GymInquiryFileView } from '../../../../hooks/service_admin_management/useGetV1GymInquiryFileView';

const Content = ({
  data,
  handleDeleted,
}: {
  data: GetV1GymInquiryListRes;
  handleDeleted: () => void;
}) => {
  if (!data) return null;

  const { t } = useTranslation();

  const { handleModal } = useModal();

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <DeleteModal inqSeq={data?.INQ_SEQ} handleDeleted={handleDeleted} />,
      type: '',
      depth: 1,
    });
  };

  const { data: imageUrl } = useGetV1GymInquiryFileView(data);

  return (
    <div className="service_management_container_right">
      <h2 className="page_title">{t('inquiryDetail')}</h2>
      <div className="notice_greybox">
        <h4>{data?.SUBJECT}</h4>
        <div className="notice_date">
          <div className="notice_date_icon">
            <img
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
              alt=""
            />
          </div>
          <p>
            {t('createdAt')}
            <span>{data?.REG_DT?.slice(0, 10)}</span>
          </p>
        </div>
      </div>
      <div className="message_from_user">
        <p>
          {data?.QUESTION?.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
      </div>
      <div className="frm_row inline align-items-start border_bottom pl30 pb106">
        {imageUrl && (
          <div className="notice_upload_prev">
            <div className="prev_img">
              <img src={`${imageUrl}`} alt="" />
            </div>
            <div className="prev_info">
              <span>{data?.FILE_LIST?.[0].FILE_NM}</span>
            </div>
          </div>
        )}
      </div>

      {data?.ANSWER && (
        <div className="response_inquiry">
          <div className="response_inquiry_icon">
            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_reply.png`} alt="" />
          </div>
          <div className="response_inquiry_text">
            <p>
              {data?.ANSWER?.split('\n').map((line, index) => (
                <React.Fragment key={index}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      )}
      <div className="d-flex justify-content-end pt100">
        <button className="all_btn height_46 width_95" onClick={handleDelete}>
          {t('inquiryDelete')}
        </button>
      </div>
    </div>
  );
};

export default Content;
