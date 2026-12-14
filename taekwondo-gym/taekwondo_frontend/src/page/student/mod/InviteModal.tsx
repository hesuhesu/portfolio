import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';
import { usePostV1CommonSendSms } from '../../../hooks/common/usePostV1CommonSendSms';
import { GymUserInfo, PostV1StudentUpdateApiForm } from '../../../interface/student_management';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../../common/state';
import { usePostV1StudentSelect } from '../../../hooks/student_management/usePostV1StudentSelect';
import { useGetV1StudentStudentPhotoView } from '../../../hooks/student_management/useGetV1StudentStudentPhotoView';
import { usePostV1StudentUpdate } from '../../../hooks/student_management/usePostV1StudentUpdate';
import { useTranslation } from 'react-i18next';
import { usePostV1CommonSendKakao } from '../../../hooks/common/usePostV1CommonSendKakao';

interface PhotoReqData {
  gym_id: string;
  student_id: string;
  gym_user_img: string;
}

function InviteModal({ data, select }: { data: GymUserInfo, select: string }) {

  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms();
  const { resetModal } = useModal();
  const [photoReqData, setPhotoReqData] = useState<PhotoReqData>({ gym_id: gym?.gymId || '', student_id: '', gym_user_img: '' });
  const [img, setImg] = useState<File | null>(null);
  const { data: postV1StudentSelect } = usePostV1StudentSelect({ g_master_id: jwt?.sub || null, gym_id: gym?.gymId || null, gym_user_seq: data?.GYM_USER_SEQ !== undefined ? String(data?.GYM_USER_SEQ) : undefined });
  const { data: getV1StudentStudentPhotoView } = useGetV1StudentStudentPhotoView(photoReqData);
  const { mutate: postV1CommonSendKakao } = usePostV1CommonSendKakao();
  const { mutate: postV1StudentUpdate } = usePostV1StudentUpdate();

  useEffect(() => {
    const info = postV1StudentSelect?.info?.[0];
    if (!info) return;

    setPhotoReqData({
      ...photoReqData,
      student_id: info.STUDENT_ID,
      gym_user_img: info.GYM_USER_IMG
    });

  }, [postV1StudentSelect]);

  useEffect(() => {
    const info = postV1StudentSelect?.info?.[0];

    const hasValidImage =
      info?.GYM_USER_IMG &&
      getV1StudentStudentPhotoView instanceof Blob &&
      getV1StudentStudentPhotoView.size > 0;

    if (!hasValidImage) return;

    const url = URL.createObjectURL(getV1StudentStudentPhotoView);

    // 확장자 분리
    const rawFileName = info.GYM_USER_IMG;
    const dotIndex = rawFileName.lastIndexOf('.');
    const extension = dotIndex !== -1 ? rawFileName.slice(dotIndex) : ''; // .jpg, .png 등

    // 언더바 기준으로 앞부분 추출
    const baseName = rawFileName.split('_')[0];

    // 최종 파일명
    const cleanFileName = `${baseName}${extension}`;

    console.log("info?.GYM_USER_IMG.split('_')[0] : ", cleanFileName);
    const file = new File(
      [getV1StudentStudentPhotoView],
      cleanFileName,
      {
        type: getV1StudentStudentPhotoView.type || 'image/jpeg',
        lastModified: Date.now(),
      }
    );
    setImg(file);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [getV1StudentStudentPhotoView, postV1StudentSelect]);

  const handleSend = () => {

    const fixedData: PostV1StudentUpdateApiForm = {
      gym_id: gym?.gymId || '',
      g_master_id: jwt?.sub || '',
      gym_user_seq: data?.GYM_USER_SEQ || 0,
      gym_user_name: data?.GYM_USER_NAME || '',
      gym_user_brth_ymd: data?.GYM_USER_BRTH_YMD || '',
      gym_user_ntn_cd: data?.GYM_USER_NTN_CD || '',
      gym_user_dan: data?.GYM_USER_DAN,
      gym_user_poom: data?.GYM_USER_POOM,
      gym_user_geub: data?.GYM_USER_GEUB || '',
      gym_user_mbl: data?.GYM_USER_MBL || '',
      gym_user_eml: data?.GYM_USER_EML || '',
      gym_user_entry_ymd: data?.GYM_USER_ENTRY_YMD || '',
      gym_user_pmt_d: data?.GYM_USER_PMT_D || '',
      gym_user_memo: data?.GYM_USER_MEMO || '',
      gym_user_srvc_stts: 'B', // 상태는 'A'로 설정
      gym_biz_reg_img_file: img,
    }

    if (select === '카카오톡') {
      postV1CommonSendKakao({
        kakao_se: 'A',
        kakao_to: data?.GYM_USER_MBL || '',
        gym_user_invite_code: data?.GYM_USER_INVITE_CODE || '',
      }, {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            postV1StudentUpdate(fixedData, {
              onSuccess: () => {
                if (Number(res?.data?.code) === 1000) {
                  resetModal(1);
                }
              },
            });
          }
        }
      });
    }
    else if (select === 'SMS') {
      postV1CommonSendSms({
        sms_to: data?.GYM_USER_MBL,
        sms_se: "E",
        sms_cert_cd: data?.GYM_USER_INVITE_CODE ?? undefined
      }, {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            postV1StudentUpdate(fixedData, {
              onSuccess: () => {
                if (Number(res?.data?.code) === 1000) {
                  resetModal(1);
                }
              },
            });
          }
        }
      });
    }
  };

  const handleClose = () => resetModal(1);

  return (
    <Modal.Body>
      <button
        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
        onClick={handleClose}
      >
        <img
          alt=""
          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
        />
      </button>

      <div className="invite_confirmation_alert_body">
        <h3 className='mb-0'> {t('inviteTNectApp')} </h3>
        <p className='mb-0'>{t('registered')} <span className='color_blue'>[{data?.GYM_USER_NAME}]</span> {t('invitationSentTo', { select: select })}</p>
        <div className='d-flex align-items-center justify-content-center gap-2'>
          <button className='all_btn light_blue_btn width_64' onClick={handleClose}> {t('cancelButt')} </button>
          <button className='all_btn blue_btn width_78' onClick={handleSend}> {t('sendButt')} </button>
        </div>
      </div>
    </Modal.Body>
  );
}

export default InviteModal;
