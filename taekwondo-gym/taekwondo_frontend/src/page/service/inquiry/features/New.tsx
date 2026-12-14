import React, { ChangeEvent, useRef, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai/index';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useModal } from '../../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import AddModal from '../mod/AddModal';
import { useTranslation } from 'react-i18next';
import { usePostV1GymInquiry } from '../../../../hooks/service_admin_management/usePostV1GymInquiry';

interface FormValues {
  subject: string;
  question: string;
  file: File | null;
}

const New = ({ handlePosted }: { handlePosted: () => void }) => {
  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  const showToast = useSetAtom(showToastAtom);
  const { handleModal } = useModal();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setValue,
  } = useForm<FormValues>({ defaultValues: { file: null } });
  const [file, setFile] = useState([]);

  const mutation = usePostV1GymInquiry(
    {
      gym_id: gym?.gymId!,
      g_master_id: jwt?.sub!,
      subject: getValues('subject'),
      question: getValues('question'),
      inquiry_file: getValues('file'),
    },
    handlePosted,
  );

  const handlePost = () => {
    if (!getValues('subject').trim()) {
      showToast({ string: t('enterInquiryTitle'), type: 1 });
      return;
    }

    if (!getValues('question').trim()) {
      showToast({ string: t('enterInquiryContent'), type: 1 });
      return;
    }

    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <AddModal handleSubmit={handleSubmit(() => mutation.mutate())} />,
      type: '',
      depth: 1,
    });
  };

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | undefined>('');
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleAttachButtonClick = () => {
    fileRef?.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e?.target?.files?.[0];
    if (!file) return;

    setFileName(file.name); // 파일 이름 저장
    setValue('file', file);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  return (
    <div className="service_management_container_right">
      <div className="leftbar_content">
        <div className="frm_row inline">
          <label className="form-label">{t('inquiryTitle')}</label>
          <input
            placeholder={t('inquiryTitle')}
            type="text"
            className="form-control"
            {...register('subject')}
          />
        </div>
        <div className="frm_row inline align-items-start pt30">
          <label className="form-label mt-15px">{t('inquiryContent')}</label>
          <div className="textarea_counter lg">
            <textarea
              placeholder={t('inquiryContent')}
              className={`form-control ${watch('question')?.length > 1500 && 'color_red'}`}
              {...register('question')}
            />
            <div className="textarea_counter_limit">{watch('question')?.length}/1500</div>
          </div>
        </div>
        <div className="frm_row inline pt30 align-items-start">
          <label className="form-label pt12">{t('attachImage')}</label>
          <div className="notice_upload_prev">
            <div className="prev_img">
              {previewUrl ? (
                <div
                  className={file ? 'prev_img2' : 'prev_img'}
                  style={{
                    background: `url(${previewUrl}) no-repeat center`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                ></div>
              ) : (
                <div className="prev_img_icon">
                  <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_cam.png`} alt="" />
                </div>
              )}
            </div>
            <div className="prev_info">
              <div>
                {t('fileSizeLimit')}
                <br /> {t('maxUploadCount1')}
              </div>
              <div>
                {fileName && <span className="d-block mb-10px color_ab f-16">{fileName}</span>}
                <input
                  type="file"
                  accept="image/*"
                  {...register('file')}
                  ref={(e) => {
                    register('file').ref(e);
                    fileRef.current = e;
                  }}
                  onChange={(e) => {
                    register('file').onChange(e);
                    handleFileChange(e);
                  }}
                  style={{ display: 'none' }}
                />
                <button className="all_btn height_46 width_109" onClick={handleAttachButtonClick}>
                  {t('attachImage')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="leftbar_btns">
        <div className="w-100 d-flex align-items-center justify-content-end">
          <button
            className={`all_btn ${watch('subject')?.trim() && watch('question')?.trim() ? 'blue_btn' : 'light_blue_btn'} height_46 width_92`}
            onClick={handlePost}
          >
            {t('makeInquiry')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default New;
