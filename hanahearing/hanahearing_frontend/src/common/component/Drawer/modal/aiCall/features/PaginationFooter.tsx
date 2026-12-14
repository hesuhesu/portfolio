import Modal from 'react-bootstrap/Modal';

/** 하단 페이지네이션·저장·취소. */

export const PaginationFooter = ({
  currentPageIndex,
  pageItemsLength,
  isSaving,
  confirmPending,
  detailLoading,
  onPrev,
  onNext,
  onSave,
  onCancel,
}: {
  currentPageIndex: number;
  pageItemsLength: number;
  isSaving: boolean;
  confirmPending: boolean;
  detailLoading: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSave: () => void;
  onCancel: () => void;
}) => (
  <Modal.Footer className="d-flex align-items-center py-0">
    <div className="flex-grow-1" aria-hidden="true" />
    <div className="pagination-container">
      <ul>
        <li
          className={`pg_nav ${currentPageIndex === 0 ? 'disabled' : ''}`}
          role="button"
          onClick={onPrev}
        >
          <img
            src={
              process.env.PUBLIC_URL +
              (currentPageIndex === 0
                ? '/assets/icons/pg_prev_disabled.png'
                : '/assets/icons/pg_prev.png')
            }
            alt="Previous Page"
          />
        </li>

        <li className="med-list">
          <span>{currentPageIndex + 1}</span>/<span>{pageItemsLength}</span>
        </li>

        <li
          className={`pg_nav ${currentPageIndex === pageItemsLength - 1 ? 'disabled' : ''}`}
          role="button"
          onClick={onNext}
        >
          <img
            src={
              process.env.PUBLIC_URL +
              (currentPageIndex === pageItemsLength - 1
                ? '/assets/icons/pg_next_disabled.png'
                : '/assets/icons/pg_next.png')
            }
            alt="Next Page"
          />
        </li>
      </ul>
    </div>

    <div className="flex-grow-1 d-flex justify-content-end align-items-center">
      <button
        type="button"
        className="btn btn-primary color-3 btn_sm w-60px"
        onClick={onSave}
        disabled={isSaving || confirmPending || detailLoading}
      >
        {confirmPending ? '저장중' : '저장'}
      </button>

      <button
        type="button"
        className="btn btn-light color-4 btn_sm w-60px ms-5px"
        onClick={onCancel}
      >
        취소
      </button>
    </div>
  </Modal.Footer>
);
