import { ApexOptions } from 'apexcharts';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import ReactApexChart from 'react-apexcharts';
import { formatNumberComma } from '../../utils/format';

const DEFAULT_LABELS = ['남성', '여성'];
const DEFAULT_SERIES = [65, 35];
const DEFAULT_COLORS = ['#235A9F', '#E8495A'];

/** 범례 표시용 — maxLength 초과 시 말줄임(..) */
const truncateLegendLabel = (text: string, maxLength: number): string => {
  const trimmed = String(text ?? '').trim();
  if (maxLength <= 0 || trimmed.length <= maxLength) {
    return trimmed;
  }
  return `${trimmed.slice(0, maxLength)}..`;
};

type FixedTooltipState = {
  x: number;
  y: number;
  label: string;
  value: number;
};

type DonutChart2Props = {
  centerLabel?: string;
  labels?: string[];
  series?: number[];
  colors?: string[];
  chartId?: string;
  showLegendCount?: boolean;
  tooltipEnabled?: boolean;
  /** 스크롤 overflow 에 가려지지 않도록 viewport 고정 툴팁 사용 */
  useFixedTooltip?: boolean;
  /** 범례 라벨 최대 글자 수 — 초과 시 .. 처리 (미설정 시 원문) */
  legendLabelMaxLength?: number;
  compact?: boolean;
  rootClassName?: string;
  centerLabelClassName?: string;
  legendClassName?: string;
  legendTextClassName?: string;
};

const DonutChart2 = ({
  centerLabel = '성별',
  labels = DEFAULT_LABELS,
  series = DEFAULT_SERIES,
  colors = DEFAULT_COLORS,
  chartId = 'custom-donut-chart',
  showLegendCount = false,
  tooltipEnabled = true,
  useFixedTooltip = false,
  legendLabelMaxLength,
  compact = false,
  rootClassName = '',
  centerLabelClassName = '',
  legendClassName = '',
  legendTextClassName = '',
}: DonutChart2Props) => {
  const [fixedTooltip, setFixedTooltip] = useState<FixedTooltipState | null>(
    null,
  );

  const showApexTooltip = tooltipEnabled && !useFixedTooltip;

  const openFixedTooltip = (
    index: number,
    clientX: number,
    clientY: number,
  ) => {
    const label = labels[index] ?? '';
    const value = series[index] ?? 0;

    setFixedTooltip({
      x: clientX,
      y: clientY,
      label,
      value,
    });
  };

  const moveFixedTooltip = (clientX: number, clientY: number) => {
    setFixedTooltip((prev) =>
      prev ? { ...prev, x: clientX, y: clientY } : prev,
    );
  };

  const formatLegendLabel = (label: string) =>
    legendLabelMaxLength != null
      ? truncateLegendLabel(label, legendLabelMaxLength)
      : label;

  const formatFixedTooltipText = (label: string, value: number) =>
    `${label} / ${formatNumberComma(value)}명`;

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        type: 'donut',
        id: chartId,
        fontFamily: 'Pretendard, sans-serif',
        events: useFixedTooltip
          ? {
              dataPointMouseEnter: (
                event: MouseEvent,
                _chartContext: unknown,
                config: { dataPointIndex?: number },
              ) => {
                const index = config.dataPointIndex ?? 0;
                openFixedTooltip(index, event.clientX, event.clientY);
              },
              dataPointMouseLeave: () => {
                setFixedTooltip(null);
              },
              mouseMove: (event: MouseEvent) => {
                moveFixedTooltip(event.clientX, event.clientY);
              },
            }
          : undefined,
      },
      labels: labels,
      colors: colors,
      plotOptions: {
        pie: {
          donut: {
            size: '60%',
            labels: {
              show: false,
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: false,
      },
      legend: {
        show: false,
      },
      tooltip: {
        enabled: showApexTooltip,
        cssClass: 'donut-tooltip',
        y: {
          formatter: (value: number) => `${value}명`,
        },
      },
      states: {
        hover: {
          filter: {
            type: 'none',
          },
        },
      },
    }),
    [chartId, colors, labels, showApexTooltip, series, useFixedTooltip],
  );

  const rootClassNames = [
    'donut-chart-2',
    compact ? 'donut-chart-2--compact' : '',
    rootClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const legendClassNames = ['donut-chart-2__legend', legendClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div
        className={rootClassNames}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: compact ? '16px' : '40px',
          width: '100%',
          paddingLeft: compact ? '0' : '13px',
        }}
      >
        <div style={{ position: 'relative', flex: '0 0 auto' }}>
          <ReactApexChart
            options={options}
            series={series}
            type='donut'
            height={100}
            width={100}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              pointerEvents: 'none',
            }}
          >
            <span
              className={centerLabelClassName || undefined}
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#222222',
              }}
            >
              {centerLabel}
            </span>
          </div>
        </div>

        <div
          className={legendClassNames}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            flex: compact ? 1 : undefined,
            minWidth: compact ? 0 : undefined,
          }}
        >
          {labels.map((label, index) => (
            <div
              key={`${label}-${index}`}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}
              onMouseEnter={(event) => {
                if (!useFixedTooltip) return;
                openFixedTooltip(index, event.clientX, event.clientY);
              }}
              onMouseLeave={() => {
                if (!useFixedTooltip) return;
                setFixedTooltip(null);
              }}
              onMouseMove={(event) => {
                if (!useFixedTooltip) return;
                moveFixedTooltip(event.clientX, event.clientY);
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '14px',
                  minWidth: '14px',
                  height: '14px',
                  borderRadius: '4px',
                  backgroundColor: colors[index % colors.length],
                  marginTop: '2px',
                }}
              />
              <span
                className={legendTextClassName || undefined}
                style={{
                  fontSize: '14px',
                  whiteSpace: showLegendCount ? 'normal' : 'nowrap',
                  color: '#222222',
                }}
              >
                {showLegendCount
                  ? `${formatLegendLabel(label)} ${formatNumberComma(series[index])}명`
                  : formatLegendLabel(label)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {useFixedTooltip && fixedTooltip
        ? createPortal(
            <div
              className='donut-chart-2__fixed-tooltip'
              style={{
                left: fixedTooltip.x + 10,
                top: fixedTooltip.y + 10,
              }}
            >
              {formatFixedTooltipText(fixedTooltip.label, fixedTooltip.value)}
            </div>,
            document.body,
          )
        : null}
    </>
  );
};

export default DonutChart2;
