export const setY = (y: number, minY: number = 295) => {
  const bottomLimit = window.innerHeight - minY;

  // 현재 y가 하단을 침범하는 경우에만 보정
  if (y > bottomLimit) {
    return bottomLimit;
  }

  // 그렇지 않으면 원래 위치 유지
  return y;
};
