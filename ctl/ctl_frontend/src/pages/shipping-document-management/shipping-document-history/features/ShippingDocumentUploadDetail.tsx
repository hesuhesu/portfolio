/**
 * @file 선적서류 내역 — 업로드 상세
 * @description GET /api/ocr/uploads/detail — BL·Invoice·P/L 탭, invoiceOcr[] + lines[] 읽기 전용
 * @see useShippingDocumentDetailTab.ts
 * @see ShippingDocumentUploadPanel.tsx — Invoice 품목 블록 UI
 */
import { formatComma } from '../../../../common/utils/format';
import { getOcrExtractFieldLabel } from '../../../../common/utils/ocrColumnFieldUtils';
import type { GetOcrUploadsDetailFormInvoiceOcr } from '../../../../interfaces/OCR';
import { useShippingDocumentDetailTab } from '../hooks/useShippingDocumentDetailTab';
import {
  hasInvoiceOcrDetail,
  resolveShippingDocumentDetailPreviewFileUrl,
  SelectedShippingDocumentUpload,
  ShippingDocumentHistoryDetailTab,
  shouldDisableLinkedDetailTabs,
} from '../hooks/shippingDocumentHistoryUtils';
import ShippingDocumentHistoryPreview from './ShippingDocumentHistoryPreview';
import '../../shipping-document-upload/styles/shipping-document-upload-features.scss';
import '../styles/shipping-document-history-upload-detail.scss';

interface ShippingDocumentUploadDetailProps {
  selected: SelectedShippingDocumentUpload;
}

const DETAIL_TABS: { id: ShippingDocumentHistoryDetailTab; label: string }[] = [
  { id: 'tab1', label: 'B/L' },
  { id: 'tab2', label: 'Invoice' },
  { id: 'tab3', label: 'P/L' },
];

const readOnlyValue = (value?: string | null) => value ?? '';

/** 수량·금액·중량 등 숫자 필드 읽기 전용 */
const readOnlyNumeric = (value?: string | number | null) =>
  value === null || value === undefined || value === ''
    ? ''
    : formatComma(value);

const invFieldLabel = (fieldKey: string) =>
  getOcrExtractFieldLabel(fieldKey, 'INV');

const plFieldLabel = (fieldKey: string) =>
  getOcrExtractFieldLabel(fieldKey, 'PL');

/** Invoice 그룹 헤더 + 품목 lines[] 읽기 전용 — 업로드 추출과 동일 블록 구분 */
const InvoiceOcrDetailReadOnly = ({
  groups,
}: {
  groups: GetOcrUploadsDetailFormInvoiceOcr[];
}) => (
  <>
    {groups.map((group, groupIndex) => {
      const lines = group.lines ?? [];
      const hasMultipleGroups = groups.length > 1;
      const groupTitle = hasMultipleGroups
        ? `송장 정보(INV) ${groupIndex + 1}`
        : '송장 정보(INV)';

      return (
        <div
          key={`detail-inv-group-${groupIndex}-${group.invoiceNo ?? 'na'}`}
          className={hasMultipleGroups ? 'shipdoc-inv-group-block' : undefined}
        >
          <b className='f-14px mb-20px'>{groupTitle}</b>
          <div className='grid_2_wrap g-12px glr-10px mb-20px minw-300px'>
            <label className='flex_col g-10px col_span_2'>
              <p className='grid_label'>
                {invFieldLabel('invoiceNo')}
                <span className='required'>*</span>
              </p>
              <input
                type='text'
                className='my_input grid_input'
                value={readOnlyValue(group.invoiceNo)}
                readOnly
              />
            </label>
            <label className='flex_col g-10px col_span_2'>
              <p className='grid_label'>{invFieldLabel('invoiceTotal')}</p>
              <input
                type='text'
                className='my_input grid_input t-right'
                value={readOnlyNumeric(group.invoiceTotal)}
                readOnly
              />
            </label>
            <label className='flex_col g-10px col_span_2'>
              <p className='grid_label'>{invFieldLabel('exporter')}</p>
              <input
                type='text'
                className='my_input grid_input'
                value={readOnlyValue(group.exporter)}
                readOnly
              />
            </label>
            <label className='flex_col g-10px col_span_2'>
              <p className='grid_label'>{invFieldLabel('consignee')}</p>
              <input
                type='text'
                className='my_input grid_input'
                value={readOnlyValue(group.consignee)}
                readOnly
              />
            </label>
          </div>

          {lines.length > 0 && (
            <div className='shipdoc-inv-lines-scroll'>
              {lines.map((line, lineIndex) => (
                <div
                  key={`detail-inv-line-${groupIndex}-${lineIndex}`}
                  className='shipdoc-inv-line-block shipdoc-inv-line-block--readonly'
                >
                  <div className='shipdoc-inv-line-block__name'>
                    <p className='grid_label shipdoc-inv-line-block__name-label'>
                      {invFieldLabel('lineNo')}
                    </p>
                    <input
                      type='text'
                      className='my_input grid_input shipdoc-inv-line-block__name-input'
                      value={readOnlyValue(
                        line.lineNo?.trim() || `Line No. ${lineIndex + 1}`,
                      )}
                      readOnly
                    />
                  </div>
                  <div className='grid_2_wrap g-12px glr-10px minw-300px'>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>
                        {invFieldLabel('materialNo')}
                      </p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(line.materialNo)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>{invFieldLabel('quantity')}</p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyNumeric(line.quantity)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>{invFieldLabel('uom')}</p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyValue(line.uom)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>{invFieldLabel('unitPrice')}</p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyNumeric(line.unitPrice)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>
                        {invFieldLabel('extendedPrice')}
                      </p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyNumeric(line.extendedPrice)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>{invFieldLabel('coo')}</p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(line.coo)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>{invFieldLabel('hsCode')}</p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(line.hsCode)}
                        readOnly
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    })}
  </>
);

/** 상세 API 응답 기반 읽기 전용 추출 폼 */
const ShippingDocumentUploadDetail = ({
  selected,
}: ShippingDocumentUploadDetailProps) => {
  const {
    canFetch,
    areLinkedDetailTabsDisabled,
    activeDetailTab,
    handleDetailTabChange,
    displayDetail,
    isDetailLoading,
    isFetched,
  } = useShippingDocumentDetailTab(selected);
  const shouldLockLinkedTabs =
    areLinkedDetailTabsDisabled || shouldDisableLinkedDetailTabs(selected);

  const bl = displayDetail?.billOfLandingOcr;
  const invoiceGroups = displayDetail?.invoiceOcr ?? [];
  const pl = displayDetail?.packingListOcr;

  const showBlExtract = activeDetailTab === 'tab1' && Boolean(bl);
  const showInvExtract =
    activeDetailTab === 'tab2' && hasInvoiceOcrDetail(invoiceGroups);
  const showPlExtract = activeDetailTab === 'tab3' && Boolean(pl);

  // fileUrl — bl|inv|pl 서브폴더 포함 경로로 미리보기 URL 조립
  const previewFileUrl = resolveShippingDocumentDetailPreviewFileUrl(
    displayDetail?.fileUrl,
    activeDetailTab,
  );

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>선적 서류 업로드 상세</p>
      </div>
      <div className='contents_sec_main plr-0px pt-15px pb-20px'>
        <div className='menu_tab_btn_wrap mb-20px'>
          {DETAIL_TABS.map((tab) => (
            <button
              key={tab.id}
              type='button'
              className={`tab-btn ${activeDetailTab === tab.id ? 'active' : ''} ${
                shouldLockLinkedTabs && tab.id !== 'tab1'
                  ? 'shipdoc-detail-tab-btn--disabled'
                  : ''
              }`}
              onClick={() => handleDetailTabChange(tab.id)}
              disabled={shouldLockLinkedTabs && tab.id !== 'tab1'}
              title={
                shouldLockLinkedTabs && tab.id !== 'tab1'
                  ? 'B/L의 Invoice No.가 없어 Invoice/P/L을 선택할 수 없습니다.'
                  : undefined
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {shouldLockLinkedTabs && (
          <p className='grey_guide plr-20px mb-20px'>
            B/L의 Invoice No.가 없어 Invoice/P/L은 선택할 수 없습니다.
          </p>
        )}

        <div className='plr-20px flex_row g-20px'>
          {!canFetch ? (
            <p className='grey_guide'>
              Invoice No.가 없어 상세를 조회할 수 없습니다.
            </p>
          ) : isDetailLoading ? (
            <p className='grey_guide'>상세 정보를 불러오는 중입니다.</p>
          ) : !displayDetail ? (
            <p className='grey_guide'>상세 데이터를 불러올 수 없습니다.</p>
          ) : (
            <>
              <ShippingDocumentHistoryPreview
                fileName={displayDetail.fileName}
                fileUrl={previewFileUrl}
                pageCount={displayDetail.pageCount}
              />
              <div className='flex_col'>
                <b className='f-14px mb-20px'>추출 데이터</b>

                {showBlExtract && (
                  <div className='grid_2_wrap g-12px glr-10px minw-300px'>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>
                        Invoice No.<span className='required'>*</span>
                      </p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(bl?.invoiceNo)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>
                        B/L No (AWB No)<span className='required'>*</span>
                      </p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(bl?.blNo)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>중량 (Weight)</p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyNumeric(bl?.weight)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>포장 수량 (Pieces)</p>
                      <input
                        type='text'
                        className='my_input grid_input t-right'
                        value={readOnlyNumeric(bl?.pieces)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>Shipper (발송자)</p>
                      <textarea
                        className='my_textarea minh-120px'
                        value={readOnlyValue(bl?.shipper)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px col_span_2'>
                      <p className='grid_label'>Consignee</p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(bl?.consignee)}
                        readOnly
                      />
                    </label>
                  </div>
                )}

                {showInvExtract && (
                  <InvoiceOcrDetailReadOnly groups={invoiceGroups} />
                )}

                {showPlExtract && (
                  <div className='grid_1_wrap g-12px glr-10px minw-300px'>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>
                        {plFieldLabel('invoiceNo')}
                        <span className='required'>*</span>
                      </p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyValue(pl?.invoiceNo)}
                        readOnly
                      />
                    </label>
                    <label className='flex_col g-10px'>
                      <p className='grid_label'>{plFieldLabel('pieces')}</p>
                      <input
                        type='text'
                        className='my_input grid_input'
                        value={readOnlyNumeric(pl?.pieces)}
                        readOnly
                      />
                    </label>
                  </div>
                )}

                {isFetched &&
                  !showBlExtract &&
                  !showInvExtract &&
                  !showPlExtract && (
                    <p className='grey_guide'>추출 데이터가 없습니다.</p>
                  )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ShippingDocumentUploadDetail;
