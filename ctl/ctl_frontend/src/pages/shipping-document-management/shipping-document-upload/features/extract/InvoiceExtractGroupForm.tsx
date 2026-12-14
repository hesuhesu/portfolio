/**
 * @file Invoice 추출 그룹 편집 폼
 * @description invoiceNo별 그룹 + lines[] — 한 파일 다중 송장 map용
 * @see invoiceExtractDraftUtils.ts — patchInvoiceHeaderField 등
 * @see HeaderAlarmPanel.tsx — trash_icon 삭제 버튼
 */
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import type { PostOcrFormResultsInvoiceOcr } from '../../../../../interfaces/OCR';
import { formatNumericDisplayValue } from '../../hooks/shippingDocumentOcrBatchUtils';
import ExtractGroupBlock from './ExtractGroupBlock';
import {
  buildExtractGroupSubtitle,
  buildExtractGroupTitle,
} from '../../hooks/extractDraftGroupUtils';
import type {
  InvoiceHeaderField,
  InvoiceLineField,
} from '../../hooks/invoiceExtractDraftUtils';

interface InvoiceExtractGroupFormProps {
  groupIndex: number;
  group: PostOcrFormResultsInvoiceOcr;
  totalGroupCount: number;
  canEdit: boolean;
  fieldLabel: (fieldKey: string) => string;
  onHeaderChange: (field: InvoiceHeaderField, value: string) => void;
  onLineChange: (
    lineIndex: number,
    field: InvoiceLineField,
    value: string,
  ) => void;
  onAddLine?: () => void;
  onRemoveLine?: (lineIndex: number) => void;
}

/** Invoice 헤더 + 품목 lines 1그룹 */
const InvoiceExtractGroupForm = ({
  groupIndex,
  group,
  totalGroupCount,
  canEdit,
  fieldLabel,
  onHeaderChange,
  onLineChange,
  onAddLine,
  onRemoveLine,
}: InvoiceExtractGroupFormProps) => {
  const title = buildExtractGroupTitle(
    '송장 정보(INV)',
    groupIndex,
    totalGroupCount,
  );
  const idPrefix = `panel-inv-g${groupIndex}`;
  const invLines = group.lines ?? [];
  const subtitle = buildExtractGroupSubtitle(group, 'inv');

  return (
    <ExtractGroupBlock
      groupKey={`inv-group-${groupIndex}`}
      title={title}
      subtitle={subtitle}
      groupIndex={groupIndex}
      totalGroupCount={totalGroupCount}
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
            onChange={(e) => onHeaderChange('invoiceNo', e.target.value)}
          />
        </label>

        <label
          htmlFor={`${idPrefix}-invoiceTotal`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>{fieldLabel('invoiceTotal')}</p>
          <input
            id={`${idPrefix}-invoiceTotal`}
            name='invoiceTotal'
            type='text'
            inputMode='decimal'
            pattern='[0-9.]*'
            className='my_input grid_input t-right'
            value={formatNumericDisplayValue(group.invoiceTotal)}
            onChange={(e) => onHeaderChange('invoiceTotal', e.target.value)}
          />
        </label>

        <label
          htmlFor={`${idPrefix}-exporter`}
          className='flex_col g-10px col_span_2'
        >
          <p className='grid_label'>{fieldLabel('exporter')}</p>
          <input
            id={`${idPrefix}-exporter`}
            name='exporter'
            type='text'
            className='my_input grid_input'
            value={group.exporter ?? ''}
            onChange={(e) => onHeaderChange('exporter', e.target.value)}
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
            onChange={(e) => onHeaderChange('consignee', e.target.value)}
          />
        </label>
      </div>

      <div className='shipdoc-inv-lines-scroll'>
        {invLines.map((line, lineIndex) => (
          <div
            key={`inv-line-${groupIndex}-${lineIndex}`}
            className='shipdoc-inv-line-block'
          >
            {canEdit && onRemoveLine && (
              <button
                type='button'
                className='trash_icon shipdoc-inv-line-block__remove'
                onClick={() => onRemoveLine(lineIndex)}
                aria-label={`${line.lineNo?.trim() || `Line No. ${lineIndex + 1}`} 삭제`}
                title='품목 삭제'
              />
            )}
            <label
              htmlFor={`${idPrefix}-lineNo-${lineIndex}`}
              className='shipdoc-inv-line-block__name'
            >
              <p className='grid_label shipdoc-inv-line-block__name-label'>
                {fieldLabel('lineNo')}
              </p>
              <input
                id={`${idPrefix}-lineNo-${lineIndex}`}
                name='lineNo'
                type='text'
                className='my_input grid_input shipdoc-inv-line-block__name-input'
                placeholder={`Line No. ${lineIndex + 1}`}
                value={line.lineNo ?? ''}
                onChange={(e) =>
                  onLineChange(lineIndex, 'lineNo', e.target.value)
                }
              />
            </label>
            <div className='grid_2_wrap g-12px glr-10px'>
              <label
                htmlFor={`${idPrefix}-materialNo-${lineIndex}`}
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('materialNo')}</p>
                <input
                  id={`${idPrefix}-materialNo-${lineIndex}`}
                  name='materialNo'
                  type='text'
                  className='my_input grid_input'
                  value={line.materialNo ?? ''}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'materialNo', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-quantity-${lineIndex}`}
                className='flex_col g-10px'
              >
                <p className='grid_label'>{fieldLabel('quantity')}</p>
                <input
                  id={`${idPrefix}-quantity-${lineIndex}`}
                  name='quantity'
                  type='text'
                  inputMode='decimal'
                  pattern='[0-9.]*'
                  className='my_input grid_input t-right'
                  value={formatNumericDisplayValue(line.quantity)}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'quantity', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-uom-${lineIndex}`}
                className='flex_col g-10px'
              >
                <p className='grid_label'>{fieldLabel('uom')}</p>
                <input
                  id={`${idPrefix}-uom-${lineIndex}`}
                  name='uom'
                  type='text'
                  className='my_input grid_input t-right'
                  value={line.uom ?? ''}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'uom', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-unitPrice-${lineIndex}`}
                className='flex_col g-10px col_span_2 shipdoc-inv-line-block__price-field'
              >
                <p className='grid_label shipdoc-inv-line-block__price-label'>
                  {fieldLabel('unitPrice')}
                </p>
                <input
                  id={`${idPrefix}-unitPrice-${lineIndex}`}
                  name='unitPrice'
                  type='text'
                  inputMode='decimal'
                  pattern='[0-9.]*'
                  className='my_input grid_input t-right'
                  value={formatNumericDisplayValue(line.unitPrice)}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'unitPrice', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-extendedPrice-${lineIndex}`}
                className='flex_col g-10px col_span_2 shipdoc-inv-line-block__price-field'
              >
                <p className='grid_label shipdoc-inv-line-block__price-label'>
                  {fieldLabel('extendedPrice')}
                </p>
                <input
                  id={`${idPrefix}-extendedPrice-${lineIndex}`}
                  name='extendedPrice'
                  type='text'
                  inputMode='decimal'
                  pattern='[0-9.]*'
                  className='my_input grid_input t-right'
                  value={formatNumericDisplayValue(line.extendedPrice)}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'extendedPrice', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-coo-${lineIndex}`}
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('coo')}</p>
                <input
                  id={`${idPrefix}-coo-${lineIndex}`}
                  name='coo'
                  type='text'
                  className='my_input grid_input'
                  value={line.coo ?? ''}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'coo', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor={`${idPrefix}-hsCode-${lineIndex}`}
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('hsCode')}</p>
                <input
                  id={`${idPrefix}-hsCode-${lineIndex}`}
                  name='hsCode'
                  type='text'
                  className='my_input grid_input'
                  value={line.hsCode ?? ''}
                  onChange={(e) =>
                    onLineChange(lineIndex, 'hsCode', e.target.value)
                  }
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      {canEdit && onAddLine && (
        <TotalBtn
          btnText='+ 품목 추가'
          className='color1 plr-12px mb-20px'
          onClick={onAddLine}
        />
      )}
    </ExtractGroupBlock>
  );
};

export default InvoiceExtractGroupForm;
