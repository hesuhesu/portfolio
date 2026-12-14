import React, { useEffect, useState } from 'react';
import NoticeDeleteModal from '../mod/NoticeDeleteModal';
import { useModal } from '../../../../common/hooks/useModal';
import { RightView } from '../enums/RightView';
import { useGetV1GymNoticeFileView } from '../../../../hooks/stamp_admin_management/useGetV1GymNoticeFileView';
import { useTranslation } from 'react-i18next';

const Content: React.FC<{
  data: any;
  handleDeleted: (seq: number | null) => void;
  setRightView: (state: RightView | null) => void;
}> = ({ data, handleDeleted, setRightView }) => {

  const { t } = useTranslation();

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { handleModal } = useModal();

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      contents: <NoticeDeleteModal data={data} handleDeleted={handleDeleted} />,
      type: '',
      depth: 1,
    });
  };

  const { data: image, isSuccess } = useGetV1GymNoticeFileView(data);

  useEffect(() => {
    setImageUrl(null);
    if (isSuccess && image) {
      const blob = new Blob([image], { type: 'image/png' });
      const url = URL.createObjectURL(blob);
      setImageUrl(url);
    }
  }, [isSuccess, image]);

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
                checked={data?.display_yn === 'Y'}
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
                checked={data?.display_yn === 'N'}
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
                checked={data?.top_yn === 'Y'}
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
                checked={data?.top_yn === 'N'}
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
                value={data?.display_start_ymd || t('always')}
                placeholder={t('selectPeriod')}
                type="text"
                className="form-control ps-0 border-start-0 pe-1"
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
                value={data?.display_end_ymd || t('always')}
                placeholder={t('selectPeriod')}
                type="text"
                className="form-control ps-0 border-start-0 pe-1"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="divider mb-20px"> </div>

      <div className="leftbar_content pt-0">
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
        <div className="notice_desc">
          <p>
            {data?.cn?.split('\n').map((line: string | null, index: number) => (
              <React.Fragment key={index}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </p>
          {imageUrl && (
            <div className="notice_upload_prev mt-30px">
              <div
                className="prev_img2"
                style={{
                  background: `url(${imageUrl}) no-repeat center`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              ></div>
              <div className="prev_info">
                <div className="f-16">{data?.file_nm}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="leftbar_btns">
        <button className="btn btn-light w-95px h-46px" onClick={handleDelete}>
          {t('delButt2')}
        </button>
        <div className="w-100 d-flex align-items-center justify-content-end">
          <button
            className="btn btn-primary w-95px h-46px"
            onClick={() => setRightView(RightView.MODIFY)}
          >
            {t('updateButt2')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Content;
