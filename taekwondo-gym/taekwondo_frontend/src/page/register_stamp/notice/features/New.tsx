import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import React, { useRef, useState } from 'react';
import { useSetAtom } from 'jotai/index';
import { useModal } from '../../../../common/hooks/useModal';
import NoticeAddModal from '../mod/NoticeAddModal';
import { PostV1GymNoticeApiForm } from '../../../../interface/stamp_admin_management';
import { usePostV1GymNotice } from '../../../../hooks/stamp_admin_management/usePostV1GymNotice';
import { useTranslation } from 'react-i18next';


const New = ({ handlePosted }: { handlePosted: () => {} }) => {

  const { t } = useTranslation();
  
  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  const showToast = useSetAtom(showToastAtom);
  const { handleModal } = useModal();

  const [topYn, setTopYn] = useState<string>('Y');
  const [displayYn, setDisplayYn] = useState<string>('N');
  const [displayStartYmd, setDisplayStartYmd] = useState<string>('');
  const [displayEndYmd, setDisplayEndYmd] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [cn, setCn] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);

  const handlePost = async () => {
    if (displayEndYmd !== null && new Date(displayStartYmd) > new Date(displayEndYmd)) {
      showToast({
        string: t('startDateAfterEnd'),
        type: 1,
      });
      return;
    }

    if (!title.trim()) {
      showToast({
        string: t('enterNoticeTitle'),
        type: 1,
      });
      return;
    }

    if (!cn.trim()) {
      showToast({
        string: t('enterNoticeContent'),
        type: 1,
      });
      return;
    }

    const body: PostV1GymNoticeApiForm = {
      gym_id: gym?.gymId ?? '',
      g_master_id: jwt?.sub ?? '',
      top_yn: topYn,
      display_yn: displayYn,
      cn: cn,
      file: file,
      title: title,
      display_start_ymd: displayStartYmd || null,
      display_end_ymd: displayEndYmd || null,
    };

    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <NoticeAddModal data={body} handlePosted={handlePosted} />,
      type: '',
      depth: 1,
    });
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>('');

  const handleAttachButtonClick = () => {
    fileInputRef?.current?.click();
  };

  const handleFileChange = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name); // 파일 이름 저장
    setFile(file);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  return (
    <div className="leftbar_contain">
      <h3>{t('createNotice')}</h3>
      <div className="leftbar_content">
        <div className="frm_row inline">
          <label className="form-label">{t('noticeVisible')}</label>
          <div className="radio_inline">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                value="Y"
                id="flexCheckDefault1"
                checked={displayYn === 'Y'}
                onChange={(e) => setDisplayYn(e.target.value)}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                {t('visible')}
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                value="N"
                checked={displayYn === 'N'}
                id="flexCheckDefault2"
                onChange={(e) => setDisplayYn(e.target.value)}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault2">
                {t('hidden')}
              </label>
            </div>
          </div>
        </div>
        <div className="frm_row inline mt-25px">
          <label className="form-label">{t('pinned')}</label>
          <div className="radio_inline">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                value="Y"
                id="flexCheckDefault3"
                checked={topYn === 'Y'}
                onChange={(e) => setTopYn(e.target.value)}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault3">
                {t('visible')}
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                value="N"
                id="flexCheckDefault4"
                checked={topYn === 'N'}
                onChange={(e) => setTopYn(e.target.value)}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault4">
                {t('hidden')}
              </label>
            </div>
          </div>
        </div>
        <div className="frm_row inline mt-25px">
          <label className="form-label">{t('displayPeriod')}</label>
          <div className="filter_date_range">
            <div className="input-group w-140px">
              <span className="input-group-text date m-0" role="button">
                <img
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                  alt=""
                />
              </span>
              <input
                placeholder={t('selectPeriod')}
                type="date"
                value={displayStartYmd}
                onChange={(e) => setDisplayStartYmd(e.target.value)}
                className="form-control ps-0 border-start-0"
              />
            </div>
            <span>~</span>
            <div className="input-group w-140px">
              <span className="input-group-text date m-0" role="button">
                <img
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                  alt=""
                />
              </span>
              <input
                placeholder={t('selectPeriod')}
                type="date"
                value={displayEndYmd}
                onChange={(e) => setDisplayEndYmd(e.target.value)}
                className="form-control ps-0 border-start-0"
              />
            </div>
            <div className="color_666 ms-10px f-16">
              {t('periodSelectNote')}
            </div>
          </div>
        </div>
      </div>
      <div className="divider mb-20px"> </div>

      <div className="leftbar_content">
        <div className="frm_row inline">
          <label className="form-label">{t('noticeTitle')}</label>
          <input
            placeholder={t('noticeTitle')}
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="frm_row inline align-items-start mt-25px">
          <label className="form-label mt-15px">{t('noticeContent')}</label>
          <div className="textarea_counter lg">
            <textarea
              placeholder={t('noticeContent')}
              className={`form-control ${cn?.length > 5000 && 'color-red'}`}
              value={cn}
              onChange={(e) => setCn(e.target.value)}
            ></textarea>
            <div>{cn?.length}/5000</div>
          </div>
        </div>
        <div className="frm_row inline mt-25px">
          <label className="form-label">{t('attachImage')}</label>
          <div className="notice_upload_prev">
            <div
              className={file ? 'prev_img2' : 'prev_img'}
              style={{
                background: `url(${previewUrl}) no-repeat center`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
            <div className="prev_info">
              <div>
                {t('pngJpgImage')}
                <br />
                {t('recommendedImageSize')}
                <br />{t('fileSizeLimit')}
              </div>
              <div className="">
                <span className="d-block mb-10px color_ab f-16">{fileName}</span>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
                <button className="all_btn w-110px h-46px" onClick={handleAttachButtonClick}>
                  {t('attachImage')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="leftbar_btns">
        <div className="w-100 d-flex align-items-center justify-content-end">
          <button className="btn btn-secondary w-95px h-46px" onClick={handlePost}>
            {t('register')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default New;
