import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { Tooltip } from 'react-tooltip';
import SelectBoxC from '../../../../common/components/basic/SelectBoxC';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import Chart from '../../../../common/components/chart/Chart';
import EmptyTr from '../../../../common/components/EmptyTr';
import { scInfo } from '../../../../common/state';
import {
  GetStatisticsGradeSearchApiForm,
  GetStatisticsGradeSearchForm,
} from '../../../../interface/statistics';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import dayjs from 'dayjs';
import { useGetCommcode } from '../../../../hooks/commcode/useGetCommcode';
import { GetCommcodeForm } from '../../../../interface/commcode';

const List = ({
  searchParams,
  getStatisticsGradeSearch,
}: {
  searchParams: GetStatisticsGradeSearchApiForm;
  getStatisticsGradeSearch: GetStatisticsGradeSearchForm;
}) => {
  const sc = useAtomValue(scInfo);

  const { printRef, handlePrint } = usePrint();

  const [tabValue, setTabValue] = useState<string>('tab1');
  const [scValue, setScValue] = useState<string>('');

  const { handleModal } = useModal();

  const { data: scCodeList } = useGetCommcode('SC');
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStatisticsGradeExcelDownloadApi',
    depth: 2,
    name: '학년 반 월별 집계',
    format: 'xlsx',
  });

  useEffect(() => {
    setTabValue(sessionStorage.getItem('tab2GraphType') || 'tab1');
  }, []);

  useEffect(() => {
    sessionStorage.setItem('tab2GraphType', tabValue);
  }, [tabValue]);

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  const scList = useMemo(() => {
    if (!getStatisticsGradeSearch?.categoryChart) return [];

    return Object.keys(getStatisticsGradeSearch?.categoryChart).map((key) => ({
      label: sc?.find((item) => item.code === key)?.codeValue || key,
      value: key,
    }));
  }, [getStatisticsGradeSearch?.categoryChart, sc]);

  const [chart, setChart] = useState<boolean>(false);

  return (
    <>
      {chart && getStatisticsGradeSearch && (
        <Chart
          isOpen={true}
          onClose={() => setChart(false)}
          tabValue={tabValue}
          setTabValue={setTabValue}
          scSelectedValue={scValue}
          data={getStatisticsGradeSearch}
          scCodeList={scCodeList || []}
        />
      )}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-5}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400'>2</p>
      </Tooltip>
      <section className='page_contents_wrap pt-15px'>
        <div className='flex_row_between_center mb-15px'>
          <h3 className='title'>학년 집계 목록</h3>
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
                    label: e?.codeValue,
                    value: e?.code,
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
                onClick={() => {
                  setChart(true);
                }}
              />
            </div>
          </div>
        </div>
        <div className='my_table_wrap total_table_wrap mb-25px'>
          <div className='print-area search-total-print' ref={printRef}>
            <div className='search-total-print-header' style={{ display: 'none' }}>
              <h4>학년 집계 목록</h4>
              <p>전체 {getStatisticsGradeSearch?.rows?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0 total_table '>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    {getStatisticsGradeSearch?.aggregationBasis === 'GRADE'
                      ? '학년'
                      : getStatisticsGradeSearch?.aggregationBasis === 'CLASS'
                        ? '학년-반'
                        : getStatisticsGradeSearch?.aggregationBasis === 'MONTH'
                          ? '월'
                          : '학년'}
                  </th>
                  {sc?.map((item) => (
                    <th key={item.code}>{item.codeValue}</th>
                  ))}
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                {(getStatisticsGradeSearch?.rows?.length ?? 0) > 0 ? (
                  getStatisticsGradeSearch?.rows?.map((item) => (
                    <tr>
                      <td
                        className={
                          item.rowKey?.includes('sum')
                            ? 'grey-bg-important'
                            : undefined
                        }
                      >
                        {item.rowLabel}
                      </td>
                      {sc?.map((scItem) => (
                        <td
                          className={
                            item.rowKey?.includes('sum')
                              ? 'grey-bg-important'
                              : undefined
                          }
                        >
                          {typeof item?.[scItem.code as keyof typeof item] ===
                            'string' ||
                          typeof item?.[scItem.code as keyof typeof item] ===
                            'number'
                            ? (item?.[scItem.code as keyof typeof item] as
                                | string
                                | number) || '-'
                            : '-'}
                        </td>
                      ))}
                      <th
                        className={
                          item.rowKey?.includes('sum')
                            ? 'grey-bg-important'
                            : undefined
                        }
                      >
                        {item.total || '-'}
                      </th>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={sc?.length! + 2} />
                )}
              </tbody>
              {(getStatisticsGradeSearch?.rows?.length ?? 0) > 0 && (
                <tfoot className='total_tfoot2'>
                  {/* 남자 합계 */}
                  {getStatisticsGradeSearch?.rowSummary?.find(
                    (summary) => summary.rowKey === 'M',
                  ) && (
                    <tr>
                      <th className='grey-bg-important'>남자 합계</th>
                      {sc?.map((scItem) => {
                        const row = getStatisticsGradeSearch?.rowSummary?.find(
                          (summary) => summary.rowKey === 'M',
                        );
                        const value: any =
                          row?.[scItem.code as keyof typeof row];
                        return (
                          <td className='grey-bg-important'>{value || '-'}</td>
                        );
                      })}
                      <th className='grey-bg-important'>
                        {getStatisticsGradeSearch?.rowSummary?.find(
                          (item) => item.rowKey === 'M',
                        )?.total || '-'}
                      </th>
                    </tr>
                  )}

                  {/* 여자 합계 */}
                  {getStatisticsGradeSearch?.rowSummary?.find(
                    (summary) => summary.rowKey === 'F',
                  ) && (
                    <tr>
                      <th className='grey-bg-important'>여자 합계</th>
                      {sc?.map((scItem) => {
                        const row = getStatisticsGradeSearch?.rowSummary?.find(
                          (summary) => summary.rowKey === 'F',
                        );
                        const value: any =
                          row?.[scItem.code as keyof typeof row];
                        return (
                          <td className='grey-bg-important'>{value || '-'}</td>
                        );
                      })}
                      <th className='grey-bg-important'>
                        {getStatisticsGradeSearch?.rowSummary?.find(
                          (item) => item.rowKey === 'F',
                        )?.total || '-'}
                      </th>
                    </tr>
                  )}

                  {/* 총 계 */}
                  <tr>
                    <th className='grey-bg-important'>총 계</th>
                    {sc?.map((scItem) => {
                      const row = getStatisticsGradeSearch?.rowSummary?.find(
                        (summary) => summary.rowKey === 'ALL',
                      );
                      const value: any = row?.[scItem.code as keyof typeof row];
                      return (
                        <td className='grey-bg-important'>{value || '-'}</td>
                      );
                    })}
                    <th className='grey-bg-important'>
                      {getStatisticsGradeSearch?.rowSummary?.find(
                        (item) => item.rowKey === 'ALL',
                      )?.total || '-'}
                    </th>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
        <div className='flex_end g-8px'>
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
      </section>
    </>
  );
};

export default List;
