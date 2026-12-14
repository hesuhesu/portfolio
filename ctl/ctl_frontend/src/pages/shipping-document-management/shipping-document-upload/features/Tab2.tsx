/**
 * @file 선적 서류 업로드 — INV + P/L 탭
 * @description 업체·템플릿 선택(선택) + INV·P/L 업로드 · OCR · 저장
 * @see useShippingDocumentInvPlTemplates.ts — Invoice·P/L 템플릿 분리 선택
 * @see useShippingDocumentOcrSession.ts — OCR·저장
 */
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';
import {
  isInvoiceDocumentSuffix,
  resolveUploadedDocumentCategory,
} from '../../../../common/utils/ocrDocumentFileUtils';
import { formatNumberComma } from '../../../../common/utils/format';
import ShippingDocumentPreview from './ShippingDocumentPreview';
import UploadedFileListItems from './UploadedFileListItems';
import type { ShippingDocumentUploadResult } from './useShippingDocumentUpload';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useShippingDocumentInvPlTemplates } from '../hooks/useShippingDocumentInvPlTemplates';
import {
  shouldShowIpCombinedPlExtract,
  type InvPlTemplateSelection,
} from '../hooks/invPlTemplateUtils';
import { getPrimaryInvoiceGroup } from '../hooks/invoiceExtractDraftUtils';
import { getPackingListDisplayGroups } from '../hooks/extractDraftGroupUtils';
import { useUploadChangeGuard } from '../hooks/useUploadChangeGuard';
import { formatOcrPendingGuide } from '../hooks/useShippingDocumentOcrSession';
import { getOcrExtractFieldLabel } from '../../../../common/utils/ocrColumnFieldUtils';
import { formatNumericDisplayValue } from '../hooks/shippingDocumentOcrBatchUtils';
import '../styles/shipping-document-upload-features.scss';

/** 선택 파일 OCR 완료 시에만 추출 데이터 패널 노출 */
const isOcrCompletedFile = (
  file: ShippingDocumentUploadResult['selectedFile'],
) => file?.status === 'completed';

interface Tab2Props {
  upload: ShippingDocumentUploadResult;
  onRunOcr: (templateSelection?: InvPlTemplateSelection) => void;
  onReExtract: (templateSelection?: InvPlTemplateSelection) => void;
  onSave: (companyId?: string) => void;
  isOcrRunning: boolean;
  isSaving: boolean;
}

const Tab2 = ({
  upload,
  onRunOcr,
  onReExtract,
  onSave,
  isOcrRunning,
  isSaving,
}: Tab2Props) => {
  const { canEdit } = useMenuPermission(3);
  const {
    companyId,
    setCompanyId,
    invoiceTemplateId,
    setInvoiceTemplateId,
    plTemplateId,
    setPlTemplateId,
    templateSelection,
    companyOptions,
    invoiceTemplateOptions,
    plTemplateOptions,
    isCompanySelectDisabled,
    isInvoiceTemplateSelectDisabled,
    isPlTemplateSelectDisabled,
  } = useShippingDocumentInvPlTemplates();

  const invFieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'INV');

  const plFieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'PL');

  const {
    accept,
    fileInputRef,
    uploadedFiles,
    selectedFileId,
    selectedFile,
    previewUrl,
    uploadZoneClassName,
    handleSelectClick,
    handleInputChange,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleSelectFile,
    handleRemoveFile,
    handleDownloadOriginal,
    clearUploadedFiles,
    updateExtractDraft,
    resetExtractDraft,
    updateInvoiceHeaderDraft,
    updateInvoiceLineDraft,
    addInvoiceLineDraft,
    removeInvoiceLineDraft,
    countByStatus,
  } = upload;

  const selectedSuffix = resolveUploadedDocumentCategory(
    selectedFile ?? { file: { name: '' } },
  );
  const showExtractData = isOcrCompletedFile(selectedFile);
  const showInvExtract =
    showExtractData && isInvoiceDocumentSuffix(selectedSuffix);
  const showPlExtract =
    showExtractData &&
    (selectedSuffix === 'PL' || shouldShowIpCombinedPlExtract(selectedSuffix));
  const invGroup = getPrimaryInvoiceGroup(selectedFile?.extractDraft);
  const invLines = invGroup.lines ?? [];
  const plDraftList = getPackingListDisplayGroups(selectedFile?.extractDraft);
  const plDraft =
    showPlExtract && plDraftList.length > 0 ? plDraftList[0] : undefined;
  const pendingCount = countByStatus('pending');

  const handleInvHeaderChange = (
    field: 'invoiceNo' | 'invoiceTotal' | 'exporter' | 'consignee',
    value: string,
  ) => {
    if (!selectedFileId || !isInvoiceDocumentSuffix(selectedSuffix)) return;
    updateInvoiceHeaderDraft(selectedFileId, 0, field, value);
  };

  const handleInvLineChange = (
    lineIndex: number,
    field:
      | 'lineNo'
      | 'materialNo'
      | 'quantity'
      | 'uom'
      | 'unitPrice'
      | 'extendedPrice'
      | 'coo'
      | 'hsCode',
    value: string,
  ) => {
    if (!selectedFileId || !isInvoiceDocumentSuffix(selectedSuffix)) return;
    updateInvoiceLineDraft(selectedFileId, 0, lineIndex, field, value);
  };

  const handleAddInvLine = () => {
    if (!selectedFileId || !isInvoiceDocumentSuffix(selectedSuffix)) return;
    addInvoiceLineDraft(selectedFileId, 0);
  };

  const handleRemoveInvLine = (lineIndex: number) => {
    if (!selectedFileId || !isInvoiceDocumentSuffix(selectedSuffix)) return;
    removeInvoiceLineDraft(selectedFileId, 0, lineIndex);
  };

  const handlePlFieldChange = (field: string, value: string) => {
    if (!selectedFileId) return;
    if (selectedSuffix !== 'PL' && selectedSuffix !== 'IP') return;
    updateExtractDraft(selectedFileId, 'packingList', field, value);
  };

  const handleCancelExtract = () => {
    if (selectedFileId) {
      resetExtractDraft(selectedFileId);
    }
  };

  const { confirmChange } = useUploadChangeGuard(
    uploadedFiles.length > 0,
    clearUploadedFiles,
  );

  const handleCompanySelect = (value: string) => {
    if (value === companyId) return;
    confirmChange(
      () => setCompanyId(value),
      '업로드한 파일이 있습니다. 업체를 변경하면 목록이 초기화됩니다. 계속하시겠습니까?',
    );
  };

  const handleInvoiceTemplateSelect = (value: string) => {
    if (value === invoiceTemplateId) return;
    setInvoiceTemplateId(value);
  };

  const handlePlTemplateSelect = (value: string) => {
    if (value === plTemplateId) return;
    setPlTemplateId(value);
  };

  return (
    <>
      <div className='flex_col g-20px'>
        <section className='filter_sec'>
          <CustomSelectPublish
            key={`tab2-company-${companyId}`}
            options={companyOptions}
            value={companyId}
            onSelect={handleCompanySelect}
            className='w-289px'
            selectLabel='업체'
            disabled={isCompanySelectDisabled}
          />
          <CustomSelectPublish
            key={`tab2-invoice-template-${companyId}-${invoiceTemplateId}`}
            options={invoiceTemplateOptions}
            value={invoiceTemplateId}
            onSelect={handleInvoiceTemplateSelect}
            className='w-289px'
            selectLabel='Invoice 템플릿'
            disabled={isInvoiceTemplateSelectDisabled}
          />
          <CustomSelectPublish
            key={`tab2-pl-template-${companyId}-${plTemplateId}`}
            options={plTemplateOptions}
            value={plTemplateId}
            onSelect={handlePlTemplateSelect}
            className='w-289px'
            selectLabel='P/L 템플릿'
            disabled={isPlTemplateSelectDisabled}
          />
        </section>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>INV + P/L 업로드</p>
          </div>
          <div className='contents_sec_main'>
            <article
              className={uploadZoneClassName}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <span>PDF, JPG, PNG 파일을 업로드하세요.</span>
              <TotalBtn
                btnText='파일 선택'
                className='line h-26px'
                onClick={handleSelectClick}
              />
              <input
                ref={fileInputRef}
                type='file'
                accept={accept}
                multiple
                aria-hidden
                style={{ display: 'none' }}
                onChange={handleInputChange}
              />
            </article>
          </div>
          <div className='contents_header br_top'>
            <p className='c_header_title'>
              업로드된 INV + P/L 파일
              <span className='tab_count'>
                {formatNumberComma(uploadedFiles?.length ?? 0)}
              </span>
            </p>
            <span className='f-14px t-aaa'>최신순</span>
          </div>
          <div className='contents_sec_main'>
            <div className='upload_file_list mb-20px'>
              <UploadedFileListItems
                files={uploadedFiles}
                selectedFileId={selectedFileId}
                onSelect={handleSelectFile}
                onRemove={handleRemoveFile}
              />
              {!uploadedFiles.length && (
                <p className='grey_guide'>업로드된 파일이 없습니다.</p>
              )}
            </div>

            <div className='flex_row_between_center'>
              <p className='grey_guide'>
                {formatOcrPendingGuide(pendingCount)}
              </p>
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='OCR 실행'
                  className='color1 plr-12px run'
                  onClick={() => onRunOcr(templateSelection)}
                  disabled={
                    isOcrRunning ||
                    isSaving ||
                    !canEdit ||
                    !selectedFile ||
                    selectedFile.status !== 'pending'
                  }
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>미리보기</p>
          <TotalBtn
            btnText='원본 다운로드'
            className='line plr-12px down'
            onClick={handleDownloadOriginal}
            disabled={!selectedFile}
          />
        </div>
        <div className='contents_sec_main'>
          <ShippingDocumentPreview
            file={selectedFile}
            previewUrl={previewUrl}
          />
        </div>
      </section>

      {(showInvExtract || showPlExtract) && (
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>추출 데이터</p>
          </div>
          <div className='contents_sec_main'>
            {showInvExtract && (
              <>
                <b className='f-14px mb-20px'>송장 정보(INV)</b>
                <div className='grid_2_wrap g-12px glr-10px mb-20px'>
                  <label
                    htmlFor='tab2-invoiceNo'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>
                      {invFieldLabel('invoiceNo')}
                      <span className='required'>*</span>
                    </p>
                    <input
                      id='tab2-invoiceNo'
                      name='invoiceNo'
                      type='text'
                      className='my_input grid_input'
                      value={invGroup.invoiceNo ?? ''}
                      onChange={(e) =>
                        handleInvHeaderChange('invoiceNo', e.target.value)
                      }
                    />
                  </label>

                  <label
                    htmlFor='tab2-invoiceTotal'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>
                      {invFieldLabel('invoiceTotal')}
                    </p>
                    <input
                      id='tab2-invoiceTotal'
                      name='invoiceTotal'
                      type='text'
                      className='my_input grid_input t-right'
                      value={formatNumericDisplayValue(invGroup.invoiceTotal)}
                      onChange={(e) =>
                        handleInvHeaderChange('invoiceTotal', e.target.value)
                      }
                    />
                  </label>

                  <label
                    htmlFor='tab2-exporter'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>{invFieldLabel('exporter')}</p>
                    <input
                      id='tab2-exporter'
                      name='exporter'
                      type='text'
                      className='my_input grid_input'
                      value={invGroup.exporter ?? ''}
                      onChange={(e) =>
                        handleInvHeaderChange('exporter', e.target.value)
                      }
                    />
                  </label>

                  <label
                    htmlFor='tab2-consignee'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>{invFieldLabel('consignee')}</p>
                    <input
                      id='tab2-consignee'
                      name='consignee'
                      type='text'
                      className='my_input grid_input'
                      value={invGroup.consignee ?? ''}
                      onChange={(e) =>
                        handleInvHeaderChange('consignee', e.target.value)
                      }
                    />
                  </label>
                </div>

                <div className='shipdoc-inv-lines-scroll'>
                  {invLines.map((line, lineIndex) => (
                    <div
                      key={`inv-line-${lineIndex}`}
                      className='shipdoc-inv-line-block'
                    >
                      {canEdit && (
                        <button
                          type='button'
                          className='trash_icon shipdoc-inv-line-block__remove'
                          onClick={() => handleRemoveInvLine(lineIndex)}
                          aria-label={`${line.lineNo?.trim() || `Line No. ${lineIndex + 1}`} 삭제`}
                          title='품목 삭제'
                        />
                      )}
                      <label
                        htmlFor={`tab2-lineNo-${lineIndex}`}
                        className='shipdoc-inv-line-block__name'
                      >
                        <p className='grid_label shipdoc-inv-line-block__name-label'>
                          {invFieldLabel('lineNo')}
                        </p>
                        <input
                          id={`tab2-lineNo-${lineIndex}`}
                          name='lineNo'
                          type='text'
                          className='my_input grid_input shipdoc-inv-line-block__name-input'
                          placeholder={`Line No. ${lineIndex + 1}`}
                          value={line.lineNo ?? ''}
                          onChange={(e) =>
                            handleInvLineChange(
                              lineIndex,
                              'lineNo',
                              e.target.value,
                            )
                          }
                        />
                      </label>
                      <div className='grid_2_wrap g-12px glr-10px'>
                        <label
                          htmlFor={`tab2-materialNo-${lineIndex}`}
                          className='flex_col g-10px col_span_2'
                        >
                          <p className='grid_label'>
                            {invFieldLabel('materialNo')}
                          </p>
                          <input
                            id={`tab2-materialNo-${lineIndex}`}
                            name='materialNo'
                            type='text'
                            className='my_input grid_input'
                            value={line.materialNo ?? ''}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'materialNo',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-quantity-${lineIndex}`}
                          className='flex_col g-10px'
                        >
                          <p className='grid_label'>
                            {invFieldLabel('quantity')}
                          </p>
                          <input
                            id={`tab2-quantity-${lineIndex}`}
                            name='quantity'
                            type='text'
                            className='my_input grid_input t-right'
                            value={formatNumericDisplayValue(line.quantity)}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'quantity',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-uom-${lineIndex}`}
                          className='flex_col g-10px'
                        >
                          <p className='grid_label'>{invFieldLabel('uom')}</p>
                          <input
                            id={`tab2-uom-${lineIndex}`}
                            name='uom'
                            type='text'
                            className='my_input grid_input t-right'
                            value={line.uom ?? ''}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'uom',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-unitPrice-${lineIndex}`}
                          className='flex_col g-10px col_span_2 shipdoc-inv-line-block__price-field'
                        >
                          <p className='grid_label shipdoc-inv-line-block__price-label'>
                            {invFieldLabel('unitPrice')}
                          </p>
                          <input
                            id={`tab2-unitPrice-${lineIndex}`}
                            name='unitPrice'
                            type='text'
                            className='my_input grid_input t-right'
                            value={formatNumericDisplayValue(line.unitPrice)}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'unitPrice',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-extendedPrice-${lineIndex}`}
                          className='flex_col g-10px col_span_2 shipdoc-inv-line-block__price-field'
                        >
                          <p className='grid_label shipdoc-inv-line-block__price-label'>
                            {invFieldLabel('extendedPrice')}
                          </p>
                          <input
                            id={`tab2-extendedPrice-${lineIndex}`}
                            name='extendedPrice'
                            type='text'
                            className='my_input grid_input t-right'
                            value={formatNumericDisplayValue(line.extendedPrice)}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'extendedPrice',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-coo-${lineIndex}`}
                          className='flex_col g-10px col_span_2'
                        >
                          <p className='grid_label'>{invFieldLabel('coo')}</p>
                          <input
                            id={`tab2-coo-${lineIndex}`}
                            name='coo'
                            type='text'
                            className='my_input grid_input'
                            value={line.coo ?? ''}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'coo',
                                e.target.value,
                              )
                            }
                          />
                        </label>

                        <label
                          htmlFor={`tab2-hsCode-${lineIndex}`}
                          className='flex_col g-10px col_span_2'
                        >
                          <p className='grid_label'>
                            {invFieldLabel('hsCode')}
                          </p>
                          <input
                            id={`tab2-hsCode-${lineIndex}`}
                            name='hsCode'
                            type='text'
                            className='my_input grid_input'
                            value={line.hsCode ?? ''}
                            onChange={(e) =>
                              handleInvLineChange(
                                lineIndex,
                                'hsCode',
                                e.target.value,
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>

                {canEdit && (
                  <TotalBtn
                    btnText='+ 품목 추가'
                    className='color1 plr-12px mb-20px'
                    onClick={handleAddInvLine}
                  />
                )}
              </>
            )}

            {showPlExtract && (
              <>
                <b className='f-14px mb-20px'>포장 명세 (P/L)</b>
                <div className='grid_1_wrap g-12px glr-10px mb-20px'>
                  <label htmlFor='tab2-plInvoiceNo' className='flex_col g-10px'>
                    <p className='grid_label'>
                      {plFieldLabel('invoiceNo')}
                      <span className='required'>*</span>
                    </p>
                    <input
                      id='tab2-plInvoiceNo'
                      name='plInvoiceNo'
                      type='text'
                      className='my_input grid_input'
                      value={plDraft?.invoiceNo ?? ''}
                      onChange={(e) =>
                        handlePlFieldChange('invoiceNo', e.target.value)
                      }
                    />
                  </label>

                  <label
                    htmlFor='tab2-plTotalPieces'
                    className='flex_col g-10px'
                  >
                    <p className='grid_label'>{plFieldLabel('pieces')}</p>
                    <input
                      id='tab2-plTotalPieces'
                      name='plTotalPieces'
                      type='text'
                      className='my_input grid_input'
                      value={formatNumericDisplayValue(plDraft?.pieces)}
                      onChange={(e) =>
                        handlePlFieldChange('pieces', e.target.value)
                      }
                    />
                  </label>
                </div>
              </>
            )}

            <div className='flex_row_between_center'>
              <TotalBtn
                btnText='재추출'
                className='line plr-12px refresh'
                onClick={() => onReExtract(templateSelection)}
                disabled={isOcrRunning || isSaving || !selectedFile || !canEdit}
              />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleCancelExtract}
                  disabled={!selectedFile}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={() => onSave(companyId || undefined)}
                    disabled={isOcrRunning || isSaving}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Tab2;
