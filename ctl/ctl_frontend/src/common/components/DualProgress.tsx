interface DualProgressBarProps {
  /** Impact 쪽 가중치(예: 가중 평균 점수). secondary 와 비율만 사용 */
  primary?: number;
  /** Financial 쪽 가중치(예: 가중 평균 점수). primary 와 비율만 사용 */
  secondary?: number;
}

/**
 * Impact(초록) / Financial(파랑) 비중을 한 줄에 나란히 채운다.
 * primary, secondary 는 0 이상이면 합으로 정규화해 항상 가로 100%를 채운다.
 */
export default function DualProgress({
  primary = 0,
  secondary = 0,
}: DualProgressBarProps) {
  const a = Math.max(0, primary);
  const b = Math.max(0, secondary);
  const sum = a + b;
  const p = sum <= 0 ? 0 : Math.round((a / sum) * 100);
  const s = sum <= 0 ? 0 : 100 - p;

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: 9,
        borderRadius: 9999,
        overflow: 'hidden',
        backgroundColor: '#E8E9EE',
      }}
    >
      {sum > 0 && p > 0 && (
        <div
          style={{
            width: `${p}%`,
            minWidth: p > 0 ? 2 : 0,
            height: '100%',
            backgroundColor: '#56C79C',
            transition: 'width 0.12s linear',
            willChange: 'width',
          }}
        />
      )}
      {sum > 0 && s > 0 && (
        <div
          style={{
            width: `${s}%`,
            minWidth: s > 0 ? 2 : 0,
            height: '100%',
            backgroundColor: '#4A9FF5',
            transition: 'width 0.12s linear',
            willChange: 'width',
          }}
        />
      )}
    </div>
  );
}
