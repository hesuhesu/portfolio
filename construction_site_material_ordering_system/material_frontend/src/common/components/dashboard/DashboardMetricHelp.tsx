import { Tooltip } from 'react-tooltip';

export const DASHBOARD_TOOLTIP_OVERLAP_COUNT = 'dashboard-tooltip-overlap-count';
export const DASHBOARD_TOOLTIP_OVERPAYMENT = 'dashboard-tooltip-overpayment';

/** 대시보드 지표 설명 tooltip — 페이지당 1회 렌더 */
export const DashboardMetricTooltips = () => (
  <>
    <Tooltip
      id={DASHBOARD_TOOLTIP_OVERLAP_COUNT}
      place='top-start'
      className='dashboard_tooltip_popover'
      content='7일 내 동일인·동일 품목 재요청 건 중 반려 또는 요청취소된 건수'
    />
    <Tooltip
      id={DASHBOARD_TOOLTIP_OVERPAYMENT}
      place='top-start'
      className='dashboard_tooltip_popover'
      content='초기수량 대비 지급수량이 초과된 품목'
    />
  </>
);

type DashboardMetricHelpButtonProps = {
  tooltipId: string;
  ariaLabel: string;
};

/** 대시보드 ? 도움말 트리거 */
export const DashboardMetricHelpButton = ({
  tooltipId,
  ariaLabel,
}: DashboardMetricHelpButtonProps) => (
  <button
    type='button'
    className='dashboard_help_icon'
    aria-label={ariaLabel}
    data-tooltip-id={tooltipId}
  >
    ?
  </button>
);
