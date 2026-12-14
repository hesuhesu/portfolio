/**
 * @file 세번 파일 업로드 더미 목록 테이블
 * @description 신고서 업로드 — 단일 파일 업로드 버튼 패턴 참고
 * @see pages/shipping-document-management/declaration-upload/DeclarationUpload.tsx
 */
import { useMemo, type RefObject } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import { formatNumberComma } from '../../../../common/utils/format';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import type { SebonFileUploadRow } from '../hooks/sebonFileUploadDummyData';

interface SebonFileUploadListProps {
  rows: SebonFileUploadRow[];
  fileInputRef: RefObject<HTMLInputElement | null>;
  onUploadClick: () => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const TABLE_COL_SPAN = 5;

/** No. 제외 */
const FILTER_COLUMNS = [
  { key: 'id', filterable: false },
  { key: 'fileName' },
  { key: 'fileType' },
  { key: 'uploadedAt' },
  { key: 'status' },
];
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const SebonFileUploadList = ({
  rows,
  fileInputRef,
  onUploadClick,
  onFileChange,
}: SebonFileUploadListProps) => {
  // 더미 데이터 — 서버 API 없음, appliedFilters로 클라이언트 필터
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(FILTER_KEYS);

  const visibleRows = useMemo(
    () => filterRowsByColumnFilters(rows, appliedFilters),
    [rows, appliedFilters],
  );

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>세번 파일 업로드 목록</p>
        <div className='flex_row_center g-10px'>
          <TotalBtn
            btnText='파일 업로드'
            className='line upload plr-12px'
            onClick={onUploadClick}
          />
        </div>
      </div>

      <div className='contents_sec_main'>
        <input
          ref={fileInputRef}
          type='file'
          aria-hidden
          style={{ display: 'none' }}
          onChange={onFileChange}
        />

        <div className='search_result mb-20px'>
          검색 결과 <b>{formatNumberComma(visibleRows.length)}</b>건
        </div>

        <div className='table_wrap table_border mb-20px'>
          <table className='my_table minw-900px'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '90px' }} />
            </colgroup>
            <thead>
              <tr>
                <th scope='col'>No</th>
                <th scope='col'>파일명</th>
                <th scope='col'>파일 유형</th>
                <th scope='col'>업로드 일시</th>
                <th scope='col'>상태</th>
              </tr>
              <TableColumnFilterRow
                columns={FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={applyColumnFilter}
              />
            </thead>
            <tbody>
              {visibleRows.length === 0 && (
                <tr>
                  <td colSpan={TABLE_COL_SPAN}>데이터 자료가 없습니다.</td>
                </tr>
              )}
              {visibleRows.map((row, index) => (
                <tr key={row.id}>
                  <td>
                    {getTableRowNumber({
                      index,
                      page: 1,
                      pageSize: visibleRows.length,
                      totalCount: visibleRows.length,
                    })}
                  </td>
                  <td>{row.fileName}</td>
                  <td>{row.fileType}</td>
                  <td>{row.uploadedAt}</td>
                  <td>
                    <span
                      className={`status ${row.status === '완료' ? 'blue2' : 'grey'}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default SebonFileUploadList;
