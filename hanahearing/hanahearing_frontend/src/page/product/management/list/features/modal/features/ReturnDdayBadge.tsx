interface Props {
  returnDday: number | null | undefined;
}

// 반품 D-Day 만료 여부 (음수 = 만료)
export function isReturnDdayExpired(
  returnDday: number | null | undefined,
): boolean {
  return returnDday != null && returnDday < 0;
}

// 반품 D-Day 표시: 31일 이상 파란 뱃지, 30일 이하 빨간 뱃지, 만료는 텍스트
export function ReturnDdayBadge({ returnDday }: Props) {
  if (returnDday == null) {
    return <>-</>;
  }

  if (isReturnDdayExpired(returnDday)) {
    return <>만료</>;
  }

  const label = returnDday === 0 ? 'D-DAY' : `D-${returnDday}`;
  const colorClass = returnDday <= 30 ? 'color-3' : 'color-4';

  return (
    <span className={`pill_status h-30px m-auto ${colorClass}`}>{label}</span>
  );
}
