import { useAtomValue } from 'jotai';
import { Tooltip } from 'react-tooltip';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { scInfo } from '../../../../common/state';
import {
  GetStatisticsHospitalSearchApiForm,
  GetStatisticsHospitalSearchForm,
} from '../../../../interface/statistics';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import EmptyTr from '../../../../common/components/EmptyTr';
import dayjs from 'dayjs';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';

const List = ({
  searchParams,
  getStatisticsHospitalSearch,
}: {
  searchParams: GetStatisticsHospitalSearchApiForm;
  getStatisticsHospitalSearch: GetStatisticsHospitalSearchForm;
}) => {
  const sc = useAtomValue(scInfo);

  const { printRef, handlePrint } = usePrint();

  const [tabValue, setTabValue] = useState<string>('tab2');

  const { handleModal } = useModal();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStatisticsHospitalExcelDownloadApi',
    depth: 2,
    name: '학생 건강상담 집계',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  return (
    <>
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
        <>
          <div className='flex_row_between_center mb-15px'>
            <h3 className='title'>건강 상담 집계 목록</h3>
            <div>
              <div className='filter_contents'>
                {/* <span className='filter_text'>계통</span>
                    <SelectBox className='filter_select w-150px mr-10px h-39px' />
                    <SelectBox className='filter_select w-150px h-39px' />
                    <TotalBtn
                      btnText='그래프 보기'
                      className='color1 color1_2 w-109px filter_btn h-39px'
                    /> */}
              </div>
            </div>
          </div>
          <div className='my_table_wrap total_table_wrap mb-25px'>
            <div className='print-area search-total-print' ref={printRef}>
              <div className='search-total-print-header' style={{ display: 'none' }}>
                <h4>건강 상담 집계 목록</h4>
                <p>전체 {getStatisticsHospitalSearch?.rows?.length ?? 0}건</p>
              </div>
              <table className='my_table basic_table pd-0 total_table'>
                <colgroup>
                  <col style={{ width: '127px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>
                      {searchParams?.aggregationBasis === 'GRADE'
                        ? '학년'
                        : searchParams?.aggregationBasis === 'CLASS'
                          ? '학년-반'
                          : '월'}
                    </th>
                    {sc?.map((item) => (
                      <th key={item.code}>{item.codeValue}</th>
                    ))}
                    <th>계</th>
                  </tr>
                </thead>
                <tbody>
                  {(getStatisticsHospitalSearch?.rows?.length ?? 0) > 0 ? (
                    getStatisticsHospitalSearch?.rows?.map((item) => (
                      <tr>
                        <td
                          className={
                            item.rowKey?.includes('ALL')
                              ? 'grey-bg-important'
                              : undefined
                          }
                        >
                          {item.rowLabel}
                        </td>
                        {sc?.map((scItem) => (
                          <td
                            className={
                              item.rowKey?.includes('ALL')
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
                            item.rowKey?.includes('ALL')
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
                {(getStatisticsHospitalSearch?.rows?.length ?? 0) > 0 && (
                  <tfoot className='total_tfoot2'>
                    {/* 남자 합계 */}
                    {getStatisticsHospitalSearch?.rowSummary?.find(
                      (summary) => summary.rowKey === 'M',
                    ) && (
                      <tr>
                        <th className='grey-bg-important'>남자 합계</th>
                        {sc?.map((scItem) => {
                          const row =
                            getStatisticsHospitalSearch?.rowSummary?.find(
                              (summary) => summary.rowKey === 'M',
                            );
                          const value = row?.[scItem.code as keyof typeof row];
                          return (
                            <td className='grey-bg-important'>
                              {typeof value === 'string' ||
                              typeof value === 'number'
                                ? value || '-'
                                : '-'}
                            </td>
                          );
                        })}
                        <th className='grey-bg-important'>
                          {getStatisticsHospitalSearch?.rowSummary?.find(
                            (item) => item.rowKey === 'M',
                          )?.total || '-'}
                        </th>
                      </tr>
                    )}

                    {/* 여자 합계 */}
                    {getStatisticsHospitalSearch?.rowSummary?.find(
                      (summary) => summary.rowKey === 'F',
                    ) && (
                      <tr>
                        <th className='grey-bg-important'>여자 합계</th>
                        {sc?.map((scItem) => {
                          const row =
                            getStatisticsHospitalSearch?.rowSummary?.find(
                              (summary) => summary.rowKey === 'F',
                            );
                          const value = row?.[scItem.code as keyof typeof row];
                          return (
                            <td className='grey-bg-important'>
                              {typeof value === 'string' ||
                              typeof value === 'number'
                                ? value || '-'
                                : '-'}
                            </td>
                          );
                        })}
                        <th className='grey-bg-important'>
                          {getStatisticsHospitalSearch?.rowSummary?.find(
                            (item) => item.rowKey === 'F',
                          )?.total || '-'}
                        </th>
                      </tr>
                    )}

                    {/* 총 계 */}
                    <tr>
                      <th className='grey-bg-important'>총 계</th>
                      {sc?.map((scItem) => {
                        const row =
                          getStatisticsHospitalSearch?.rowSummary?.find(
                            (summary) => summary.rowKey === 'ALL',
                          );
                        const value = row?.[scItem.code as keyof typeof row];
                        return (
                          <td className='grey-bg-important'>
                            {typeof value === 'string' ||
                            typeof value === 'number'
                              ? value || '-'
                              : '-'}
                          </td>
                        );
                      })}
                      <th className='grey-bg-important'>
                        {getStatisticsHospitalSearch?.rowSummary?.find(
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
        </>
      </section>
    </>
  );
};

export default List;
