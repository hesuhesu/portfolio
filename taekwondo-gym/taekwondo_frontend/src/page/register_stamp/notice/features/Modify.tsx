import React, { useEffect, useRef, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai/index';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useModal } from '../../../../common/hooks/useModal';
import { getV1GymNoticeImage } from '../../../../api/stamp_admin_management';
import NoticeModifyModal from '../mod/NoticeModifyModal';
import { RightView } from '../enums/RightView';
import { getMimeTypeFromFilename } from '../../../../utils/imageUtils';
import {
  GetV1GymNoticeResForm,
  PatchV1GymNoticeApiForm,
} from '../../../../interface/stamp_admin_management';
import { useGetV1GymNoticeFileView } from '../../../../hooks/stamp_admin_management/useGetV1GymNoticeFileView';
import { useTranslation } from 'react-i18next';

const Modify = ({
  data,
  setRightView,
  handlePatched,
}: {
  data: GetV1GymNoticeResForm;
  setRightView: (data: RightView) => void;
  handlePatched: () => void;
}) => {

  const { t } = useTranslation();

  const [modifyData, setModifyData] = useState(data);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState(data?.file_nm);
  const [file, setFile] = useState<File | null>(null);

  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { handleModal } = useModal();
  const showToast = useSetAtom(showToastAtom);

  const handleModify = () => {
    if (
      modifyData?.display_end_ymd !== null &&
      new Date(modifyData.display_start_ymd) > new Date(modifyData?.display_end_ymd)
    ) {
      showToast({
        string: t('startDateAfterEnd'),
        type: 1,
      });
      return;
    }

    if (!modifyData?.title?.trim()) {
      showToast({
        string: t('enterNoticeTitle'),
        type: 1,
      });
      return;
    }

    if (!modifyData?.cn?.trim()) {
      showToast({
        string: t('enterNoticeContent'),
        type: 1,
      });
      return;
    }

    const data: PatchV1GymNoticeApiForm = {
      ...modifyData,
      g_master_id: String(jwt?.sub),
      gym_id: String(gym?.gymId),
      display_start_ymd: modifyData?.display_start_ymd || null,
      display_end_ymd: modifyData?.display_end_ymd || null,
    };

    if (file && fileName) {
      const blob = new Blob([file], { type: getMimeTypeFromFilename(fileName) });
      data['file'] = new File([blob], fileName, { type: blob.type });
      // formData.append('file', new File([blob], fileName, { type: blob.type }));
    }

    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <NoticeModifyModal data={data} handlePatched={handlePatched} />,
      type: '',
      depth: 1,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e?.target?.files?.[0];
    if (!file) return;

    setFileName(file.name); // 파일 이름 저장
    setFile(file);

    const url = URL.createObjectURL(file);
    setImageUrl(url);
  };

  const { data: image, isSuccess } = useGetV1GymNoticeFileView(data);

  useEffect(() => {
    setFile(null);
    setImageUrl(null);
    if (isSuccess && image) {
      setFile(image);
      const blob = new Blob([image], { type: 'image/png' });
      const url = URL.createObjectURL(blob);
      setImageUrl(url);
    }
  }, [isSuccess]);

  useEffect(() => {
    if (gym?.gymId && data?.file)
      getV1GymNoticeImage({ seq: data?.seq, gym_id: gym?.gymId }).then((e) => {
        if (e.status !== 200) return;
        const data = e?.data;
        if (data) {
          const blob = new Blob([data], { type: 'image/png' });
          const url = URL.createObjectURL(blob);
          setImageUrl(url);
          setFile(data);
        }
      });
  }, [gym, jwt]);

  return (
    <div className="leftbar_contain">
      <h3>{t('noticeUpdate')}</h3>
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
                checked={modifyData?.display_yn === 'Y'}
                onChange={() => setModifyData((prev) => ({ ...prev, display_yn: 'Y' }))}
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
                id="flexCheckDefault2"
                checked={modifyData?.display_yn === 'N'}
                onChange={() => setModifyData((prev) => ({ ...prev, display_yn: 'N' }))}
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
                checked={modifyData?.top_yn === 'Y'}
                onChange={() => setModifyData((prev) => ({ ...prev, top_yn: 'Y' }))}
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
                checked={modifyData?.top_yn === 'N'}
                onChange={() => setModifyData((prev) => ({ ...prev, top_yn: 'N' }))}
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
                value={modifyData?.display_start_ymd}
                placeholder={t('selectPeriod')}
                type="date"
                className="form-control ps-0 border-start-0 pe-1"
                onChange={(e) =>
                  setModifyData((prev) => ({ ...prev, display_start_ymd: e.target.value }))
                }
              />
            </div>
            <span>~</span>
            <div className="input-group w-140px">
              <span className="input-group-text date m-0" role="button">
                <img
                  src={`${import.meta.env.VITE_URL_PATH} /assets/icons/icon_input_calendar.png`}
                  alt=""
                />
              </span>
              <input
                value={modifyData?.display_end_ymd || t('always')}
                placeholder={t('selectPeriod')}
                type="date"
                className="form-control ps-0 border-start-0 pe-1"
                onChange={(e) =>
                  setModifyData((prev) => ({ ...prev, display_end_ymd: e.target.value }))
                }
              />
            </div>
            <div className="color_666 ms-10px f-16">
              {t('periodSelectNote')}
            </div>
          </div>
        </div>
      </div>
      <div className="divider mb-20px"> </div>

      <div className="leftbar_content pt-0">
        <div className="frm_row inline">
          <label className="form-label">{t('noticeVisible')}</label>
          <input
            placeholder={t('noticeContent')}
            type="text"
            className="form-control"
            value={modifyData?.title}
            onChange={(e) => setModifyData((prev) => ({ ...prev, title: e.target.value }))}
          />
        </div>
        <div className="frm_row inline align-items-start mt-25px">
          <label className="form-label mt-15px">{t('noticeTitle')}</label>
          <div className="textarea_counter lg">
            <textarea
              placeholder={t('noticeContent')}
              className="form-control"
              onChange={(e) => setModifyData((prev) => ({ ...prev, cn: e.target.value }))}
            >
              {modifyData?.cn}
            </textarea>
            <div>{modifyData?.cn?.length}/5000</div>
          </div>
        </div>
        <div className="frm_row inline mt-25px">
          <label className="form-label">{t('attachImage')}</label>
          <div className="notice_upload_prev">
            <div
              className={file ? 'prev_img2' : 'prev_img'}
              style={{
                background: `url(${imageUrl}) no-repeat center`,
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
                {fileName && <span className="d-block mb-10px color_ab f-16">{fileName}</span>}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
                <button
                  className="all_btn w-110px h-46px"
                  onClick={() => fileInputRef?.current?.click()}
                >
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
            className="btn btn-secondary w-95px h-46px"
            onClick={() => setRightView(RightView.CONTENT)}
          >
            {t('cancelUpdate')}
          </button>
          <button className="btn btn-primary w-95px ms-10px h-46px" onClick={handleModify}>
            {t('updateComplete')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modify;
