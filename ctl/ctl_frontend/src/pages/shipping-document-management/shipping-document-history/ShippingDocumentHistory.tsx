/**
 * @file 선적서류 내역 메인
 * @description GET /api/ocr/uploads 목록 · GET /api/ocr/uploads/detail 상세
 */
import { useMemo, useState } from 'react';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useGetOcrUploads } from '../../../hooks/OCR/useGetOcrUploads';
import UploadList from './features/UploadList';
import ShippingDocumentUploadDetail from './features/ShippingDocumentUploadDetail';
import { resolveApiTableSort } from '../../../common/utils/tableSort';
import {
  SearchFieldItem,
  toSearchField,
} from '../../../common/utils/searchField';
import {
  LIST_TAB_TO_DOCUMENT_TYPE,
  SelectedShippingDocumentUpload,
  ShippingDocumentHistoryListTab,
  UPLOAD_LIST_DEFAULT_SORT_BY,
  UPLOAD_LIST_DEFAULT_SORT_DIRECTION,
} from './hooks/shippingDocumentHistoryUtils';

const LIST_PAGE_SIZE = 15;

const ShippingDocumentHistory = () => {
  const [activeTab, setActiveTab] =
    useState<ShippingDocumentHistoryListTab>('tab1');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [selected, setSelected] =
    useState<SelectedShippingDocumentUpload | null>(null);
  // 헤더 컬럼 필터 상태 (searchField AND)
  const [searchField, setSearchField] = useState<SearchFieldItem[]>([]);

  const listParams = useMemo(() => {
    const resolvedSort = resolveApiTableSort(sortBy, sortDirection, {
      sortBy: UPLOAD_LIST_DEFAULT_SORT_BY,
      sortDirection: UPLOAD_LIST_DEFAULT_SORT_DIRECTION,
    });

    return {
      page: String(page),
      size: String(LIST_PAGE_SIZE),
      sortBy: resolvedSort.sortBy,
      sortDirection: resolvedSort.sortDirection,
      documentType: LIST_TAB_TO_DOCUMENT_TYPE[activeTab],
      searchField,
    };
  }, [activeTab, page, sortBy, sortDirection, searchField]);

  const { data: uploadList, isFetched } = useGetOcrUploads(listParams);

  const contents = uploadList?.contents ?? [];
  const totalCount = uploadList?.totalCount ?? 0;
  const listOffset =
    uploadList?.offset ?? Math.max(0, (page - 1) * LIST_PAGE_SIZE);

  const handleSortChange = (nextSortBy: string, nextSortDirection: string) => {
    setSortBy(nextSortBy);
    setSortDirection(nextSortDirection);
  };

  /** 헤더 컬럼 필터 적용: searchField 갱신 + 페이지 1 리셋 */
  const handleColumnFiltersChange = (filters: Record<string, string>) => {
    setSearchField(toSearchField(filters));
    setPage(1);
    setSelected(null);
  };

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title mb-26px'>선적서류 내역</h3>
      </MotionExclude>
      {/* <Filter /> */}

      <div
        className='g-20px'
        style={{ display: 'grid', gridTemplateColumns: '760px 82fr' }}
      >
        <UploadList
          activeTab={activeTab}
          onTabChange={setActiveTab}
          contents={contents}
          totalCount={totalCount}
          isFetched={isFetched}
          page={page}
          listOffset={listOffset}
          onPageChange={setPage}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          selected={selected}
          onSelect={setSelected}
          searchField={searchField}
          onColumnFiltersChange={handleColumnFiltersChange}
        />
        {selected !== null && (
          <ShippingDocumentUploadDetail selected={selected} />
        )}
      </div>
    </MotionPage>
  );
};

export default ShippingDocumentHistory;
