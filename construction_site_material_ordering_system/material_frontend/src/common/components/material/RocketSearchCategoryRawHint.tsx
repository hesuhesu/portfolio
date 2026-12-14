/**
 * @file 로켓검색 — norm select 하단 원문 보조 표시
 */
import '../material/rocket-search-raw-variant-pick-modal.scss';

type Props = {
  raw?: string | null;
  /** 원문 미선택 — 클릭 시 선택 모달 */
  pending?: boolean;
  variantCount?: number;
  onOpenPicker?: () => void;
};

/** 원문 variant 선택 후 norm select 아래 구분용 · pending 시 모달 재오픈 */
const RocketSearchCategoryRawHint = ({
  raw,
  pending = false,
  variantCount,
  onOpenPicker,
}: Props) => {
  const trimmedRaw = raw?.trim() ?? '';

  if (pending && onOpenPicker) {
    const countLabel =
      variantCount != null && variantCount > 1
        ? `원문 ${variantCount}개 중 선택`
        : '원문 선택 필요';

    return (
      <button
        type='button'
        className='rocket-search-raw-hint rocket-search-raw-hint--pending'
        onClick={onOpenPicker}
      >
        {countLabel} · 클릭하여 선택
      </button>
    );
  }

  if (!trimmedRaw) return null;

  return (
    <button
      type='button'
      className='rocket-search-raw-hint rocket-search-raw-hint--selected'
      onClick={onOpenPicker}
      disabled={!onOpenPicker}
    >
      원문: {trimmedRaw}
      {onOpenPicker ? ' · 변경' : ''}
    </button>
  );
};

export default RocketSearchCategoryRawHint;
