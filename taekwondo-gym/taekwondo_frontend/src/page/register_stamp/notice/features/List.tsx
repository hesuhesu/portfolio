import { useEffect, useState } from 'react';
import { RightView } from '../enums/RightView';
import { GetV1GymNoticeResForm } from '../../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const List = ({
  list,
  keyword,
  setRightView,
  setSelectedSeq,
  selectedSeq,
}: {
  list: GetV1GymNoticeResForm[];
  keyword: string;
  setRightView: (a: RightView | null) => void;
  setSelectedSeq: (a: number) => void;
  selectedSeq: number | null;
}) => {

  const { t } = useTranslation();

  const [filteredList, setFilteredList] = useState<GetV1GymNoticeResForm[]>([]);

  // 필터링
  const searchAnnouncements = () => {
    if (list?.length === 0) return;

    if (!keyword) {
      setFilteredList(list);
      return;
    }

    const keywordLower = keyword.toLowerCase();

    // 제목에 포함된 항목
    const titleMatches = list?.filter((item) => item.title.toLowerCase().includes(keywordLower));

    // 본문에만 포함된 항목 (제목에 이미 포함된 건 제외)
    const bodyMatches = list?.filter(
      (item) => !titleMatches.includes(item) && item.cn.toLowerCase().includes(keywordLower),
    );

    // 최신순 정렬 함수
    const sortByNewest = (a: GetV1GymNoticeResForm, b: GetV1GymNoticeResForm) =>
      new Date(b?.reg_dt).getTime() - new Date(a?.reg_dt).getTime();

    // 제목, 본문 결과 각각 정렬 후 합치기
    setFilteredList([...titleMatches.sort(sortByNewest), ...bodyMatches.sort(sortByNewest)]);
  };

  useEffect(() => {
    setFilteredList(list);
  }, [list]);

  useEffect(() => {
    searchAnnouncements();
  }, [keyword]);

  return (
    <div className={filteredList?.length !== 0 ? 'list_notices' : 'no_notices'}>
      {filteredList?.length === 0 ? (
        <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/no_notices.png`} alt="" />
      ) : (
        <ul>
          {filteredList?.map((e) => (
            <li
              key={e?.seq}
              className="active"
              onClick={() => {
                setRightView(RightView.CONTENT);
                setSelectedSeq(e?.seq);
              }}
            >
              {/*<div className="form-check">*/}
              {/*  <input className="form-check-input" type="checkbox" value="" id="" />*/}
              {/*</div>*/}
              <div>
                <div
                  className="notice_title"
                  style={selectedSeq === e?.seq ? { color: '#2B73FB' } : { color: 'black' }}
                >
                  {e.title}
                </div>
                <div className="notice_date">
                  <img
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                    alt=""
                  />
                  {t('createdAt')} &nbsp;{e?.reg_dt?.slice(0, 10)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default List;
