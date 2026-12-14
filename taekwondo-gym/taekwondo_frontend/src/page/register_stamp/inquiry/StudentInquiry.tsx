import React, { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { getV1StudentInquiry } from '../../../api/stamp_admin_management';
import { gymInfo, jwtInfo } from '../../../common/state';
import Content from './features/Content';
import ContentNoAnswer from './features/ContentNoAnswer';
import ContentList from './features/ContentList';
import NoContentList from './features/NoContentList';
import NoContent from './features/NoContent';
import { GetV1StudentInquiryResForm } from '../../../interface/stamp_admin_management';
import { useTranslation } from 'react-i18next';

const StudentInquiry: React.FC = () => {

  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);

  const [qnaList, setQnaList] = useState<GetV1StudentInquiryResForm[]>([]);
  const [filteredList, setFilteredList] = useState<GetV1StudentInquiryResForm[]>([]);
  const [keyword, setKeyword] = useState<string | undefined>(undefined);
  const [selectedSeq, setSelectedSeq] = useState<number | null>(null);
  const [input, setInput] = useState<string | undefined>('');

  // 필터링
  const searchAnnouncements = () => {
    if (qnaList.length === 0) return;

    if (!keyword) {
      setFilteredList(qnaList);
      return;
    }

    const keywordLower = keyword.toLowerCase();

    // 제목에 포함된 항목
    const titleMatches = qnaList?.filter((item) => item.title.toLowerCase().includes(keywordLower));

    // 본문에만 포함된 항목 (제목에 이미 포함된 건 제외)
    const bodyMatches = qnaList?.filter(
      (item) => !titleMatches.includes(item) && item.cn.toLowerCase().includes(keywordLower),
    );

    // 최신순 정렬 함수
    const sortByNewest = (a: GetV1StudentInquiryResForm, b: GetV1StudentInquiryResForm) =>
      new Date(b?.reg_dt).getTime() - new Date(a?.reg_dt).getTime();

    // 제목, 본문 결과 각각 정렬 후 합치기
    setFilteredList([...titleMatches.sort(sortByNewest), ...bodyMatches.sort(sortByNewest)]);
  };

  // 문의 답변 성공 콜백
  const handlePostedAnswer = (seq: number) => {
    setSelectedSeq(seq);
    fetchData();
  };

  // 문의 삭제 성공 콜백
  const handleDeleted = () => {
    setSelectedSeq(null);
    fetchData();
  };

  // const isReady = !!gym?.gymId && !!jwt?.sub;
  // const { data } = useQuery({
  //   queryKey: ['getStudentInquiry', gym?.gymId, jwt?.sub],
  //   queryFn: () => getV1StudentInquiry({ gym_id: gym?.gymId!, g_master_id: jwt!.sub! }),
  //   enabled: isReady,
  //   select: (data) => {
  //     console.log(data);
  //     return data;
  //   },
  //   staleTime: 3000,
  // });

  const fetchData = async () => {
    if (!gym?.gymId || !jwt?.sub) return;

    const res = await getV1StudentInquiry({ gym_id: gym.gymId, g_master_id: jwt.sub });

    if (res.status === 200) {
      setQnaList(res.data?.data?.info);
      setFilteredList(res.data?.data?.info);
    }
  };

  useEffect(() => {
    fetchData();
  }, [gym?.gymId, jwt?.sub]);

  useEffect(() => {
    searchAnnouncements();
  }, [keyword]);

  return (
    <div className="body-box">
      <div className="service_management_container service_use_inquiry_no_inquiry_history">
        <div className="leftbar_wrap service_management_container_left">
          <div className="leftbar_wrap_inner">
            <div className="leftbar active">
              <div className="div_bg">
                <h3>{t('searchInquiry')}</h3>
                <div className="frm_row">
                  <div className="input-group">
                    <input
                      placeholder={t('inquiryFilterTitle')}
                      className="form-control border-end-0"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setKeyword(input);
                      }}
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
              {filteredList.length > 0 ? (
                <ContentList
                  list={filteredList}
                  selectedSeq={selectedSeq}
                  setSelectedSeq={setSelectedSeq}
                />
              ) : (
                <NoContentList />
              )}
            </div>
            {/*<div className="notices_tools">*/}
            {/*  <button*/}
            {/*    className="all_btn blue_btn height_46 w-100"*/}
            {/*    onClick={() => setRightView(RightView.NEW)}*/}
            {/*  >*/}
            {/*    새로운 문의하기*/}
            {/*  </button>*/}
            {/*</div>*/}
          </div>
        </div>
        {filteredList.length === 0 ? (
          <NoContent />
        ) : selectedSeq === null ? null : filteredList.filter((e) => e?.seq === selectedSeq)[0]
            ?.answer !== null ? (
          <Content
            data={filteredList.filter((e) => e?.seq === selectedSeq)[0]}
            handleDeleted={handleDeleted}
          />
        ) : (
          <ContentNoAnswer
            data={filteredList.filter((e) => e?.seq === selectedSeq)[0]}
            handlePostedAnswer={handlePostedAnswer}
          />
        )}
      </div>
    </div>
  );
};

export default StudentInquiry;
