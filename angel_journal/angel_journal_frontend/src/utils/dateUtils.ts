import dayjs from 'dayjs';

/**
 * 현재 2월인지 체크
 */
export const isFebruaryNow = () => {
  return dayjs().month() === 1;
};
