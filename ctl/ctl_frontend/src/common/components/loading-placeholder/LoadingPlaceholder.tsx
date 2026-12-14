/**
 * @file API 로딩 중 블러·스켈레톤 플레이스홀더
 * @description 데이터 fetch 중 EmptyTable 대신 사용 — 실제 빈 결과(EmptyTable)와 시각적으로 구분
 * @see EmptyTable — 로드 완료 후 데이터 없음
 * @see scroll-table-skeleton.scss — 셀 바 shimmer
 */
import './loading-placeholder.scss';

type LoadingPlaceholderVariant = 'panel' | 'compact' | 'chart';

const PANEL_ROW_COUNT = 5;
const COMPACT_ROW_COUNT = 3;
const CHART_ROW_COUNT = 4;

/** 로딩 중 블러·모자이크 플레이스홀더 */
const LoadingPlaceholder = ({
  className,
  variant = 'panel',
}: {
  className?: string;
  variant?: LoadingPlaceholderVariant;
}) => {
  const rowCount =
    variant === 'compact'
      ? COMPACT_ROW_COUNT
      : variant === 'chart'
        ? CHART_ROW_COUNT
        : PANEL_ROW_COUNT;

  return (
    <div
      className={`loading-placeholder loading-placeholder--${variant} api-blind-item is-loading${className ? ` ${className}` : ''}`}
      aria-busy='true'
      aria-label='데이터를 불러오는 중'
    >
      <div className='loading-placeholder__mosaic scroll-table-skeleton__wrap--loading'>
        {Array.from({ length: rowCount }).map((_, index) => (
          <div key={index} className='loading-placeholder__row'>
            <span
              className='scroll-table-skeleton__bar'
              style={{ width: variant === 'compact' ? '22%' : '18%' }}
            />
            <span
              className='scroll-table-skeleton__bar'
              style={{ width: variant === 'compact' ? '58%' : '68%' }}
            />
            {variant !== 'compact' ? (
              <span
                className='scroll-table-skeleton__bar'
                style={{ width: '14%' }}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingPlaceholder;
