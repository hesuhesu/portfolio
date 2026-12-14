import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useFileExport } from '../../../../common/hooks/useFileExport';
import {
  GetUsageStatusStudentHospitalTransferApiForm,
  GetUsageStatusStudentHospitalTransferForm,
} from '../../../../interface/usage-status';
import EmergencyDetailModal from '../mod/EmergencyDetailModal';
import { useGetFileDownloadOid } from '../../../../hooks/file/useGetFileDownloadOid';
import { usePrint } from '../../../../common/hooks/usePrint';
import { ellipsisName } from '../../../../common/utils/ellipsisName';

const List = ({
  getUsageStatusStudentHospitalTransfer,
}: {
  getUsageStatusStudentHospitalTransfer: GetUsageStatusStudentHospitalTransferForm[];
}) => {
  const { printRef, handlePrint } = usePrint();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getUsageStatusStudentHospitalTransferExcelApi',
    name: '학생_병원이송_현황_목록',
    depth: 2,
  });
  const { mutate: fileExport } = useFileExport({
    apiName: 'getUsageStatusStudentHospitalTransferOidExcelApi',
    name: '병원이송_현황_목록',
    depth: 2,
  });

  const { getValues } =
    useFormContext<GetUsageStatusStudentHospitalTransferApiForm>();

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
  });
  const sortedData = useMemo(() => {
    if (!getUsageStatusStudentHospitalTransfer) return [];

    let result = [...getUsageStatusStudentHospitalTransfer];

    if (sortStates.sort1) {
      result.sort((a, b) => {
        const v1 = `${a.grade ?? ''}-${a.className ?? ''}`;
        const v2 = `${b.grade ?? ''}-${b.className ?? ''}`;
        return sortStates.sort1 === 'up'
          ? v1.localeCompare(v2)
          : v2.localeCompare(v1);
      });
    }

    if (sortStates.sort2) {
      result.sort((a, b) => {
        const n1 = a.name ?? '';
        const n2 = b.name ?? '';
        return sortStates.sort2 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      });
    }

    if (sortStates.sort3) {
      result.sort((a, b) => {
        const d1 = dayjs(a.date).isValid() ? dayjs(a.date).valueOf() : 0;
        const d2 = dayjs(b.date).isValid() ? dayjs(b.date).valueOf() : 0;

        return sortStates.sort3 === 'up' ? d1 - d2 : d2 - d1;
      });
    }

    return result;
  }, [getUsageStatusStudentHospitalTransfer, sortStates]);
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

  const [student, setStudent] =
    useState<GetUsageStatusStudentHospitalTransferForm | null>(null);
  const [select, setSelect] =
    useState<GetUsageStatusStudentHospitalTransferForm | null>(null);

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!select?.hospitalTransferFileOid) {
      setPdfUrl(null);
      return;
    }

    const controller = new AbortController();

    const loadPdf = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/file/download/${select.hospitalTransferFileOid}?fileDomain=HOSPITAL_TRANSFER`,
          {
            credentials: 'include', // 쿠키 기반 인증일 경우 중요
            signal: controller.signal,
          },
        );

        if (!res.ok) throw new Error('PDF fetch 실패');

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        setPdfUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      } catch (e) {
        console.error(e);
        setPdfUrl(null);
      }
    };

    loadPdf();

    return () => {
      controller.abort();
      setPdfUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, [select?.hospitalTransferFileOid]);

  return (
    <>
      {student && (
        <EmergencyDetailModal
          data={student}
          isOpen={true}
          onClose={() => setStudent(null)}
        />
      )}
      <section className='page_contents_wrap flex_row_between g-25px'>
        <div>
          <h3 className='title mb-25px'>
            병원이송현황
            <div className='result_count'>
              <span className='point'>
                {getUsageStatusStudentHospitalTransfer?.length ?? 0}
              </span>
              건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <div className='print-area hospital-transfer-print' ref={printRef}>
              <div
                className='hospital-transfer-print-header'
                style={{ display: 'none' }}
              >
                <h4>병원이송현황</h4>
                <p>전체 {getUsageStatusStudentHospitalTransfer?.length ?? 0}건</p>
              </div>
              <table className='my_table basic_table pd-0'>
                <colgroup>
                  <col style={{ width: '60px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '40%' }} />
                  <col style={{ width: '60%' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '100px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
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
                    <th>증상</th>
                    <th>처치</th>
                    <th
                      className={getSortClass('sort3')}
                      onClick={() => toggleSort('sort3')}
                    >
                      <span>일시</span>
                    </th>
                    <th>수정</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData?.length > 0 ? (
                    sortedData?.map((item, index) => (
                      <tr
                        className={`pointer ${select === item ? 'active2' : ''}`}
                        key={index}
                        onClick={() => setSelect(item)}
                      >
                        <td>{index + 1}</td>
                        <td>
                          {item.grade}-{item.className}
                        </td>
                        <td
                          title={
                            item.name && item.name.length > 10 ? item.name : ''
                          }
                        >
                          <div className='flex_center'>
                            <span
                              className={
                                item.specialYn === 'Y' && item.tocareYn === 'N'
                                  ? 'mark1'
                                  : item.specialYn === 'N' &&
                                      item.tocareYn === 'Y'
                                    ? 'mark2'
                                    : item.specialYn === 'Y' &&
                                        item.tocareYn === 'Y'
                                      ? 'mark3'
                                      : ''
                              }
                            />
                            {ellipsisName(item.name, 10)}/
                            {item.gender === 'M'
                              ? '남성'
                              : item.gender === 'F'
                                ? '여성'
                                : '기타'}
                          </div>
                        </td>
                        <td className='t-left'>{item.symptom}</td>
                        <td className='t-left'>{item.treatment}</td>
                        <td>
                          <b>
                            {item.date
                              ? dayjs(item.date).format('YYYY.MM.DD')
                              : ''}
                          </b>{' '}
                          {item.date ? dayjs(item.date).format('HH:mm') : ''}
                        </td>
                        <td className='pd-0px'>
                          <TotalBtn
                            btnText={
                              item.hospitalTransferOid === null
                                ? '등록'
                                : '수정'
                            }
                            className='color3 mini_table_btn h-30px w-60px'
                            onClick={(e) => {
                              e.stopPropagation();
                              setStudent(item);
                            }}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={7} />
                  )}
                </tbody>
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
        </div>
        {/* ============================ 오른쪽 PDF 미리보기 ============================ */}
        <div className='document_preview_sec'>
          {pdfUrl ? (
            <iframe
              id='pdf-preview-frame'
              src={pdfUrl}
              style={{
                width: '100%',
                height: '600px',
                border: '1px solid #ddd',
                borderRadius: '8px',
              }}
              title='PDF 미리보기'
            />
          ) : (
            <div className='no_data_wrap'>
              <img
                alt='icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no-data-icon.svg`}
                className='no_data_icon'
              />
              <p>
                보건이용기록을 선택하면
                <br />
                미리보기 화면이 표시됩니다.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default List;
