/**
 * @file 선적 서류 업로드 — B/L 탭
 * @description 업체·템플릿 선택(선택) + B/L 업로드 · OCR · 저장
 * @see useShippingDocumentCompanyTemplate.ts — 업체·템플릿 선택
 * @see useShippingDocumentOcrSession.ts — OCR·저장
 */
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';
import { formatNumberComma } from '../../../../common/utils/format';
import ShippingDocumentPreview from './ShippingDocumentPreview';
import UploadedFileListItems from './UploadedFileListItems';
import type { ShippingDocumentUploadResult } from './useShippingDocumentUpload';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useShippingDocumentCompanyTemplate } from '../hooks/useShippingDocumentCompanyTemplate';
import { useUploadChangeGuard } from '../hooks/useUploadChangeGuard';
import { formatOcrPendingGuide } from '../hooks/useShippingDocumentOcrSession';
import { getOcrExtractFieldLabel } from '../../../../common/utils/ocrColumnFieldUtils';
import { getBillOfLandingDisplayGroups } from '../hooks/extractDraftGroupUtils';
import { formatNumericDisplayValue } from '../hooks/shippingDocumentOcrBatchUtils';

/** 선택 파일 OCR 완료 시에만 추출 데이터 패널 노출 */
const isOcrCompletedFile = (
  file: ShippingDocumentUploadResult['selectedFile'],
) => file?.status === 'completed';

interface Tab1Props {
  upload: ShippingDocumentUploadResult;
  onRunOcr: (templateId?: string) => void;
  onReExtract: (templateId?: string) => void;
  onSave: (companyId?: string) => void;
  isOcrRunning: boolean;
  isSaving: boolean;
}

const Tab1 = ({
  upload,
  onRunOcr,
  onReExtract,
  onSave,
  isOcrRunning,
  isSaving,
}: Tab1Props) => {
  const { canEdit } = useMenuPermission(3);
  const {
    companyId,
    setCompanyId,
    templateId,
    setTemplateId,
    companyOptions,
    templateOptions,
    isCompanySelectDisabled,
    isTemplateSelectDisabled,
  } = useShippingDocumentCompanyTemplate('BL');

  const fieldLabel = (fieldKey: string) =>
    getOcrExtractFieldLabel(fieldKey, 'BL');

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
    countByStatus,
  } = upload;

  const blDraftList = getBillOfLandingDisplayGroups(selectedFile?.extractDraft);
  const blDraft = blDraftList.length > 0 ? blDraftList[0] : undefined;
  const pendingCount = countByStatus('pending');
  const showExtractData = isOcrCompletedFile(selectedFile) && Boolean(blDraft);

  const handleBlFieldChange = (field: string, value: string) => {
    if (!selectedFileId) return;
    updateExtractDraft(selectedFileId, 'billOfLanding', field, value);
  };

  const handleCancelExtract = () => {
    if (!selectedFileId) return;
    resetExtractDraft(selectedFileId);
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

  const handleTemplateSelect = (value: string) => {
    if (value === templateId) return;
    setTemplateId(value);
  };

  return (
    <>
      <div className='flex_col g-20px'>
        <section className='filter_sec'>
          <CustomSelectPublish
            key={`tab1-company-${companyId}`}
            options={companyOptions}
            value={companyId}
            onSelect={handleCompanySelect}
            className='w-289px'
            selectLabel='업체'
            disabled={isCompanySelectDisabled}
          />
          <CustomSelectPublish
            key={`tab1-template-${companyId}-${templateId}`}
            options={templateOptions}
            value={templateId}
            onSelect={handleTemplateSelect}
            className='w-289px'
            selectLabel='템플릿'
            disabled={isTemplateSelectDisabled}
          />
        </section>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>
              B/L 업로드
              <span className='tab_count'>
                {formatNumberComma(uploadedFiles.length)}
              </span>
            </p>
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
              업로드된 B/L 파일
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
                  onClick={() => onRunOcr(templateId || undefined)}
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

      {showExtractData && (
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>추출 데이터</p>
          </div>
          <div className='contents_sec_main'>
            <b className='f-14px mb-20px'>송장 정보(INV)</b>
            <div className='grid_2_wrap g-12px glr-10px mb-20px'>
              <label
                htmlFor='tab1-invoiceNo'
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('invoiceNo')}</p>
                <input
                  id='tab1-invoiceNo'
                  name='invoiceNo'
                  type='text'
                  className='my_input grid_input'
                  value={blDraft?.invoiceNo ?? ''}
                  onChange={(e) =>
                    handleBlFieldChange('invoiceNo', e.target.value)
                  }
                />
              </label>

              <label htmlFor='tab1-blNo' className='flex_col g-10px col_span_2'>
                <p className='grid_label'>
                  {fieldLabel('blNo')}
                  <span className='required'>*</span>
                </p>
                <input
                  id='tab1-blNo'
                  name='blNo'
                  type='text'
                  className='my_input grid_input'
                  value={blDraft?.blNo ?? ''}
                  onChange={(e) => handleBlFieldChange('blNo', e.target.value)}
                />
              </label>

              <label htmlFor='tab1-weight' className='flex_col g-10px'>
                <p className='grid_label'>{fieldLabel('weight')}</p>
                <input
                  id='tab1-weight'
                  name='weight'
                  type='text'
                  className='my_input grid_input t-right'
                  value={formatNumericDisplayValue(blDraft?.weight)}
                  onChange={(e) =>
                    handleBlFieldChange('weight', e.target.value)
                  }
                />
              </label>

              <label htmlFor='tab1-pieces' className='flex_col g-10px'>
                <p className='grid_label'>{fieldLabel('pieces')}</p>
                <input
                  id='tab1-pieces'
                  name='pieces'
                  type='text'
                  className='my_input grid_input t-right'
                  value={formatNumericDisplayValue(blDraft?.pieces)}
                  onChange={(e) =>
                    handleBlFieldChange('pieces', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor='tab1-shipper'
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('shipper')}</p>
                <textarea
                  id='tab1-shipper'
                  name='shipper'
                  className='my_textarea minh-120px'
                  value={blDraft?.shipper ?? ''}
                  onChange={(e) =>
                    handleBlFieldChange('shipper', e.target.value)
                  }
                />
              </label>

              <label
                htmlFor='tab1-consignee'
                className='flex_col g-10px col_span_2'
              >
                <p className='grid_label'>{fieldLabel('consignee')}</p>
                <input
                  id='tab1-consignee'
                  name='consignee'
                  type='text'
                  className='my_input grid_input'
                  value={blDraft?.consignee ?? ''}
                  onChange={(e) =>
                    handleBlFieldChange('consignee', e.target.value)
                  }
                />
              </label>
            </div>
            <div className='flex_row_between_center'>
              <TotalBtn
                btnText='재추출'
                className='line plr-12px refresh'
                onClick={() => onReExtract(templateId || undefined)}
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

export default Tab1;
