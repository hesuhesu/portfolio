/**
 * 다음 오전 5시 시간 계산
 * @returns 다음 오전 5시의 Date 객체
 */
export const getNext5AM = (): Date => {
  const now = new Date();
  const next5AM = new Date(now);
  next5AM.setHours(5, 0, 0, 0);

  // 현재 시간이 이미 오전 5시 이후라면 내일 5시로 설정
  if (now.getTime() >= next5AM.getTime()) {
    next5AM.setDate(next5AM.getDate() + 1);
  }

  return next5AM;
};

/**
 * 쿠키 설정
 * @param name 쿠키 이름
 * @param value 쿠키 값
 * @param expires 만료 시간 (Date 객체)
 */
export const setCookie = (
  name: string,
  value: string,
  expires?: Date,
): void => {
  let cookieString = `${name}=${encodeURIComponent(value)}`;

  if (expires) {
    cookieString += `; expires=${expires.toUTCString()}`;
  }

  cookieString += '; path=/';
  document.cookie = cookieString;
};

/**
 * 쿠키 삭제
 * @param name 쿠키 이름
 */
export const deleteCookie = (name: string): void => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

/**
 * 쿠키 조회
 * @param name 쿠키 이름
 * @returns 쿠키 값 또는 null
 */
export const getCookie = (name: string): string | null => {
  const nameEQ = `${name}=`;
  const cookies = document.cookie.split(';');

  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.indexOf(nameEQ) === 0) {
      return decodeURIComponent(cookie.substring(nameEQ.length));
    }
  }

  return null;
};
