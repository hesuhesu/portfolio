/**
 * @file 품목 목록 컬럼 수정 모달
 * @description 동적 컬럼 정의 추가·라벨 수정·삭제 후 일괄 저장
 * @see useEditPartMasterColumns.ts — 저장 오케스트레이션
 * @see partMasterColumns.ts — 초안 타입·헬퍼
 */

import { useMemo } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomSelectC from '../../../../common/components/selectbox/CustomSelectC';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import {
  isProtectedPartMasterColumnDraft,
  PART_MASTER_DATA_TYPE_OPTIONS,
} from '../hooks/partMasterColumns';
import { useEditPartMasterColumns } from '../hooks/useEditPartMasterColumns';

type EditPartMasterColumnsModalProps = {
  companyId: number;
  depth: number;
  onSaved?: () => void;
};

/** 컬럼 수정 모달 테이블 필터 (삭제 버튼 제외) */
const FILTER_COLUMNS = [
  { key: 'label' },
  { key: 'dataType' },
  { key: 'delete', filterable: false },
];
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const EditPartMasterColumnsModal = ({
  companyId,
  depth,
  onSaved,
}: EditPartMasterColumnsModalProps) => {
  const { closeModal } = useModal();
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(FILTER_KEYS);
  const {
    columns,
    isColumnsFetched,
    isSaving,
    handleAddColumn,
    handleUpdateColumn,
    handleRemoveColumn,
    handleSave,
  } = useEditPartMasterColumns({ companyId, depth, onSaved });

  // 클라이언트 필터: label/dataType 로컬 검색 (다중 AND)
  const visibleColumns = useMemo(
    () =>
      filterRowsByColumnFilters(columns, appliedFilters, (row, key) => {
        if (key === 'label') return row.label;
        if (key === 'dataType') return row.dataType;
        return undefined;
      }),
    [columns, appliedFilters],
  );

  const handleClose = () => closeModal(depth);

  return (
    <>
      <section className='modal_body'>
        <div className='flex_row_between_center mb-20px'>
          <p className='f-14px t-grey'>
            목록에 표시할 컬럼을 추가·수정하세요. 엑셀 업로드 헤더도 동일한
            표시명을 사용합니다.
          </p>
          <TotalBtn
            btnText='+ 컬럼 추가'
            className='color1 plr-12px'
            onClick={handleAddColumn}
          />
        </div>

        <div className='table_wrap table_border'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: 'auto' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '72px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>표시명</th>
                <th>데이터 유형</th>
                <th>삭제</th>
              </tr>
              <TableColumnFilterRow
                columns={FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={applyColumnFilter}
              />
            </thead>
            <tbody>
              {!isColumnsFetched && (
                <tr>
                  <td colSpan={3}>컬럼 정보를 불러오는 중입니다.</td>
                </tr>
              )}
              {isColumnsFetched && visibleColumns.length === 0 && (
                <tr>
                  <td colSpan={3}>표시할 컬럼을 추가하세요.</td>
                </tr>
              )}
              {visibleColumns.map((column) => {
                const isExisting = column.columnDefId != null;
                const isProtected = isProtectedPartMasterColumnDraft(column);

                return (
                  <tr key={column.draftId}>
                    <td>
                      <input
                        type='text'
                        className='my_input'
                        value={column.label}
                        placeholder='헤더 표시명'
                        onChange={(e) =>
                          handleUpdateColumn(column.draftId, {
                            label: e.target.value,
                          })
                        }
                      />
                    </td>
                    <td>
                      <CustomSelectC
                        key={`part-column-type-${column.draftId}-${column.dataType}`}
                        options={[...PART_MASTER_DATA_TYPE_OPTIONS]}
                        value={column.dataType}
                        onSelect={(value) =>
                          handleUpdateColumn(column.draftId, {
                            dataType: value,
                          })
                        }
                        className='w-120px h-32px br-ee'
                        placeholder='유형'
                        disabled={isExisting}
                      />
                    </td>
                    <td>
                      <TotalBtn
                        btnText='삭제'
                        className='red plr-8px'
                        onClick={() => handleRemoveColumn(column.draftId)}
                        disabled={isProtected}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <footer className='modal_footer'>
        <div className='flex_row_center flex_end g-10px'>
          <TotalBtn
            btnText='취소'
            className='lightgrey'
            onClick={handleClose}
          />
          <TotalBtn
            btnText='저장'
            className='color1'
            onClick={handleSave}
            disabled={isSaving}
          />
        </div>
      </footer>
    </>
  );
};

export default EditPartMasterColumnsModal;
