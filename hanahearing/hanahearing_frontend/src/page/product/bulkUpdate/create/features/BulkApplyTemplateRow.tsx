import { KeyboardEvent, useMemo } from 'react';
import dayjs from 'dayjs';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import InputNumberC from '../../../../../common/component/fields/number/InputNumberC';
import {
  BulkApplyFieldKey,
  BulkApplyPriceKey,
  BulkApplyRowState,
} from '../../interface/bulkApplyRow';
import { BulkUpdateFieldFormState } from '../../interface/create';
import {
  BULK_APPLY_MERGE_COLSPAN,
  BULK_APPLY_MERGE_STICKY_WIDTH,
  PRICE_COLUMNS,
  STICKY_COLS,
  stickyLeft,
} from './targetProductTableLayout';

interface Props {
  row: BulkApplyRowState;
  onToggleField: (key: BulkApplyFieldKey, checked: boolean) => void;
  onFieldFormChange: (
    fieldForm: BulkUpdateFieldFormState,
    changedKeys: BulkApplyFieldKey[],
  ) => void;
  onRemove: () => void;
  /** 상세 등 — 체크·입력·삭제 비활성 */
  readOnly?: boolean;
}

const MERGE_BG = { backgroundColor: '#e9ecef' };

/** 가격 컬럼 Tab 순서 (체크·라디오·날짜·버튼·비활성 가격은 패스) */
const PRICE_TAB_ORDER: BulkApplyPriceKey[] = [
  ...PRICE_COLUMNS.map((c) => c.key),
  'manufacturer_promotion_price',
  'promotion_price',
];

function focusBulkApplyPriceInput(key: BulkApplyPriceKey) {
  const el = document.querySelector<HTMLInputElement>(
    `input[data-bulk-apply-price="${key}"]`,
  );
  el?.focus();
  el?.select?.();
}

/** 일괄적용 템플릿 행 — 식별 컬럼 병합 + 컬럼별 적용 체크 */
export default function BulkApplyTemplateRow({
  row,
  onToggleField,
  onFieldFormChange,
  onRemove,
  readOnly = false,
}: Props) {
  const { fieldForm, enabledFields } = row;

  // 체크되어 편집 가능한 가격만 Tab 대상
  const enabledPriceKeys = useMemo(
    () =>
      PRICE_TAB_ORDER.filter((key) => !readOnly && enabledFields[key] === true),
    [enabledFields, readOnly],
  );

  const patchForm = (
    patch: Partial<BulkUpdateFieldFormState>,
    changedKeys: BulkApplyFieldKey[],
  ) => {
    onFieldFormChange({ ...fieldForm, ...patch }, changedKeys);
  };

  const setPrice = (key: BulkApplyPriceKey, value: string) => {
    patchForm(
      {
        prices: {
          ...fieldForm.prices,
          [key]: { value },
        },
      },
      [key],
    );
  };

  // 적용 체크·라디오는 마우스 전용. Tab은 가격 입력만 순회.
  const renderApplyCheckbox = (key: BulkApplyFieldKey, label: string) => (
    <div className="form-check m-0 d-flex justify-content-center">
      <input
        className="form-check-input"
        type="checkbox"
        tabIndex={-1}
        checked={enabledFields[key]}
        disabled={readOnly}
        aria-label={`${label} 적용`}
        onChange={(e) => onToggleField(key, e.target.checked)}
      />
    </div>
  );

  /** Tab/Shift+Tab: 활성 가격만 이동. 비활성·라디오·날짜·삭제 버튼은 패스 */
  const handlePriceKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    key: BulkApplyPriceKey,
  ) => {
    if (e.key !== 'Tab') return;
    const idx = enabledPriceKeys.indexOf(key);
    if (idx < 0) return;

    const nextKey = e.shiftKey
      ? enabledPriceKeys[idx - 1]
      : enabledPriceKeys[idx + 1];
    if (!nextKey) return; // 맨 앞/뒤면 기본 Tab으로 행 이탈

    e.preventDefault();
    focusBulkApplyPriceInput(nextKey);
  };

  const renderPriceCell = (key: BulkApplyPriceKey, label: string) => {
    const enabled = enabledFields[key];
    const editable = !readOnly && enabled;
    const tabOrder = enabledPriceKeys.indexOf(key);
    // 미체크·비활성은 Tab에서 제외. 활성 가격만 순서대로 이동.
    return (
      <td key={key} className="field_cell px-6px table-secondary">
        <div className="d-flex flex-column align-items-center gap-1 py-1">
          {renderApplyCheckbox(key, label)}
          <div className="table_input_wrap">
            <InputNumberC
              value={fieldForm.prices[key].value}
              disabled={!editable}
              tabIndex={editable ? tabOrder + 1 : -1}
              data-bulk-apply-price={key}
              onKeyDown={(e) => handlePriceKeyDown(e, key)}
              onChange={(value) => setPrice(key, String(value))}
            />
          </div>
        </div>
      </td>
    );
  };

  const renderBoolCell = (
    field: 'isPromotion' | 'isManufacturerPromotion',
    namePrefix: string,
    onLabel: string,
  ) => {
    const enabled = enabledFields[field];
    const state = fieldForm[field];
    const onId = `${namePrefix}-on`;
    const offId = `${namePrefix}-off`;
    const inputDisabled = readOnly || !enabled;
    return (
      <td className="field_cell px-6px table-secondary">
        <div className="d-flex flex-column align-items-center gap-1 py-1">
          {renderApplyCheckbox(field, onLabel)}
          <div className="field_radio_group">
            <div className="form-check">
              <input
                id={onId}
                className="form-check-input"
                type="radio"
                name={namePrefix}
                tabIndex={-1}
                checked={state.value === true}
                disabled={inputDisabled}
                onChange={() =>
                  patchForm({ [field]: { value: true } }, [field])
                }
              />
              <label className="form-check-label text-nowrap" htmlFor={onId}>
                {onLabel}
              </label>
            </div>
            <div className="form-check">
              <input
                id={offId}
                className="form-check-input"
                type="radio"
                name={namePrefix}
                tabIndex={-1}
                checked={state.value === false}
                disabled={inputDisabled}
                onChange={() =>
                  patchForm({ [field]: { value: false } }, [field])
                }
              />
              <label className="form-check-label text-nowrap" htmlFor={offId}>
                종료
              </label>
            </div>
          </div>
        </div>
      </td>
    );
  };

  const renderPeriodCell = (
    field: 'promotionPeriod' | 'manufacturerPromotionPeriod',
    label: string,
  ) => {
    const enabled = enabledFields[field];
    const state = fieldForm[field];
    const inputDisabled = readOnly || !enabled;
    return (
      <td className="field_cell field_cell_wide px-6px table-secondary">
        <div className="d-flex flex-column align-items-center gap-1 py-1">
          {renderApplyCheckbox(field, label)}
          <div className="date_field">
            <RangeDatepicker
              className="w-110px"
              classNameEnd="w-110px"
              showButtons={false}
              disabled={inputDisabled}
              disabledEnd={inputDisabled}
              tabIndex={-1}
              rangeWrapperClassName="d-flex align-items-center range_5px w-fit"
              value={state.startDate}
              valueEnd={state.endDate}
              max={state.endDate || undefined}
              minEnd={state.startDate || undefined}
              onChange={(date) =>
                patchForm(
                  {
                    [field]: {
                      ...state,
                      startDate: date ? dayjs(date).format('YYYY-MM-DD') : '',
                    },
                  },
                  [field],
                )
              }
              onChangeEnd={(date) =>
                patchForm(
                  {
                    [field]: {
                      ...state,
                      endDate: date ? dayjs(date).format('YYYY-MM-DD') : '',
                    },
                  },
                  [field],
                )
              }
            />
          </div>
        </div>
      </td>
    );
  };

  return (
    <tr className="table-secondary">
      {/* 선택 컬럼 — 상품이 아니므로 체크박스 없음 */}
      <td
        className="sticky_left table-secondary"
        style={{
          left: stickyLeft(0),
          minWidth: STICKY_COLS[0].width,
          width: STICKY_COLS[0].width,
          ...MERGE_BG,
        }}
      />
      {/* No.~보조금지원여부 한 칸 병합. 가로·세로 가운데 정렬, 좌측 고정 */}
      <td
        className="sticky_left text-center align-middle fw-semibold table-secondary"
        colSpan={BULK_APPLY_MERGE_COLSPAN}
        style={{
          left: stickyLeft(1),
          minWidth: BULK_APPLY_MERGE_STICKY_WIDTH,
          width: BULK_APPLY_MERGE_STICKY_WIDTH,
          verticalAlign: 'middle',
          ...MERGE_BG,
        }}
      >
        일괄적용 내용
      </td>
      {PRICE_COLUMNS.map((col) => renderPriceCell(col.key, col.label))}
      {renderPriceCell('manufacturer_promotion_price', 'H 프로모션가')}
      {renderBoolCell(
        'isManufacturerPromotion',
        'bulk-apply-mfr-promo',
        'H 프로모션',
      )}
      {renderPeriodCell('manufacturerPromotionPeriod', 'H 프로모션 적용기간')}
      {renderPriceCell('promotion_price', 'S 프로모션가')}
      {renderBoolCell('isPromotion', 'bulk-apply-promo', 'S 프로모션')}
      {renderPeriodCell('promotionPeriod', 'S 프로모션 적용기간')}
      <td className="text-center table-secondary" />
      {!readOnly && (
        <td
          className="text-center sticky_right table-secondary"
          style={{ minWidth: 80, width: 80, ...MERGE_BG }}
        >
          <button
            type="button"
            className="btn btn-danger w-54px btn_xs m-auto"
            tabIndex={-1}
            onClick={onRemove}
          >
            삭제
          </button>
        </td>
      )}
    </tr>
  );
}
