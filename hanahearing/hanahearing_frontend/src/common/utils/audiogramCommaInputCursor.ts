/** 쉼표 패턴 보정 후 입력 커서가 있던 세그먼트 위치를 계산 */
export function getCursorAfterCommaCorrection(
  beforeValue: string,
  afterValue: string,
  cursor: number,
): number {
  if (beforeValue === afterValue) {
    return Math.min(cursor, afterValue.length);
  }

  const safeCursor = Math.max(0, Math.min(cursor, beforeValue.length));
  const beforeParts = beforeValue.split(',');
  const afterParts = afterValue.split(',');

  let segmentIndex = beforeParts.length - 1;
  let offsetInSegment = beforeParts[segmentIndex]?.length ?? 0;
  let pos = 0;

  for (let i = 0; i < beforeParts.length; i++) {
    const segmentEnd = pos + beforeParts[i].length;
    if (safeCursor <= segmentEnd) {
      segmentIndex = i;
      offsetInSegment = safeCursor - pos;
      break;
    }
    pos = segmentEnd + 1;
  }

  const clampedIndex = Math.min(
    segmentIndex,
    Math.max(afterParts.length - 1, 0),
  );
  const segmentLength = afterParts[clampedIndex]?.length ?? 0;
  const clampedOffset = Math.min(Math.max(0, offsetInSegment), segmentLength);

  let newPos = 0;
  for (let i = 0; i < clampedIndex; i++) {
    newPos += (afterParts[i]?.length ?? 0) + 1;
  }
  newPos += clampedOffset;

  return Math.min(newPos, afterValue.length);
}

/** setValue로 값이 갱신된 뒤 input 커서 위치 복원 */
export function restoreCommaInputSelection(
  input: HTMLInputElement,
  beforeValue: string,
  afterValue: string,
  cursor: number,
): void {
  const nextPos = getCursorAfterCommaCorrection(
    beforeValue,
    afterValue,
    cursor,
  );

  const applySelection = () => {
    if (document.activeElement !== input) return;
    input.setSelectionRange(nextPos, nextPos);
  };

  // RHF setValue 리렌더 이후 커서 복원
  requestAnimationFrame(() => {
    applySelection();
    requestAnimationFrame(applySelection);
  });
}
