import React, { useEffect, useState } from 'react';
import { getV1StudentInquiryImage } from '../../../../api/stamp_admin_management';
import { useAtomValue } from 'jotai';
import { gymInfo } from '../../../../common/state';
import { useModal } from '../../../../common/hooks/useModal';
import InquiryDeleteModal from '../mod/InquiryDeleteModal';
import { postV1StudentSelectApi } from '../../../../api/student_management';
import {
  GetV1StudentInquiryResForm,
  StudentInquiryAuthorForm,
} from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const Content = ({
  data,
  handleDeleted,
}: {
  data: GetV1StudentInquiryResForm;
  handleDeleted: () => void;
}) => {

  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { handleModal } = useModal();
  const [student, setStudent] = useState<StudentInquiryAuthorForm | null>(null);

  const fetchImage = async () => {
    if (!gym?.gymId || !data?.seq) return;

    const res = await getV1StudentInquiryImage({ seq: data?.seq, gym_id: gym?.gymId });
    if (res.status === 200) {
      const data = res?.data;
      if (data) {
        const blob = new Blob([data], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
      }
    }
  };

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <InquiryDeleteModal data={data} handleDeleted={handleDeleted} />,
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
    setImageUrl(null);
    fetchImage();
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
              <img src={`${import.meta.env.VITE_URL_PATH} /assets/icons/icon_b2.png`} alt="" />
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
              src={`${import.meta.env.VITE_URL_PATH} /assets/icons/icon_input_calendar.png`}
              alt=""
            />
            {t('createdAt')} &nbsp;{data?.reg_dt?.slice(0, 10)}
          </div>
        </div>

        <div className="notice_desc">
          <p>
            {data?.cn?.split('\n').map((line, index) => (
              <React.Fragment key={index}>
                {line}
                <br />
              </React.Fragment>
            ))}
            {imageUrl && <img src={imageUrl} alt="" />}
          </p>
        </div>
        <div className="divider"></div>
        <div className="reply_area">
          <img src={`${import.meta.env.VITE_URL_PATH} /assets/icons/icon_reply.png`} alt="" />
          <div>
            {data?.answer?.split('\n').map((line, index) => (
              <React.Fragment key={index}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="divider"></div>
        <div className="d-flex align-items-center justify-content-end mt-20px">
          <button className="btn btn-light w-95px h-46px" onClick={handleDelete}>
            {t('inquiryDelete')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Content;
