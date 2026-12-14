import dayjs from 'dayjs';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import {
  GetStatisticsCategorySearchApiForm,
  GetStatisticsCategorySearchForm,
} from '../../../../interface/statistics';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePrint } from '../../../../common/hooks/usePrint';

const List = ({
  searchParams,
  getStatisticsCategorySearch,
}: {
  searchParams: GetStatisticsCategorySearchApiForm;
  getStatisticsCategorySearch: GetStatisticsCategorySearchForm;
}) => {
  const { printRef, handlePrint } = usePrint();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStatisticsCategoryExcelDownloadApi',
    depth: 2,
    name: '질환(병명)별 집계',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  const genderCount =
    getStatisticsCategorySearch?.genderRange !== 'ALL' ? 1 : 2;
  const genderRange = getStatisticsCategorySearch?.genderRange;

  return (
    <>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>질환(병명)별 집계 목록</h3>
        <div className='my_table_wrap total_table_wrap mb-25px th-40'>
          <div className='print-area search-total-print' ref={printRef}>
            <div className='search-total-print-header' style={{ display: 'none' }}>
              <h4>질환(병명)별 집계 목록</h4>
              <p>전체 {getStatisticsCategorySearch?.rows?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>학년-반</th>
                  <th
                    colSpan={genderCount === 2 ? 1 : 2}
                  >{`이용횟수(${genderRange === 'F' ? '여' : '남'})`}</th>
                  {genderCount === 2 && <th>이용횟수(여)</th>}
                  <th>합계</th>
                </tr>
              </thead>
              <tbody>
                {(getStatisticsCategorySearch?.rows?.length ?? 0) > 0 ? (
                  getStatisticsCategorySearch?.rows?.map((item) => (
                    <tr>
                      {item.rowKey?.includes('subtotal') ? (
                        <th> {item.rowLabel ? item.rowLabel : 0}</th>
                      ) : (
                        <td
                          className={
                            item.rowKey?.includes('subtotal')
                              ? 'grey-bg-important'
                              : undefined
                          }
                        >
                          {item.rowLabel ? item.rowLabel : 0}
                        </td>
                      )}

                      {item.rowKey?.includes('subtotal') ? (
                        <th colSpan={genderCount === 2 ? 1 : 2}>
                          {genderRange === 'F'
                            ? item?.female || '-'
                            : item?.male || '-'}
                        </th>
                      ) : (
                        <td
                          colSpan={genderCount === 2 ? 1 : 2}
                          className={
                            item.rowKey?.includes('subtotal')
                              ? 'grey-bg-important'
                              : undefined
                          }
                        >
                          {genderRange === 'F'
                            ? item?.female || '-'
                            : item?.male || '-'}
                        </td>
                      )}
                      {genderCount === 1 ? (
                        <></>
                      ) : item.rowKey?.includes('subtotal') ? (
                        <th>{item.female ? item.female : '-'}</th>
                      ) : (
                        <td
                          className={
                            item.rowKey?.includes('subtotal')
                              ? 'grey-bg-important'
                              : undefined
                          }
                        >
                          {item.female ? item.female : '-'}
                        </td>
                      )}
                      {item.rowKey?.includes('subtotal') ? (
                        <th>{item.total ? item.total : '-'}</th>
                      ) : (
                        <td>{item.total ? item.total : '-'}</td>
                      )}
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={4} />
                )}
              </tbody>
              <tfoot>
                <tr>
                  <th>전체 합계</th>
                  <th colSpan={genderCount === 2 ? 1 : 2}>
                    {genderRange === 'F'
                      ? getStatisticsCategorySearch?.rowSummary?.female || '-'
                      : getStatisticsCategorySearch?.rowSummary?.male || '-'}
                  </th>
                  {genderCount === 2 && (
                    <th>
                      {getStatisticsCategorySearch?.rowSummary?.female
                        ? getStatisticsCategorySearch?.rowSummary?.female
                        : '-'}
                    </th>
                  )}
                  <th>
                    {getStatisticsCategorySearch?.rowSummary?.total
                      ? getStatisticsCategorySearch?.rowSummary?.total
                      : '-'}
                  </th>
                </tr>
              </tfoot>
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
