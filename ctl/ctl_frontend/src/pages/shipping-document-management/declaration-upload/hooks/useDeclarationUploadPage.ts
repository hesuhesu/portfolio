/**
 * @file 신고서 업로드 페이지 hook
 * @description 목록 URL 쿼리 · 업로드 · 행 선택 · 삭제
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import {
  normalizeSearchField,
  toSearchField,
} from '../../../../common/utils/searchField';
import { getNextTableSort } from '../../../../common/utils/tableSort';
import { useDeleteDeclaration } from '../../../../hooks/수입신고/useDeleteDeclaration';
import { useGetDeclaration } from '../../../../hooks/수입신고/useGetDeclaration';
import { usePostDeclarationUpload } from '../../../../hooks/수입신고/usePostDeclarationUpload';
import {
  defaultGetDeclarationApiForm,
  type DeleteDeclarationApiForm,
  type GetDeclarationApiForm,
  type GetDeclarationFormContents,
} from '../../../../interfaces/수입신고';
import {
  DECLARATION_LIST_PAGE_SIZE,
  DECLARATION_LIST_PATH,
  DECLARATION_SORTABLE_KEYS,
  type DeclarationSortKey,
} from './declarationUploadColumns';
import {
  getDeclarationRowKey,
  toDeclarationDeletePayload,
  type DeclarationSelectedItem,
} from './declarationUploadDisplay';

const MODAL_DEPTH = 1;

const isSortableKey = (key: string): key is DeclarationSortKey =>
  (DECLARATION_SORTABLE_KEYS as readonly string[]).includes(key);

const isExcelFile = (file: File) => {
  const name = file.name.toLowerCase();
  return name.endsWith('.xls') || name.endsWith('.xlsx');
};

export const useDeclarationUploadPage = () => {
  const { canEdit } = useMenuPermission(MENU_ID.shipping);
  const { handleModal, alertModal } = useModal();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetDeclarationApiForm,
    size: String(DECLARATION_LIST_PAGE_SIZE),
  });

  const [searchKeywordInput, setSearchKeywordInput] = useState(
    searchParams.searchKeyword ?? '',
  );
  /** 페이지 전환에도 유지 — key 기준 선택, 삭제 payload는 가능할 때만 보관 */
  const [selectedMap, setSelectedMap] = useState<
    Record<string, DeclarationSelectedItem>
  >({});

  useEffect(() => {
    setSearchKeywordInput(searchParams.searchKeyword ?? '');
  }, [searchParams.searchKeyword]);

  const listQuery: GetDeclarationApiForm = useMemo(
    () => ({
      page: searchParams.page || '1',
      size: String(DECLARATION_LIST_PAGE_SIZE),
      sortBy: searchParams.sortBy || 'id',
      sortDirection: searchParams.sortDirection || 'DESC',
      searchKeyword: searchParams.searchKeyword || '',
      transactionType: searchParams.transactionType || '',
      importType: searchParams.importType || '',
      searchField: normalizeSearchField(searchParams.searchField),
    }),
    [searchParams],
  );

  const { data: listData, isFetched } = useGetDeclaration(listQuery);
  const { mutate: uploadDeclaration, isPending: isUploadPending } =
    usePostDeclarationUpload(MODAL_DEPTH);
  const { mutate: deleteDeclarations, isPending: isDeletePending } =
    useDeleteDeclaration(MODAL_DEPTH);

  const contents = listData?.contents ?? [];
  const totalCount = listData?.totalCount ?? 0;
  const currentPage = Number(searchParams.page || listData?.page || 1);
  const listOffset =
    listData?.offset ?? (currentPage - 1) * DECLARATION_LIST_PAGE_SIZE;

  const selectableKeys = useMemo(
    () =>
      contents
        .map((row) => getDeclarationRowKey(row))
        .filter((key): key is string => Boolean(key)),
    [contents],
  );

  const isAllSelected =
    selectableKeys.length > 0 &&
    selectableKeys.every((key) => selectedMap[key] != null);
  const isSelectIndeterminate =
    !isAllSelected && selectableKeys.some((key) => selectedMap[key] != null);

  const navigateList = useCallback(
    (next: Partial<GetDeclarationApiForm>) => {
      searchParamsNavigation(
        DECLARATION_LIST_PATH,
        { ...searchParams, ...next },
        false,
      );
    },
    [searchParams, searchParamsNavigation],
  );

  const handleSearch = () => {
    navigateList({
      searchKeyword: searchKeywordInput.trim(),
      page: '1',
    });
  };

  /** 필터 초기화 — 검색어·거래구분·수입종류를 기본값으로 복원 */
  const handleFilterReset = () => {
    setSearchKeywordInput('');
    navigateList({
      ...defaultGetDeclarationApiForm,
      size: String(DECLARATION_LIST_PAGE_SIZE),
      page: '1',
    });
  };

  const handleTradeTypeSelect = (value: string) => {
    navigateList({ transactionType: value, page: '1' });
  };

  const handleImportTypeSelect = (value: string) => {
    navigateList({ importType: value, page: '1' });
  };

  const handleSortColumn = (columnKey: string) => {
    if (!isSortableKey(columnKey) && columnKey !== 'id') return;
    const next = getNextTableSort(
      columnKey,
      searchParams.sortBy ?? '',
      (searchParams.sortDirection as 'ASC' | 'DESC' | '') ?? '',
    );
    navigateList({
      sortBy: next.sortBy,
      sortDirection: next.sortDirection,
      page: '1',
    });
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const handleColumnFiltersChange = (filters: Record<string, string>) => {
    const searchField = toSearchField(filters);
    navigateList({ searchField, page: '1' });
  };

  /** 행 선택 — key만 있으면 토글 (삭제 payload 없어도 UI 선택 가능) */
  const toggleSelectRow = (row: GetDeclarationFormContents) => {
    const key = getDeclarationRowKey(row);
    if (!key) return;

    const payload = toDeclarationDeletePayload(row);

    setSelectedMap((prev) => {
      if (prev[key] != null) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: { payload },
      };
    });
  };

  /** 헤더 전체 선택 — 현재 페이지만 add/remove */
  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedMap((prev) => {
        const next = { ...prev };
        selectableKeys.forEach((key) => {
          delete next[key];
        });
        return next;
      });
      return;
    }

    setSelectedMap((prev) => {
      const next = { ...prev };
      contents.forEach((row) => {
        const key = getDeclarationRowKey(row);
        if (!key) return;
        next[key] = { payload: toDeclarationDeletePayload(row) };
      });
      return next;
    });
  };

  const handleRowClick = (row: GetDeclarationFormContents) => {
    toggleSelectRow(row);
  };

  const handleExcelUploadClick = () => {
    if (!canEdit || isUploadPending) return;
    fileInputRef.current?.click();
  };

  const handleExcelFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // FileList는 live — value 초기화 전에 File 참조를 먼저 확보해야 한다
    const selectedFiles = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!selectedFiles.length) return;

    if (selectedFiles.length > 1) {
      alertModal('파일은 1개만 선택할 수 있습니다.', MODAL_DEPTH);
      return;
    }

    const file = selectedFiles[0];
    if (!isExcelFile(file)) {
      alertModal('xls, xlsx 파일만 업로드할 수 있습니다.', MODAL_DEPTH);
      return;
    }

    uploadDeclaration({ file });
  };

  const handleDeleteSelected = () => {
    if (!canEdit || isDeletePending) return;

    const selectedItems = Object.values(selectedMap);
    if (!selectedItems.length) {
      alertModal('삭제할 항목을 선택해 주세요.', MODAL_DEPTH);
      return;
    }

    const payloads = selectedItems
      .map((item) => item.payload)
      .filter((item): item is DeleteDeclarationApiForm => Boolean(item));

    if (!payloads.length) {
      alertModal(
        '선택한 항목에 삭제 키(관리번호·란번호·행번호)가 없어 삭제할 수 없습니다.',
        MODAL_DEPTH,
      );
      return;
    }

    if (payloads.length < selectedItems.length) {
      alertModal(
        `삭제 키가 없는 ${selectedItems.length - payloads.length}건을 제외하고 ${payloads.length}건만 삭제합니다.`,
        MODAL_DEPTH,
      );
    }

    handleModal({
      isOpen: true,
      type: 'select',
      title: '알림',
      contents: `선택한 ${payloads.length}건을 삭제하시겠습니까?`,
      btnText: '삭제',
      depth: MODAL_DEPTH,
      callback: () => {
        deleteDeclarations(payloads);
        setSelectedMap({});
      },
    });
  };

  return {
    canEdit,
    fileInputRef,
    searchKeywordInput,
    setSearchKeywordInput,
    searchParams,
    contents,
    totalCount,
    isFetched,
    currentPage,
    listOffset,
    selectedMap,
    selectableKeys,
    isAllSelected,
    isSelectIndeterminate,
    isUploadPending,
    isDeletePending,
    selectedCount: Object.keys(selectedMap).length,
    handleSearch,
    handleFilterReset,
    handleTradeTypeSelect,
    handleImportTypeSelect,
    handleSortColumn,
    handleColumnFiltersChange,
    handleToggleSelectAll,
    handleRowClick,
    toggleSelectRow,
    handleExcelUploadClick,
    handleExcelFileChange,
    handleDeleteSelected,
  };
};
