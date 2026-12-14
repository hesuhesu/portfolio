import { formatDisplayDate } from '../../../../common/utils/format';

const DEGREE_BADGE_CLASS: Record<string, string> = {
  D3: 'red',
  D2: 'orange',
  D1: 'blue',
  D0: 'green',
};

const STATUS_DISPLAY: Record<string, { label: string; className: string }> = {
  WAITING: { label: '검토 대기', className: 'status dot grey' },
  COMPLETE: { label: '승인 완료', className: 'status dot green' },
  AUTO: { label: '자동 처리', className: 'status dot blue' },
  REQUEST: { label: '승인 요청', className: 'status dot orange' },
};

export const getDegreeBadgeClass = (degree?: string) =>
  DEGREE_BADGE_CLASS[degree ?? ''] ?? 'grey';

export const getStatusDisplay = (status?: string) =>
  STATUS_DISPLAY[status ?? ''] ?? {
    label: status ?? '-',
    className: 'status dot grey',
  };

export const formatValidationDatetime = (validationDatetime?: string) =>
  formatDisplayDate(validationDatetime);
