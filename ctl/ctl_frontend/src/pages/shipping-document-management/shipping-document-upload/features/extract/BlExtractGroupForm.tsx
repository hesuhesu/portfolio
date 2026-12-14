/**
 * @file B/L 추출 그룹 편집 폼
 * @description 다중 B/L 그룹 — 아코디언·추가·삭제
 * @see extractDraftGroupUtils.ts
 */
import type { PostOcrFormResultsBillOfLandingOcr } from '../../../../../interfaces/OCR';
import { formatNumericDisplayValue } from '../../hooks/shippingDocumentOcrBatchUtils';
import ExtractGroupBlock from './ExtractGroupBlock';
import {
  buildExtractGroupSubtitle,
  buildExtractGroupTitle,
} from '../../hooks/extractDraftGroupUtils';

interface BlExtractGroupFormProps {
  groupIndex: number;
  group: PostOcrFormResultsBillOfLandingOcr;
  totalGroupCount: number;
  canEdit: boolean;
  fieldLabel: (fieldKey: string) => string;
  onFieldChange: (field: string, value: string) => void;
  onRemoveGroup?: () => void;
}

/** B/L 헤더 필드 1그룹 */
const BlExtractGroupForm = ({
  groupIndex,
  group,
  totalGroupCount,
  canEdit,
  fieldLabel,
  onFieldChange,
  onRemoveGroup,
}: BlExtractGroupFormProps) => {
  const title = buildExtractGroupTitle('B/L 정보', groupIndex, totalGroupCount);
  const canDeleteGroup =
    canEdit && totalGroupCount > 1 && Boolean(onRemoveGroup);
  const groupLabel = group.blNo?.trim() || `B/L ${groupIndex + 1}`;
  const idPrefix = `panel-bl-g${groupIndex}`;

  return (
    <ExtractGroupBlock
      groupKey={`bl-group-${groupIndex}`}
      title={title}
      subtitle={buildExtractGroupSubtitle(group, 'bl')}
      groupIndex={groupIndex}
      totalGroupCount={totalGroupCount}
      canDeleteGroup={canDeleteGroup}
      onDeleteGroup={onRemoveGroup}
      deleteGroupAriaLabel={`${groupLabel} 삭제`}
    >
      <div className='grid_2_wrap g-12px glr-10px mb-20px'>
        <label
          htmlFor={`${idPrefix}-invoiceNo`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>
            {fieldLabel('invoiceNo')}
            <span className='required'>*</span>
          </p>
          <input
            id={`${idPrefix}-invoiceNo`}
            name='invoiceNo'
            type='text'
            className='my_input grid_input'
            value={group.invoiceNo ?? ''}
            onChange={(e) => onFieldChange('invoiceNo', e.target.value)}
          />
        </label>

        <label
          htmlFor={`${idPrefix}-blNo`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>
            {fieldLabel('blNo')}
            <span className='required'>*</span>
          </p>
          <input
            id={`${idPrefix}-blNo`}
            name='blNo'
            type='text'
            className='my_input grid_input'
            value={group.blNo ?? ''}
            onChange={(e) => onFieldChange('blNo', e.target.value)}
          />
        </label>

        <label htmlFor={`${idPrefix}-weight`} className='flex_col g-10px'>
          <p className='grid_label'>{fieldLabel('weight')}</p>
          <input
            id={`${idPrefix}-weight`}
            name='weight'
            type='text'
            inputMode='decimal'
            pattern='[0-9.]*'
            className='my_input grid_input t-right'
            value={formatNumericDisplayValue(group.weight)}
            onChange={(e) => onFieldChange('weight', e.target.value)}
          />
        </label>

        <label htmlFor={`${idPrefix}-pieces`} className='flex_col g-10px'>
          <p className='grid_label'>{fieldLabel('pieces')}</p>
          <input
            id={`${idPrefix}-pieces`}
            name='pieces'
            type='text'
            inputMode='decimal'
            pattern='[0-9.]*'
            className='my_input grid_input t-right'
            value={formatNumericDisplayValue(group.pieces)}
            onChange={(e) => onFieldChange('pieces', e.target.value)}
          />
        </label>

        <label
          htmlFor={`${idPrefix}-shipper`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>{fieldLabel('shipper')}</p>
          <textarea
            id={`${idPrefix}-shipper`}
            name='shipper'
            className='my_textarea minh-120px'
            value={group.shipper ?? ''}
            onChange={(e) => onFieldChange('shipper', e.target.value)}
          />
        </label>

        <label
          htmlFor={`${idPrefix}-consignee`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>{fieldLabel('consignee')}</p>
          <input
            id={`${idPrefix}-consignee`}
            name='consignee'
            type='text'
            className='my_input grid_input'
            value={group.consignee ?? ''}
            onChange={(e) => onFieldChange('consignee', e.target.value)}
          />
        </label>
      </div>
    </ExtractGroupBlock>
  );
};

export default BlExtractGroupForm;
