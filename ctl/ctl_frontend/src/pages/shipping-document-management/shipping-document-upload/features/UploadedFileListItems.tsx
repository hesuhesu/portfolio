/**
 * @file 업로드된 파일 목록 행 (동적)
 * @description 미리보기 클릭 선택 · OCR 체크박스 · 종류 변경 · 삭제
 * @description 파일 종류(BL/INV/IP/PL)별 그룹으로 분리 표시
 */
import {
  formatUploadFileMeta,
  getFileTypeLabel,
} from '../../../../common/utils/documentUploadFile';
import {
  getOcrDocumentCategoryLabel,
  OCR_DOCUMENT_CATEGORY_OPTIONS,
  resolveUploadedDocumentCategory,
  type OcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { isOcrSelectableStatus } from '../hooks/shippingDocumentOcrBatchUtils';
import {
  getUploadStatusLabel,
  type UploadedDocumentFile,
} from './useShippingDocumentUpload';
import '../styles/shipping-document-upload-features.scss';

interface UploadedFileListItemsProps {
  files: UploadedDocumentFile[];
  selectedFileId: string | null;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onChangeCategory?: (id: string) => void;
  ocrSelectedIds?: string[];
  onToggleOcrSelect?: (id: string) => void;
}

/** 표시 순서 — B/L → INV → IP → P/L */
const CATEGORY_ORDER: OcrDocumentSuffix[] =
  OCR_DOCUMENT_CATEGORY_OPTIONS.map((option) => option.value);

type FileCategoryGroup = {
  category: OcrDocumentSuffix | null;
  files: UploadedDocumentFile[];
};

/** 업로드 목록을 종류별로 묶되, 그룹 내 순서는 기존(최신순) 유지 */
const groupFilesByCategory = (
  files: UploadedDocumentFile[],
): FileCategoryGroup[] => {
  const buckets = new Map<OcrDocumentSuffix | 'UNKNOWN', UploadedDocumentFile[]>();

  files.forEach((item) => {
    const category = resolveUploadedDocumentCategory(item);
    const key = category ?? 'UNKNOWN';
    const list = buckets.get(key) ?? [];
    list.push(item);
    buckets.set(key, list);
  });

  const groups: FileCategoryGroup[] = CATEGORY_ORDER.filter((category) =>
    buckets.has(category),
  ).map((category) => ({
    category,
    files: buckets.get(category) ?? [],
  }));

  const unknown = buckets.get('UNKNOWN');
  if (unknown?.length) {
    groups.push({ category: null, files: unknown });
  }

  return groups;
};

const UploadedFileListItems = ({
  files,
  selectedFileId,
  ocrSelectedIds = [],
  onSelect,
  onToggleOcrSelect,
  onChangeCategory,
  onRemove,
}: UploadedFileListItemsProps) => {
  if (!files.length) return null;

  const groups = groupFilesByCategory(files);

  return (
    <>
      {groups.map((group) => {
        const groupKey = group.category ?? 'unknown';
        const groupLabel = group.category
          ? getOcrDocumentCategoryLabel(group.category)
          : '미지정';

        return (
          <section
            key={groupKey}
            className='shipdoc-file-group'
            aria-label={`${groupLabel} 파일`}
          >
            <header className='shipdoc-file-group__header'>
              <p className='shipdoc-file-group__title'>
                {groupLabel}
                <span className='tab_count'>{group.files.length}</span>
              </p>
            </header>
            <div className='shipdoc-file-group__list'>
              {group.files.map((item) => {
                const status = getUploadStatusLabel(item.status);
                const isPreviewSelected = selectedFileId === item.id;
                const isOcrSelected = ocrSelectedIds.includes(item.id);
                const category = resolveUploadedDocumentCategory(item);
                const canOcrSelect =
                  Boolean(onToggleOcrSelect) &&
                  Boolean(category) &&
                  isOcrSelectableStatus(item.status);
                const canChangeCategory =
                  Boolean(onChangeCategory) && item.status !== 'processing';

                return (
                  <article
                    key={item.id}
                    className={`file_item flex_row_between_center shipdoc-file-item--clickable${
                      isPreviewSelected ? ' shipdoc-file-item--selected' : ''
                    }`}
                    onClick={() => onSelect(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelect(item.id);
                      }
                    }}
                    role='button'
                    tabIndex={0}
                    aria-pressed={isPreviewSelected}
                    aria-label={`${item.file.name} 미리보기`}
                  >
                    <div className='left flex_row_center g-16px shipdoc-file-item__left'>
                      {canOcrSelect ? (
                        <label
                          className='shipdoc-file-item__ocr-check flex_center_center'
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type='checkbox'
                            className='my_checkbox'
                            checked={isOcrSelected}
                            aria-label={`${item.file.name} OCR 실행 선택`}
                            onChange={() => onToggleOcrSelect?.(item.id)}
                          />
                        </label>
                      ) : (
                        <span
                          className='shipdoc-file-item__ocr-check shipdoc-file-item__ocr-check--placeholder'
                          aria-hidden
                        />
                      )}
                      <div className='file_type'>
                        {getFileTypeLabel(item.file.name)}
                      </div>
                      <div className='flex_col g-10px shipdoc-file-item__meta'>
                        <b className='shipdoc-file-item__name' title={item.file.name}>
                          {item.file.name}
                        </b>
                        <span className='f-14px t-grey2'>
                          {formatUploadFileMeta(
                            item.file.size,
                            item.uploadedAt,
                            item.pageCount,
                          )}
                        </span>
                      </div>
                    </div>
                    <div className='right flex_row_center g-12px shipdoc-file-item__right'>
                      <span className={status.className}>{status.text}</span>
                      {canChangeCategory && (
                        <TotalBtn
                          btnText='종류 변경'
                          className='line h-26px'
                          onClick={(e) => {
                            e.stopPropagation();
                            onChangeCategory?.(item.id);
                          }}
                        />
                      )}
                      <button
                        type='button'
                        className='del_btn'
                        aria-label='파일 제거'
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
};

export default UploadedFileListItems;
