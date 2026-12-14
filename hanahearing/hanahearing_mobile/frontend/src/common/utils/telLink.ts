/** tel: 링크용 — 숫자·선행 + 만 유지 */
export function toTelHref(phone: string | null | undefined): string | null {
  if (!phone?.trim() || phone.trim() === '-') return null;

  const normalized = phone.replace(/[^\d+]/g, '');
  return normalized ? `tel:${normalized}` : null;
}

/** 전화 앱 실행 */
export function openTelLink(phone: string | null | undefined): void {
  const href = toTelHref(phone);
  if (!href) return;

  window.location.assign(href);
}
