import TotalBtn from '../../../../common/components/basic/TotalBtn';
import {
  GetOwnerRoomSearchForm,
  GetOwnerRoomSearchApiForm,
} from '../../../../interface/owner-room';
import { useGetOwnerRoomExcelDownload } from '../../../../hooks/owner-room/useGetOwnerRoomExcelDownload';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useState, useMemo } from 'react';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';

interface ListProps {
  data: GetOwnerRoomSearchForm | null | undefined;
  searchParams: GetOwnerRoomSearchApiForm;
}

const List = ({ data, searchParams }: ListProps) => {
  const { handlePrint, printRef } = usePrint();
  const [downloadEnabled, setDownloadEnabled] = useState(false);
  const { isLoading: isDownloading } = useGetOwnerRoomExcelDownload(
    searchParams,
    downloadEnabled,
    2,
  );
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerRoomExcelDownloadApi',
    depth: 2,
    name: '지역별_보건실_이용현황_통계',
  });

  const handleExcelDownload = () => {
    excelDownload({ ...searchParams });
  };

  // categoryCode 기준 정렬 (A, B, C, D... 순서)
  const sortedCategories = useMemo(() => {
    if (!data?.symptomCategories) return [];
    return data?.symptomCategories;
  }, [data?.symptomCategories]);

  if (!data) return null;

  const {
    data: targetGroups,
    summary,
    schoolCount,
    maleStudentCount,
    femaleStudentCount,
  } = data;

  return (
    <section className='page_contents_wrap'>
      <div className='flex_row_between_center mb-15px'>
        <h3 className='title'>지역별 보건실 이용현황</h3>
        <span className='f-222'>
          <b className='f-222'>
            학교수 <span className='point'>{schoolCount}</span> (학생수 남{' '}
            <span className='point'>{maleStudentCount}</span> / 여{' '}
            <span className='point'>{femaleStudentCount}</span>)
          </b>
          <span className='me-15px f-222'>단위:명</span>
        </span>
      </div>

      <div className='my_table_wrap total_table_wrap mb-25px'>
        <div>
          <table className='my_table basic_table pd-0 total_table'>
            <thead>
              <tr>
                <th style={{ width: '120px' }}>학년</th>
                {data?.useGender && <th style={{ width: '80px' }}>성별</th>}
                {sortedCategories.map((cat) => (
                  <th key={cat.code}>{cat.codeValue}</th>
                ))}
                <th>계</th>
              </tr>
            </thead>
            <tbody>
              {targetGroups.map((group) =>
                group.data.map((row, idx) => (
                  <tr key={`${group.targetType}-${row.gender}`}>
                    {idx === 0 && (
                      <td rowSpan={group.data.length}>{group.targetType}</td>
                    )}
                    {data?.useGender && (
                      <td>
                        {row.gender === 'M'
                          ? '남성'
                          : row.gender === 'F'
                            ? '여성'
                            : '계'}
                      </td>
                    )}
                    {sortedCategories.map((cat) => (
                      <td key={cat.code}>{row[cat.code] || '-'}</td>
                    ))}
                    <td>{row.total || '-'}</td>
                  </tr>
                )),
              )}
            </tbody>
            <tfoot>
              {summary.map((row, idx) => (
                <tr key={row.gender}>
                  {idx === 0 && <th rowSpan={summary.length}>합계</th>}
                  {data?.useGender && (
                    <th>
                      {row.gender === 'M'
                        ? '남성'
                        : row.gender === 'F'
                          ? '여성'
                          : '계'}
                    </th>
                  )}
                  {sortedCategories.map((cat) => (
                    <td key={cat.code}>{row[cat.code] || '-'}</td>
                  ))}
                  <th>{row.total || '-'}</th>
                </tr>
              ))}
            </tfoot>
          </table>
        </div>
        <div className='print-area admin-summary-print print-clone-only' ref={printRef}>
          <div className='admin-summary-print-header'>
            <h4>지역별 보건실 이용현황</h4>
            <p>전체 {schoolCount ?? 0}개 학교</p>
          </div>
          <table className='my_table basic_table pd-0 total_table'>
            <thead>
              <tr>
                <th style={{ width: '120px' }}>학년</th>
                {data?.useGender && <th style={{ width: '80px' }}>성별</th>}
                {sortedCategories.map((cat) => (
                  <th key={cat.code}>{cat.codeValue}</th>
                ))}
                <th>계</th>
              </tr>
            </thead>
            <tbody>
              {targetGroups.map((group) =>
                group.data.map((row, idx) => (
                  <tr key={`${group.targetType}-${row.gender}`}>
                    {idx === 0 && (
                      <td rowSpan={group.data.length}>{group.targetType}</td>
                    )}
                    {data?.useGender && (
                      <td>
                        {row.gender === 'M'
                          ? '남성'
                          : row.gender === 'F'
                            ? '여성'
                            : '계'}
                      </td>
                    )}
                    {sortedCategories.map((cat) => (
                      <td key={cat.code}>{row[cat.code] || '-'}</td>
                    ))}
                    <td>{row.total || '-'}</td>
                  </tr>
                )),
              )}
            </tbody>
            <tfoot>
              {summary.map((row, idx) => (
                <tr key={row.gender}>
                  {idx === 0 && <th rowSpan={summary.length}>합계</th>}
                  {data?.useGender && (
                    <th>
                      {row.gender === 'M'
                        ? '남성'
                        : row.gender === 'F'
                          ? '여성'
                          : '계'}
                    </th>
                  )}
                  {sortedCategories.map((cat) => (
                    <td key={cat.code}>{row[cat.code] || '-'}</td>
                  ))}
                  <th>{row.total || '-'}</th>
                </tr>
              ))}
            </tfoot>
          </table>
        </div>
      </div>

      <div className='flex_row_between'>
        <div className='guide_text_wrap'>
          <div className='guide_icon' />
          <p>지역별 보건실 이용현황 통계입니다.</p>
        </div>
        <div className='flex_row g-8px'>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
            onClick={handleExcelDownload}
            disabled={isDownloading}
          />
          <TotalBtn
            btnText='인쇄'
            className='line w-92px h-46px'
            onClick={handlePrint}
          />
        </div>
      </div>
    </section>
  );
};

export default List;
