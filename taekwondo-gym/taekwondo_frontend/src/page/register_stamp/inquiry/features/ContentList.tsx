import React from 'react';
import { GetV1StudentInquiryResForm } from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const ContentList = ({
  list,
  setSelectedSeq,
  selectedSeq,
}: {
  list: GetV1StudentInquiryResForm[];
  setSelectedSeq: (seq: number) => void;
  selectedSeq: number | null;
}) => {

  const { t } = useTranslation();

  return (
    <div className="list_notices no_btn">
      <ul>
        {list.map((e) => (
          <li onClick={() => setSelectedSeq(e?.seq)}>
            <div>
              <div
                className="notice_title"
                style={selectedSeq === e?.seq ? { color: '#2B73FB' } : { color: 'black' }}
              >
                {e?.title}
              </div>
              <div className="notice_desc_div">
                <div className="notice_date">
                  <img
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                    alt=""
                  />
                  {t('createdAt')} &nbsp;{e?.reg_dt?.slice(0, 10)}
                </div>
                {e?.answer === null ? (
                  <button
                    className="btn btn-outline-primary w-80px h-38px"
                    style={{ position: 'absolute', right: 10 }}
                  >
                    {t('pendingReply')}
                  </button>
                ) : (
                  <button
                    className="all_btn width_80 height_38 p10 fs14"
                    style={{ position: 'absolute', right: 10 }}
                  >
                    {t('replyCompleted')}
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContentList;
