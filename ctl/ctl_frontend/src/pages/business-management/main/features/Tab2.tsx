import { useEffect, useMemo, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import PaginationSub from '../../../../common/components/pagination/PaginationSub';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../common/hooks/useModal';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import {
  formatDisplayCount,
  formatDisplayDateTime,
} from '../../../../common/utils/format';
import {
  fromSearchField,
  SearchFieldItem,
  toSearchField,
} from '../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import { useDeleteCompanyCompanyIdPartMasterRowsRowId } from '../../../../hooks/파트마스터/useDeleteCompanyCompanyIdPartMasterRowsRowId';
import { useGetCompanyCompanyIdPartMasterColumns } from '../../../../hooks/파트마스터/useGetCompanyCompanyIdPartMasterColumns';
import { usePostCompanyCompanyIdPartMasterRows } from '../../../../hooks/파트마스터/usePostCompanyCompanyIdPartMasterRows';
import { usePostCompanyCompanyIdPartMasterUpload } from '../../../../hooks/파트마스터/usePostCompanyCompanyIdPartMasterUpload';
import { usePutCompanyCompanyIdPartMasterRowsRowId } from '../../../../hooks/파트마스터/usePutCompanyCompanyIdPartMasterRowsRowId';
import {
  GetCompanyCompanyIdPartMasterColumnsForm,
  GetCompanyCompanyIdPartMasterRowsFormContents,
} from '../../../../interfaces/파트마스터';
import EditPartMasterColumnsModal from '../mod/EditPartMasterColumnsModal';
import { getListSortClass, getNextListSort } from '../hooks/listSort';
import {
  buildEmptyPartMasterFormValues,
  buildPartMasterRowValuesPayload,
  formatPartMasterCellDisplay,
  formatPartMasterNumberInput,
  getPartMasterCellValue,
  getPartMasterSortColumnId,
  mapPartMasterRowToFormValues,
} from '../hooks/partMasterColumns';
import { usePartMasterList } from '../hooks/usePartMasterList';
import {
  downloadPartMasterExport,
  downloadPartMasterUploadTemplate,
} from '../hooks/usePartMasterExcel';
import '../styles/business-management-main-tab2.scss';

const LIST_PAGE_SIZE = 10;
const MODAL_DEPTH = 1;

const formatPartMasterUpdatedAt = (updatedAt?: string) =>
  formatDisplayDateTime(updatedAt);

const Tab2 = ({ companyId }: { companyId: number }) => {
  const { canEdit, canDelete } = useMenuPermission(9);
  const { handleModal, closeModal, errorModal } = useModal();
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<'list' | 'modify' | 'register' | 'detail'>(
    'list',
  );
  const [queryId, setQueryId] = useState<number | null>(null);
  const [selectedRow, setSelectedRow] =
    useState<GetCompanyCompanyIdPartMasterRowsFormContents | null>(null);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [typingKeyword, setTypingKeyword] = useState('');
  // 서버 페이징 목록 — searchField로 API 필터 (현재 페이지만 클라이언트 필터 금지)
  const [searchField, setSearchField] = useState<SearchFieldItem[]>([]);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const { data: columnDefs = [], isFetched: isColumnDefsFetched } =
    useGetCompanyCompanyIdPartMasterColumns({
      companyId: String(companyId),
    });

  // 동적 컬럼 정의에 맞춰 필터 행 컬럼 구성 (No. 제외)
  const FILTER_COLUMNS = useMemo(
    () => [
      { key: 'id', filterable: false as const },
      ...columnDefs
        .filter(
          (column: GetCompanyCompanyIdPartMasterColumnsForm) =>
            column.id != null,
        )
        .map((column: GetCompanyCompanyIdPartMasterColumnsForm) => ({
          key: getPartMasterSortColumnId(column.id as number),
        })),
      { key: 'updatedAt' },
    ],
    [columnDefs],
  );
  const FILTER_KEYS = useMemo(
    () => FILTER_COLUMNS.map((column) => column.key),
    [FILTER_COLUMNS],
  );
  const syncedFilters = useMemo(
    () => fromSearchField(searchField),
    [searchField],
  );
  const {
    draftFilters,
    setDraftFilter,
    applyColumnFilter,
    resetFilters: resetColumnFilters,
  } = useTableColumnFilters(FILTER_KEYS, syncedFilters);

  const {
    listContents,
    totalCount,
    isListFetched: isPartMasterListFetched,
  } = usePartMasterList({
    companyId,
    searchKeyword,
    searchField,
    page,
    pageSize: LIST_PAGE_SIZE,
    sortBy,
    sortDirection,
    columnDefs,
    enabled: mode === 'list',
  });

  const { mutateAsync: postPartMasterRow } =
    usePostCompanyCompanyIdPartMasterRows(MODAL_DEPTH);
  const { mutateAsync: putPartMasterRow } =
    usePutCompanyCompanyIdPartMasterRowsRowId(MODAL_DEPTH);
  const { mutateAsync: deletePartMasterRow } =
    useDeleteCompanyCompanyIdPartMasterRowsRowId(MODAL_DEPTH);
  const { mutateAsync: uploadPartMasters } =
    usePostCompanyCompanyIdPartMasterUpload(MODAL_DEPTH);

  const {
    mutate: downloadPartMasterTemplate,
    isPending: isTemplateDownloading,
  } = useMutation({
    mutationFn: async () => {
      if (columnDefs.length === 0) {
        throw new Error(
          '다운로드할 컬럼이 없습니다. 컬럼을 먼저 추가해주세요.',
        );
      }
      downloadPartMasterUploadTemplate(columnDefs);
    },
    onError: (err: Error) => {
      errorModal(
        err.message ?? '엑셀 양식 다운로드에 실패했습니다.',
        MODAL_DEPTH,
      );
    },
  });

  const { mutate: exportPartMasters, isPending: isPartMasterExportPending } =
    useMutation({
      mutationFn: async () => {
        if (columnDefs.length === 0) {
          throw new Error(
            '다운로드할 컬럼이 없습니다. 컬럼을 먼저 추가해주세요.',
          );
        }
        await downloadPartMasterExport(
          companyId,
          searchKeyword,
          columnDefs,
          searchField,
        );
      },
      onError: (err: Error) => {
        errorModal(err.message ?? '엑셀 다운로드에 실패했습니다.', MODAL_DEPTH);
      },
    });

  const resetForm = () => {
    setFormValues(buildEmptyPartMasterFormValues(columnDefs));
  };

  // 업체 변경 시 목록 화면으로 리셋
  useEffect(() => {
    setMode('list');
    setQueryId(null);
    setSelectedRow(null);
    setPage(1);
    setSortBy('');
    setSortDirection('');
    setSearchKeyword('');
    setTypingKeyword('');
    setSearchField([]);
    resetColumnFilters();
    setFormValues({});
  }, [companyId]);

  // 컬럼 정의 변경 시 폼 기본값 동기화
  useEffect(() => {
    if (mode === 'register') {
      setFormValues(buildEmptyPartMasterFormValues(columnDefs));
    }
  }, [columnDefs, mode]);

  // 수정 모드 진입 시 선택 행 데이터로 폼 동기화
  useEffect(() => {
    if (mode !== 'modify' || !selectedRow) return;
    setFormValues(mapPartMasterRowToFormValues(selectedRow, columnDefs));
  }, [mode, selectedRow, columnDefs]);

  const handleSearch = () => {
    setSearchKeyword(typingKeyword);
    setPage(1);
  };

  /** 검색 필터 초기화 */
  const handleFilterReset = () => {
    setTypingKeyword('');
    setSearchKeyword('');
    setPage(1);
  };

  /** 헤더 컬럼 필터 → searchField API 재조회 (page=1) */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    setSearchField(toSearchField(nextFilters));
    setPage(1);
  };

  const handleSortColumn = (columnId: string) => {
    const next = getNextListSort(columnId, sortBy, sortDirection);
    setSortBy(next.sortBy);
    setSortDirection(next.sortDirection);
    setPage(1);
  };

  const handleDetail = (row: GetCompanyCompanyIdPartMasterRowsFormContents) => {
    if (row.id == null) return;
    setQueryId(row.id);
    setSelectedRow(row);
    setMode('detail');
  };

  const handleRegister = () => {
    resetForm();
    setQueryId(null);
    setSelectedRow(null);
    setMode('register');
  };

  const handleBack = () => {
    setQueryId(null);
    setSelectedRow(null);
    setMode('list');
    resetForm();
  };

  const handleBackDetail = () => {
    setMode('detail');
  };

  const handleModify = () => {
    setMode('modify');
  };

  const handleDelete = () => {
    if (queryId === null) {
      handleModal({
        isOpen: true,
        contents: '잘못된 접근',
        type: 'error',
        depth: MODAL_DEPTH,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '해당 품목을 삭제하시겠습니까?',
      type: 'select',
      depth: MODAL_DEPTH,
      callback: async () => {
        await deletePartMasterRow({
          companyId: String(companyId),
          rowId: String(queryId),
        });
        closeModal(MODAL_DEPTH);
        setQueryId(null);
        setSelectedRow(null);
        setMode('list');
      },
    });
  };

  const handleRegisterSave = async () => {
    await postPartMasterRow({
      companyId: String(companyId),
      values: buildPartMasterRowValuesPayload(formValues, columnDefs),
    });
    setMode('list');
    resetForm();
  };

  const handleModifySave = async () => {
    if (queryId === null) return;

    const res = await putPartMasterRow({
      companyId: String(companyId),
      rowId: String(queryId),
      values: buildPartMasterRowValuesPayload(formValues, columnDefs),
    });

    const updatedRow = res?.data?.result as
      | GetCompanyCompanyIdPartMasterRowsFormContents
      | undefined;
    if (updatedRow) {
      setSelectedRow(updatedRow);
    }
    setMode('detail');
  };

  const handleExcelUploadClick = () => {
    uploadInputRef.current?.click();
  };

  const handleEditColumnsModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_lg',
      title: '컬럼 수정',
      contents: (
        <EditPartMasterColumnsModal
          companyId={companyId}
          depth={MODAL_DEPTH}
          onSaved={() => setPage(1)}
        />
      ),
      type: '',
      depth: MODAL_DEPTH,
    });
  };

  const handlePartMasterExport = () => {
    exportPartMasters();
  };

  const handleExcelFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    await uploadPartMasters({ companyId: String(companyId), file });
    setPage(1);
  };

  const handleFormValueChange = (
    columnDefId: number,
    value: string,
    dataType?: string,
  ) => {
    const nextValue =
      dataType === 'NUMBER' ? formatPartMasterNumberInput(value) : value;
    setFormValues((prev) => ({
      ...prev,
      [String(columnDefId)]: nextValue,
    }));
  };

  const displayTotalCount = formatDisplayCount(
    totalCount,
    isPartMasterListFetched,
  );
  const tableColumnCount = columnDefs.length + 2;

  const renderDynamicFormFields = () => (
    <table className='my_table col_table'>
      <colgroup>
        <col style={{ width: '140px' }} />
        <col />
      </colgroup>
      <tbody>
        {columnDefs.length === 0 && (
          <tr>
            <td colSpan={2}>
              컬럼이 없습니다. 목록에서 컬럼 수정으로 컬럼을 먼저 추가해주세요.
            </td>
          </tr>
        )}
        {columnDefs.map((column: GetCompanyCompanyIdPartMasterColumnsForm) => {
          if (column.id == null) return null;
          const columnId = String(column.id);
          const isNumberType = column.dataType === 'NUMBER';

          return (
            <tr key={column.id}>
              <th>{column.label ?? '-'}</th>
              <td>
                <input
                  type='text'
                  className={`my_input${isNumberType ? ' t-right' : ''}`}
                  inputMode={isNumberType ? 'decimal' : undefined}
                  value={formValues[columnId] ?? ''}
                  onChange={(e) =>
                    handleFormValueChange(
                      column.id as number,
                      e.target.value,
                      column.dataType,
                    )
                  }
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  const renderDynamicDetailFields = () => (
    <table className='my_table col_table'>
      <colgroup>
        <col style={{ width: '140px' }} />
        <col />
      </colgroup>
      <tbody>
        {columnDefs.map((column: GetCompanyCompanyIdPartMasterColumnsForm) => (
          <tr key={column.id}>
            <th>{column.label ?? '-'}</th>
            <td>
              {formatPartMasterCellDisplay(
                getPartMasterCellValue(selectedRow?.values, column.id),
                column.dataType,
              )}
            </td>
          </tr>
        ))}
        <tr>
          <th>최신 업데이트 일자</th>
          <td>{formatPartMasterUpdatedAt(selectedRow?.updatedAt)}</td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div className='business-management-main-tab2'>
      <input
        ref={uploadInputRef}
        type='file'
        accept='.xlsx,.xls'
        aria-hidden
        style={{ display: 'none' }}
        onChange={handleExcelFileChange}
      />

      {mode === 'list' && (
        <>
          <section className='filter_sec mb-20px'>
            <article className='filter_contents_wrap'>
              <div className='select-label'>
                <span>검색어</span>
              </div>
              <input
                type='text'
                className='my_input w-240px'
                placeholder='전체 컬럼 값 검색'
                value={typingKeyword}
                onChange={(e) => setTypingKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
              />
            </article>
            <SearchFilterActions
              searchType='button'
              onSearch={handleSearch}
              onReset={handleFilterReset}
            />
          </section>

          <section className='contents_sec border'>
            <div className='contents_header'>
              <p className='c_header_title'>품목 목록</p>
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='컬럼 수정'
                  className='line plr-12px'
                  onClick={handleEditColumnsModal}
                />
                <TotalBtn
                  btnText='엑셀 양식 다운로드'
                  className='line down plr-12px'
                  onClick={() => downloadPartMasterTemplate()}
                  disabled={isTemplateDownloading}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='엑셀 업로드'
                    className='line upload plr-12px'
                    onClick={handleExcelUploadClick}
                  />
                )}
                <TotalBtn
                  btnText='엑셀 다운로드'
                  className='line down plr-12px'
                  onClick={handlePartMasterExport}
                  disabled={isPartMasterExportPending}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='+ Part 등록'
                    className='color1 plr-12px'
                    onClick={handleRegister}
                    disabled={!isColumnDefsFetched || columnDefs.length === 0}
                  />
                )}
              </div>
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>{displayTotalCount}</b>건
              </div>
              <div className='table_wrap table_border mb-20px part-master-list-table-wrap'>
                <table className='my_table part-master-list-table'>
                  <thead>
                    <tr>
                      <th
                        onClick={() => handleSortColumn('id')}
                        className='pointer'
                      >
                        No.
                        <div
                          className={getListSortClass(
                            'id',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      {columnDefs.map(
                        (column: GetCompanyCompanyIdPartMasterColumnsForm) => {
                          if (column.id == null) return null;
                          const sortColumnId = getPartMasterSortColumnId(
                            column.id,
                          );

                          return (
                            <th
                              key={column.id}
                              onClick={() => handleSortColumn(sortColumnId)}
                              className='pointer'
                            >
                              {column.label ?? '-'}
                              <div
                                className={getListSortClass(
                                  sortColumnId,
                                  sortBy,
                                  sortDirection,
                                )}
                              />
                            </th>
                          );
                        },
                      )}
                      <th
                        onClick={() => handleSortColumn('updatedAt')}
                        className='pointer'
                      >
                        최신 업데이트 일자
                        <div
                          className={getListSortClass(
                            'updatedAt',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                    </tr>
                    <TableColumnFilterRow
                      columns={FILTER_COLUMNS}
                      values={draftFilters}
                      onChange={setDraftFilter}
                      onSearch={handleColumnSearch}
                    />
                  </thead>
                  <tbody>
                    {columnDefs.length === 0 && isColumnDefsFetched && (
                      <EmptyTr
                        colSpan={2}
                        msg='컬럼이 없습니다. 컬럼 수정에서 컬럼을 추가해주세요.'
                      />
                    )}
                    {columnDefs.length > 0 &&
                      listContents.length === 0 &&
                      isPartMasterListFetched && (
                        <EmptyTr
                          colSpan={tableColumnCount}
                          msg='데이터 자료가 없습니다.'
                        />
                      )}
                    {columnDefs.length > 0 &&
                      listContents.map(
                        (
                          item: GetCompanyCompanyIdPartMasterRowsFormContents,
                          index: number,
                        ) => (
                          <tr
                            key={item.id}
                            className='pointer'
                            onClick={() => handleDetail(item)}
                          >
                            <td>
                              {getTableRowNumber({
                                index,
                                page,
                                pageSize: LIST_PAGE_SIZE,
                                totalCount,
                                sortBy,
                                sortDirection,
                              })}
                            </td>
                            {columnDefs.map(
                              (
                                column: GetCompanyCompanyIdPartMasterColumnsForm,
                              ) => (
                                <td
                                  key={`${item.id}-${column.id}`}
                                  className='t-left'
                                >
                                  {formatPartMasterCellDisplay(
                                    getPartMasterCellValue(
                                      item.values,
                                      column.id,
                                    ),
                                    column.dataType,
                                  )}
                                </td>
                              ),
                            )}
                            <td>{formatPartMasterUpdatedAt(item.updatedAt)}</td>
                          </tr>
                        ),
                      )}
                  </tbody>
                </table>
              </div>
              <div className='contents_bottom_wrap'>
                <PaginationSub
                  totalCount={totalCount}
                  currentPage={page}
                  onChangeCallback={setPage}
                  limit={LIST_PAGE_SIZE}
                />
              </div>
            </div>
          </section>
        </>
      )}

      {mode === 'detail' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>품목 상세</p>
            <div className='flex_row_center g-10px'>
              {canDelete && (
                <TotalBtn
                  btnText='삭제'
                  className='red'
                  onClick={handleDelete}
                />
              )}
            </div>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border'>
              {renderDynamicDetailFields()}
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn btnText='목록' className='line2' onClick={handleBack} />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBack}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='수정'
                    className='grey1'
                    onClick={handleModify}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {mode === 'register' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>품목 등록</p>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border'>
              {renderDynamicFormFields()}
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn btnText='목록' className='line2' onClick={handleBack} />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBack}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={handleRegisterSave}
                    disabled={columnDefs.length === 0}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {mode === 'modify' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>품목 수정</p>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border'>
              {renderDynamicFormFields()}
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn
                btnText='목록'
                className='line2'
                onClick={handleBackDetail}
              />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBackDetail}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={handleModifySave}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Tab2;
