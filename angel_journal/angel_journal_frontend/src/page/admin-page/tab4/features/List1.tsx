import React from 'react';
import {
  GetOwnerUserAggregateSearchForm,
  GetOwnerUserAggregateSearchFormRegionStats,
} from '../../../../interface/owner-user-aggregate';

const List1 = ({
  getOwnerUserAggregateSearch,
  realCount,
}: {
  getOwnerUserAggregateSearch: GetOwnerUserAggregateSearchForm;
  realCount: number;
}) => {
  const regionStats = getOwnerUserAggregateSearch?.regionStats || [];

  /** 1단계: dateStr 기준 그룹핑 */
  const groupByDateStr = (
    list: GetOwnerUserAggregateSearchFormRegionStats[],
  ) => {
    const res: Record<
      string,
      Record<string, GetOwnerUserAggregateSearchFormRegionStats[]>
    > = {};

    list.forEach((item) => {
      if (!res[item.dateStr]) res[item.dateStr] = {};

      if (!res[item.dateStr][item.region01]) {
        res[item.dateStr][item.region01] = [];
      }

      res[item.dateStr][item.region01].push(item);
    });

    return res;
  };

  const grouped = groupByDateStr(regionStats);

  /** 전체 rowSpan (dateStr 칸) */
  const totalRowSpan = regionStats.length;

  return (
    <section className='page_contents_wrap mb-20px'>
      <div className='mb-25px' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className='title' style={{ margin: 0, flex: '0 0 auto' }}>
          접속자 집계(ID별)
        </h3>
        <div style={{ fontSize: '14px', display: 'flex', gap: '8px' }}>
          <span
            style={{
              padding: '4px 10px',
              backgroundColor: '#f8f9fa',
              borderRadius: '4px',
              border: '1px solid #e9ecef',
            }}
          >
            전체 사용자: <span className='point' style={{ fontWeight: 'bold' }}>{getOwnerUserAggregateSearch?.statSummary?.totalRegistered ?? 0}</span> 명
          </span>
          <span
            style={{
              padding: '4px 10px',
              backgroundColor: '#fff4e6',
              borderRadius: '4px',
              border: '1px solid #ffd699',
            }}
          >
            금일 접속자: <span className='point' style={{ fontWeight: 'bold', color: '#cc6600' }}>{getOwnerUserAggregateSearch?.statSummary?.todayVisitors ?? 0}</span> 명
          </span>
          <span
            style={{
              padding: '4px 10px',
              backgroundColor: '#e7f3ff',
              borderRadius: '4px',
              border: '1px solid #b3d9ff',
            }}
          >
            현재 접속중: <span className='point' style={{ fontWeight: 'bold', color: '#0066cc' }}>{realCount ?? 0}</span> 명
          </span>
        </div>
      </div>

      <div className='my_table_wrap total_table_wrap mb-20px'>
        <table className='my_table basic_table pd-0 total_table'>
          <thead>
            <tr>
              <th rowSpan={2}>기준(일자)</th>
              <th colSpan={2}>지역</th>
              <th colSpan={getOwnerUserAggregateSearch?.useGender ? 4 : 1}>인원수</th>
            </tr>
            <tr>
              <th>시/도</th>
              <th>구/군</th>
              {getOwnerUserAggregateSearch?.useGender && <th>남성</th>}
              {getOwnerUserAggregateSearch?.useGender && <th>여성</th>}
              {getOwnerUserAggregateSearch?.useGender && <th>기타</th>}
              <th>계</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(grouped).map(([dateStr, region01Group]) => {
              // 각 dateStr 그룹의 전체 rowSpan
              const dateTotalRows = Object.values(region01Group).reduce(
                (sum, arr) => sum + arr.length,
                0,
              );

              return (
                <React.Fragment key={dateStr}>
                  {Object.entries(region01Group).map(
                    ([region01, list], region01Index) => (
                      <React.Fragment key={region01}>
                        {list.map((item, itemIndex) => (
                          <tr key={`${dateStr}-${region01}-${itemIndex}`}>
                            {/* dateStr: 해당 dateStr 그룹에서 첫 번째 줄에만 rowSpan */}
                            {region01Index === 0 && itemIndex === 0 && (
                              <td rowSpan={dateTotalRows}>
                                {dateStr ? dateStr : '-'}
                              </td>
                            )}

                            {/* region01: 해당 region01 그룹에서 첫 번째 줄에만 rowSpan */}
                            {itemIndex === 0 && (
                              <td rowSpan={list.length}>
                                {region01 ? region01 : '-'}
                              </td>
                            )}

                            {/* region02 */}
                            <td>{item.region02 ? item.region02 : '-'}</td>

                            {/* male, female, etc, total */}
                            {getOwnerUserAggregateSearch?.useGender && (
                              <td>{item.male ? item.male : 0}</td>
                            )}
                            {getOwnerUserAggregateSearch?.useGender && (
                              <td>{item.female ? item.female : 0}</td>
                            )}
                            {getOwnerUserAggregateSearch?.useGender && (
                              <td>{item.etc ? item.etc : 0}</td>
                            )}
                            <td>{item.total ? item.total : 0}</td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ),
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={3}>합계</th>
              {getOwnerUserAggregateSearch?.useGender && (
                <th>
                  {getOwnerUserAggregateSearch?.regionStatsSummary?.male
                    ? getOwnerUserAggregateSearch?.regionStatsSummary?.male
                    : 0}
                </th>
              )}
              {getOwnerUserAggregateSearch?.useGender && (
                <th>
                  {getOwnerUserAggregateSearch?.regionStatsSummary?.female
                    ? getOwnerUserAggregateSearch?.regionStatsSummary?.female
                    : 0}
                </th>
              )}
              {getOwnerUserAggregateSearch?.useGender && (
                <th>
                  {getOwnerUserAggregateSearch?.regionStatsSummary?.etc
                    ? getOwnerUserAggregateSearch?.regionStatsSummary?.etc
                    : 0}
                </th>
              )}
              <th>
                {getOwnerUserAggregateSearch?.regionStatsSummary?.total
                  ? getOwnerUserAggregateSearch?.regionStatsSummary?.total
                  : 0}
              </th>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className='flex_row'>
        <div className='guide_text_wrap'>
          <div className='guide_icon' />
          <p>안내문구</p>
        </div>
      </div>
    </section>
  );
};

export default List1;
