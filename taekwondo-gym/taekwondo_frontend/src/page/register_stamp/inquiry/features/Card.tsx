import React from 'react';
import { GetV1StudentInquiryResForm } from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const Card = ({
  data,
  onClick,
  selectedSeq,
}: {
  data: GetV1StudentInquiryResForm;
  onClick: (e: any) => void;
  selectedSeq: number | null;
}) => {

  const { t } = useTranslation();

  return (
    <li onClick={onClick}>
      <div>
        <div className="notice_title" style={selectedSeq === data?.seq ? { color: '#2B73FB' } : {}}>
          {data?.title}
        </div>
        <div className="notice_desc_div">
          <div className="notice_date">
            <img
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
              alt=""
            />
            {t('createdAt')} &nbsp;{data?.reg_dt}
          </div>
          <button
            className="btn btn-outline-primary w-80px h-38px"
            style={{ position: 'absolute', right: 10 }}
          >
            {t('pendingReply')}
          </button>
        </div>
      </div>
    </li>
  );
};

export default Card;
