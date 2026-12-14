export const maskText = (value?: string | null): string => {
  if (!value) return '';

  const text = value.trim();

  // 한글 여부 확인
  const isKorean = /^[가-힣]+$/.test(text);

  if (isKorean) {
    return text.length > 2 ? `${text.slice(0, 2)}..` : text;
  }

  // 영어 여부 확인
  const isEnglish = /^[a-zA-Z]+$/.test(text);

  if (isEnglish) {
    return text.length > 4 ? `${text.slice(0, 4)}..` : text;
  }

  return text;
};
