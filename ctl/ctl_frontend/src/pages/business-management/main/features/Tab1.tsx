import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  restrictToParentElement,
  restrictToVerticalAxis,
} from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import { formatNumberComma } from '../../../../common/utils/format';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useDeleteCompanyCompanyIdTemplatesId } from '../../../../hooks/템플릿관리/useDeleteCompanyCompanyIdTemplatesId';
import { useDeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnId } from '../../../../hooks/템플릿관리/useDeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnId';
import { useGetCompanyCompanyIdTemplates } from '../../../../hooks/템플릿관리/useGetCompanyCompanyIdTemplates';
import { useGetCompanyCompanyIdTemplatesId } from '../../../../hooks/템플릿관리/useGetCompanyCompanyIdTemplatesId';
import { usePostCompanyCompanyIdTemplates } from '../../../../hooks/템플릿관리/usePostCompanyCompanyIdTemplates';
import { usePostCompanyCompanyIdTemplatesOcrColumns } from '../../../../hooks/템플릿관리/usePostCompanyCompanyIdTemplatesOcrColumns';
import { usePutCompanyCompanyIdTemplatesOcrColumns } from '../../../../hooks/템플릿관리/usePutCompanyCompanyIdTemplatesOcrColumns';
import { usePutCompanyCompanyIdTemplatesOcrColumnsReorder } from '../../../../hooks/템플릿관리/usePutCompanyCompanyIdTemplatesOcrColumnsReorder';
import {
  GetCompanyCompanyIdTemplatesFormContents,
  GetCompanyCompanyIdTemplatesIdFormCompany,
  GetCompanyCompanyIdTemplatesIdFormOcrColumns,
} from '../../../../interfaces/템플릿관리';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { formatTemplateDocumentTypeLabel } from '../../../../common/utils/templateDocumentTypeUtils';
import CustomSelectC from '../../../../common/components/selectbox/CustomSelectC';
import '../styles/business-management-main-tab1.scss';
import {
  buildOcrColumnNameSelectOptions,
  findFirstAvailableOcrColumnName,
  getMaxOcrColumnCount,
  getOcrColumnFieldDefs,
} from '../../../../common/utils/ocrColumnFieldUtils';

const TEMPLATE_TYPE_OPTIONS = [
  { value: '', label: '선택' },
  { value: 'BL', label: 'B/L' },
  { value: 'INV', label: 'INVOICE' },
  { value: 'PL', label: 'P/L' },
];

const OCR_TYPE_OPTIONS = [
  { value: 'TEXT', label: 'TEXT' },
  { value: 'DATE', label: 'DATE' },
  { value: 'CODE', label: 'CODE' },
  { value: 'PRICE', label: 'PRICE' },
];

/** OCR 추출 컬럼 테이블 필터 (DnD·삭제 제외) */
const OCR_FILTER_COLUMNS = [
  { key: 'dnd', filterable: false },
  { key: 'columnName' },
  { key: 'name' },
  { key: 'type' },
  { key: 'notes' },
  { key: 'delete', filterable: false },
];
const OCR_FILTER_KEYS = OCR_FILTER_COLUMNS.map((column) => column.key);

const OcrColumnRowItem = ({
  row,
  documentType,
  usedColumnNames,
  onDelete,
  onSave,
}: {
  row: GetCompanyCompanyIdTemplatesIdFormOcrColumns;
  documentType?: string;
  usedColumnNames: string[];
  onDelete: (ocrColumnId: number) => void;
  onSave: (payload: {
    id: number;
    name: string;
    columnName: string;
    type: string;
    notes: string;
    order?: number;
  }) => void;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: String(row.id) });

  const [name, setName] = useState(row.name ?? '');
  const [columnName, setColumnName] = useState(row.columnName ?? '');
  const [type, setType] = useState(row.type ?? 'TEXT');
  const [notes, setNotes] = useState(row.notes ?? '');

  useEffect(() => {
    setName(row.name ?? '');
    setColumnName(row.columnName ?? '');
    setType(row.type ?? 'TEXT');
    setNotes(row.notes ?? '');
  }, [row.id, row.name, row.columnName, row.type, row.notes]);

  const columnNameOptions = buildOcrColumnNameSelectOptions(
    documentType,
    usedColumnNames,
    columnName,
  );

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    position: isDragging ? 'relative' : undefined,
    zIndex: isDragging ? 1 : undefined,
  };

  const handleBlurSave = () => {
    if (row.id == null || !columnName) return;
    if (
      name === (row.name ?? '') &&
      columnName === (row.columnName ?? '') &&
      type === (row.type ?? 'TEXT') &&
      notes === (row.notes ?? '')
    ) {
      return;
    }

    onSave({
      id: row.id,
      name,
      columnName,
      type,
      notes,
      order: row.order,
    });
  };

  return (
    <tr ref={setNodeRef} style={style}>
      <td>
        <div
          className='dnd_icon'
          {...attributes}
          {...listeners}
          style={{ cursor: 'grab', touchAction: 'none' }}
          aria-label='행 순서 이동'
        />
      </td>
      <td>
        <CustomSelectC
          options={columnNameOptions}
          value={columnName}
          onSelect={(value) => {
            if (!value || row.id == null) return;
            // 동일 OCR 필드 재선택 — 표시명 초기화·저장 없음 (다른 필드 선택 시에만 기본 표시명 적용)
            if (value === columnName) return;

            setColumnName(value);
            const defaultLabel = getOcrColumnFieldDefs(documentType).find(
              (def) => def.columnName === value,
            )?.defaultLabel;
            const nextName = defaultLabel ?? name;
            if (defaultLabel) setName(defaultLabel);
            onSave({
              id: row.id,
              name: nextName,
              columnName: value,
              type,
              notes,
              order: row.order,
            });
          }}
          className='h-32px br-ee ocr-column-field-select'
          placeholder='선택'
        />
      </td>
      <td>
        <input
          type='text'
          className='my_input'
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleBlurSave}
        />
      </td>
      <td>
        <CustomSelectC
          options={OCR_TYPE_OPTIONS}
          value={type}
          onSelect={(value) => {
            setType(value);
            if (row.id == null || !columnName) return;
            onSave({
              id: row.id,
              name,
              columnName,
              type: value,
              notes,
              order: row.order,
            });
          }}
          className='h-32px br-ee'
        />
      </td>
      <td>
        <input
          type='text'
          className='my_input'
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={handleBlurSave}
        />
      </td>
      <td>
        <button
          type='button'
          className='trash_icon'
          aria-label={`${row.id}행 삭제`}
          onClick={() => row.id != null && onDelete(row.id)}
        />
      </td>
    </tr>
  );
};

const Tab1 = ({ companyId }: { companyId: number }) => {
  const qc = useQueryClient();

  const { canEdit, canDelete } = useMenuPermission(9);
  const { handleModal, closeModal } = useModal();
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(OCR_FILTER_KEYS);

  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(
    null,
  );
  const [newTemplateType, setNewTemplateType] = useState('');
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDescription, setNewTemplateDescription] = useState('');
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const { data: templateList, isFetched: isTemplateListFetched } =
    useGetCompanyCompanyIdTemplates({
      companyId: String(companyId),
      page: '1',
      size: '10000',
    });

  // 현재 업체 목록에 있는 템플릿만 상세 조회 (업체 전환 직후 stale id 요청 방지)
  const resolvedTemplateId =
    selectedTemplateId != null &&
    templateList?.contents?.some(
      (t: GetCompanyCompanyIdTemplatesIdFormCompany) =>
        t.id === selectedTemplateId,
    )
      ? selectedTemplateId
      : null;

  const { data: templateDetail } = useGetCompanyCompanyIdTemplatesId(
    resolvedTemplateId
      ? {
          companyId: String(companyId),
          id: String(resolvedTemplateId),
        }
      : undefined,
  );

  const { mutate: postTemplate } = usePostCompanyCompanyIdTemplates(1);
  const { mutate: deleteTemplate } = useDeleteCompanyCompanyIdTemplatesId(1);
  const { mutate: postOcrColumn } =
    usePostCompanyCompanyIdTemplatesOcrColumns(1);
  const { mutate: putOcrColumn } = usePutCompanyCompanyIdTemplatesOcrColumns(1);
  const { mutate: deleteOcrColumn } =
    useDeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnId(1);
  const { mutate: reorderOcrColumns } =
    usePutCompanyCompanyIdTemplatesOcrColumnsReorder(1);

  const ocrColumns: GetCompanyCompanyIdTemplatesIdFormOcrColumns[] =
    templateDetail?.ocrColumns ?? [];

  // 클라이언트 필터: OCR 컬럼 로컬 검색 (다중 AND) — DnD는 필터 상태에서 노출된 항목 기준
  const visibleOcrColumns = useMemo(
    () => filterRowsByColumnFilters(ocrColumns, appliedFilters),
    [ocrColumns, appliedFilters],
  );

  const invalidateTemplateQueries = () => {
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdTemplates'] });
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdTemplatesId'] });
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor),
  );

  // 업체 변경 시 선택·등록 폼 초기화 + 진행 중인 상세 조회 취소
  useEffect(() => {
    setSelectedTemplateId(null);
    setNewTemplateType('');
    setNewTemplateName('');
    setNewTemplateDescription('');
    qc.cancelQueries({ queryKey: ['getCompanyCompanyIdTemplatesId'] });
  }, [companyId, qc]);

  // 목록 로드 후: 유효한 선택이 없으면 첫 항목 자동 선택
  useEffect(() => {
    if (!isTemplateListFetched) return;

    if (selectedTemplateId != null) {
      const exists = templateList?.contents?.some(
        (t: GetCompanyCompanyIdTemplatesIdFormCompany) =>
          t.id === selectedTemplateId,
      );
      if (exists) return;
      setSelectedTemplateId(null);
      return;
    }

    const firstId = templateList?.contents?.[0]?.id;
    if (firstId != null) {
      setSelectedTemplateId(firstId);
    }
  }, [companyId, isTemplateListFetched, templateList, selectedTemplateId]);

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  const handleAddTemplate = () => {
    if (!newTemplateType || !newTemplateName.trim()) return;

    postTemplate(
      {
        companyId: String(companyId),
        type: newTemplateType,
        name: newTemplateName.trim(),
        description: newTemplateDescription.trim(),
      },
      {
        onSuccess: () => {
          invalidateTemplateQueries();
          setNewTemplateType('');
          setNewTemplateName('');
          setNewTemplateDescription('');
        },
      },
    );
  };

  const handleDeleteTemplate = () => {
    if (resolvedTemplateId == null) return;

    handleModal({
      isOpen: true,
      type: 'select',
      contents: '해당 템플릿을 삭제하시겠습니까?',
      depth: 1,
      callback: () => {
        deleteTemplate(
          {
            companyId: String(companyId),
            id: String(resolvedTemplateId),
          },
          {
            onSuccess: () => {
              invalidateTemplateQueries();
              closeModal(1);
              setSelectedTemplateId(null);
            },
          },
        );
      },
    });
  };

  const handleAddOcrColumn = () => {
    if (resolvedTemplateId == null || !templateDetail?.type) return;

    const usedColumnNames = ocrColumns
      .map((column) => column.columnName)
      .filter((value): value is string => Boolean(value));
    const nextColumnName = findFirstAvailableOcrColumnName(
      templateDetail.type,
      usedColumnNames,
    );
    if (!nextColumnName) return;

    const defaultLabel =
      getOcrColumnFieldDefs(templateDetail.type).find(
        (def) => def.columnName === nextColumnName,
      )?.defaultLabel ?? '새 컬럼';

    postOcrColumn(
      {
        companyId: String(companyId),
        templateId: String(resolvedTemplateId),
        name: defaultLabel,
        columnName: nextColumnName,
        type: 'TEXT',
        notes: '',
      },
      {
        onSuccess: () => {
          invalidateTemplateQueries();
        },
      },
    );
  };

  const handleSaveOcrColumn = (payload: {
    id: number;
    name: string;
    columnName: string;
    type: string;
    notes: string;
    order?: number;
  }) => {
    putOcrColumn(
      {
        companyId: String(companyId),
        id: String(payload.id),
        name: payload.name,
        columnName: payload.columnName,
        type: payload.type,
        notes: payload.notes,
        order: payload.order != null ? String(payload.order) : '',
      },
      {
        onSuccess: () => {
          invalidateTemplateQueries();
        },
      },
    );
  };

  const handleDeleteOcrColumn = (ocrColumnId: number) => {
    deleteOcrColumn(
      {
        companyId: String(companyId),
        ocrColumnId: String(ocrColumnId),
      },
      {
        onSuccess: () => {
          invalidateTemplateQueries();
        },
      },
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || resolvedTemplateId == null) return;

    const ids = ocrColumns
      .map((column) => column.id)
      .filter((id): id is number => id != null)
      .map(String);

    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;

    const reorderedIds = arrayMove(ids, oldIndex, newIndex);

    reorderOcrColumns(
      {
        companyId: String(companyId),
        templateId: String(resolvedTemplateId),
        ocrColumnIds: reorderedIds,
      },
      {
        onSuccess: () => {
          invalidateTemplateQueries();
        },
      },
    );
  };

  const templateListContents = templateList?.contents ?? [];
  const isTemplateListEmpty =
    isTemplateListFetched && templateListContents.length === 0;

  const usedOcrColumnNames = ocrColumns
    .map((column) => column.columnName)
    .filter((value): value is string => Boolean(value));
  const maxOcrColumnCount = getMaxOcrColumnCount(templateDetail?.type);
  const canAddOcrColumn =
    resolvedTemplateId != null &&
    maxOcrColumnCount > 0 &&
    ocrColumns.length < maxOcrColumnCount;

  return (
    <>
      <section
        className='contents_sec border business-management-main-tab1'
        style={{
          display: 'grid',
          gridTemplateColumns:
            'minmax(150px, min(340px, 28.4%)) minmax(0, 1fr)',
        }}
      >
        <div className='left temp_list'>
          <div className='contents_header'>
            <p className='c_header_title'>템플릿 목록</p>
            {canEdit && (
              <TotalBtn
                btnText='+ 추가'
                className='color1 plr-12px'
                onClick={handleAddTemplate}
              />
            )}
          </div>
          <div className='contents_sec_main pd-0px'>
            <div className='pd-20px grid_1_wrap g-20px'>
              <div className='flex_col g-10px'>
                <p className='grid_label'>문서 유형</p>
                <CustomSelectPublish
                  key={`new-template-type-${newTemplateType}`}
                  options={TEMPLATE_TYPE_OPTIONS}
                  defaultValue={newTemplateType}
                  onSelect={setNewTemplateType}
                  className='h-36px br-dc'
                  placeholder='선택'
                  disabled={!canEdit}
                />
              </div>
              <label className='flex_col g-10px'>
                <p className='grid_label'>템플릿명</p>
                <input
                  type='text'
                  className='my_input grid_input'
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  disabled={!canEdit}
                />
              </label>
              <label className='flex_col g-10px'>
                <p className='grid_label'>설명</p>
                <input
                  type='text'
                  className='my_input grid_input'
                  placeholder='템플릿 용도/특이사항'
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  disabled={!canEdit}
                />
              </label>
            </div>
            <ul className='vendors_list scroll maxh-617px'>
              {templateListContents.length === 0 && isTemplateListFetched && (
                <li className='vendors_item'>
                  <div className='flex_col g-6px'>
                    <p className='f-12px lh-140 t-grey'>
                      등록된 템플릿이 없습니다.
                    </p>
                  </div>
                </li>
              )}
              {templateListContents.map(
                (template: GetCompanyCompanyIdTemplatesFormContents) => (
                  <li
                    key={template.id}
                    className={`vendors_item ${resolvedTemplateId === template.id ? 'active' : ''}`}
                    onClick={() =>
                      template.id != null && setSelectedTemplateId(template.id)
                    }
                  >
                    <div className='flex_col g-6px'>
                      <b className='f-700 temp_ico'>{template.name ?? '-'}</b>
                      <p className='f-12px lh-140 t-grey'>
                        {formatTemplateDocumentTypeLabel(template.type)} ·{' '}
                        {formatNumberComma(template.ocrColumnCount ?? 0)}개
                        컬럼
                      </p>
                    </div>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
        <div className='right b-left'>
          {isTemplateListEmpty ? (
            <div className='contents_sec_main flex_center_center flex_col_center g-12px minh-400px'>
              <b className='f-16px f-700'>등록된 템플릿이 없습니다</b>
              <p className='f-14px lh-140 t-grey t-center'>
                왼쪽에서 문서 유형·템플릿명을 입력한 뒤
                <br />+ 추가 버튼을 눌러 템플릿을 등록해 주세요.
              </p>
            </div>
          ) : (
            <>
              <div className='contents_header'>
                <p className='c_header_title'>템플릿 정보</p>
                {canDelete && (
                  <TotalBtn
                    btnText='삭제'
                    className='red'
                    onClick={handleDeleteTemplate}
                  />
                )}
              </div>
              <div className='contents_sec_main pd-0px'>
                <div className='temp_info'>
                  {resolvedTemplateId == null ? (
                    <p>템플릿을 선택하세요.</p>
                  ) : (
                    <>
                      <span>
                        {formatTemplateDocumentTypeLabel(templateDetail?.type)}{' '}
                        ·{' '}
                        {formatNumberComma(templateDetail?.ocrColumnCount ?? 0)}
                        개 컬럼
                      </span>
                      <b>{templateDetail?.name ?? '-'}</b>
                      <p>{templateDetail?.description ?? '-'}</p>
                    </>
                  )}
                </div>
              </div>
              <div className='contents_header'>
                <p className='c_header_title'>OCR 추출 컬럼</p>
                {canEdit && (
                  <TotalBtn
                    btnText='+ 컬럼 추가'
                    className='color1 plr-12px'
                    onClick={handleAddOcrColumn}
                    disabled={!canAddOcrColumn}
                  />
                )}
              </div>
              <div className='contents_sec_main'>
                <div className='table_wrap table_border maxh-446px'>
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                    modifiers={[
                      restrictToVerticalAxis,
                      restrictToParentElement,
                    ]}
                  >
                    <table className='my_table minw-420px'>
                      <colgroup>
                        <col style={{ width: '42px' }} />
                        <col style={{ width: '22%' }} />
                        <col style={{ width: '22%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '22%' }} />
                        <col style={{ width: '50px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th></th>
                          <th onClick={toggleSort}>
                            OCR 필드
                            <div className={''} />
                          </th>
                          <th onClick={toggleSort}>
                            표시명
                            <div className={''} />
                          </th>
                          <th onClick={toggleSort}>
                            데이터 유형
                            <div className={''} />
                          </th>
                          <th onClick={toggleSort}>
                            비고
                            <div className={''} />
                          </th>
                          <th>삭제</th>
                        </tr>
                        <TableColumnFilterRow
                          columns={OCR_FILTER_COLUMNS}
                          values={draftFilters}
                          onChange={setDraftFilter}
                          onSearch={applyColumnFilter}
                        />
                      </thead>
                      <tbody className={!canEdit ? 'no_touch' : ''}>
                        {resolvedTemplateId != null &&
                          visibleOcrColumns.length === 0 && (
                            <tr>
                              <td colSpan={6}>추출할 컬럼을 추가하세요.</td>
                            </tr>
                          )}
                        <SortableContext
                          items={visibleOcrColumns.map((column) =>
                            String(column.id),
                          )}
                          strategy={verticalListSortingStrategy}
                        >
                          {visibleOcrColumns.map((row) => (
                            <OcrColumnRowItem
                              key={row.id}
                              row={row}
                              documentType={templateDetail?.type}
                              usedColumnNames={usedOcrColumnNames}
                              onDelete={handleDeleteOcrColumn}
                              onSave={handleSaveOcrColumn}
                            />
                          ))}
                        </SortableContext>
                      </tbody>
                    </table>
                  </DndContext>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Tab1;
