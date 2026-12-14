/** 검사일 표시 — `2026.03.15` */
export function formatAudiogramInspectDate(
  inspectDt: string | null | undefined,
): string {
  if (!inspectDt?.trim()) {
    return '-';
  }
  return inspectDt.slice(0, 10).replace(/-/g, '.');
}

/** 상단 요약 — `2026.03.15 검사 결과` */
export function formatAudiogramInspectLabel(
  inspectDt: string | null | undefined,
): string {
  const formatted = formatAudiogramInspectDate(inspectDt);
  if (formatted === '-') {
    return '검사 결과 없음';
  }
  return `${formatted} 검사 결과`;
}
