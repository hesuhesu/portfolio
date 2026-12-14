/**
 * @file 선적서류 통합 업로드 패널
 * @description 공통 셀렉트(2×2)·단일 업로드·미리보기·B/L 또는 INV+P/L 추출 표시
 * @see useShippingDocumentOcrSession.ts — 배치 OCR·일괄 저장
 * @see useShippingDocumentSessionPersistence.ts — IndexedDB·sessionStorage 세션
 * @see shippingDocumentOcrBatchUtils.ts — 접미사별 1건·추출 탭 파일 조회
 */
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';
import {
  isInvoiceDocumentSuffix,
  resolveUploadedDocumentCategory,
} from '../../../../common/utils/ocrDocumentFileUtils';
import { getOcrExtractFieldLabel } from '../../../../common/utils/ocrColumnFieldUtils';
import { formatNumberComma } from '../../../../common/utils/format';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import ShippingDocumentPreview from './ShippingDocumentPreview';
import TabSelect from './TabSelect';
import UploadedFileListItems from './UploadedFileListItems';
import type { ShippingDocumentOcrSession } from '../hooks/useShippingDocumentOcrSession';
import { formatOcrBatchPendingGuide } from '../hooks/useShippingDocumentOcrSession';
import {
  buildBatchSavePayload,
  findBlExtractFile,
  findCompletedFilesForSave,
  findInvoiceExtractFile,
  findPlExtractFile,
  isParsableNumericInput,
  sanitizeNumericInput,
  getOcrTargetValidationMessage,
  getOcrTargetsFromSelection,
  type ShippingDocumentExtractTab,
} from '../hooks/shippingDocumentOcrBatchUtils';
import { useModal } from '../../../../common/hooks/useModal';
import {
  getBillOfLandingDisplayGroups,
  getPackingListDisplayGroups,
} from '../hooks/extractDraftGroupUtils';
import {
  getInvoiceDisplayGroups,
  type InvoiceHeaderField,
  type InvoiceLineField,
} from '../hooks/invoiceExtractDraftUtils';
import BlExtractGroupForm from './extract/BlExtractGroupForm';
import InvoiceExtractGroupForm from './extract/InvoiceExtractGroupForm';
import PlExtractGroupForm from './extract/PlExtractGroupForm';
import { useShippingDocumentUnifiedTemplates } from '../hooks/useShippingDocumentUnifiedTemplates';
import { useUploadChangeGuard } from '../hooks/useUploadChangeGuard';
import { useShippingDocumentSessionPersistence } from '../hooks/useShippingDocumentSessionPersistence';
import '../styles/shipping-document-upload-features.scss';

interface ShippingDocumentUploadPanelProps {
  extractTab: ShippingDocumentExtractTab;
  setExtractTab: (tab: ShippingDocumentExtractTab) => void;
  session: ShippingDocumentOcrSession;
}

const ShippingDocumentUploadPanel = ({
  extractTab,
  setExtractTab,
  session,
}: ShippingDocumentUploadPanelProps) => {
  const MODAL_DEPTH = 1;
  const { canEdit } = useMenuPermission(3);
  const { handleModal, alertModal } = useModal();
  const { upload, runOcrBatch, saveAllCompleted, isOcrRunning, isSaving } =
    session;

  const {
    companyId,
    setCompanyId,
    blTemplateId,
    setBlTemplateId,
    invoiceTemplateId,
    setInvoiceTemplateId,
    plTemplateId,
    setPlTemplateId,
    hydrateSelection,
    templateSelection,
    companyOptions,
    blTemplateOptions,
    invoiceTemplateOptions,
    plTemplateOptions,
    isCompanySelectDisabled,
    isBlTemplateSelectDisabled,
    isInvoiceTemplateSelectDisabled,
    isPlTemplateSelectDisabled,
  } = useShippingDocumentUnifiedTemplates();

  const {
    accept,
    fileInputRef,
    uploadedFiles,
    selectedFileId,
    selectedFile,
    ocrSelectedIds,
    previewUrl,
    uploadZoneClassName,
    handleSelectClick,
    handleInputChange,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleSelectFile,
    toggleOcrFileSelection,
    toggleOcrSelectAll,
    getOcrSelectableFileIds,
    handleRemoveFile,
    handleChangeCategoryClick,
    handleDownloadOriginal,
    clearUploadedFiles,
    updateInvoiceHeaderDraft,
    updateInvoiceLineDraft,
    updateBillOfLandingFieldDraft,
    updatePackingListFieldDraft,
  } = upload;

  // IndexedDB·sessionStorage 세션 동기화 + OCR 백그라운드 완료 반영
  useShippingDocumentSessionPersistence(
    upload,
    {
      companyId,
      blTemplateId,
      invoiceTemplateId,
      plTemplateId,
      hydrateSelection,
    },
    { isOcrRunning },
  );

  const blExtractFile = findBlExtractFile(uploadedFiles);
  const invoiceExtractFile = findInvoiceExtractFile(uploadedFiles);
  const plExtractFile = findPlExtractFile(uploadedFiles);

  const invoiceExtractSuffix = resolveUploadedDocumentCategory(
    invoiceExtractFile ?? { file: { name: '' } },
  );

  const blFieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'BL');
  const invFieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'INV');
  const plFieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'PL');

  // IP 복합 — invoiceExtractFile와 동일 파일에서 P/L draft 사용
  const plFormFile =
    invoiceExtractSuffix === 'IP' ? invoiceExtractFile : plExtractFile;
  const plFormSuffix = resolveUploadedDocumentCategory(
    plFormFile ?? { file: { name: '' } },
  );

  // 한 파일 다중 추출 — 표시용 그룹 배열 (BL·PL은 추후 draft 배열 전환 시 utils만 확장)
  const blGroups = getBillOfLandingDisplayGroups(blExtractFile?.extractDraft);
  const invGroups = getInvoiceDisplayGroups(invoiceExtractFile?.extractDraft);
  const plGroups =
    plFormFile?.status === 'completed' &&
    (plFormSuffix === 'PL' || plFormSuffix === 'IP')
      ? getPackingListDisplayGroups(plFormFile.extractDraft)
      : [];

  const showBlExtract = extractTab === 'bl' && blGroups.length > 0;
  const blExtractReady =
    extractTab === 'bl' && blExtractFile?.status === 'completed';
  const showInvExtract =
    extractTab === 'invPl' && isInvoiceDocumentSuffix(invoiceExtractSuffix);
  const invExtractReady =
    showInvExtract && invoiceExtractFile?.status === 'completed';
  const showPlExtract =
    extractTab === 'invPl' &&
    plGroups.length > 0 &&
    (plFormSuffix === 'PL' || invoiceExtractSuffix === 'IP');
  const plExtractReady =
    extractTab === 'invPl' &&
    plFormFile?.status === 'completed' &&
    (plFormSuffix === 'PL' || plFormSuffix === 'IP');

  // 추출 완료 시 폼 유무와 관계없이 재추출·저장 영역 표시
  const hasVisibleExtract =
    showBlExtract ||
    showInvExtract ||
    showPlExtract ||
    blExtractReady ||
    invExtractReady ||
    plExtractReady;

  const ocrTargets = getOcrTargetsFromSelection(uploadedFiles, ocrSelectedIds);
  const ocrSelectableIds = getOcrSelectableFileIds();
  const isAllOcrSelected =
    ocrSelectableIds.length > 0 &&
    ocrSelectableIds.every((id) => ocrSelectedIds.includes(id));
  const isOcrSelectIndeterminate =
    !isAllOcrSelected &&
    ocrSelectableIds.some((id) => ocrSelectedIds.includes(id));
  const targetValidationMessage =
    ocrTargets.length > 0
      ? getOcrTargetValidationMessage(
          ocrTargets.map((item) => item.file),
          companyId || undefined,
          templateSelection,
        )
      : null;
  const canRunOcrBatch =
    canEdit &&
    !isOcrRunning &&
    !isSaving &&
    ocrTargets.length > 0 &&
    !targetValidationMessage;

  const completedSaveTargetCount =
    findCompletedFilesForSave(uploadedFiles).completed.length;
  const canSave = canEdit && completedSaveTargetCount > 0;

  const isBlank = (value?: string | number | null) => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'number') return false;
    return !value.trim();
  };

  const collectRequiredMissingMessages = () => {
    const payload = buildBatchSavePayload(uploadedFiles);
    if (!payload) return [] as string[];

    const missing: string[] = [];
    const blGroups = payload.ocrResults.billOfLanding ?? [];
    blGroups.forEach((bl, groupIndex) => {
      const labelPrefix = blGroups.length > 1 ? `B/L ${groupIndex + 1}` : 'B/L';
      if (isBlank(bl.invoiceNo)) {
        missing.push(`${labelPrefix} - Invoice No.`);
      }
      if (isBlank(bl.blNo)) {
        missing.push(`${labelPrefix} - B/L No.`);
      }
    });

    payload.ocrResults.invoice?.forEach((group, groupIndex) => {
      if (isBlank(group.invoiceNo)) {
        missing.push(`INV ${groupIndex + 1} - Invoice No.`);
      }
    });

    const plGroups = payload.ocrResults.packingList ?? [];
    plGroups.forEach((pl, groupIndex) => {
      const labelPrefix = plGroups.length > 1 ? `P/L ${groupIndex + 1}` : 'P/L';
      if (isBlank(pl.invoiceNo)) {
        missing.push(`${labelPrefix} - Invoice No.`);
      }
    });

    return missing;
  };

  const collectOptionalBlankDetails = () => {
    const payload = buildBatchSavePayload(uploadedFiles);
    if (!payload) return [] as string[];

    const details: string[] = [];

    const blGroups = payload.ocrResults.billOfLanding ?? [];
    blGroups.forEach((bl, groupIndex) => {
      const blMissing = Object.entries(bl)
        .filter(([key, value]) => {
          return key !== 'invoiceNo' && key !== 'blNo' && isBlank(value);
        })
        .map(([key]) => blFieldLabel(key));

      if (blMissing.length) {
        const labelPrefix =
          blGroups.length > 1 ? `B/L ${groupIndex + 1}` : 'B/L';
        details.push(`${labelPrefix}: ${blMissing.join(', ')}`);
      }
    });

    payload.ocrResults.invoice?.forEach((group, groupIndex) => {
      const invMissing: string[] = [];

      (['invoiceTotal', 'exporter', 'consignee'] as const).forEach((field) => {
        if (isBlank(group[field])) {
          invMissing.push(invFieldLabel(field));
        }
      });

      (group.lines ?? []).forEach((line, lineIndex) => {
        Object.entries(line).forEach(([key, value]) => {
          if (isBlank(value)) {
            invMissing.push(`${lineIndex + 1}행 ${invFieldLabel(key)}`);
          }
        });
      });

      if (invMissing.length) {
        details.push(`INV ${groupIndex + 1}: ${invMissing.join(', ')}`);
      }
    });

    const plGroups = payload.ocrResults.packingList ?? [];
    plGroups.forEach((pl, groupIndex) => {
      const plMissing = Object.entries(pl)
        .filter(([key, value]) => key !== 'invoiceNo' && isBlank(value))
        .map(([key]) => plFieldLabel(key));

      if (plMissing.length) {
        const labelPrefix =
          plGroups.length > 1 ? `P/L ${groupIndex + 1}` : 'P/L';
        details.push(`${labelPrefix}: ${plMissing.join(', ')}`);
      }
    });

    return details;
  };

  const collectInvalidNumericMessages = () => {
    const payload = buildBatchSavePayload(uploadedFiles);
    if (!payload) return [] as string[];

    const invalid: string[] = [];

    const blGroups = payload.ocrResults.billOfLanding ?? [];
    blGroups.forEach((bl, groupIndex) => {
      const labelPrefix = blGroups.length > 1 ? `B/L ${groupIndex + 1}` : 'B/L';
      if (!isParsableNumericInput(bl.weight)) {
        invalid.push(`${labelPrefix} - ${blFieldLabel('weight')}`);
      }
      if (!isParsableNumericInput(bl.pieces)) {
        invalid.push(`${labelPrefix} - ${blFieldLabel('pieces')}`);
      }
    });

    payload.ocrResults.invoice?.forEach((group, groupIndex) => {
      if (!isParsableNumericInput(group.invoiceTotal)) {
        invalid.push(
          `INV ${groupIndex + 1} - ${invFieldLabel('invoiceTotal')}`,
        );
      }

      (group.lines ?? []).forEach((line, lineIndex) => {
        if (!isParsableNumericInput(line.quantity)) {
          invalid.push(
            `INV ${groupIndex + 1} ${lineIndex + 1}행 - ${invFieldLabel('quantity')}`,
          );
        }
        if (!isParsableNumericInput(line.unitPrice)) {
          invalid.push(
            `INV ${groupIndex + 1} ${lineIndex + 1}행 - ${invFieldLabel('unitPrice')}`,
          );
        }
        if (!isParsableNumericInput(line.extendedPrice)) {
          invalid.push(
            `INV ${groupIndex + 1} ${lineIndex + 1}행 - ${invFieldLabel('extendedPrice')}`,
          );
        }
      });
    });

    const plGroups = payload.ocrResults.packingList ?? [];
    plGroups.forEach((pl, groupIndex) => {
      const labelPrefix = plGroups.length > 1 ? `P/L ${groupIndex + 1}` : 'P/L';
      if (!isParsableNumericInput(pl.pieces)) {
        invalid.push(`${labelPrefix} - ${plFieldLabel('pieces')}`);
      }
    });

    return invalid;
  };

  const handleSaveClick = () => {
    const requiredMissing = collectRequiredMissingMessages();
    if (requiredMissing.length > 0) {
      alertModal(
        `아래 필수값이 비어 있습니다.\n${requiredMissing
          .map((item) => `- ${item}`)
          .join('\n')}`,
        MODAL_DEPTH,
      );
      return;
    }

    const invalidNumeric = collectInvalidNumericMessages();
    if (invalidNumeric.length > 0) {
      alertModal(
        `아래 항목은 숫자 형식이어야 합니다.\n${invalidNumeric
          .map((item) => `- ${item}`)
          .join('\n')}`,
        MODAL_DEPTH,
      );
      return;
    }

    const optionalMissing = collectOptionalBlankDetails();
    if (!optionalMissing.length) {
      saveAllCompleted(companyId || undefined);
      return;
    }

    handleModal({
      isOpen: true,
      type: 'select',
      title: '알림',
      contents: (
        <div className='flex_col g-8px'>
          <p>추출 데이터에 빈 값이 있습니다.</p>
          <div className='flex_col g-4px'>
            {optionalMissing.map((item) => (
              <p key={item}>- {item}</p>
            ))}
          </div>
          <p>저장하시겠습니까?</p>
        </div>
      ),
      btnText: '저장',
      btnText2: '취소',
      callback: () => saveAllCompleted(companyId || undefined),
      depth: MODAL_DEPTH,
    });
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

  const handleBlTemplateSelect = (value: string) => {
    if (value === blTemplateId) return;
    setBlTemplateId(value);
  };

  const handleInvoiceTemplateSelect = (value: string) => {
    if (value === invoiceTemplateId) return;
    setInvoiceTemplateId(value);
  };

  const handlePlTemplateSelect = (value: string) => {
    if (value === plTemplateId) return;
    setPlTemplateId(value);
  };

  /** B/L 필드 — groupIndex별 draft 갱신 */
  const handleBlFieldChange =
    (groupIndex: number) => (field: string, value: string) => {
      if (!blExtractFile?.id) return;
      const nextValue =
        field === 'weight' || field === 'pieces'
          ? sanitizeNumericInput(value)
          : value;

      updateBillOfLandingFieldDraft(
        blExtractFile.id,
        groupIndex,
        field,
        nextValue,
      );
    };

  const handleInvHeaderChange =
    (groupIndex: number) => (field: InvoiceHeaderField, value: string) => {
      if (
        !invoiceExtractFile?.id ||
        !isInvoiceDocumentSuffix(invoiceExtractSuffix)
      ) {
        return;
      }
      const nextValue =
        field === 'invoiceTotal' ? sanitizeNumericInput(value) : value;

      updateInvoiceHeaderDraft(
        invoiceExtractFile.id,
        groupIndex,
        field,
        nextValue,
      );
    };

  const handleInvLineChange =
    (groupIndex: number) =>
    (lineIndex: number, field: InvoiceLineField, value: string) => {
      if (
        !invoiceExtractFile?.id ||
        !isInvoiceDocumentSuffix(invoiceExtractSuffix)
      ) {
        return;
      }
      const nextValue =
        field === 'quantity' ||
        field === 'unitPrice' ||
        field === 'extendedPrice'
          ? sanitizeNumericInput(value)
          : value;

      updateInvoiceLineDraft(
        invoiceExtractFile.id,
        groupIndex,
        lineIndex,
        field,
        nextValue,
      );
    };

  /** P/L 필드 — groupIndex별 draft 갱신 */
  const handlePlFieldChange =
    (groupIndex: number) => (field: string, value: string) => {
      if (!plFormFile?.id) return;
      if (plFormSuffix !== 'PL' && plFormSuffix !== 'IP') return;
      const nextValue =
        field === 'pieces' ? sanitizeNumericInput(value) : value;
      updatePackingListFieldDraft(plFormFile.id, groupIndex, field, nextValue);
    };

  /* 취소 — 추출 draft 스냅샷 복원 (요청에 따라 비활성)
  const handleCancelExtract = () => {
    if (extractTab === 'bl') {
      if (blExtractFile?.id) resetExtractDraft(blExtractFile.id);
      return;
    }

    getInvPlReExtractTargets(uploadedFiles).forEach((file) => {
      resetExtractDraft(file.id);
    });
  };
  */

  const canReExtract = canRunOcrBatch;

  return (
    <div className='shipdoc-upload-layout g-20px'>
      <div className='flex_col g-20px'>
        <div className='grid_2_wrap g-16px'>
          <CustomSelectPublish
            key={`panel-company-${companyId}`}
            options={companyOptions}
            value={companyId}
            onSelect={handleCompanySelect}
            selectLabel='업체'
            disabled={isCompanySelectDisabled}
          />
          <CustomSelectPublish
            key={`panel-bl-template-${companyId}-${blTemplateId}`}
            options={blTemplateOptions}
            value={blTemplateId}
            onSelect={handleBlTemplateSelect}
            selectLabel='B/L 템플릿'
            disabled={isBlTemplateSelectDisabled}
          />
          <CustomSelectPublish
            key={`panel-pl-template-${companyId}-${plTemplateId}`}
            options={plTemplateOptions}
            value={plTemplateId}
            onSelect={handlePlTemplateSelect}
            selectLabel='P/L 템플릿'
            disabled={isPlTemplateSelectDisabled}
          />
          <CustomSelectPublish
            key={`panel-invoice-template-${companyId}-${invoiceTemplateId}`}
            options={invoiceTemplateOptions}
            value={invoiceTemplateId}
            onSelect={handleInvoiceTemplateSelect}
            selectLabel='INV 템플릿'
            disabled={isInvoiceTemplateSelectDisabled}
          />
        </div>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>
              선적서류 업로드
              <span className='tab_count'>
                {formatNumberComma(uploadedFiles.length)}
              </span>
            </p>
          </div>
          <div className='contents_sec_main'>
            <article
              className={`${uploadZoneClassName} shipdoc-upload-zone`}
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
                className='shipdoc-upload-file-input'
                onChange={handleInputChange}
              />
            </article>
          </div>
          <div className='contents_header br_top'>
            <div className='flex_row_center g-16px'>
              {uploadedFiles.length > 0 && ocrSelectableIds.length > 0 && (
                <label
                  className='shipdoc-file-list-select-all flex_center_center'
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={isAllOcrSelected}
                    ref={(el) => {
                      if (el) {
                        el.indeterminate = isOcrSelectIndeterminate;
                      }
                    }}
                    aria-label='업로드 파일 전체 선택'
                    onChange={toggleOcrSelectAll}
                  />
                </label>
              )}
              <p className='c_header_title'>
                업로드된 파일
                <span className='tab_count'>
                {formatNumberComma(uploadedFiles.length)}
              </span>
              </p>
            </div>
            <span className='f-14px t-aaa'>최신순</span>
          </div>
          <div className='contents_sec_main'>
            <div className='upload_file_list mb-20px'>
              <UploadedFileListItems
                files={uploadedFiles}
                selectedFileId={selectedFileId}
                ocrSelectedIds={ocrSelectedIds}
                onSelect={handleSelectFile}
                onToggleOcrSelect={toggleOcrFileSelection}
                onChangeCategory={handleChangeCategoryClick}
                onRemove={handleRemoveFile}
              />
              {!uploadedFiles.length && (
                <p className='grey_guide'>업로드된 파일이 없습니다.</p>
              )}
            </div>

            <div className='flex_row_between_center'>
              <p className='grey_guide'>
                {isOcrRunning
                  ? 'OCR을 백그라운드에서 실행 중입니다. 다른 메뉴로 이동해도 됩니다.'
                  : formatOcrBatchPendingGuide(
                      ocrTargets,
                      targetValidationMessage,
                    )}
              </p>
              <TotalBtn
                btnText={isOcrRunning ? 'OCR 실행 중…' : 'OCR 실행'}
                className='color1 plr-12px run'
                onClick={() =>
                  runOcrBatch(companyId || undefined, templateSelection)
                }
                disabled={!canRunOcrBatch}
              />
            </div>
          </div>
        </section>
      </div>

      <div className='flex_col'>
        <TabSelect activeTab={extractTab} setActiveTab={setExtractTab} />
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
      </div>

      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>추출 데이터</p>
        </div>
        {hasVisibleExtract ? (
          <div className='contents_sec_main'>
            {showBlExtract &&
              blGroups.map((group, groupIndex) => (
                <BlExtractGroupForm
                  key={`bl-group-${groupIndex}`}
                  groupIndex={groupIndex}
                  group={group}
                  totalGroupCount={blGroups.length}
                  canEdit={canEdit}
                  fieldLabel={blFieldLabel}
                  onFieldChange={handleBlFieldChange(groupIndex)}
                />
              ))}

            {showInvExtract &&
              invGroups.map((group, groupIndex) => (
                <InvoiceExtractGroupForm
                  key={`inv-group-${groupIndex}`}
                  groupIndex={groupIndex}
                  group={group}
                  totalGroupCount={invGroups.length}
                  canEdit={canEdit}
                  fieldLabel={invFieldLabel}
                  onHeaderChange={handleInvHeaderChange(groupIndex)}
                  onLineChange={handleInvLineChange(groupIndex)}
                />
              ))}

            {showPlExtract &&
              plGroups.map((group, groupIndex) => (
                <PlExtractGroupForm
                  key={`pl-group-${groupIndex}`}
                  groupIndex={groupIndex}
                  group={group}
                  totalGroupCount={plGroups.length}
                  canEdit={canEdit}
                  fieldLabel={plFieldLabel}
                  onFieldChange={handlePlFieldChange(groupIndex)}
                />
              ))}

            <div className='flex_row_between_center'>
              <TotalBtn
                btnText='재추출'
                className='line plr-12px refresh'
                onClick={() =>
                  runOcrBatch(companyId || undefined, templateSelection)
                }
                disabled={!canReExtract}
              />
              <div className='flex_row_center g-10px'>
                {/* 취소 — 추출 draft 스냅샷 복원 (요청에 따라 비활성)
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleCancelExtract}
                />
                */}
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={handleSaveClick}
                    disabled={isOcrRunning || isSaving || !canSave}
                  />
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className='contents_sec_main'>
            <p className='grey_guide'>OCR 완료 후 추출 데이터가 표시됩니다.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ShippingDocumentUploadPanel;
