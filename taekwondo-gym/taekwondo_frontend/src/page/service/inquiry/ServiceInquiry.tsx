import React, { useEffect, useState } from 'react';
import ContentList from './features/ContentList';
import Content from './features/Content';
import New from './features/New';
import { RightView } from '../../register_stamp/notice/enums/RightView';
import NoContent from './features/NoContent';
import NoContentList from './features/NoContentList';
import { GetV1GymInquiryListRes } from '../../../interface/service_admin_management';
import { useTranslation } from 'react-i18next';
import { gymInfo, jwtInfo } from '../../../common/state';
import { useGetV1GymInquiryList } from '../../../hooks/service_admin_management/useGetV1GymInquiryList';
import { useAtomValue } from 'jotai';

const ServiceInquiry = () => {
  const { t } = useTranslation();

  const [rightView, setRightView] = useState<RightView | null>(null);
  const [selectedSeq, setSelectedSeq] = useState<number | null>(null);
  const [filteredList, setFilteredList] = useState<GetV1GymInquiryListRes[]>([]);
  const [keyword, setKeyword] = useState<string | undefined>('');

  const { data: list } = useGetV1GymInquiryList();

  useEffect(() => {
    setFilteredList(list);
  }, [list]);

  // 필터링
  const searchAnnouncements = () => {
    if (list?.length === 0) return;

    if (!keyword) {
      setFilteredList(list);
      return;
    }

    const keywordLower = keyword.toLowerCase();

    // 제목에 포함된 항목
    const titleMatches = list?.filter((item: GetV1GymInquiryListRes) =>
      item.SUBJECT.toLowerCase().includes(keywordLower),
    );

    // 본문에만 포함된 항목 (제목에 이미 포함된 건 제외)
    const bodyMatches = list?.filter(
      (item: GetV1GymInquiryListRes) =>
        !titleMatches.includes(item) && item.QUESTION.toLowerCase().includes(keywordLower),
    );

    // 최신순 정렬 함수
    const sortByNewest = (a: GetV1GymInquiryListRes, b: GetV1GymInquiryListRes) =>
      new Date(b?.REG_DT).getTime() - new Date(a?.REG_DT).getTime();

    // 제목, 본문 결과 각각 정렬 후 합치기
    setFilteredList([...titleMatches.sort(sortByNewest), ...bodyMatches.sort(sortByNewest)]);
  };

  // 문의 등록 성공 콜백
  const handlePosted = () => {
    setRightView((prev) => null);
    setSelectedSeq((prev) => null);
  };

  // 문의 삭제 성공 콜백
  const handleDeleted = () => {
    setRightView((prev) => null);
    setSelectedSeq((prev) => null);
  };

  return (
    <div className="body-box">
      <div
        className={`service_management_container ${filteredList?.length > 0 ? 'view_received_inquiries' : 'service_use_inquiry_no_inquiry_history'}`}
      >
        <div className="leftbar_wrap service_management_container_left">
          <div className="leftbar_wrap_inner">
            <div className="leftbar active">
              <div className="div_bg pt36">
                <h3 className="pb-0"> {t('searchInquiry')} </h3>
                <div className="frm_row">
                  <div className="input-group">
                    <input
                      placeholder={t('inquiryFilterTitle')}
                      className="form-control border-end-0"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') searchAnnouncements();
                      }}
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button className="input-group-text w-46px bg_fff" role="button">
                      <img
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_search.png`}
                        alt=""
                      />
                    </button>
                  </div>
                </div>
              </div>
              {filteredList?.length > 0 ? (
                <ContentList
                  list={filteredList}
                  selectedSeq={selectedSeq}
                  setSelectedSeq={setSelectedSeq}
                  setRightView={setRightView}
                />
              ) : (
                <NoContentList />
              )}
              <div className="no_notices d-none">
                <div className="no_notices_icon">
                  <img
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_contained_icon.png`}
                    alt=""
                  />
                </div>
                <h4> {t('noInquiryHistory')} </h4>
              </div>
            </div>
            <div className="notices_tools">
              <button
                className="all_btn blue_btn height_46 w-100"
                onClick={() => setRightView(RightView.NEW)}
              >
                {t('newInquiry')}
              </button>
            </div>
          </div>
        </div>
        {rightView === null && filteredList?.length === 0 && <NoContent />}
        {rightView === RightView.CONTENT && filteredList?.length > 0 && (
          <Content
            data={filteredList?.filter((e) => e.INQ_SEQ === selectedSeq)[0]}
            handleDeleted={handleDeleted}
          />
        )}
        {rightView === RightView.NEW && <New handlePosted={handlePosted} />}
      </div>
    </div>
  );
};

export default ServiceInquiry;
