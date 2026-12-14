import { useState } from 'react';
import List from './features/List.js';
import Content from './features/Content';
import Modify from './features/Modify';
import { RightView } from './enums/RightView';
import { GetV1GymNoticeResForm } from '../../../interface/stamp_admin_management';
import New from './features/New';
import { useGetV1GymNoticeList } from '../../../hooks/stamp_admin_management/useGetV1GymNoticeList';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

const NoticeAndAnnounce = () => {

  const { t } = useTranslation();
  
  const queryClient = useQueryClient();

  const [keyword, setKeyword] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [rightView, setRightView] = useState<RightView | null>(null);
  const [selectedSeq, setSelectedSeq] = useState<number | null>(null);

  // 등록 성공 시 콜백
  const handlePosted = async () => {
    setRightView(null);
    setSelectedSeq(null);
  };

  // 수정 성공 시 콜백
  const handlePatched = async () => {
    await queryClient.invalidateQueries({ queryKey: ['getV1GymNoticeList'] });
    await queryClient.invalidateQueries({ queryKey: ['getV1GymNoticeFileView'] });
    setRightView(RightView.CONTENT);
  };

  // 삭제 성공 시 콜백
  const handleDeleted = async () => {
    await queryClient.invalidateQueries({ queryKey: ['getV1GymNoticeList'] });
    setSelectedSeq(null);
    setRightView(null);
  };

  const { data: noticeList } = useGetV1GymNoticeList();

  return (
    <div className="body-box">
      <div className="leftbar_wrap">
        <div>
          <div className="leftbar active">
            <div className="div_bg">
              <h3>{t('noticeList')}</h3>
              <div className="frm_row">
                <div className="input-group">
                  <input
                    placeholder= {t('noticeFilterPlaceholder')}
                    className="form-control border-end-0"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setKeyword(inputValue.trim());
                      }
                    }}
                  />
                  <button
                    className="input-group-text w-46px bg_fff"
                    role="button"
                    onClick={() => {
                      setKeyword(inputValue.trim());
                    }}
                  >
                    <img
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`}
                      alt=""
                    />
                  </button>
                </div>
              </div>
            </div>
            {/* 공지 목록 */}
            <List
              list={noticeList}
              keyword={keyword}
              setRightView={setRightView}
              selectedSeq={selectedSeq}
              setSelectedSeq={setSelectedSeq}
            />
          </div>
          <div className="notices_tools">
            <button
              className="btn btn-primary w-100 h-46px"
              onClick={() => setRightView(RightView.NEW)}
            >
              {t('createNotice2')}
            </button>
          </div>
        </div>
        {!rightView && noticeList?.length === 0 && (
          <div className="leftbar_contain pt-147px">
            <div className="no_notices no_btn">
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/no_notices.png`} alt="" />
            </div>
          </div>
        )}
        {rightView === RightView.NEW && <New handlePosted={handlePosted} />}
        {rightView === RightView.CONTENT && (
          <Content
            data={
              selectedSeq !== null &&
              noticeList.filter((e: GetV1GymNoticeResForm) => e.seq === selectedSeq)[0]
            }
            handleDeleted={handleDeleted}
            setRightView={setRightView}
          />
        )}
        {rightView === RightView.MODIFY && (
          <Modify
            data={noticeList.filter((e: GetV1GymNoticeResForm) => e.seq === selectedSeq)?.[0]}
            setRightView={setRightView}
            handlePatched={handlePatched}
          />
        )}
      </div>
    </div>
  );
};

export default NoticeAndAnnounce;
