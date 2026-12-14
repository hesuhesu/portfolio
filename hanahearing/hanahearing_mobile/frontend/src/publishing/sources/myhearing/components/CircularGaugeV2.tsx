import React, { useMemo } from 'react';

interface CircularGaugeProps {
  /** 0~100 사이의 진행률 */
  percent: number;
  /** 게이지 내부 중앙에 표시할 라벨 (예: '착용률') */
  label: string;
  /** 진행 중 게이지 색상 */
  color?: string;
  /** 배경 트랙 색상 */
  trackColor?: string;
  /** 게이지 전체 크기(px) */
  size?: number;
  /** 스트로크 두께(px) */
  strokeWidth?: number;
  className?: string;
}

const TRACK_COLOR = '#9AA3AF';

const CircularGaugeV2: React.FC<CircularGaugeProps> = ({
  percent,
  label,
  color = '',
  trackColor = TRACK_COLOR,
  size = 145,
  strokeWidth = 15,
  className,
}) => {
  const clampedPercent = Math.min(100, Math.max(0, percent));

  const radius = (size - strokeWidth) / 2;
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);
  const offset = circumference - (clampedPercent / 100) * circumference;

  return (
    <div className={`gaugeWrap ${className ?? ''}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="gaugeSvg"
      >
        {/* 배경 트랙 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* 진행률 아크 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="gaugeProgress"
        />

        {/* 퍼센트 텍스트 */}
        <text
          x="50%"
          y="50%"
          dy={size * 0.01}
          textAnchor="middle"
          className="gaugeText"
          style={{ fill: color }}
        >
          <tspan
            className="gaugeTextNumber"
            style={{ fontSize: '36px', fontWeight: 700 }}
          >
            {clampedPercent}
          </tspan>
          <tspan
            className="gaugeTextUnit"
            style={{ fontSize: '14px', fontWeight: 700 }}
          >
            %
          </tspan>
        </text>

        {/* 라벨 텍스트 (퍼센트 아래) */}
        <text
          x="50%"
          y="50%"
          dy={size * 0.15}
          dominantBaseline="central"
          textAnchor="middle"
          className="gaugeLabel"
          style={{
            fontWeight: 500,
            fontSize: '13px',
            fill: '#606876',
          }}
        >
          {label}
        </text>
      </svg>
    </div>
  );
};

export default CircularGaugeV2;
