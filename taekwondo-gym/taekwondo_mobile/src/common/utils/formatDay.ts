import dayjs from 'dayjs';

export const formattedYMD = (string: string) => {
  return dayjs(string).format('YYYY-MM-DD');
};
export const formattedYMDHMS = (string: string) => {
  return dayjs(string).format('YYYY-MM-DD HH:mm:ss');
};
