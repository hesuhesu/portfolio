import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePrint } from '../../../../common/hooks/usePrint';
import {
  GetOwnerSymptomSearchApiForm,
  GetOwnerSymptomSearchForm,
} from '../../../../interface/owner-symptom';
import Top10CategoryModal from '../mod/Top10CategoryModal';
import Top10RegionModal from '../mod/Top10RegionModal';
import Top10TargetCategoryModal from '../mod/Top10TargetCategoryModal';

export interface Top10TargetCategory {
  targetType: string;
  sympCatcode: string;
  name: string;
}
export interface Top10Region {
  targets: string;
  sympCatcode: string;
  name: string;
  regionName: string;
}
interface Top10Category {
  targets: string;
  sympCatcode: string;
  name: string;
}

const List = ({
  getOwnerSymptomSearch,
  searchParams,
}: {
  getOwnerSymptomSearch: GetOwnerSymptomSearchForm;
  searchParams: GetOwnerSymptomSearchApiForm;
}) => {
  const { printRef, handlePrint } = usePrint({
    pageStyle: `
      @page {
        size: A4 landscape;
        margin: 0;
      }
    `,
  });
  const printSourceRef = useRef<HTMLDivElement>(null);
  const { getValues } = useFormContext<GetOwnerSymptomSearchApiForm>();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerSymptomExcelDownloadApi',
    depth: 2,
    name: '기간별_병명_누적_합계_현황',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...getValues(),
      startDate: dayjs(getValues('startDate')).format('YYYYMMDD'),
      endDate: dayjs(getValues('endDate')).format('YYYYMMDD'),
    });
  };

  const [top10Category, setTop10Category] = useState<Top10Category | null>(
    null,
  );
  const [top10Region, setTop10Region] = useState<Top10Region | null>(null);
  const [top10TargetCategory, setTop10TargetCategory] =
    useState<Top10TargetCategory | null>(null);

  return (
    <>
      {top10TargetCategory && (
        <Top10TargetCategoryModal
          isOpen={true}
          onClose={() => setTop10TargetCategory(null)}
          searchParams={searchParams}
          data={top10TargetCategory}
          top10TargetCategory={top10TargetCategory}
        />
      )}
      {top10Region && (
        <Top10RegionModal
          isOpen={true}
          onClose={() => setTop10Region(null)}
          searchParams={searchParams}
          top10Region={top10Region}
          data={top10Region}
        />
      )}
      {top10Category && (
        <Top10CategoryModal
          isOpen={true}
          onClose={() => setTop10Category(null)}
          searchParams={searchParams}
          data={top10Category}
        />
      )}
      <section className='page_contents_wrap'>
        <div className='print-area admin-symptom-print' ref={printSourceRef}>
          <div className='admin-symptom-print-header' style={{ display: 'none' }}>
            <h4>기간별 병명 누적 집계</h4>
            <p>
              학교급 방문자 {getOwnerSymptomSearch?.byTargetSummary?.visitorCount ?? 0}
              명 / 지역 방문자 {getOwnerSymptomSearch?.byRegionSummary?.visitorCount ?? 0}
              명
            </p>
          </div>
          <h3 className='title mb-25px'>기간별 병명 누적 통계 - 학교급</h3>
          <div
            className='my_table_wrap total_table_wrap2 th-50'
            style={{ maxHeight: '450px' }}
          >
            {/** 기간별 성별 구분 있을 때 (남, 여, 계) */}
            {searchParams?.useGender === 'true' ? (
              <table className='my_table basic_table pd-0 total_table'>
                <colgroup>
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  {Array.from(
                    {
                      length:
                        getOwnerSymptomSearch?.byTargetSummary?.symptoms
                          ?.length * 2,
                    },
                    (_, i) => (
                      <col style={{ width: '90px' }} />
                    ),
                  )}
                </colgroup>
                <thead>
                  <tr>
                    <th rowSpan={2}>
                      방문급
                      <br />
                      (방문자수)
                    </th>
                    <th rowSpan={3}>구분</th>
                    <th rowSpan={2}>횟수합계</th>
                    {getOwnerSymptomSearch?.byTargetSummary?.symptoms?.map(
                      (item) => (
                        <th
                          colSpan={2}
                          className='pointer'
                          onClick={() =>
                            setTop10Category({
                              targets: '',
                              sympCatcode: item.code,
                              name: item.name,
                            })
                          }
                        >
                          {item.name}
                        </th>
                      ),
                    )}
                  </tr>
                  <tr>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>횟수</th>
                          <th>증상별 비율</th>
                        </>
                      ),
                    )}
                  </tr>
                  {/** 상단 총계 */}
                  <tr>
                    <th>
                      {getOwnerSymptomSearch?.byTargetSummary?.visitorCount
                        ? getOwnerSymptomSearch?.byTargetSummary?.visitorCount
                        : 0}
                    </th>
                    <th>
                      {getOwnerSymptomSearch?.byTargetSummary?.totalCount
                        ? getOwnerSymptomSearch?.byTargetSummary?.totalCount
                        : 0}
                    </th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>
                            {getOwnerSymptomSearch?.byTargetSummary?.symptoms[i]
                              ?.count
                              ? getOwnerSymptomSearch?.byTargetSummary
                                  ?.symptoms[i]?.count
                              : 0}
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byTargetSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byTargetSummary
                                  ?.symptoms[i]?.ratio
                              : 0}
                            %
                          </th>
                        </>
                      ),
                    )}
                  </tr>
                </thead>
                {/** 데이터 부분 */}
                <tbody>
                  {getOwnerSymptomSearch?.byTarget?.map((item) => (
                    <tr>
                      {item.gender === '계' ? (
                        <>
                          <th>
                            {item.targetType ? item.targetType : '-'}
                            <br />({item.visitorCount ? item.visitorCount : 0}
                            명)
                          </th>
                          <th>계</th>
                          <th>{item.totalCount ? item.totalCount : 0}</th>
                          {Array.from(
                            {
                              length:
                                getOwnerSymptomSearch?.byTargetSummary?.symptoms
                                  ?.length,
                            },
                            (_, i) => (
                              <>
                                <th>
                                  {item.symptoms[i]?.count
                                    ? item.symptoms[i]?.count
                                    : 0}
                                </th>
                                <th
                                  className='pointer'
                                  onClick={() =>
                                    setTop10TargetCategory({
                                      targetType: item.targetType,
                                      sympCatcode: item.symptoms[i]?.code,
                                      name: item.symptoms[i]?.name,
                                    })
                                  }
                                >
                                  {item.symptoms[i]?.ratio
                                    ? item.symptoms[i]?.ratio
                                    : 0}
                                  %
                                </th>
                              </>
                            ),
                          )}
                        </>
                      ) : (
                        <>
                          <td>
                            {item.targetType ? item.targetType : '-'}
                            <br />({item.visitorCount ? item.visitorCount : 0}
                            명)
                          </td>
                          <td>
                            {item.gender === 'M'
                              ? '남'
                              : item.gender === 'F'
                                ? '여'
                                : '-'}
                          </td>
                          <td>{item.totalCount ? item.totalCount : 0}</td>
                          {Array.from(
                            {
                              length:
                                getOwnerSymptomSearch?.byTargetSummary?.symptoms
                                  ?.length,
                            },
                            (_, i) => (
                              <>
                                <td>
                                  {item.symptoms[i]?.count
                                    ? item.symptoms[i]?.count
                                    : 0}
                                </td>
                                <td
                                  className='pointer'
                                  onClick={() =>
                                    setTop10TargetCategory({
                                      targetType: item.targetType,
                                      sympCatcode: item.symptoms[i]?.code,
                                      name: item.symptoms[i]?.name,
                                    })
                                  }
                                >
                                  {item.symptoms[i]?.ratio
                                    ? item.symptoms[i]?.ratio
                                    : 0}
                                  %
                                </td>
                              </>
                            ),
                          )}
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
                {/* <tfoot>
                  <tr>
                    <td>
                      남성
                      <br />
                      (0명)
                    </td>
                    <td>-</td>
                    <td>-</td>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <td>-</td>
                          <td className='pointer'>0.0%</td>
                        </>
                      ),
                    )}
                  </tr>
                  <tr>
                    <td>
                      여성
                      <br />
                      (0명)
                    </td>
                    <td>-</td>
                    <td>-</td>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <td>-</td>
                          <td className='pointer'>0.0%</td>
                        </>
                      ),
                    )}
                  </tr>
                  <tr>
                    <th>
                      계
                      <br />
                      (0명)
                    </th>
                    <th>-</th>
                    <th>-</th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>-</th>
                          <th className='pointer'>0.0%</th>
                        </>
                      ),
                    )}
                  </tr>
                </tfoot> */}
              </table>
            ) : (
              <table className='my_table basic_table pd-0 total_table'>
                {/** 기간별 성별 구분 없을 때 */}
                <colgroup>
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  {Array.from(
                    {
                      length:
                        getOwnerSymptomSearch?.byTargetSummary?.symptoms
                          ?.length * 2,
                    },
                    (_, i) => (
                      <col style={{ width: '90px' }} />
                    ),
                  )}
                </colgroup>
                <thead>
                  <tr>
                    <th rowSpan={2}>
                      방문급
                      <br />
                      (방문자수)
                    </th>
                    <th rowSpan={2}>횟수합계</th>
                    {getOwnerSymptomSearch?.byTargetSummary?.symptoms?.map(
                      (item) => (
                        <th
                          colSpan={2}
                          className='pointer'
                          onClick={() =>
                            setTop10Category({
                              targets: '',
                              sympCatcode: item.code,
                              name: item.name,
                            })
                          }
                        >
                          {item.name}
                        </th>
                      ),
                    )}
                  </tr>
                  <tr>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>횟수</th>
                          <th>증상별 비율</th>
                        </>
                      ),
                    )}
                  </tr>
                  {/** 상단 총계 */}
                  <tr>
                    <th>
                      {getOwnerSymptomSearch?.byTargetSummary?.visitorCount
                        ? getOwnerSymptomSearch?.byTargetSummary?.visitorCount
                        : 0}
                    </th>
                    <th>
                      {getOwnerSymptomSearch?.byTargetSummary?.totalCount
                        ? getOwnerSymptomSearch?.byTargetSummary?.totalCount
                        : 0}
                    </th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>
                            {getOwnerSymptomSearch?.byTargetSummary?.symptoms[i]
                              ?.count
                              ? getOwnerSymptomSearch?.byTargetSummary
                                  ?.symptoms[i]?.count
                              : 0}
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byTargetSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byTargetSummary
                                  ?.symptoms[i]?.ratio
                              : 0}
                            %
                          </th>
                        </>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {getOwnerSymptomSearch?.byTarget?.map((item) => (
                    <tr>
                      <td>
                        {item.targetType ? item.targetType : '-'}
                        <br />({item.visitorCount ? item.visitorCount : 0}
                        명)
                      </td>
                      <td>{item.totalCount ? item.totalCount : 0}</td>
                      {Array.from(
                        {
                          length:
                            getOwnerSymptomSearch?.byTargetSummary?.symptoms
                              ?.length,
                        },
                        (_, i) => (
                          <>
                            <td>
                              {item.symptoms[i]?.count
                                ? item.symptoms[i]?.count
                                : 0}
                            </td>
                            <td
                              className='pointer'
                              onClick={() =>
                                setTop10TargetCategory({
                                  targetType: item.targetType,
                                  sympCatcode: item.symptoms[i]?.code,
                                  name: item.symptoms[i]?.name,
                                })
                              }
                            >
                              {item.symptoms[i]?.ratio
                                ? item.symptoms[i]?.ratio
                                : 0}
                              %
                            </td>
                          </>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <hr className='line2' />
          <h3 className='title mb-25px'>기간별 병명 누적 집계 - 지역</h3>
          <div className='my_table_wrap total_table_wrap th-50 mb-25px'>
            {searchParams?.useGender === 'true' ? (
              <table className='my_table basic_table pd-0 total_table'>
                {/** 성별 구분 있을 때 */}
                <colgroup>
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  {Array.from(
                    {
                      length:
                        getOwnerSymptomSearch?.byRegionSummary?.symptoms
                          ?.length * 3,
                    },
                    (_, i) => (
                      <col style={{ width: '90px' }} />
                    ),
                  )}
                </colgroup>
                <thead>
                  <tr>
                    <th rowSpan={2}>
                      방문급
                      <br />
                      (방문자수)
                    </th>
                    <th rowSpan={3}>구분</th>
                    <th rowSpan={2}>횟수합계</th>
                    {getOwnerSymptomSearch?.byRegionSummary?.symptoms?.map(
                      (item) => (
                        <th colSpan={3}>{item.name}</th>
                      ),
                    )}
                  </tr>
                  <tr>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byRegionSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>횟수</th>
                          <th>증상별 비율</th>
                          <th>지역별 비율</th>
                        </>
                      ),
                    )}
                  </tr>
                  {/** 상단 총계 */}
                  <tr>
                    <th>
                      {getOwnerSymptomSearch?.byRegionSummary?.visitorCount
                        ? getOwnerSymptomSearch?.byRegionSummary?.visitorCount
                        : 0}
                    </th>
                    <th>
                      {getOwnerSymptomSearch?.byRegionSummary?.totalCount
                        ? getOwnerSymptomSearch?.byRegionSummary?.totalCount
                        : 0}
                    </th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byRegionSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.count
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.count
                              : 0}
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.ratio
                              : 0}
                            %
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.regionRatio
                              : 0}
                            %
                          </th>
                        </>
                      ),
                    )}
                  </tr>
                </thead>
                {/** 데이터 부분 */}
                <tbody>
                  {getOwnerSymptomSearch?.byRegion?.map((item) => (
                    <tr>
                      {item.gender === '계' ? (
                        <>
                          <th>
                            {item.region ? item.region : '-'}
                            <br />({item.visitorCount ? item.visitorCount : 0}
                            명)
                          </th>
                          <th>계</th>
                          <th>{item.totalCount ? item.totalCount : 0}</th>
                          {Array.from(
                            {
                              length:
                                getOwnerSymptomSearch?.byRegionSummary?.symptoms
                                  ?.length,
                            },
                            (_, i) => (
                              <>
                                <th>
                                  {item.symptoms[i]?.count
                                    ? item.symptoms[i]?.count
                                    : 0}
                                </th>
                                <th className='pointer'>
                                  {item.symptoms[i]?.ratio
                                    ? item.symptoms[i]?.ratio
                                    : 0}
                                  %
                                </th>
                                <th
                                  className='pointer'
                                  onClick={() =>
                                    setTop10Region({
                                      targets: '',
                                      sympCatcode: item.symptoms[i]?.code,
                                      name: item.symptoms[i]?.name,
                                      regionName: item.region,
                                    })
                                  }
                                >
                                  {item.symptoms[i]?.regionRatio
                                    ? item.symptoms[i]?.regionRatio
                                    : 0}
                                  %
                                </th>
                              </>
                            ),
                          )}
                        </>
                      ) : (
                        <>
                          <td>
                            {item.region ? item.region : '-'}
                            <br />({item.visitorCount ? item.visitorCount : 0}
                            명)
                          </td>
                          <td>
                            {item.gender === 'M'
                              ? '남'
                              : item.gender === 'F'
                                ? '여'
                                : '-'}
                          </td>
                          <td>{item.totalCount ? item.totalCount : 0}</td>
                          {Array.from(
                            {
                              length:
                                getOwnerSymptomSearch?.byRegionSummary?.symptoms
                                  ?.length,
                            },
                            (_, i) => (
                              <>
                                <td>
                                  {item.symptoms[i]?.count
                                    ? item.symptoms[i]?.count
                                    : 0}
                                </td>
                                <td className='pointer'>
                                  {item.symptoms[i]?.ratio
                                    ? item.symptoms[i]?.ratio
                                    : 0}
                                  %
                                </td>
                                <td
                                  className='pointer'
                                  onClick={() =>
                                    setTop10Region({
                                      targets: '',
                                      sympCatcode: item.symptoms[i]?.code,
                                      name: item.symptoms[i]?.name,
                                      regionName: item.region,
                                    })
                                  }
                                >
                                  {item.symptoms[i]?.regionRatio
                                    ? item.symptoms[i]?.regionRatio
                                    : 0}
                                  %
                                </td>
                              </>
                            ),
                          )}
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
                {/* <tfoot>
                  <tr>
                    <td>
                      남성
                      <br />
                      (0명)
                    </td>
                    <td>-</td>
                    <td>-</td>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <td>-</td>
                          <td className='pointer'>0.0%</td>
                        </>
                      ),
                    )}
                  </tr>
                  <tr>
                    <td>
                      여성
                      <br />
                      (0명)
                    </td>
                    <td>-</td>
                    <td>-</td>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <td>-</td>
                          <td className='pointer'>0.0%</td>
                        </>
                      ),
                    )}
                  </tr>
                  <tr>
                    <th>
                      계
                      <br />
                      (0명)
                    </th>
                    <th>-</th>
                    <th>-</th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byTargetSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>-</th>
                          <th className='pointer'>0.0%</th>
                        </>
                      ),
                    )}
                  </tr>
                </tfoot> */}
              </table>
            ) : (
              <table className='my_table basic_table pd-0 total_table'>
                {/** 성별 구분 없을 때 */}
                <colgroup>
                  <col style={{ width: '90px' }} />
                  <col style={{ width: '90px' }} />
                  {Array.from(
                    {
                      length:
                        getOwnerSymptomSearch?.byRegionSummary?.symptoms
                          ?.length * 3,
                    },
                    (_, i) => (
                      <col style={{ width: '90px' }} />
                    ),
                  )}
                </colgroup>
                <thead>
                  <tr>
                    <th rowSpan={2}>
                      지역
                      <br />
                      (방문자수)
                    </th>
                    <th rowSpan={2}>횟수합계</th>
                    {getOwnerSymptomSearch?.byRegionSummary?.symptoms?.map(
                      (item) => (
                        <th colSpan={3}>{item.name}</th>
                      ),
                    )}
                  </tr>
                  <tr>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byRegionSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>횟수</th>
                          <th>증상별 비율</th>
                          <th>지역별 비율</th>
                        </>
                      ),
                    )}
                  </tr>
                  {/** 상단 총계 */}
                  <tr>
                    <th>
                      {getOwnerSymptomSearch?.byRegionSummary?.visitorCount
                        ? getOwnerSymptomSearch?.byRegionSummary?.visitorCount
                        : 0}
                    </th>
                    <th>
                      {getOwnerSymptomSearch?.byRegionSummary?.totalCount
                        ? getOwnerSymptomSearch?.byRegionSummary?.totalCount
                        : 0}
                    </th>
                    {Array.from(
                      {
                        length:
                          getOwnerSymptomSearch?.byRegionSummary?.symptoms
                            ?.length,
                      },
                      (_, i) => (
                        <>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.count
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.count
                              : 0}
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.ratio
                              : 0}
                            %
                          </th>
                          <th>
                            {getOwnerSymptomSearch?.byRegionSummary?.symptoms[i]
                              ?.ratio
                              ? getOwnerSymptomSearch?.byRegionSummary
                                  ?.symptoms[i]?.regionRatio
                              : 0}
                            %
                          </th>
                        </>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {getOwnerSymptomSearch?.byRegion?.map((item) => (
                    <tr>
                      <td>
                        {item.region ? item.region : '-'}
                        <br />({item.visitorCount ? item.visitorCount : 0}
                        명)
                      </td>
                      <td>{item.totalCount ? item.totalCount : 0}</td>
                      {Array.from(
                        {
                          length:
                            getOwnerSymptomSearch?.byRegionSummary?.symptoms
                              ?.length,
                        },
                        (_, i) => (
                          <>
                            <td>
                              {item.symptoms[i]?.count
                                ? item.symptoms[i]?.count
                                : 0}
                            </td>
                            <td className='pointer'>
                              {item.symptoms[i]?.ratio
                                ? item.symptoms[i]?.ratio
                                : 0}
                              %
                            </td>
                            <td
                              className='pointer'
                              onClick={() =>
                                setTop10Region({
                                  targets: '',
                                  sympCatcode: item.symptoms[i]?.code,
                                  name: item.symptoms[i]?.name,
                                  regionName: item.region,
                                })
                              }
                            >
                              {item.symptoms[i]?.regionRatio
                                ? item.symptoms[i]?.regionRatio
                                : 0}
                              %
                            </td>
                          </>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
        <div className='print-area admin-symptom-print print-clone-only' ref={printRef} />
        <div className='flex_row_between'>
          <div className='guide_text_wrap'>
            <div className='guide_icon' />
            <p>안내문구</p>
          </div>

          <div className='flex_row g-8px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
              onClick={handleExcelDownload}
            />
            {/* <TotalBtn
              btnText='인쇄'
              className='line w-92px h-46px'
              onClick={() => {
                if (printSourceRef.current && printRef.current) {
                  printRef.current.innerHTML = printSourceRef.current.innerHTML;
                  printRef.current
                    .querySelectorAll('col')
                    .forEach((col) => col.removeAttribute('style'));
                }
                handlePrint();
              }}
            /> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
