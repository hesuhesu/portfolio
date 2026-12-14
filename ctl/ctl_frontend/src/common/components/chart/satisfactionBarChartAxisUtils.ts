/** 가로 막대 만족도 차트 — 그라데이션 색상 쌍 */
export type SatisfactionBarGradientColors = {
  from: string;
  to: string;
};

export const SATISFACTION_BAR_GRADIENT_AMBER: SatisfactionBarGradientColors = {
  from: '#FFDD96',
  to: '#FFC958',
};

export const SATISFACTION_BAR_GRADIENT_GREEN: SatisfactionBarGradientColors = {
  from: '#dbffc0',
  to: '#9DCF77',
};

/** 청별 종합 만족도(BarChart1) 기본 — 위 연한색 / 아래 진한색 */
export const SATISFACTION_BAR_GRADIENT_ORANGE: SatisfactionBarGradientColors = {
  from: '#FFE1CD',
  to: '#FF6501',
};

/** 축(값) 최소·최대 차이 → 그라데이션 offset (0~100, ApexCharts colorStops) */
export const computeSatisfactionBarGradientOffset = (
  axisMin: number,
  axisMax: number,
): number => {
  const diff = Math.max(0, axisMax - axisMin);
  if (diff <= 0) return 1;
  return Math.min(100, Math.round(diff));
};

/** 세로 막대 — 위(연한색) → 아래(진한색) */
export const buildVerticalSatisfactionBarGradientFill = (
  { from, to }: SatisfactionBarGradientColors,
  offset: number,
) =>
  ({
    type: 'gradient',
    gradient: {
      type: 'vertical',
      shadeIntensity: 0,
      opacityFrom: 1,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: from, opacity: 1 },
        { offset, color: to, opacity: 1 },
      ],
    },
  }) as const;

/** 가로 막대 — 왼쪽(연한색) → 오른쪽(진한색), offset은 축 min~max 차이 */
export const buildHorizontalSatisfactionBarGradientFill = ({
  from,
  to,
}: SatisfactionBarGradientColors) =>
  ({
    type: 'gradient',
    gradient: {
      type: 'horizontal',
      shadeIntensity: 0,
      opacityFrom: 1,
      opacityTo: 1,
      colorStops: [
        { offset: 90, color: to, opacity: 1 },
        { offset: 100, color: from, opacity: 1 },
      ],
    },
  }) as const;

/** 만족도 점수 차트 축 — 0~100점 스케일, 데이터 기준 동적 범위(상한 100 고정) */
const SATISFACTION_SCORE_MAX = 100;
const SATISFACTION_AXIS_PADDING = 5;

export const SATISFACTION_AXIS_BORDER_COLOR = '#A2A2A2';

/** 막대 시작면을 축선에 밀착 — 바깥 stroke·둥근 시작 모서리 제거 */
export const SATISFACTION_BAR_CHART_STROKE = { width: 0 } as const;

export const SATISFACTION_BAR_PLOT_SHAPES = {
  startingShape: 'flat' as const,
  endingShape: 'rounded' as const,
};

/** 축 테두리와 플롯 영역 모서리 정렬 */
export const buildSatisfactionAxisBorder = (show = true) => ({
  show,
  color: SATISFACTION_AXIS_BORDER_COLOR,
  offsetX: 0,
  offsetY: 0,
});

type SatisfactionAxisRange = {
  min: number;
  max: number;
};

/** 데이터 min/max ±5점 범위, 단 max는 100을 넘지 않음 */
export const computeSatisfactionScoreAxisRange = (
  data: number[],
  emptyFallback: SatisfactionAxisRange,
): SatisfactionAxisRange => {
  if (!data.length) {
    return {
      min: Math.max(0, emptyFallback.min),
      max: Math.min(SATISFACTION_SCORE_MAX, emptyFallback.max),
    };
  }

  const minValue = Math.min(...data);
  const maxValue = Math.max(...data);

  return {
    min: Math.max(0, Math.floor(minValue - SATISFACTION_AXIS_PADDING)),
    max: Math.min(
      SATISFACTION_SCORE_MAX,
      Math.ceil(maxValue + SATISFACTION_AXIS_PADDING),
    ),
  };
};
