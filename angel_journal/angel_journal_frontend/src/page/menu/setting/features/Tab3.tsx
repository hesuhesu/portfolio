import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo } from '../../../../common/state';
import { extractTextFromHTML } from '../../../../common/utils/extractTextFromHTML';
import { useDeleteSurvey } from '../../../../hooks/survey/useDeleteSurvey';
import { useGetSurveyList } from '../../../../hooks/survey/useGetSurveyList';
import {
  defaultGetSurveyListApiForm,
  GetSurveyListForm,
} from '../../../../interface/survey';
import SurveyModal from '../mod/SurveyModal';
import SurveyModalModify from '../mod/SurveyModifyModal';

const Tab3 = () => {
  const school = useAtomValue(schoolInfo);
  const location = useLocation();
  const { handleModal } = useModal();

  const [searchParams] = useSearchParams(); // ✅ 쿼리스트링 훅 사용

  const [selectedRows, setSelectedRows] = useState<number[]>([]); // 선택된 oid 리스트

  const { mutate: deleteSurvey } = useDeleteSurvey();

  const [getSurveyListSearchParams, setGetSurveyListSearchParams] = useState({
    ...defaultGetSurveyListApiForm,
    schoolOid: Number(school?.oid),
    schoolSub: '',
    size: 10000,
  });
  const { data: getSurveyList } = useGetSurveyList(
    getSurveyListSearchParams,
    '서식생성',
  );

  //table 정렬
  const [sortStates, setSortStates] = useState({
    title: null as 'down' | 'up' | null,
    date: null as 'down' | 'up' | null,
  });

  const sortedSurveys = useMemo(() => {
    if (!getSurveyList) return [];

    let result = [...getSurveyList];

    // 제목 정렬
    if (sortStates.title) {
      result.sort((a, b) =>
        sortStates.title === 'up'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title),
      );
    }

    // 날짜 정렬
    if (sortStates.date) {
      result.sort((a, b) =>
        sortStates.date === 'up'
          ? dayjs(a.registDt).valueOf() - dayjs(b.registDt).valueOf()
          : dayjs(b.registDt).valueOf() - dayjs(a.registDt).valueOf(),
      );
    }

    return result;
  }, [getSurveyList, sortStates]);

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;

      return {
        title: null,
        date: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  useEffect(() => {
    if (!school) return;
    setGetSurveyListSearchParams({
      ...defaultGetSurveyListApiForm,
      schoolOid: Number(school?.oid),
      schoolSub: '',
      size: 10000,
    });
  }, [school]);

  /**
   * 4) 전체 선택 / 개별 선택
   */
  const toggleAllRows = () => {
    if (sortedSurveys.length === selectedRows.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sortedSurveys.map((v) => v.oid));
    }
  };

  const toggleRow = (oid: number) => {
    setSelectedRows((prev) =>
      prev.includes(oid) ? prev.filter((v) => v !== oid) : [...prev, oid],
    );
  };

  useEffect(() => {
    if (!location) return;
    if (location.state?.open) {
      handleModal({
        isOpen: true,
        title: '설문 양식',
        width: '740px',
        contents: <SurveyModal />,
        type: '',
      });
    }
    if (location.state?.data) {
      handleModal({
        isOpen: true,
        title: '설문 양식',
        width: '740px',
        contents: <SurveyModal data={location.state.data} />,
        type: '',
      });
    }
  }, [location]);

  useEffect(() => {
    if (!!searchParams.get('uuid')) {
      handleModal({
        isOpen: true,
        title: '설문 양식',
        width: '740px',
        contents: <SurveyModal queryString={searchParams.get('uuid') ?? ''} />,
        type: '',
      });
    }
  }, [searchParams]);

  const handleDelete = () => {
    if (selectedRows.length === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 설문을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '삭제 하시겠습니까?',
      type: 'select',
      btnText: '확인',
      btnText2: '취소',
      callback: () =>
        deleteSurvey(
          {
            oid: selectedRows.map(String).join(','),
            schoolOid: school?.oid ?? null,
          },
          {
            onSuccess: (res) => {
              if (res?.data?.code === '0000' && res?.status === 200) {
                setSelectedRows([]);
              }
            },
          },
        ),
    });
  };

  const handleSurveyModal = () => {
    handleModal({
      isOpen: true,
      title: '설문 양식',
      width: '740px',
      contents: <SurveyModal />,
      type: '',
    });
  };

  const handleModify = (item: GetSurveyListForm) => {
    handleModal({
      isOpen: true,
      title: '설문 양식',
      width: '740px',
      contents: <SurveyModal data={item} />,
      type: '',
    });
  };

  const [detailItem, setDetailItem] = useState<GetSurveyListForm | null>(null);

  return (
    <>
      {detailItem && (
        <SurveyModalModify
          data={detailItem}
          onClose={() => setDetailItem(null)}
        />
      )}
      <h3 className='title mb-25px'>
        설문서식 관리
        <div className='result_count'>
          <span className='point'>{getSurveyList?.length ?? 0}</span>건
        </div>
      </h3>
      <div className='my_table_wrap setting_table mb-25px'>
        <table className='my_table basic_table'>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '70px' }} />
            <col />
            <col style={{ width: '180px' }} />
            <col style={{ width: '180px' }} />
            <col style={{ width: '80px' }} />
          </colgroup>
          <thead>
            <tr>
              <th className='pointer' onClick={toggleAllRows}>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  checked={
                    sortedSurveys?.length > 0 &&
                    selectedRows.length === sortedSurveys.length
                  }
                />
              </th>
              <th>No.</th>
              <th
                className={getSortClass('title')}
                onClick={() => toggleSort('title')}
              >
                <span>제목</span>
              </th>
              <th
                className={getSortClass('date')}
                onClick={() => toggleSort('date')}
              >
                <span>작성일</span>
              </th>
              <th>설문 상태</th>
              <th>설문 수정</th>
            </tr>
          </thead>
          <tbody>
            {sortedSurveys?.length > 0 ? (
              sortedSurveys?.map((item: GetSurveyListForm, index: number) => (
                <tr
                  className='pointer'
                  onClick={() => setDetailItem(item)}
                  key={item.oid}
                >
                  <td
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleRow(item.oid);
                    }}
                  >
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={selectedRows.includes(item.oid)}
                    />
                  </td>
                  <td>{index + 1}</td>
                  <td className='t-center '>
                    {item.title ? extractTextFromHTML(item.title) : '-'}
                  </td>
                  <td>
                    {item.registDt
                      ? dayjs(item.registDt).format('YYYY.MM.DD')
                      : '-'}
                  </td>
                  <td>-</td>
                  <td>
                    <TotalBtn
                      btnText='수정'
                      className='color3 mini_table_btn h-30px w-60px'
                      onClick={(e) => {
                        e.stopPropagation();
                        handleModify(item);
                      }}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={6} />
            )}
          </tbody>
        </table>
      </div>
      <div className='flex_row_between'>
        <TotalBtn
          btnText='선택 삭제'
          className='line w-95px h-46px'
          onClick={handleDelete}
        />
        <TotalBtn
          btnText='설문 추가'
          className='color1 w-95px h-46px'
          onClick={handleSurveyModal}
        />
      </div>
    </>
  );
};

export default Tab3;
