import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { Tooltip } from 'react-tooltip';
import SelectBoxC from '../../../../common/components/basic/SelectBoxC';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import Chart from '../../../../common/components/chart/Chart';
import { schoolInfo, scInfo } from '../../../../common/state';
import { useDeleteStatisticsAllManualInput } from '../../../../hooks/statistics/useDeleteStatisticsAllManualInput';
import { usePutStatisticsAllManualInput } from '../../../../hooks/statistics/usePutStatisticsAllManualInput';
import {
  GetStatisticsAllSearchApiForm,
  GetStatisticsAllSearchForm,
  GetStatisticsAllSearchFormRowSummary,
} from '../../../../interface/statistics';
import EmptyTr from '../../../../common/components/EmptyTr';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useModal } from '../../../../common/hooks/useModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import dayjs from 'dayjs';
import { useGetCommcode } from '../../../../hooks/commcode/useGetCommcode';
import { GetCommcodeForm } from '../../../../interface/commcode';

const List = ({
  searchParams,
  getStatisticsAllSearch,
}: {
  searchParams: GetStatisticsAllSearchApiForm;
  getStatisticsAllSearch: GetStatisticsAllSearchForm;
}) => {
  const school = useAtomValue(schoolInfo);
  const sc = useAtomValue(scInfo);

  const { handleModal } = useModal();

  const { printRef, handlePrint } = usePrint();

  const [tabValue, setTabValue] = useState<string>('tab1');
  const [scValue, setScValue] = useState<string>('');

  const { data: scCodeList } = useGetCommcode('SC');
  const { mutate: deleteStatisticsAllManualInput } =
    useDeleteStatisticsAllManualInput();
  const { mutate: putStatisticsAllManualInput } =
    usePutStatisticsAllManualInput();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStatisticsAllExcelDownloadApi',
    depth: 2,
    name: '전체 계통 집계',
    format: 'xlsx',
  });

  useEffect(() => {
    setTabValue(sessionStorage.getItem('tab1GraphType') || 'tab1');
  }, []);

  useEffect(() => {
    sessionStorage.setItem('tab1GraphType', tabValue);
  }, [tabValue]);

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      startYearMonth: dayjs(searchParams.startYearMonth).format('YYYYMM'),
      endYearMonth: dayjs(searchParams.endYearMonth).format('YYYYMM'),
    });
  };

  const scList = useMemo(() => {
    if (!getStatisticsAllSearch?.categoryChart) return [];

    return Object.keys(getStatisticsAllSearch?.symptomCharts).map((key) => ({
      label: sc?.find((item) => item.code === key)?.codeValue || key,
      value: key,
    }));
  }, [getStatisticsAllSearch?.symptomCharts, sc]);

  const [groupedRows, setGroupedRows] = useState(() => {
    if (!getStatisticsAllSearch?.rows) return {};
    const groups: Record<string, typeof getStatisticsAllSearch.rows> = {};
    getStatisticsAllSearch.rows.forEach((row) => {
      const key = `${row.year}-${row.month}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(row);
    });
    Object.keys(groups).forEach((key) => {
      groups[key].sort((a, b) => {
        const order: Record<'M' | 'F' | 'ALL', number> = { M: 0, F: 1, ALL: 2 };
        return (
          (order[a.gender as 'M' | 'F' | 'ALL'] ?? 3) -
          (order[b.gender as 'M' | 'F' | 'ALL'] ?? 3)
        );
      });
    });
    return groups;
  });

  useEffect(() => {
    if (!getStatisticsAllSearch?.rows?.length) return;

    const groups: Record<string, typeof getStatisticsAllSearch.rows> = {};
    getStatisticsAllSearch.rows.forEach((row) => {
      const key = `${row.year}-${row.month}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(row);
    });

    Object.keys(groups).forEach((key) => {
      groups[key].sort((a, b) => {
        const order: Record<'M' | 'F' | 'ALL', number> = { M: 0, F: 1, ALL: 2 };
        return (
          (order[a.gender as 'M' | 'F' | 'ALL'] ?? 3) -
          (order[b.gender as 'M' | 'F' | 'ALL'] ?? 3)
        );
      });
    });

    setGroupedRows(groups);
  }, [getStatisticsAllSearch?.rows]);

  // 수정 예시: 특정 row의 count 수정
  const handleCountChange = (
    yearMonth: string,
    gender: string,
    categoryCode: string,
    value: number,
  ) => {
    setGroupedRows((prev) => {
      const newGroups = { ...prev };
      const rowIndex = newGroups[yearMonth].findIndex(
        (r) => r.gender === gender,
      );
      if (rowIndex !== -1) {
        newGroups[yearMonth][rowIndex] = {
          ...newGroups[yearMonth][rowIndex],
          [categoryCode]: {
            ...newGroups[yearMonth][rowIndex][categoryCode],
            total: value,
          },
        };
      }
      return newGroups;
    });
  };

  const handleDelete = () => {
    deleteStatisticsAllManualInput({
      ...searchParams,
    });
  };

  const handleUpdate = (
    yearMonth: string,
    gender: string,
    categoryCode: string,
    value: number,
  ) => {
    if (!school) return;

    const [year, month] = yearMonth.split('-');

    putStatisticsAllManualInput({
      updateList: [
        {
          schoolOid: school.oid,
          schoolSub: searchParams.schoolSub,
          year,
          month,
          gender: gender === 'ALL' ? '' : gender,
          sympCatcode: categoryCode,
          statCnt: value,
        },
      ],
    });
  };

  const handleSave = () => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장 하시겠습니까?',
      type: 'select',
      callback: () => {
        handleModal({
          isOpen: true,
          contents: '저장되었습니다.',
          type: 'alert',
          depth: 2,
        });
        setModifyMode(false);
      },
    });
  };

  const totalByCategory = sc?.map((cat) => {
    let sum = 0;
    Object.values(groupedRows).forEach((rows) => {
      rows.forEach((row) => {
        sum += row[cat.code as keyof typeof row]?.total ?? 0;
      });
    });
    return sum;
  });

  const [chart, setChart] = useState<boolean>(false);
  const [modifyMode, setModifyMode] = useState<boolean>(false);

  const [editingCell, setEditingCell] = useState<string | null>(null);

  return (
    <>
      {chart && (
        <Chart
          isOpen={true}
          onClose={() => setChart(false)}
          tabValue={tabValue}
          setTabValue={setTabValue}
          scSelectedValue={scValue}
          data={getStatisticsAllSearch}
          scCodeList={scCodeList}
        />
      )}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-5}
        className='tooltip_wrap2 tail_top mw-auto color-black'
      ></Tooltip>
      <section className='page_contents_wrap pt-15px'>
        <div className='flex_row_between_center mb-15px'>
          <h3 className='title'>전체계통집계 목록</h3>
          <div>
            <div className='filter_contents'>
              <span className='filter_text'>계통</span>
              <SelectBoxC
                className='filter_select w-150px mr-10px h-39px z-index-501'
                value={scValue}
                setValue={setScValue}
                list={[
                  { label: '전체', value: '' },
                  ...(scCodeList?.map((e: GetCommcodeForm) => ({
                    label: e.codeValue,
                    value: e.code,
                  })) || []),
                ]}
              />
              <SelectBoxC
                className='filter_select w-150px h-39px z-index-501'
                list={[
                  { label: '원형 그래프', value: 'tab1' },
                  { label: '막대 그래프', value: 'tab2' },
                  { label: '꺾은선 그래프', value: 'tab3' },
                ]}
                value={tabValue ?? 'tab1'}
                setValue={setTabValue}
              />
              <TotalBtn
                btnText='그래프 보기'
                className='color1 color1_2 w-109px filter_btn h-39px'
                onClick={() => setChart(true)}
              />
            </div>
          </div>
        </div>
        <div className='my_table_wrap total_table_wrap mb-25px'>
          <div className='print-area search-total-print' ref={printRef}>
            <div className='search-total-print-header' style={{ display: 'none' }}>
              <h4>전체계통집계 목록</h4>
              <p>전체 {getStatisticsAllSearch?.rows?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>학년</th>
                  <th>월별</th>
                  <th>성별</th>
                  {sc?.map((category) => (
                    <th key={category.code}>{category.codeValue}</th>
                  ))}
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(groupedRows)?.length > 0 ? (
                  Object.entries(groupedRows)?.map(([key, rows]) => {
                    const year = rows[0].year;
                    const month = rows[0].month;
                    const yearMonth = `${year}-${month}`;
                    return rows.map((row, idx) => (
                      <tr key={`${key}-${row.gender}`}>
                        {idx === 0 && (
                          <>
                            <td rowSpan={rows.length}>{year}</td>
                            <td rowSpan={rows.length}>{month}월</td>
                          </>
                        )}
                        <td
                          className={
                            row.gender === 'ALL' ? 'grey-bg-important' : ''
                          }
                        >
                          {row.gender === 'M'
                            ? '남성'
                            : row.gender === 'F'
                              ? '여성'
                              : '계'}
                        </td>
                        {sc?.map((cat) => {
                          const cellKey = `${yearMonth}-${row.gender}-${cat.code}`;
                          const isEditing = editingCell === cellKey;
                          const cellValue =
                            row[cat.code as keyof typeof row]?.total ?? '';

                          return (
                            <td
                              key={cat.code}
                              className={
                                row.gender === 'ALL'
                                  ? 'grey-bg-important'
                                  : row[cat.code as keyof typeof row]?.total !==
                                      row[cat.code as keyof typeof row]?.count
                                    ? 'highlight'
                                    : ''
                              }
                              onClick={() => {
                                if (modifyMode && row.gender !== 'ALL') {
                                  setEditingCell(cellKey);
                                }
                              }}
                              data-tooltip-id={
                                row[cat.code as keyof typeof row]?.total !==
                                row[cat.code as keyof typeof row]?.count
                                  ? 'my-tooltip'
                                  : undefined
                              }
                              data-tooltip-content={
                                row[cat.code]?.total !== row[cat.code]?.count
                                  ? `기존값: ${row[cat.code]?.count ?? 0} / 수기입력값: ${row[cat.code]?.total ?? 0}`
                                  : undefined
                              }
                            >
                              {isEditing ? (
                                <input
                                  type='text'
                                  className={`total_table_input `}
                                  value={cellValue === 0 ? '' : cellValue}
                                  autoFocus
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setGroupedRows((prev) => {
                                      const newGroups = { ...prev };
                                      const rowIndex = newGroups[
                                        yearMonth
                                      ].findIndex(
                                        (r) => r.gender === row.gender,
                                      );
                                      if (rowIndex !== -1) {
                                        newGroups[yearMonth][rowIndex] = {
                                          ...newGroups[yearMonth][rowIndex],
                                          [cat.code]: {
                                            ...newGroups[yearMonth][rowIndex][
                                              cat.code
                                            ],
                                            total: val === '' ? 0 : Number(val),
                                          },
                                        };
                                      }
                                      return newGroups;
                                    });
                                  }}
                                  onBlur={(e) => {
                                    const val = Number(e.target.value) || 0;
                                    setEditingCell(null);
                                    handleUpdate(
                                      yearMonth,
                                      row.gender,
                                      cat.code,
                                      val,
                                    );
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter')
                                      e.currentTarget.blur();
                                  }}
                                />
                              ) : (
                                cellValue || '-'
                              )}
                            </td>
                          );
                        })}
                        <td
                          className={
                            row.gender === 'ALL' ? 'grey-bg-important' : ''
                          }
                        >
                          {row.total || '-'}
                        </td>
                      </tr>
                    ));
                  })
                ) : (
                  <EmptyTr colSpan={sc?.length! + 4} />
                )}
              </tbody>
              {Object.entries(groupedRows)?.length > 0 && (
                <tfoot>
                  {getStatisticsAllSearch?.useGender && (
                    <tr>
                      <th colSpan={2}></th>
                      <th>남성</th>
                      {sc?.map((cat) => {
                        const cellValue =
                          getStatisticsAllSearch?.rowSummary?.find(
                            (item: GetStatisticsAllSearchFormRowSummary) =>
                              item.gender === 'M',
                          )?.[
                            cat.code as keyof GetStatisticsAllSearchFormRowSummary
                          ].total || '-';

                        return <td key={cat.code}>{cellValue}</td>;
                      })}
                      <th style={{ borderLeft: '1px solid #c4c4c4' }}>
                        {getStatisticsAllSearch?.rowSummary?.find(
                          (item: GetStatisticsAllSearchFormRowSummary) =>
                            item.gender === 'M',
                        )?.total || '-'}
                      </th>
                    </tr>
                  )}
                  {getStatisticsAllSearch?.useGender && (
                    <tr>
                      <th colSpan={2}></th>
                      <th>여성</th>
                      {sc?.map((cat) => {
                        const cellValue =
                          getStatisticsAllSearch?.rowSummary?.find(
                            (item: GetStatisticsAllSearchFormRowSummary) =>
                              item.gender === 'F',
                          )?.[
                            cat.code as keyof GetStatisticsAllSearchFormRowSummary
                          ].total || '-';

                        return <td key={cat.code}>{cellValue}</td>;
                      })}
                      <th style={{ borderLeft: '1px solid #c4c4c4' }}>
                        {getStatisticsAllSearch?.rowSummary?.find(
                          (item: GetStatisticsAllSearchFormRowSummary) =>
                            item.gender === 'F',
                        )?.total || '-'}
                      </th>
                    </tr>
                  )}
                  <tr>
                    <th colSpan={2}></th>
                    <th>총 계</th>
                    {sc?.map((cat) => {
                      const cellValue =
                        getStatisticsAllSearch?.rowSummary?.find(
                          (item: GetStatisticsAllSearchFormRowSummary) =>
                            item.gender === 'ALL',
                        )?.[
                          cat.code as keyof GetStatisticsAllSearchFormRowSummary
                        ].total || '-';

                      return <td key={cat.code}>{cellValue}</td>;
                    })}
                    <th style={{ borderLeft: '1px solid #c4c4c4' }}>
                      {getStatisticsAllSearch?.rowSummary?.find(
                        (item: GetStatisticsAllSearchFormRowSummary) =>
                          item.gender === 'ALL',
                      )?.total || '-'}
                    </th>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
        {modifyMode ? (
          <div className='flex_row_between'>
            <TotalBtn
              btnText='전체 지우기'
              className='line w-120px h-46px'
              onClick={handleDelete}
            />

            <div className='flex_row g-8px'>
              <TotalBtn
                btnText='집계관리 돌아가기'
                className='line w-151px h-46px'
                onClick={() => setModifyMode(false)}
              />
              <TotalBtn
                btnText='저장'
                className='color1 color1_2 w-95px h-46px'
                onClick={handleSave}
              />
            </div>
          </div>
        ) : (
          <div className='flex_row_between'>
            <TotalBtn
              btnText='집계수기입력'
              className='color1 color1_2 w-120px h-46px'
              onClick={() => setModifyMode(true)}
            />

            <div className='flex_row g-8px'>
              <TotalBtn
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
                onClick={handleExcelDownload}
              />
              <TotalBtn
                btnText='인쇄'
                className='line w-92px h-46px'
                onClick={handlePrint}
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default List;
