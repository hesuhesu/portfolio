import React, { useEffect, useState } from 'react';
import { getV1StudentInquiryImage } from '../../../../api/stamp_admin_management';
import { useAtomValue, useSetAtom } from 'jotai';
import { gymInfo, showToastAtom } from '../../../../common/state';
import { useModal } from '../../../../common/hooks/useModal';
import { postV1StudentSelectApi } from '../../../../api/student_management';
import InquiryAddAnswerModal from '../mod/InquiryAddAnswerModal';
import { GetV1StudentInquiryResForm } from '../../../../interface/stamp_admin_management';
import { GymUserInfo } from '../../../../interface/student_management';
import { useTranslation } from 'react-i18next';

const ContentNoAnswer = ({
  data,
  handlePostedAnswer,
}: {
  data: GetV1StudentInquiryResForm;
  handlePostedAnswer: (seq: number) => void;
}) => {

  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const showToast = useSetAtom(showToastAtom);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const { handleModal } = useModal();
  const [student, setStudent] = useState<GymUserInfo | null>(null);
  const [answer, setAnswer] = useState('');

  const fetchImage = async () => {
    const res = await getV1StudentInquiryImage({ seq: data?.seq, gym_id: gym!.gymId! });
    if (res.status === 200) {
      const data = res?.data;
      if (data) {
        const blob = new Blob([data], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
      }
    }
  };

  const handlePostAnswer = () => {
    if (!answer.trim()) {
      showToast({ string: t('enterAnswerContent'), type: 1 });
      return;
    }

    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: (
        <InquiryAddAnswerModal
          data={data}
          handlePostedAnswer={handlePostedAnswer}
          answer={answer}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const fetchStudent = async () => {
    const res = await postV1StudentSelectApi({
      g_master_id: data?.g_master_id,
      gym_id: data?.gym_id,
      gym_user_seq: String(data?.gym_user_seq),
    });

    if (res.status === 200) {
      setStudent(res?.data?.data?.info?.[0]);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [data?.seq]);

  useEffect(() => {
    setImageUrl(undefined);
    if (gym?.gymId && data?.seq && data?.file) {
      fetchImage();
    }
  }, [gym?.gymId, data?.seq, data?.file]);

  return (
    <div className="leftbar_contain pt-0">
      <div className="blue_top sm">
        <div className="content_wrapper_top">
          <div className="title">{t('inquirerInfo')}</div>
          <ul>
            <li>
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b1.png`} alt="" />
              <div>
                {t('student')}<span>{student?.GYM_USER_NAME}</span>
              </div>
            </li>
            <li>
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b2.png`} alt="" />
              <div>
                {t('phoneLabel2')}<span>{student?.GYM_USER_MBL}</span>
              </div>
            </li>
            <li>
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_b3.png`} alt="" />
              <div>
                {t('birthDayLabel')}<span>{student?.GYM_USER_BRTH_YMD}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="p-20px">
        <h1 className="page_title mt-5px">{t('StdInquiryDetail')}</h1>

        <div className="notice_greybox">
          <div className="line1">{data?.title}</div>
          <div className="line2">
            <img
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
              alt=""
            />
            {t('createdAt')} &nbsp;{data?.reg_dt?.slice(0, 10)}
          </div>
        </div>

        <div className="frm_row inline align-items-start mt-25px">
          <label className="form-label mt-15px">{t('inquiryContent')}</label>
          <textarea
            placeholder={t('enterInquiryContent')}
            className="form-control h-140px no-resize"
            value={data?.cn}
          />
        </div>

        <div className="frm_row inline mt-25px align-items-start">
          <label className="form-label mt-15px">{t('attachedImage')}</label>
          <div className="notice_upload_prev">
            <div
              className={`${imageUrl ? 'prev_img2' : 'prev_img'} attach`}
              style={{
                background: `url(${imageUrl}) no-repeat center`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
            {data?.file && (
              <div className="prev_info">
                <div>
                  <span className="d-block mb-10px color_ab f-16">{data?.file_nm}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="frm_row inline align-items-start mt-25px">
          <label className="form-label mt-15px">{t('inquiryAnswer')}</label>
          <div className="textarea_counter">
            <textarea
              placeholder={t('enterAnswerContent')}
              className="form-control"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <div>{answer.length}/5000</div>
          </div>
        </div>

        <div className="d-flex justify-content-end mt-20px">
          <button className="btn btn-primary w-64px h-46px" onClick={handlePostAnswer}>
            {t('answerButt')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentNoAnswer;
