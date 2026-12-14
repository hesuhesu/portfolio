/**
 * @file 선적서류 업로드 — 파일 종류(BL/INV/IP/PL) 선택 모달
 * @description 신규 업로드·기존 파일 종류 변경 공용
 * @see ocrDocumentFileUtils.ts — OCR_DOCUMENT_CATEGORY_OPTIONS
 */
import { useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import {
  OCR_DOCUMENT_CATEGORY_OPTIONS,
  type OcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';
import '../styles/shipping-document-upload-features.scss';

type SelectDocumentCategoryModalProps = {
  depth: number;
  /** 기존 종류(변경 시 초기 선택) */
  initialCategory?: OcrDocumentSuffix | null;
  /** 안내 문구 */
  guideText?: string;
  /** 카테고리 확정 시 호출 */
  onConfirm: (category: OcrDocumentSuffix) => void;
};

const DEFAULT_GUIDE =
  '선택한 파일의 종류를 지정합니다. 지정한 종류에 따라 OCR이 실행됩니다.';

const SelectDocumentCategoryModal = ({
  depth,
  initialCategory = null,
  guideText = DEFAULT_GUIDE,
  onConfirm,
}: SelectDocumentCategoryModalProps) => {
  const { closeModal } = useModal();
  const [selected, setSelected] = useState<OcrDocumentSuffix | null>(
    initialCategory,
  );

  const handleClose = () => closeModal(depth);

  const handleConfirm = () => {
    if (!selected) return;
    onConfirm(selected);
    closeModal(depth);
  };

  return (
    <>
      <section className='modal_body shipdoc-category-modal-body'>
        <p className='f-14px t-grey2 mb-16px'>{guideText}</p>
        <div
          className='shipdoc-category-options'
          role='radiogroup'
          aria-label='파일 종류'
        >
          {OCR_DOCUMENT_CATEGORY_OPTIONS.map((option) => {
            const isActive = selected === option.value;
            return (
              <button
                key={option.value}
                type='button'
                role='radio'
                aria-checked={isActive}
                className={`shipdoc-category-option${
                  isActive ? ' is-active' : ''
                }`}
                onClick={() => setSelected(option.value)}
              >
                <b className='shipdoc-category-option__label'>
                  {option.label}
                </b>
                <span className='shipdoc-category-option__desc'>
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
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
            disabled={!selected}
          />
        </div>
      </footer>
    </>
  );
};

export default SelectDocumentCategoryModal;
