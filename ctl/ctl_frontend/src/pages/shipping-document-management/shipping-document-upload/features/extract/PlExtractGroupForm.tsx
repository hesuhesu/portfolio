/**
 * @file P/L 추출 그룹 편집 폼
 * @description 다중 P/L 그룹 — 아코디언·추가·삭제
 * @see extractDraftGroupUtils.ts
 */
import type { PostOcrFormResultsPackingListOcr } from '../../../../../interfaces/OCR';
import { formatNumericDisplayValue } from '../../hooks/shippingDocumentOcrBatchUtils';
import ExtractGroupBlock from './ExtractGroupBlock';
import {
  buildExtractGroupSubtitle,
  buildExtractGroupTitle,
} from '../../hooks/extractDraftGroupUtils';

interface PlExtractGroupFormProps {
  groupIndex: number;
  group: PostOcrFormResultsPackingListOcr;
  totalGroupCount: number;
  canEdit: boolean;
  fieldLabel: (fieldKey: string) => string;
  onFieldChange: (field: string, value: string) => void;
  onRemoveGroup?: () => void;
}

/** P/L 필드 1그룹 */
const PlExtractGroupForm = ({
  groupIndex,
  group,
  totalGroupCount,
  canEdit,
  fieldLabel,
  onFieldChange,
  onRemoveGroup,
}: PlExtractGroupFormProps) => {
  const title = buildExtractGroupTitle(
    '포장 명세 (P/L)',
    groupIndex,
    totalGroupCount,
  );
  const canDeleteGroup =
    canEdit && totalGroupCount > 1 && Boolean(onRemoveGroup);
  const groupLabel = group.invoiceNo?.trim() || `P/L ${groupIndex + 1}`;
  const idPrefix = `panel-pl-g${groupIndex}`;

  return (
    <ExtractGroupBlock
      groupKey={`pl-group-${groupIndex}`}
      title={title}
      subtitle={buildExtractGroupSubtitle(group, 'pl')}
      groupIndex={groupIndex}
      totalGroupCount={totalGroupCount}
      canDeleteGroup={canDeleteGroup}
      onDeleteGroup={onRemoveGroup}
      deleteGroupAriaLabel={`${groupLabel} 삭제`}
    >
      <div className='grid_1_wrap g-12px glr-10px mb-20px'>
        <label htmlFor={`${idPrefix}-invoiceNo`} className='flex_col g-10px'>
          <p className='grid_label'>
            {fieldLabel('invoiceNo')}
            <span className='required'>*</span>
          </p>
          <input
            id={`${idPrefix}-invoiceNo`}
            name='plInvoiceNo'
            type='text'
            className='my_input grid_input'
            value={group.invoiceNo ?? ''}
            onChange={(e) => onFieldChange('invoiceNo', e.target.value)}
          />
        </label>

        <label htmlFor={`${idPrefix}-pieces`} className='flex_col g-10px'>
          <p className='grid_label'>{fieldLabel('pieces')}</p>
          <input
            id={`${idPrefix}-pieces`}
            name='plTotalPieces'
            type='text'
            inputMode='decimal'
            pattern='[0-9.]*'
            className='my_input grid_input'
            value={formatNumericDisplayValue(group.pieces)}
            onChange={(e) => onFieldChange('pieces', e.target.value)}
          />
        </label>
      </div>
    </ExtractGroupBlock>
  );
};

export default PlExtractGroupForm;
