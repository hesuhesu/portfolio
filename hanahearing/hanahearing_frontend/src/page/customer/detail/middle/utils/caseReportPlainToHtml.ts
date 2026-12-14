/**
 * 케이스 보고서 LLM(report.txt)은 HTML이 아닌 평문을 반환한다.
 * TinyMCE에는 문단 HTML로 넣어야 한다.
 * LLM이 줄바꿈 없이 한 줄로 붙여 보내는 경우가 있어, 고정 양식 기준으로 줄바꿈을 보강한다.
 */

function looksLikeEditorHtml(text: string): boolean {
  const t = text.trim();
  return /<\/?(p|div|br|h[1-6]|ul|ol|li|span|strong|em|table|tbody|tr|td)\b/i.test(
    t,
  );
}

/** 이스케이프된 줄바꿈·LLM 한 줄 붙임 보정 후 줄 단위 <p> 변환 */
export function caseReportPlainTextToEditorHtml(
  raw: string | null | undefined,
): string {
  if (raw == null || !String(raw).trim()) {
    return '';
  }
  let text = String(raw)
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\n');

  if (looksLikeEditorHtml(text)) {
    return text;
  }

  text = normalizeCaseReportLineBreaks(text);

  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return text
    .split(/\r?\n/)
    .map((line) => {
      if (line.length === 0) {
        return '<p><br></p>';
      }
      return `<p>${esc(line)}</p>`;
    })
    .join('');
}

/** report.txt 고정 양식: 섹션·번호·결제 필드 앞에 줄바꿈 삽입 */
export function normalizeCaseReportLineBreaks(text: string): string {
  let s = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // 섹션 이모지 (앞이 줄끝이 아니면)
  s = s.replace(/([^\n])(👤|📝|💳)/gu, '$1\n$2');

  // 요약 첫 항목 "원문 요약 1)" / "📝 … 1)" 만 줄바꿈 (21) 등 오인 방지)
  s = s.replace(/(원문\s*요약)\s*(1\))/g, '$1\n$2');
  s = s.replace(/(📝[^\n]*?)\s*(1\))/gu, '$1\n$2');

  // 번호 목록 2)~8) (report.txt 고정 항목)
  s = s.replace(/([^\n])\s*([2-8]\))/g, '$1\n$2');

  // 결제 라벨이 한 줄에 붙은 경우
  s = s.replace(/([^\n])(결제수단\s*:)/g, '$1\n$2');
  s = s.replace(/([^\n])(결제액\s*:)/g, '$1\n$2');

  // 연속 줄바꿈 정리
  s = s.replace(/\n{3,}/g, '\n\n');

  return s;
}

/**
 * TinyMCE 등 HTML 본문을 Slack 메시지용 평문으로 변환한다.
 */
export function editorHtmlToSlackPlainText(html: string): string {
  if (html == null || !String(html).trim()) {
    return '';
  }
  const s = String(html);
  const toSlackMrkdwnBold = (text: string) =>
    text.replace(/\*\*(.+?)\*\*/g, '*$1*');

  if (!/<[a-z][\s\S]*>/i.test(s.trim())) {
    return toSlackMrkdwnBold(s.replace(/\u00a0/g, ' ').trim());
  }
  if (typeof document === 'undefined') {
    return toSlackMrkdwnBold(
      s
        .replace(/<\/?(strong|b)\b[^>]*>/gi, '*')
        .replace(/<\/?(em|i)\b[^>]*>/gi, '_')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    );
  }
  const el = document.createElement('div');
  el.innerHTML = s
    .replace(/<\/?(strong|b)\b[^>]*>/gi, '*')
    .replace(/<\/?(em|i)\b[^>]*>/gi, '_')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n');
  const t = el.innerText ?? el.textContent ?? '';
  return toSlackMrkdwnBold(
    t
      .replace(/\u00a0/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim(),
  );
}

/**
 * 보고서 상단에 [센터명 센터 담당자명] 헤더를 추가한다.
 * 이미 동일 패턴 헤더가 있으면 중복 추가하지 않는다.
 */
export function prependCaseReportHeaderHtml(
  html: string | null | undefined,
  params: { franchiseName?: string | null; userName?: string | null },
): string {
  const body = String(html ?? '').trim();
  if (!body) {
    return '';
  }

  const center = String(params.franchiseName ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  const user = String(params.userName ?? '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!center && !user) {
    return body;
  }

  const headerText = `[${center}${center ? ' 센터 ' : ''}${user}]`
    .replace(/\s+/g, ' ')
    .replace(/\[\s+/g, '[')
    .replace(/\s+\]/g, ']')
    .trim();

  if (!headerText || headerText === '[]') {
    return body;
  }

  const hasHeader = /^\s*(<p>\s*)?\[[^\]]+\](\s*<\/p>)?/i.test(body);
  if (hasHeader) {
    return body;
  }

  return `<p>${headerText}</p><p><br></p>${body}`;
}
