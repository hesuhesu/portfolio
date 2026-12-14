/**
 * @file 선적서류 업로드 — 다중 파일 종류(BL/INV/IP/PL) 일괄 지정 모달
 * @description 파일 선택·드롭 후 2건 이상일 때 행별 select로 종류 지정
 * @see SelectDocumentCategoryModal.tsx — 단일 파일 종류 선택
 * @see ocrDocumentFileUtils.ts — OCR_DOCUMENT_CATEGORY_OPTIONS
 */
import { useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import {
  OCR_DOCUMENT_CATEGORY_OPTIONS,
  resolveOcrDocumentSuffix,
  type OcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';
import '../styles/shipping-document-upload-features.scss';

export type DocumentCategoryAssignment = {
  file: File;
  category: OcrDocumentSuffix;
};

type AssignDocumentCategoriesModalProps = {
  depth: number;
  files: File[];
  guideText?: string;
  onConfirm: (assignments: DocumentCategoryAssignment[]) => void;
};

const DEFAULT_GUIDE =
  '각 파일의 종류를 지정한 뒤 확인을 눌러 주세요. 지정한 종류에 따라 OCR이 실행됩니다.';

const CATEGORY_SELECT_OPTIONS = OCR_DOCUMENT_CATEGORY_OPTIONS.map((option) => ({
  value: option.value,
  label: option.label,
}));

/** 파일명 접미사로 추정 가능하면 초기값, 없으면 빈 문자열 */
const buildInitialCategories = (files: File[]): string[] =>
  files.map((file) => resolveOcrDocumentSuffix(file.name) ?? '');

const AssignDocumentCategoriesModal = ({
  depth,
  files,
  guideText = DEFAULT_GUIDE,
  onConfirm,
}: AssignDocumentCategoriesModalProps) => {
  const { closeModal } = useModal();
  const [categories, setCategories] = useState<string[]>(() =>
    buildInitialCategories(files),
  );

  const canConfirm = useMemo(
    () =>
      categories.length === files.length &&
      categories.every((value) => Boolean(value)),
    [categories, files.length],
  );

  const handleClose = () => closeModal(depth);

  const handleCategoryChange = (index: number, value: string) => {
    setCategories((prev) =>
      prev.map((item, itemIndex) => (itemIndex === index ? value : item)),
    );
  };

  const handleConfirm = () => {
    if (!canConfirm) return;

    const assignments: DocumentCategoryAssignment[] = files.map(
      (file, index) => ({
        file,
        category: categories[index] as OcrDocumentSuffix,
      }),
    );

    onConfirm(assignments);
    closeModal(depth);
  };

  return (
    <>
      <section className='modal_body shipdoc-assign-categories-modal-body'>
        <p className='f-14px t-grey2 mb-16px'>{guideText}</p>
        <ul className='shipdoc-assign-categories-list'>
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className='shipdoc-assign-categories-row'
            >
              <span
                className='shipdoc-assign-categories-row__name'
                title={file.name}
              >
                {file.name}
              </span>
              <CustomSelectPublish
                options={CATEGORY_SELECT_OPTIONS}
                value={categories[index]}
                onSelect={(value) => handleCategoryChange(index, value)}
                placeholder='종류 선택'
                className='shipdoc-assign-categories-row__select'
              />
            </li>
          ))}
        </ul>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_center flex_end g-10px'>
          <TotalBtn
            btnText='취소'
            className='lightgrey'
            onClick={handleClose}
          />
          <TotalBtn
            btnText='확인'
            className='grey1'
            onClick={handleConfirm}
            disabled={!canConfirm}
          />
        </div>
      </footer>
    </>
  );
};

export default AssignDocumentCategoriesModal;
