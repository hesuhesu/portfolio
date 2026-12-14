import { useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import {
  GetUsageStatusStudentHighFrequencyApiForm,
  GetUsageStatusStudentHighFrequencyForm,
} from '../../../../interface/usage-status';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useFormContext } from 'react-hook-form';
import { usePrint } from '../../../../common/hooks/usePrint';
import dayjs from 'dayjs';
import { ellipsisName } from '../../../../common/utils/ellipsisName';

const FrequencyList = ({
  getUsageStatusStudentHighFrequency,
  selectStudent,
  setSelectStudent,
}: {
  getUsageStatusStudentHighFrequency: GetUsageStatusStudentHighFrequencyForm[];
  selectStudent: GetUsageStatusStudentHighFrequencyForm | null;
  setSelectStudent: React.Dispatch<
    React.SetStateAction<GetUsageStatusStudentHighFrequencyForm | null>
  >;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getUsageStatusStudentHighFrequencyExcelApi',
    name: '다빈도_이용학생_목록',
    depth: 2,
  });

  const { getValues } =
    useFormContext<GetUsageStatusStudentHighFrequencyApiForm>();

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
  });
  const sortedData = useMemo(() => {
    if (!getUsageStatusStudentHighFrequency) return [];

    let result = [...getUsageStatusStudentHighFrequency];

    if (sortStates.sort1) {
      result.sort((a, b) =>
        sortStates.sort1 === 'up'
          ? (a.grade + '-' + a.className).localeCompare(
              b.grade + '-' + b.className,
            )
          : (b.grade + '-' + b.className).localeCompare(
              a.grade + '-' + a.className,
            ),
      );
    }

    if (sortStates.sort2) {
      result.sort((a, b) =>
        sortStates.sort2 === 'up'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name),
      );
    }

    if (sortStates.sort3) {
      result.sort((a, b) =>
        sortStates.sort3 === 'up' ? a.count - b.count : b.count - a.count,
      );
    }

    return result;
  }, [getUsageStatusStudentHighFrequency, sortStates]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        sort1: null,
        sort2: null,
        sort3: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const handleExcelDownload = () => {
    excelDownload(getValues());
  };

  return (
    <>
      <section className='page_contents_wrap left_sec mw-640px'>
        <h3 className='title mb-20px'>
          다빈도 이용학생 목록
          <div className='result_count'>
            <span className='point'>
              {getUsageStatusStudentHighFrequency?.length ?? 0}
            </span>
            건
          </div>
          <span className='title_subtext'>
            행 선택 시 보건이용 기록을 상세히 볼 수 있습니다.
          </span>
        </h3>
        <div className='my_table_wrap setting_table mb-25px'>
          <div className='print-area frequency-student-print' ref={printRef}>
            <div className='frequency-print-header' style={{ display: 'none' }}>
              <h4>다빈도 이용학생 목록</h4>
              <p>전체 {getUsageStatusStudentHighFrequency?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '160px' }} />
                <col />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>학생개인번호</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>학년/반</span>
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>이름/성별</span>
                  </th>
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                  >
                    <span>이용횟수</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.map((item, index) => (
                  <tr
                    className={
                      item === selectStudent ? 'active2 pointer' : 'pointer'
                    }
                    key={item.oid}
                    onClick={() => setSelectStudent(item)}
                  >
                    <td>{index + 1}</td>
                    <td>{item.stdIdfyNo}</td>
                    <td>{`${item.grade}-${item.className}`}</td>
                    <td
                      title={
                        item.name && item.name.length > 10 ? item.name : ''
                      }
                    >
                      <div className='flex_center'>
                        {item.specialYn === 'Y' && item.tocareYn === 'N' ? (
                          <span className='mark1' />
                        ) : item.specialYn === 'N' && item.tocareYn === 'Y' ? (
                          <span className='mark2' />
                        ) : item.specialYn === 'Y' && item.tocareYn === 'Y' ? (
                          <span className='mark3' />
                        ) : null}
                        {`${ellipsisName(item.name, 10)}/${item.gender === 'M' ? '남' : item.gender === 'F' ? '여' : '-'}`}
                      </div>
                    </td>
                    <td>{item.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {sortedData?.length === 0 && (
            <div className='no_data_wrap h-450px'>
              <img
                alt='icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no-data-icon.svg`}
                className='no_data_icon'
              />
              <p>다빈도 이용학생 목록이 없습니다.</p>
            </div>
          )}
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
export default FrequencyList;
