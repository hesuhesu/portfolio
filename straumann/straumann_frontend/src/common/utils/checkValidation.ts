// 필요한 유효성 하나씩 추가하기
// 비밀번호 유효성 검사
export const isValidPassword = (value: string): boolean => {
  const regex = /^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.{10,})/;
  return regex.test(value);
};
