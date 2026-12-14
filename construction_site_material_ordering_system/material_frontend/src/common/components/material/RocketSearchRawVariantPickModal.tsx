/**
 * @file 로켓검색 — 원문 variant 선택 모달 본문
 */
import './rocket-search-raw-variant-pick-modal.scss';

type Props = {
  /** norm 카테고리 표시명(안내용) */
  categoryLabel?: string;
  variants: string[];
  /** 재선택 시 현재 선택된 원문 */
  selectedRaw?: string | null;
  onPick: (raw: string) => void;
};

/** 원문이 여러 개일 때 카드 목록에서 하나 선택 */
const RocketSearchRawVariantPickModal = ({
  categoryLabel,
  variants,
  selectedRaw,
  onPick,
}: Props) => {
  const trimmedSelected = selectedRaw?.trim() ?? '';

  return (
    <section className='modal_body rocket-search-raw-variant-pick-modal'>
      <div className='raw-variant-intro'>
        {categoryLabel ? (
          <>
            <span className='raw-variant-category'>{categoryLabel}</span>
            <p>동일 카테고리에 등록된 원문 중 하나를 선택해주세요.</p>
          </>
        ) : (
          <p>해당 카테고리의 원문을 선택해주세요.</p>
        )}
      </div>

      <p className='raw-variant-count'>원문 {variants.length}개</p>

      <ul className='raw-variant-list'>
        {variants.map((raw) => {
          const isSelected = trimmedSelected === raw.trim();

          return (
            <li
              key={raw}
              className={`raw-variant-item${isSelected ? ' is-selected' : ''}`}
              onClick={() => onPick(raw)}
              role='button'
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPick(raw);
                }
              }}
            >
              <span className='raw-variant-text'>{raw}</span>
              {isSelected && <span className='raw-variant-badge'>선택됨</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default RocketSearchRawVariantPickModal;
