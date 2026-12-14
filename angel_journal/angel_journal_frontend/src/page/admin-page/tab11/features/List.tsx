import dayjs from 'dayjs';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useDeleteOwnerAdminSettingsUserMembers } from '../../../../hooks/owner-admin-settings/useDeleteOwnerAdminSettingsUserMembers';
import {
  GetOwnerAdminSettingsSchoolSearchForm,
  GetOwnerAdminSettingsSchoolSearchApiForm,
  GetOwnerAdminSettingsSchoolSearchFormData,
} from '../../../../interface/owner-admin-settings';
import AddSchoolModal from '../mod/AddSchoolModal';
import ModifySchoolModal from '../mod/ModifySchoolModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { postOwnerAdminSettingsSchoolExcelUploadApi } from '../../../../api/owner-admin-settings';
import { useMutation } from '@tanstack/react-query';

const MAX_VISIBLE_PAGE_BUTTONS = 7;

const List = ({
  getOwnerAdminSettingsSchoolSearchForm,
  searchParamsNavigation,
  searchParams,
}: {
  getOwnerAdminSettingsSchoolSearchForm?: GetOwnerAdminSettingsSchoolSearchForm;
  searchParamsNavigation: (
    path: string,
    data: GetOwnerAdminSettingsSchoolSearchApiForm,
    replace?: boolean,
  ) => void;
  searchParams: GetOwnerAdminSettingsSchoolSearchApiForm;
}) => {
  const { handleModal } = useModal();

  const { printRef, handlePrint } = usePrint();
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState<number[]>([]);

  const { getValues } =
    useFormContext<GetOwnerAdminSettingsSchoolSearchApiForm>();

  const { mutate: deleteOwnerAdminSettingsUserMembers } =
    useDeleteOwnerAdminSettingsUserMembers();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerAdminSettingsSchoolExcelDownloadApi',
    depth: 2,
    name: '학교_관리_목록',
    format: 'xlsx',
  });

  // 업로드 결과 파싱 함수
  const parseUploadResult = (resultMessage: string) => {
    const lines = resultMessage.split('\n');
    const summaryLine = lines[0]; // "업로드 완료 - 성공: 1건, 실패: 9건"
    
    // 성공/실패 건수 추출
    const successMatch = summaryLine.match(/성공:\s*(\d+)건/);
    const failMatch = summaryLine.match(/실패:\s*(\d+)건/);
    const successCount = successMatch ? parseInt(successMatch[1]) : 0;
    const failCount = failMatch ? parseInt(failMatch[1]) : 0;
    
    // 오류 내역 추출
    const errorStartIndex = lines.findIndex(line => line.includes('오류 내역:'));
    const errorDetails = errorStartIndex !== -1 ? lines.slice(errorStartIndex + 1).filter(line => line.trim()).join('\n') : '';
    
    return { successCount, failCount, errorDetails, summaryLine };
  };

  // 업로드 결과 모달 컴포넌트
  const showUploadResultModal = (resultMessage: string, isSuccess: boolean) => {
    const { successCount, failCount, errorDetails } = parseUploadResult(resultMessage);
    
    const modalContent = (
      <div style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 'bold' }}>
          업로드 완료 - 성공: <span style={{ color: '#28a745' }}>{successCount}건</span>, 실패: <span style={{ color: '#dc3545' }}>{failCount}건</span>
        </div>
        
        {failCount > 0 && errorDetails && (
          <details style={{ marginTop: '12px' }}>
            <summary style={{ 
              cursor: 'pointer', 
              padding: '8px 12px', 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #dee2e6', 
              borderRadius: '4px',
              userSelect: 'none'
            }}>
              오류 내역 보기 ({failCount}건)
            </summary>
            <div style={{ 
              marginTop: '8px', 
              padding: '12px', 
              backgroundColor: '#fff5f5', 
              border: '1px solid #fed7d7', 
              borderRadius: '4px',
              maxHeight: '200px',
              overflowY: 'auto',
              fontSize: '14px',
              lineHeight: '1.4',
              whiteSpace: 'pre-line'
            }}>
              {errorDetails}
            </div>
          </details>
        )}
      </div>
    );

    handleModal({
      isOpen: true,
      title: isSuccess ? '업로드 완료' : '업로드 실패',
      contents: modalContent,
      type: 'alert',
    });
  };

  const { mutate: uploadExcel } = useMutation({
    mutationFn: postOwnerAdminSettingsSchoolExcelUploadApi,
    onSuccess: (res) => {
      // 업로드 직후 현재 검색 조건으로 목록을 다시 조회
      searchParamsNavigation('admin-page/tab-11', { ...searchParams }, true);
      
      if (res?.status === 200) {
        const resultMessage = res.data?.result || '학교 목록이 성공적으로 업로드되었습니다.';
        showUploadResultModal(resultMessage, true);
      } else {
        const errorMessage = res?.data?.message || '업로드 중 오류가 발생했습니다.';
        showUploadResultModal(errorMessage, false);
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || '업로드 중 오류가 발생했습니다.';
      showUploadResultModal(errorMessage, false);
    },
  });

  // 학교 목록은 페이지 단위로 조회/표시
  const list = getOwnerAdminSettingsSchoolSearchForm?.data ?? [];
  const currentPage = Math.max(1, Number(searchParams?.pageNo ?? 1));
  const totalPages = Math.max(
    1,
    Number(getOwnerAdminSettingsSchoolSearchForm?.totalPages ?? 1),
  );
  const pageNumbers = useMemo(() => {
    const start =
      Math.floor((currentPage - 1) / MAX_VISIBLE_PAGE_BUTTONS) *
        MAX_VISIBLE_PAGE_BUTTONS +
      1;
    const end = Math.min(totalPages, start + MAX_VISIBLE_PAGE_BUTTONS - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, totalPages]);
  const firstVisiblePage = pageNumbers[0] ?? 1;
  const lastVisiblePage = pageNumbers[pageNumbers.length - 1] ?? totalPages;
  const canMovePrevGroup = firstVisiblePage > 1;
  const canMoveNextGroup = lastVisiblePage < totalPages;
  const totalCount = Math.max(
    0,
    Number(getOwnerAdminSettingsSchoolSearchForm?.totalCount ?? 0),
  );
  const pageSize = Math.max(1, Number(searchParams?.limit ?? 1000));
  const pageStartNo = Math.max(0, totalCount - (currentPage - 1) * pageSize);

  const movePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    searchParamsNavigation('admin-page/tab-11', { ...searchParams, pageNo: page });
  };

  // 페이지가 변경되면 페이지 전체가 아닌 테이블 스크롤만 상단으로 이동시킨다.
  useEffect(() => {
    tableScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const allChecked = list?.length > 0 && selected?.length === list?.length;

  const toggleAll = () => {
    if (allChecked) setSelected([]);
    else setSelected(list?.map((i) => i.oid));
  };
  const toggleOne = (oid: number) => {
    setSelected((prev) =>
      prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
    );
  };

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
    sort4: null,
    sort5: null,
    sort6: null,
  });
  const sortedData = useMemo(() => {
    if (!list) return [];

    let result = [...list];

    if (sortStates.sort1) {
      result.sort((a, b) => {
        const n1 = a.schoolName ?? '';
        const n2 = b.schoolName ?? '';
        return sortStates.sort1 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      });
    }

    // if (sortStates.sort2) {
    //   result.sort((a, b) => {
    //     const n1 = a.businessNum ?? '';
    //     const n2 = b.businessNum ?? '';
    //     return sortStates.sort2 === 'down'
    //       ? n1.localeCompare(n2)
    //       : n2.localeCompare(n1);
    //   });
    // }

    // if (sortStates.sort3) {
    //   result.sort((a, b) =>
    //     sortStates.sort3 === 'down' ? a.type - b.level : b.level - a.level,
    //   );
    // }

    // if (sortStates.sort4) {
    //   result.sort((a, b) =>
    //     sortStates.sort4 === 'down'
    //       ? a.loginCnt - b.loginCnt
    //       : b.loginCnt - a.loginCnt,
    //   );
    // }

    if (sortStates.sort5) {
      result.sort((a, b) => {
        const d1 = dayjs(a.registDt).isValid()
          ? dayjs(a.registDt).valueOf()
          : 0;
        const d2 = dayjs(b.registDt).isValid()
          ? dayjs(b.registDt).valueOf()
          : 0;

        return sortStates.sort5 === 'up' ? d1 - d2 : d2 - d1;
      });
    }

    // if (sortStates.sort6) {
    //   result.sort((a, b) => {
    //     const n1 = a.businessNum ?? '';
    //     const n2 = b.businessNum ?? '';
    //     return sortStates.sort6 === 'down'
    //       ? n1.localeCompare(n2)
    //       : n2.localeCompare(n1);
    //   });
    // }

    return result;
  }, [list, sortStates]);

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
        sort4: null,
        sort5: null,
        sort6: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const handleDelete = () => {
    if (selected.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '삭제할 학교를 선택해 주세요.',
        type: 'alert',
      });
      return;
    }
    // handleModal({
    //   isOpen: true,
    //   title: '알림',
    //   contents: '아직 기능이 구현되지 않았습니다..!',
    //   type: 'alert',
    // });
    // handleModal({
    //   isOpen: true,
    //   title: '알림',
    //   contents: '선택한 학교을 삭제하시겠습니까?',
    //   type: 'select',
    //   callback: () => {
    //     deleteOwnerAdminSettingsUserMembers(selected);
    //   },
    // });
  };

  const handleExcelDownload = () => {
    const searchParams = getValues();
    const downloadTargetCount = Math.max(
      1,
      Number(getOwnerAdminSettingsSchoolSearchForm?.totalCount ?? 0),
    );

    excelDownload({
      ...searchParams,
      // 페이지 단위가 아니라 전체 검색 결과를 내려받기 위해 첫 페이지 + 총 건수로 요청한다.
      pageNo: 1,
      limit: downloadTargetCount,
    });
  };

  const handleExcelUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        handleModal({
          isOpen: true,
          title: '엑셀 업로드 확인',
          contents: `선택한 파일: ${file.name}\n\n학교 목록을 일괄 등록하시겠습니까?`,
          type: 'select',
          callback: () => {
            uploadExcel(file);
          },
        });
      }
    };
    input.click();
  };

  const [addSchoolModal, setAddSchoolModal] = useState<boolean>(false);
  const [modifySchoolModal, setModifySchoolModal] =
    useState<GetOwnerAdminSettingsSchoolSearchFormData | null>(null);

  return (
    <>
      {addSchoolModal && (
        <AddSchoolModal
          isOpen={true}
          onClose={() => setAddSchoolModal(false)}
        />
      )}
      {modifySchoolModal && (
        <ModifySchoolModal
          data={modifySchoolModal}
          isOpen={true}
          onClose={() => setModifySchoolModal(null)}
        />
      )}

      <section className='page_contents_wrap'>
        <div className='flex_between mb-25px'>
          <h3 className='title'>
            학교 관리 목록
            <div
              className={`result_count ${list?.length >= 1000 ? 'w-80px' : ''}`}
            >
              <span className='point'>
                {getOwnerAdminSettingsSchoolSearchForm?.totalCount ?? 0}
              </span>
              건
            </div>
          </h3>
        </div>
        <div
          className='my_table_wrap drug_table2 mb-25px'
          ref={tableScrollRef}
          style={{ width: '100%' }}
        >
          <div className='print-area' ref={printRef}>
            <table
              className='my_table basic_table pd-0'
              style={{
                tableLayout: 'fixed',
                width: '100%',
                minWidth: '1400px',
                borderBottom: '1px solid #c4c4c4',
              }}
            >
              <colgroup>
                <col style={{ width: '35px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '250px' }} />
                {/* <col style={{ width: '150px' }} /> */}
                <col style={{ width: '90px' }} />
                <col className='w_auto' />
                <col style={{ width: '90px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                      onChange={toggleAll}
                    />
                  </th>
                  <th>No.</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    학교
                  </th>
                  {/* <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    사업자번호
                  </th> */}
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                  >
                    학교분류
                  </th>
                  <th>주소</th>
                  <th>우편번호</th>
                  <th>지역</th>
                  <th>최초등록일자</th>
                  <th>최종수정일자</th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.length > 0 ? (
                  sortedData?.map?.((item, index) => (
                    <tr
                      className='pointer'
                      onClick={() => setModifySchoolModal(item)}
                    >
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOne(item?.oid);
                        }}
                      >
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={selected.includes(item?.oid)}
                          onChange={() => toggleOne(item?.oid)}
                        />
                      </td>
                      <td key={index}>{Math.max(0, pageStartNo - index)}</td>
                      <td>{item?.schoolName}</td>
                      {/* <td>{item?.businessNum ? item?.businessNum : '-'}</td> */}
                      <td>
                        {item?.type === 'K'
                          ? '유치원'
                          : item?.type === 'E'
                            ? '초등학교'
                            : item?.type === 'M'
                              ? '중학교'
                              : item?.type === 'H'
                                ? '고등학교'
                                : item?.type === 'S'
                                  ? '특수학교'
                                  : item?.type === 'C'
                                    ? '사업체'
                                    : item?.type === 'A'
                                      ? '병설'
                                      : ''}
                      </td>
                      <td>{item?.addr1 + ' ' + item?.addr2}</td>
                      <td>{item?.zip}</td>
                      <td>
                        {item?.region01 ? item?.region01 : ''}{' '}
                        {item?.region02 ? item?.region02 : ''}
                      </td>
                      <td>
                        {item?.registDt
                          ? dayjs(item?.registDt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td>
                        {item?.updateDt
                          ? dayjs(item?.updateDt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={10} />
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            marginBottom: '18px',
          }}
        >
          <TotalBtn
            btnText='◀◀'
            className='line w-70px h-34px'
            onClick={() => movePage(1)}
            disabled={currentPage <= 1}
          />
          <TotalBtn
            btnText='◀'
            className='line w-70px h-34px'
            onClick={() =>
              movePage(Math.max(1, firstVisiblePage - MAX_VISIBLE_PAGE_BUTTONS))
            }
            disabled={!canMovePrevGroup}
          />
          {pageNumbers.map((page) => (
            <button
              key={page}
              type='button'
              onClick={() => movePage(page)}
              style={{
                minWidth: '34px',
                height: '34px',
                padding: '0 8px',
                borderRadius: '6px',
                border:
                  page === currentPage
                    ? '1px solid #18afba'
                    : '1px solid #d9d9d9',
                background: page === currentPage ? '#e9fbfd' : '#fff',
                color: page === currentPage ? '#0f7e86' : '#333',
                fontWeight: page === currentPage ? 700 : 400,
                cursor: 'pointer',
              }}
            >
              {page}
            </button>
          ))}
          <TotalBtn
            btnText='▶'
            className='line w-70px h-34px'
            onClick={() =>
              movePage(Math.min(totalPages, firstVisiblePage + MAX_VISIBLE_PAGE_BUTTONS))
            }
            disabled={!canMoveNextGroup}
          />
          <TotalBtn
            btnText='▶▶'
            className='line w-70px h-34px'
            onClick={() => movePage(totalPages)}
            disabled={currentPage >= totalPages}
          />
        </div>

        <div className='flex_row_between'>
          <div className='flex_row g-20px'>
            {/* <TotalBtn
              btnText='선택 삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            /> */}
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>
          </div>

          <div className='flex_row g-10px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='엑셀 업로드'
              className='upload w-123px h-46px'
              onClick={handleExcelUpload}
            />
            <TotalBtn
              btnText='학교 추가'
              className='account w-92px h-46px'
              onClick={() => setAddSchoolModal(true)}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
