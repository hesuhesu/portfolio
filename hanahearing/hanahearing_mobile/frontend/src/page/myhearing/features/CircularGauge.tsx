import React, { useMemo } from 'react';

interface CircularGaugeProps {
  /** 0~100 사이의 진행률 */
  percent: number;
  /** 게이지 하단에 표시할 라벨 (예: '일반 환경', '미검사') */
  label: string;
  /** 진행 중(active) 상태일 때의 게이지 색상 */
  color?: string;
  /** 배경 트랙 색상 (미지정 시 검사/미검사 상태에 따른 기본 회색 사용) */
  trackColor?: string;
  /** 검사 여부. false면 회색 미검사 상태로 표시 */
  tested?: boolean;
  /** 게이지 전체 크기(px) */
  size?: number;
  /** 스트로크 두께(px) */
  strokeWidth?: number;
  className?: string;
}

const TRACK_COLOR = '#9AA3AF';
const UNTESTED_COLOR = '#606876';

const CircularGauge: React.FC<CircularGaugeProps> = ({
  percent,
  label,
  color = '',
  trackColor: trackColorProp,
  tested = true,
  size = 60,
  strokeWidth = 3,
  className,
}) => {
  const clampedPercent = Math.min(100, Math.max(0, percent));
  const displayPercent = tested ? clampedPercent : 0;

  const radius = (size - strokeWidth) / 2;
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);
  const offset = circumference - (displayPercent / 100) * circumference;

  const trackColor = trackColorProp ?? (tested ? TRACK_COLOR : UNTESTED_COLOR);
  const progressColor = tested ? color : UNTESTED_COLOR;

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
        {/* 진행률 아크 (미검사일 땐 0%라 그려지지 않음) */}
        {tested && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={progressColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="gaugeProgress"
          />
        )}
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          className={tested ? 'gaugeText' : 'gaugeTextMuted'}
          style={{ fill: tested ? progressColor : UNTESTED_COLOR }}
        >
          <tspan className="gaugeTextNumber">{displayPercent}</tspan>
          <tspan className="gaugeTextUnit">%</tspan>
        </text>
      </svg>
      <span className={tested ? 'gaugeLabel' : 'gaugeLabelMuted'}>{label}</span>
    </div>
  );
};

export default CircularGauge;
