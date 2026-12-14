import { useMemo } from 'react';
import BarChart1 from '../../../../common/components/chart/BarChart1';
import EmptyTr from '../../../../common/components/EmptyTr';
import { formatComma } from '../../../../common/utils/formatComma';
import { GetDashboardPurchaseForm } from '../../../../interfaces/대시보드';

const MiddleSection = ({
  getDashboardPurhcase,
}: {
  getDashboardPurhcase: GetDashboardPurchaseForm[];
}) => {
  const sortedData = useMemo(() => {
    if (!getDashboardPurhcase) return [];

    return [...getDashboardPurhcase].sort(
      (a, b) => b.totalOrderQuantity - a.totalOrderQuantity,
    );
  }, [getDashboardPurhcase]);

  const getRankClass = (rank: number) => {
    if (rank === 1) return 'num-icon no-1';
    if (rank === 2) return 'num-icon no-2';
    if (rank === 3) return 'num-icon no-3';
    return '';
  };
  return (
    <>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>자주 구매한 제품 Top 10</h5>
        <div className='flex_row g-20px'>
          {sortedData?.length > 0 && <BarChart1 data={sortedData} />}
          <div className={`table_wrap ${sortedData?.length > 0 ? 'w-50' : ''}`}>
            <table className='my_table minw-700px'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '350px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>NO.</th>
                  <th>제품명</th>
                  <th>단가</th>
                  <th>구매수량</th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.length > 0 ? (
                  sortedData?.map((item, index) => {
                    const rank = index + 1;

                    return (
                      <tr key={index}>
                        <td className='pd-0px'>
                          {rank <= 3 ? (
                            <div className={getRankClass(rank)} />
                          ) : (
                            rank
                          )}
                        </td>
                        <td className='t-left'>
                          {item.description ? item.description : '-'}
                        </td>
                        <td className='t-right'>
                          {!Number.isNaN(Number(item.netPrice))
                            ? formatComma(item.netPrice)
                            : '-'}
                        </td>
                        <td className='t-right'>
                          {!Number.isNaN(Number(item.totalOrderQuantity))
                            ? formatComma(item.totalOrderQuantity)
                            : '-'}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <EmptyTr colSpan={4} />
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default MiddleSection;
