import dayjs from 'dayjs';

// 시간 문자열("10:37:50")을 Date 형식으로 변환하는 함수
export const formatTime = (timeString: string) => {
  // 오늘 날짜를 앞에 붙여서 full datetime으로 만든다
  const today = dayjs().format('YYYY-MM-DD');
  return dayjs(`${today} ${timeString}`).format('HH:mm');
};
