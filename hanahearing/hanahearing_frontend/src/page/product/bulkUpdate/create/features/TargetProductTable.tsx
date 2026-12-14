import dayjs from 'dayjs';
import { useState } from 'react';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import EmptyTr from '../../../../../common/component/EmptyTr';
import InputNumberC from '../../../../../common/component/fields/number/InputNumberC';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import {
  BulkApplyFieldKey,
  BulkApplyRowState,
  isBulkApplyColumnLocked,
} from '../../interface/bulkApplyRow';
import {
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
} from '../../interface/create';
import BulkApplyTemplateRow from './BulkApplyTemplateRow';
import {
  EMPTY_COL_SPAN,
  PRICE_COLUMNS,
  SCROLL_META_COLS,
  STICKY_COLS,
  stickyLeft,
  stickyMetaLeft,
} from './targetProductTableLayout';
import type { PriceKey } from './targetProductTableLayout';

const PAGE_SIZE_OPTIONS = [10, 30, 50, 100] as const;

interface Props {
  targets: BulkUpdateTargetProductType[];
  selectedIds: number[];
  pageNo: number;
  onPageChange: (page: number) => void;
  onToggleSelect: (productId: number) => void;
  onToggleSelectAllPage: (checked: boolean, pageIds: number[]) => void;
  onFieldFormChange: (
    productId: number,
    fieldForm: BulkUpdateFieldFormState,
  ) => void;
  onRemove: (productId: number) => void;
  onRemoveSelected: () => void;
  onOpenSearch: () => void;
  onCancel: () => void;
  /** 등록 화면 임시저장 (주문등록과 동일 스타일) */
  onTempSave?: () => void;
  onReserve?: () => void;
  onImmediate?: () => void;
  onSave?: () => void;
  isPending?: boolean;
  readOnly?: boolean;
  /** 등록 화면: 대상 목록 위 설명 (즉시적용·예약 공통) */
  description?: string;
  onDescriptionChange?: (value: string) => void;
  /** 일괄적용 템플릿 행. null이면 숨김. 검색결과(대상 목록) 맨 위 */
  bulkApplyRow?: BulkApplyRowState | null;
  onShowBulkApplyRow?: () => void;
  onHideBulkApplyRow?: () => void;
  onBulkApplyFieldToggle?: (key: BulkApplyFieldKey, checked: boolean) => void;
  onBulkApplyFieldFormChange?: (
    fieldForm: BulkUpdateFieldFormState,
    changedKeys: BulkApplyFieldKey[],
  ) => void;
  /** 상세 등 — 일괄적용 행 읽기 전용 */
  bulkApplyReadOnly?: boolean;
}

/** 대상 상품 편집 그리드 (좌측/우측 고정 + 가로 스크롤) */
export default function TargetProductTable({
  targets,
  selectedIds,
  pageNo,
  onPageChange,
  onToggleSelect,
  onToggleSelectAllPage,
  onFieldFormChange,
  onRemove,
  onRemoveSelected,
  onOpenSearch,
  onCancel,
  onTempSave,
  onReserve,
  onImmediate,
  onSave,
  isPending,
  readOnly = false,
  description,
  onDescriptionChange,
  bulkApplyRow,
  onShowBulkApplyRow,
  onHideBulkApplyRow,
  onBulkApplyFieldToggle,
  onBulkApplyFieldFormChange,
  bulkApplyReadOnly = false,
}: Props) {
  const [pageSize, setPageSize] = useState<number>(10);
  const totalCount = targets.length;
  const maxPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageNo = Math.min(pageNo, maxPage);
  const start = (safePageNo - 1) * pageSize;
  const pageRows = targets.slice(start, start + pageSize);
  const pageIds = pageRows.map((r) => r.productId);
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

  const patchRowForm = (
    row: BulkUpdateTargetProductType,
    patch: Partial<BulkUpdateFieldFormState>,
  ) => {
    onFieldFormChange(row.productId, { ...row.fieldForm, ...patch });
  };

  const setPrice = (
    row: BulkUpdateTargetProductType,
    key: PriceKey,
    patch: Partial<BulkUpdateFieldFormState['prices'][PriceKey]>,
  ) => {
    // 프로모션가 수정 시 해당 프로모션 여부를 on(H/S 프로모션)으로 맞춤
    const promoFlagPatch =
      key === 'promotion_price'
        ? { isPromotion: { value: true as const } }
        : key === 'manufacturer_promotion_price'
          ? { isManufacturerPromotion: { value: true as const } }
          : {};

    patchRowForm(row, {
      prices: {
        ...row.fieldForm.prices,
        [key]: { ...row.fieldForm.prices[key], ...patch },
      },
      ...promoFlagPatch,
    });
  };

  const renderPriceCell = (row: BulkUpdateTargetProductType, key: PriceKey) => {
    const state = row.fieldForm.prices[key];
    // 일괄적용 행에서 체크된 가격 컬럼은 상품 행에서 수정 불가
    const locked = isBulkApplyColumnLocked(bulkApplyRow, key);
    return (
      <td className="field_cell px-6px">
        <div className="table_input_wrap">
          <InputNumberC
            value={state.value}
            disabled={readOnly || locked}
            onChange={(value) => setPrice(row, key, { value: String(value) })}
          />
        </div>
      </td>
    );
  };

  const renderBoolCell = (
    row: BulkUpdateTargetProductType,
    field: 'isPromotion' | 'isManufacturerPromotion',
    namePrefix: string,
  ) => {
    const state = row.fieldForm[field];
    const locked = isBulkApplyColumnLocked(bulkApplyRow, field);
    // 라벨 클릭으로도 라디오 선택되도록 id/htmlFor 연결
    const onId = `${namePrefix}-${row.productId}-on`;
    const offId = `${namePrefix}-${row.productId}-off`;
    return (
      <td className="field_cell px-6px">
        <div className="field_radio_group">
          <div className="form-check">
            <input
              id={onId}
              className="form-check-input"
              type="radio"
              name={`${namePrefix}-${row.productId}`}
              checked={state.value === true}
              disabled={readOnly || locked}
              onChange={() =>
                patchRowForm(row, {
                  [field]: { value: true },
                })
              }
            />
            <label className="form-check-label text-nowrap" htmlFor={onId}>
              {field === 'isManufacturerPromotion'
                ? 'H 프로모션'
                : 'S 프로모션'}
            </label>
          </div>
          <div className="form-check">
            <input
              id={offId}
              className="form-check-input"
              type="radio"
              name={`${namePrefix}-${row.productId}`}
              checked={state.value === false}
              disabled={readOnly || locked}
              onChange={() =>
                patchRowForm(row, {
                  [field]: { value: false },
                })
              }
            />
            <label className="form-check-label text-nowrap" htmlFor={offId}>
              종료
            </label>
          </div>
        </div>
      </td>
    );
  };

  const renderPeriodCell = (
    row: BulkUpdateTargetProductType,
    field: 'promotionPeriod' | 'manufacturerPromotionPeriod',
  ) => {
    const state = row.fieldForm[field];
    const locked = isBulkApplyColumnLocked(bulkApplyRow, field);
    return (
      <td className="field_cell field_cell_wide px-6px">
        <div className="date_field">
          <RangeDatepicker
            className="w-110px"
            classNameEnd="w-110px"
            showButtons={false}
            disabled={readOnly || locked}
            disabledEnd={readOnly || locked}
            rangeWrapperClassName="d-flex align-items-center range_5px w-fit"
            value={state.startDate}
            valueEnd={state.endDate}
            max={state.endDate || undefined}
            minEnd={state.startDate || undefined}
            onChange={(date) =>
              patchRowForm(row, {
                [field]: {
                  ...state,
                  startDate: date ? dayjs(date).format('YYYY-MM-DD') : '',
                },
              })
            }
            onChangeEnd={(date) =>
              patchRowForm(row, {
                [field]: {
                  ...state,
                  endDate: date ? dayjs(date).format('YYYY-MM-DD') : '',
                },
              })
            }
          />
        </div>
      </td>
    );
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        {onDescriptionChange != null && (
          <div className="table_scroll mb-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>설명</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="설명 입력"
                      value={description ?? ''}
                      onChange={(e) => onDescriptionChange(e.target.value)}
                      maxLength={500}
                      disabled={readOnly}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <h3 className="card_heading mb-5px">대상 상품 목록</h3>

        <div className="d-flex align-items-end justify-content-between mb-15px">
          <div className="table_stats mb-0">
            검색 결과 <span>{totalCount}</span>건
          </div>
          <div className="d-flex align-items-center">
            {/* 페이지당 행 수 — 일괄적용 목록과 동일 옵션 */}
            <select
              className="form-select w-100px"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                onPageChange(1);
              }}
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}줄
                </option>
              ))}
            </select>
            {!readOnly && (
              <>
                <button
                  type="button"
                  className="btn btn-success color-2 w-80px btn_sm ms-10px"
                  onClick={onOpenSearch}
                >
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
                {/* 목록 상단 일괄적용 템플릿 행. 이미 있으면 중복 추가하지 않음 */}
                {onShowBulkApplyRow && (
                  <button
                    type="button"
                    className="btn btn-primary btn_sm ms-10px"
                    onClick={onShowBulkApplyRow}
                    disabled={bulkApplyRow != null}
                  >
                    일괄적용
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <div className="table_scroll table_sticky mb-20px">
          <table className="table table-bordered my_table table_sticky">
            <thead>
              <tr>
                {STICKY_COLS.map((col, index) => (
                  <th
                    key={col.key}
                    className={`sticky_left text-center${
                      col.key === 'productName' ? ' product_name_col' : ''
                    }`}
                    style={{
                      left: stickyLeft(index),
                      minWidth: col.width,
                      width: col.width,
                    }}
                  >
                    {col.key === 'select' ? (
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={allPageSelected}
                        disabled={readOnly}
                        onChange={(e) =>
                          onToggleSelectAllPage(e.target.checked, pageIds)
                        }
                      />
                    ) : (
                      col.label
                    )}
                  </th>
                ))}
                {SCROLL_META_COLS.map((col, index) => (
                  <th
                    key={col.key}
                    className="sticky_left text-center"
                    style={{
                      left: stickyMetaLeft(index),
                      minWidth: col.width,
                      width: col.width,
                    }}
                  >
                    {col.label}
                  </th>
                ))}
                {PRICE_COLUMNS.map((col) => (
                  <th key={col.key} className="text-center field_cell">
                    {col.label}
                  </th>
                ))}
                {/* H 프로모션 → S 프로모션 순 */}
                <th className="text-center field_cell">H 프로모션가</th>
                <th className="text-center field_cell">H 프로모션 여부</th>
                <th className="text-center field_cell_wide">
                  H 프로모션 적용기간
                </th>
                <th className="text-center field_cell">S 프로모션가</th>
                <th className="text-center field_cell">S 프로모션 여부</th>
                <th className="text-center field_cell_wide">
                  S 프로모션 적용기간
                </th>
                <th className="text-center" style={{ minWidth: 80, width: 80 }}>
                  단종
                </th>
                {!readOnly && (
                  <th
                    className="text-center sticky_right"
                    style={{ minWidth: 80, width: 80 }}
                  >
                    삭제
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {/* 검색결과(대상 목록) 맨 위 — 페이지네이션과 무관하게 항상 표시 */}
              {bulkApplyRow && (
                <BulkApplyTemplateRow
                  row={bulkApplyRow}
                  readOnly={bulkApplyReadOnly || readOnly}
                  onToggleField={onBulkApplyFieldToggle ?? (() => {})}
                  onFieldFormChange={onBulkApplyFieldFormChange ?? (() => {})}
                  onRemove={onHideBulkApplyRow ?? (() => {})}
                />
              )}
              {pageRows.length === 0 && !bulkApplyRow ? (
                <EmptyTr colSpan={EMPTY_COL_SPAN} />
              ) : (
                pageRows.map((row, index) => (
                  <tr key={row.productId}>
                    {STICKY_COLS.map((col, colIndex) => (
                      <td
                        key={col.key}
                        className={`sticky_left${
                          col.key === 'productName' ? ' product_name_col' : ''
                        }${
                          col.key === 'select' ||
                          col.key === 'no' ||
                          col.key === 'manufacturer'
                            ? ' text-center'
                            : ''
                        }`}
                        style={{
                          left: stickyLeft(colIndex),
                          minWidth: col.width,
                          width: col.width,
                        }}
                      >
                        {col.key === 'select' && (
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={selectedIds.includes(row.productId)}
                            disabled={readOnly}
                            onChange={() => onToggleSelect(row.productId)}
                          />
                        )}
                        {col.key === 'no' && start + index + 1}
                        {col.key === 'manufacturer' &&
                          (row.manufacturerName ?? '-')}
                        {col.key === 'productName' &&
                          (readOnly ? (
                            row.fieldForm.productName.value ||
                            row.productName ||
                            '-'
                          ) : (
                            <div className="table_input_wrap">
                              <input
                                type="text"
                                className="form-control"
                                value={row.fieldForm.productName.value}
                                onChange={(e) =>
                                  patchRowForm(row, {
                                    productName: { value: e.target.value },
                                  })
                                }
                                maxLength={200}
                              />
                            </div>
                          ))}
                      </td>
                    ))}
                    <td
                      className="sticky_left text-center"
                      style={{
                        left: stickyMetaLeft(0),
                        minWidth: SCROLL_META_COLS[0].width,
                        width: SCROLL_META_COLS[0].width,
                      }}
                    >
                      {row.categoryName ?? '-'}
                    </td>
                    <td
                      className="sticky_left text-center"
                      style={{
                        left: stickyMetaLeft(1),
                        minWidth: SCROLL_META_COLS[1].width,
                        width: SCROLL_META_COLS[1].width,
                      }}
                    >
                      {row.canSubsidy == null
                        ? '-'
                        : row.canSubsidy
                          ? '지원'
                          : '미지원'}
                    </td>
                    {PRICE_COLUMNS.map((col) => renderPriceCell(row, col.key))}
                    {renderPriceCell(row, 'manufacturer_promotion_price')}
                    {renderBoolCell(
                      row,
                      'isManufacturerPromotion',
                      'mfr-promo',
                    )}
                    {renderPeriodCell(row, 'manufacturerPromotionPeriod')}
                    {renderPriceCell(row, 'promotion_price')}
                    {renderBoolCell(row, 'isPromotion', 'promo')}
                    {renderPeriodCell(row, 'promotionPeriod')}
                    <td className="text-center">
                      <span
                        className={`pill_status ${
                          row.available === false ? 'color-3' : 'color-2'
                        }`}
                      >
                        {row.available === false ? '단종' : '일반'}
                      </span>
                    </td>
                    {!readOnly && (
                      <td className="text-center sticky_right">
                        <button
                          type="button"
                          className="btn btn-danger w-54px btn_xs m-auto"
                          onClick={() => onRemove(row.productId)}
                        >
                          삭제
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4">
            <PaginationSub
              totalCount={totalCount}
              currentPage={safePageNo}
              limit={pageSize}
              onChangeCallback={onPageChange}
            />
          </div>
          <div className="col-4 d-flex flex-column align-items-end">
            {/* 조회: 돌아가기(+설명 저장) */}
            {readOnly && (
              <div className="d-flex justify-content-end flex-wrap">
                <button
                  type="button"
                  className="btn line_back_btn btn_md ms-5px"
                  onClick={onCancel}
                  disabled={isPending}
                >
                  돌아가기
                </button>
                {onSave && (
                  <button
                    type="button"
                    className="btn btn-primary w-90px btn_md ms-5px"
                    onClick={onSave}
                    disabled={isPending}
                  >
                    저장
                  </button>
                )}
              </div>
            )}

            {/* 편집: 상단=임시저장·예약·즉시적용(또는 저장) / 하단=취소·삭제 */}
            {!readOnly && (
              <>
                <div className="d-flex justify-content-end flex-wrap">
                  {onTempSave && (
                    <button
                      type="button"
                      className="btn btn-secondary color-2 w-90px btn_md ms-5px"
                      onClick={onTempSave}
                      disabled={isPending}
                    >
                      임시저장
                    </button>
                  )}
                  {onSave ? (
                    <button
                      type="button"
                      className="btn btn-primary w-90px btn_md ms-5px"
                      onClick={onSave}
                      disabled={isPending}
                    >
                      저장
                    </button>
                  ) : (
                    <>
                      {onReserve && (
                        <button
                          type="button"
                          className="btn btn-dark w-90px btn_md ms-5px"
                          onClick={onReserve}
                          disabled={isPending}
                        >
                          예약
                        </button>
                      )}
                      {onImmediate && (
                        <button
                          type="button"
                          className="btn btn-primary w-90px btn_md ms-5px"
                          onClick={onImmediate}
                          disabled={isPending}
                        >
                          즉시 적용
                        </button>
                      )}
                    </>
                  )}
                </div>
                <div className="d-flex justify-content-end flex-wrap mt-5px">
                  <button
                    type="button"
                    className="btn btn-light color-4 w-90px btn_md ms-5px"
                    onClick={onCancel}
                    disabled={isPending}
                  >
                    취소
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn_md ms-5px"
                    onClick={onRemoveSelected}
                    disabled={isPending || selectedIds.length === 0}
                  >
                    선택 항목 일괄 삭제
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
