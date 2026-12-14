/**
 * AI 레코딩 전사 TXT를 「상담 내용」용으로만 가볍게 정리(줄바꿈·공백·연속 빈 줄).
 * 원문 LLM용은 draftState의 callAiFullTranscript에 그대로 둔다.
 */
export const formatCallTranscriptForDisplay = (
  raw: string | null | undefined,
): string => {
  if (raw == null || !String(raw).trim()) {
    return '';
  }
  let text = String(raw).replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  const lines = text
    .split('\n')
    .map((line) => line.replace(/\s+$/g, '').trimEnd());
  const out: string[] = [];
  let blankRun = 0;
  for (const line of lines) {
    if (line === '') {
      blankRun++;
      if (blankRun <= 2) {
        out.push('');
      }
    } else {
      blankRun = 0;
      out.push(line);
    }
  }
  return out.join('\n').trim();
};
