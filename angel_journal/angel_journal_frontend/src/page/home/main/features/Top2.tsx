import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import EmptyTr from '../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo } from '../../../../common/state';
import { extractTextFromHTML } from '../../../../common/utils/extractTextFromHTML';
import { useGetCommunityQna } from '../../../../hooks/community/useGetCommunityQna';
import { useGetDiaryDiaryOidDailyReport } from '../../../../hooks/diary/useGetDiaryDiaryOidDailyReport';
import { useGetSurveyList } from '../../../../hooks/survey/useGetSurveyList';
import { GetCommunityQnaForm } from '../../../../interface/community';
import { GetDiaryForm } from '../../../../interface/diary';
import {
  defaultGetMainDailyReportApiForm,
  GetMainDailyReportApiForm,
} from '../../../../interface/main';
import {
  defaultGetSurveyListApiForm,
  GetSurveyListForm,
} from '../../../../interface/survey';
import PieChart from '../charts/PieChart';
import WaitingComponent from './WaitingComponent';
import { GetAdminProgramManagementForm } from '../../../../interface/admin-program-management';

const Top2 = ({
  day,
  getDiary,
  getAdminProgramManagement,
  schoolSub,
}: {
  day: string;
  getDiary: GetDiaryForm;
  getAdminProgramManagement: GetAdminProgramManagementForm;
  schoolSub?: string;
}) => {
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [key, setKey] = useState<string>('WAITING');

  // 전체보기
  const [searchParams, setSearchParams] = useState<GetMainDailyReportApiForm>({
    ...defaultGetMainDailyReportApiForm,
    date: day,
  });
  // 일일 집계
  const { data: getDiaryDiaryOidDailyReport } = useGetDiaryDiaryOidDailyReport(
    searchParams,
    key,
  );
  // 서식생성
  const { data: getSurveyList } = useGetSurveyList(
    {
      ...defaultGetSurveyListApiForm,
      schoolOid: Number(school?.oid),
      schoolSub: '',
      size: 3,
    },
    key,
  );
  // 공지사항
  const { data: getCommunityQna } = useGetCommunityQna({
    key: key,
    page: 3,
  });

  useEffect(() => {
    setSearchParams((prev) => ({
      ...prev,
      date: day,
      schoolOid: Number(school?.oid),
    }));
  }, [day]);

  useEffect(() => {
    if (school)
      setSearchParams((prev) => ({
        ...prev,
        schoolOid: Number(school?.oid),
      }));
  }, [school]);

  useEffect(() => {
    if (getDiary)
      setSearchParams((prev) => ({
        ...prev,
        diaryOid: Number(getDiary?.diaryOid),
      }));
  }, [getDiary]);

  // 전체보기
  const handleAllRead = () => {
    // if (school?.adminYn !== 'Y') {
    //   handleModal({
    //     isOpen: true,
    //     title: '전체보기',
    //     contents: '전체보기는 관리자만 접근할 수 있습니다.',
    //     type: 'alert',
    //   });
    //   return;
    // }

    if (key === '서식생성') {
      window.open(
        `${import.meta.env.VITE_URL_PATH}/menu/setting?tab=survey`,
        '_blank',
      );
    } else {
      // 집계관리, 공지사항 페이지 개발 후 연결 필요
      goToNavigation('menu/setting?tab=survey', { open: true }, false);
    }
  };

  // 설문 생성
  const handleSurveyCreate = () => {
    // if (school?.adminYn !== 'Y') {
    //   handleModal({
    //     isOpen: true,
    //     title: '설문 생성',
    //     contents: '설문 생성은 관리자만 접근할 수 있습니다.',
    //     type: 'alert',
    //   });
    //   return;
    // }
    goToNavigation('menu/setting?tab=survey', { open: true }, false);
  };

  const handleDetail = (item: GetSurveyListForm) =>
    goToNavigation(`menu/setting?tab=survey`, { data: item }, true);

  const handleGoToCommunity = () =>
    goToNavigation('community/tab-1', {}, false);

  return (
    <>
      {/** main_bottom2 */}
      <article className='main_top_add'>
        <Tabs
          activeKey={key}
          onSelect={(k) => {
            if (k != null) setKey(k);
          }}
          className='my_table_tabs'
        >
          <Tab eventKey='WAITING' title='대기자' />
          <Tab eventKey='NOTICE' title='공지사항' className='p-15px'>
            <div
              className='table_wrap notices_wrap'
              style={{ minHeight: '99px' }}
            >
              <table className='my_table tab_table'>
                <colgroup>
                  <col style={{ width: 'auto' }} />
                  <col style={{ width: '100px' }} />
                </colgroup>
                <tbody>
                  {getCommunityQna?.length > 0 ? (
                    getCommunityQna?.map((item: GetCommunityQnaForm) => (
                      <tr
                        key={item.oid}
                        onClick={() =>
                          goToNavigation(
                            `community/tab-1/detail/${item.oid}`,
                            {},
                            false,
                          )
                        }
                      >
                        <td className='td_no_wrap'>
                          {item.title ? item.title : '-'}
                        </td>
                        <td>
                          {item.registDt
                            ? dayjs(item.registDt).format('YYYY.MM.DD')
                            : '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={2} />
                  )}
                </tbody>
              </table>
            </div>
            <div className='contents_bottom_wrap mt-15px'>
              <button
                className='tab_total_btn'
                type='button'
                onClick={handleGoToCommunity}
              >
                전체보기
              </button>
            </div>
          </Tab>
          <Tab eventKey='일일집계' title='일일집계' className='p-15px'>
            <div className='tab_chart_wrap'>
              <PieChart data={getDiaryDiaryOidDailyReport} />
            </div>
          </Tab>
          <Tab eventKey='서식생성' title='서식생성' className='p-15px'>
            <div className='table_wrap' style={{ minHeight: '95px' }}>
              <table className='my_table tab_table'>
                <colgroup>
                  <col style={{ width: 'auto' }} />
                  <col style={{ width: '100px' }} />
                </colgroup>
                <tbody>
                  {getSurveyList?.length > 0 ? (
                    getSurveyList?.map((item: GetSurveyListForm) => (
                      <tr onClick={() => handleDetail(item)}>
                        <td className='td_no_wrap'>
                          {item.title ? extractTextFromHTML(item.title) : '-'}
                        </td>
                        <td>
                          {item.registDt
                            ? dayjs(item.registDt).format('YYYY.MM.DD')
                            : '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={2} />
                  )}
                  {/* <tr>
                    <td className='td_no_wrap'>
                      (마약,백일해 간단 추가) 여름방학 계획표를 작성하겠습니다.
                    </td>
                    <td>2024.08.07</td>
                  </tr> */}
                </tbody>
              </table>
            </div>
            <div className='flex_row_between_center mt-10px'>
              <button
                className='color1 add_tab_btn'
                onClick={handleSurveyCreate}
              >
                서식만들기
              </button>
              <button className='tab_total_btn' onClick={handleAllRead}>
                전체보기
              </button>
            </div>
          </Tab>
        </Tabs>
        <div className='p-15px'>
          {key === 'WAITING' && (
            <WaitingComponent
              getDiary={getDiary}
              getAdminProgramManagement={getAdminProgramManagement}
              schoolSub={schoolSub}
            />
          )}
        </div>
      </article>
    </>
  );
};

export default Top2;
