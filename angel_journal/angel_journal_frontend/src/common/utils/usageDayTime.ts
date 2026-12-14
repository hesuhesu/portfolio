import dayjs from 'dayjs';

const normalizeDate = (date?: string | null) => {
  if (!date) return null;

  const cleaned = date.replace('null', '').trim();
  return cleaned || null;
};

export const usageFormatDate = (date?: string | null) => {
  const normalized = normalizeDate(date);
  if (!normalized) return '-';

  const d = dayjs(normalized);
  return d.isValid() ? d.format('YYYY.MM.DD') : '-';
};

export const usageFormatTime = (date?: string | null) => {
  const normalized = normalizeDate(date);
  if (!normalized) return '';

  const d = dayjs(normalized);
  if (!d.isValid()) return '';

  // 🔥 시간 포함 여부 체크
  const hasTime = normalized.includes(':');

  return hasTime ? d.format('HH:mm') : '';
};
