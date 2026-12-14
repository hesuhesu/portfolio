import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { formatTime } from '../../../../common/utils/formatTime';
import { useGetDiaryLogHistory } from '../../../../hooks/diary/useGetDiaryLogHistory';
import {
  defaultGetDiaryLogHistoryApiForm,
  GetDiaryLogHistorytreatmentHistory,
} from '../../../../interface/diary';
import {
  GetUsageStatusStudentHighFrequencyApiForm,
  GetUsageStatusStudentHighFrequencyForm,
} from '../../../../interface/usage-status';
import { usePatchStudentOidHealth } from '../../../../hooks/student/usePatchStudentOidHealth';
import { usePatchWorkerOidHealth } from '../../../../hooks/worker/usePatchWorkerOidHealth';
import { usePatchExternalPersonOidHealth } from '../../../../hooks/external-person/usePatchExternalPersonOidHealth';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useFormContext } from 'react-hook-form';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

const FrequencyListDetail = ({
  selectStudent,
}: {
  selectStudent: GetUsageStatusStudentHighFrequencyForm | null;
}) => {
  const school = useAtomValue(schoolInfo);
  const { printRef, handlePrint } = usePrint();

  const { watch } = useFormContext<GetUsageStatusStudentHighFrequencyApiForm>();

  const { data: getDiaryLogHistory } = useGetDiaryLogHistory({
    schoolOid: String(school?.oid) ?? null,
    patientOid: selectStudent?.oid ?? null,
    year: dayjs().year(),
    target: 'S',
    limit: 500,
    pageNo: 1,
    isFrequency: true,
    startDate: selectStudent?.startDate ?? undefined,
    endDate: selectStudent?.endDate || undefined,
  });
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getDiaryLogHistoryExcelApi',
    name: '다빈도_이용학생_목록',
    depth: 2,
  });

  // 학생 건강상태/주의사항 수정
  const { mutate: patchStudentOidHealth } = usePatchStudentOidHealth();
  // 교직원 건강상태/주의사항 수정
  const { mutate: patchWorkerOidHealth } = usePatchWorkerOidHealth();
  // 외부학생/기타외부인 건강상태/주의사항 수정
  const { mutate: patchExternalPersonOidHealth } =
    usePatchExternalPersonOidHealth();

  const [sortStates, setSortStates] = useState<{
    sort1: 'up' | 'down' | null;
  }>({
    sort1: 'down',
  });
  const sortedData = useMemo(() => {
    if (!getDiaryLogHistory) return [];

    if (!getDiaryLogHistory?.treatmentHistory?.length) {
      return [];
    }

    let result = [...getDiaryLogHistory?.treatmentHistory];

    if (sortStates.sort1) {
      result.sort((a, b) =>
        sortStates.sort1 === 'up'
          ? dayjs(a.date).valueOf() - dayjs(b.date).valueOf()
          : dayjs(b.date).valueOf() - dayjs(a.date).valueOf(),
      );
    }

    return result;
  }, [getDiaryLogHistory, sortStates]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        sort1: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const [healthStatus, setHealthStatus] = useState<number | null>(null);
  const [healthStatusEdit, setHealthStatusEdit] = useState<number | null>(null);
  const [healthMemo, setHealthMemo] = useState({
    healthMemo: '',
    caution: '',
  });

  useEffect(() => {
    setHealthMemo({
      healthMemo: selectStudent?.healthMemo ?? '',
      caution: selectStudent?.caution ?? '',
    });
  }, [selectStudent]);

  const handleExcelDownload = () => {
    excelDownload({
      ...defaultGetDiaryLogHistoryApiForm,
      patientOid: selectStudent?.oid ?? null,
      year: dayjs().year(),
      target: 'S',
      limit: 1000,
      pageNo: 1,
      startDate: watch('startDate') || null,
      endDate: watch('endDate') || null,
      schoolOid: localStorage.getItem('schoolOid') || null,
    });
  };

  const handleHealthStatus = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (healthStatusEdit || healthStatus) {
      setHealthStatus(null);
      setHealthStatusEdit(null);
      return;
    }
    setHealthStatus(e.clientX);
  };

  // 수정 모드 on
  const handleHealthStatusEdit = () => {
    setHealthStatusEdit(healthStatus);
    setHealthStatus(null);
  };

  // 건강 상태 저장
  const handleHealthStatusEditSave = () => {
    // if (healthMemo.healthMemo === '' || healthMemo.caution === '') {
    //   handleModal({
    //     isOpen: true,
    //     contents: '건강상태와 주의사항을 모두 입력해주세요.',
    //     type: 'alert',
    //   });
    //   return;
    // }

    const commonStructure = {
      oid: selectStudent?.oid ?? null,
      healthMemo: healthMemo.healthMemo,
      caution: healthMemo.caution,
    };
    const commonFunction = () => {
      setHealthStatus(healthStatusEdit);
      setHealthStatusEdit(null);
      setHealthMemo({ healthMemo: '', caution: '' });
    };

    if (getDiaryLogHistory?.flag === 'S') {
      patchStudentOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    } else if (getDiaryLogHistory?.flag === 'W') {
      patchWorkerOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    } else {
      patchExternalPersonOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    }
  };

  return (
    <>
      {healthStatus && (
        <>
          <div
            className='tooltip_wrap detail'
            style={{
              position: 'fixed',
              top: '310px',
              left: `${healthStatus}px`,
            }}
          >
            <div className='tooltip_content_sec'>
              <h5>건강상태</h5>
              <button
                className='detailpopup_edit'
                onClick={handleHealthStatusEdit}
              />
              <ul>
                <li>
                  {getDiaryLogHistory?.healthMemo || '건강 상태 메모 없음'}
                </li>
              </ul>
            </div>
            <div className='tooltip_content_sec'>
              <h5>주의사항</h5>
              <ul>
                <li>{getDiaryLogHistory?.caution || '주의 사항 메모 없음'}</li>
              </ul>
            </div>
          </div>
        </>
      )}
      {healthStatusEdit && (
        <div
          className='tooltip_wrap detail'
          style={{
            position: 'fixed',
            top: '310px',
            left: `${healthStatusEdit}px`,
          }}
        >
          <div className='tooltip_content_sec'>
            <h5>건강상태</h5>
            <button
              className='detailpopup_check'
              onClick={handleHealthStatusEditSave}
            />
            <textarea
              value={healthMemo.healthMemo}
              onChange={(e) =>
                setHealthMemo({ ...healthMemo, healthMemo: e.target.value })
              }
              className='my_textarea popup_textarea'
              placeholder='건강상태를 입력해주세요.'
            />
          </div>
          <div className='tooltip_content_sec'>
            <h5>주의사항</h5>
            <textarea
              value={healthMemo.caution}
              onChange={(e) =>
                setHealthMemo({ ...healthMemo, caution: e.target.value })
              }
              className='my_textarea popup_textarea'
              placeholder='주의사항을 입력해주세요.'
            />
          </div>
        </div>
      )}

      <section className='page_contents_wrap right_sec pt-16px'>
        <h3 className='title mb-15px'>
          {selectStudent && (
            <>
              [{selectStudent?.grade ? selectStudent?.grade : '-'}-
              {selectStudent?.className ? selectStudent?.className : '-'}]{' '}
              {selectStudent?.name}
            </>
          )}
          &nbsp;보건이용기록
          <div className='result_count'>
            <span className='point'>
              {getDiaryLogHistory?.treatmentHistory?.length ?? 0}
            </span>
            건
          </div>
          <TotalBtn
            btnText='건강상태'
            className='line w-115px h-38px detail_icon me-10px'
            disabled={!selectStudent}
            onClick={(e) => {
              handleHealthStatus(e);
            }}
          />
        </h3>

        <div className='my_table_wrap setting_table mb-25px'>
          <div className='print-area frequency-history-print' ref={printRef}>
            <div className='frequency-print-header' style={{ display: 'none' }}>
              <h4>
                {selectStudent
                  ? `[${selectStudent?.grade ? selectStudent?.grade : '-'}-${selectStudent?.className ? selectStudent?.className : '-'}] ${selectStudent?.name} 보건이용기록`
                  : '보건이용기록'}
              </h4>
              <p>전체 {getDiaryLogHistory?.treatmentHistory?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '40%' }} />
                <col style={{ width: '60%' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>증상</th>
                  <th>처치</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>일시</span>
                  </th>
                </tr>
              </thead>
              {sortedData?.length > 0 && (
                <>
                  <tbody>
                    {sortedData?.map(
                      (
                        item: GetDiaryLogHistorytreatmentHistory,
                        index: number,
                      ) => (
                        <tr>
                          <td>{index + 1}</td>
                          <td className='t-left'>
                            {item?.symptoms || '-'}
                            {/*{item.symptomList.length > 0*/}
                            {/*  ? item.symptomList*/}
                            {/*      ?.map((symptom) => symptom.name)*/}
                            {/*      .join(', ')*/}
                            {/*  : '-'}*/}
                          </td>
                          <td className='t-left'>
                            {item?.treatments || '-'}
                            {/*{item.treatmentList.length > 0*/}
                            {/*  ? item.treatmentList*/}
                            {/*      ?.map((treatment) => treatment.treatment)*/}
                            {/*      .join(', ')*/}
                            {/*  : '-'}*/}
                          </td>
                          <td>
                            <b>
                              {item.date
                                ? dayjs(item.date).format('YYYY.MM.DD')
                                : '-'}
                            </b>{' '}
                            {item.ltime ? formatTime(item.ltime) : '-'}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </>
              )}
            </table>
          </div>
          {!selectStudent && (
            <div className='no_data_wrap h-450px'>
              <img
                alt='icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no-data-icon.svg`}
                className='no_data_icon'
              />
              <p>
                다빈도 이용학생을 클릭하시면
                <br />
                상세내용을 확인하실 수 있습니다.
              </p>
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
export default FrequencyListDetail;
