export const parsingCategoryList = (input: string) => {
  if (!input) return '';

  let result = input;

  // 1️⃣ {} 안의 내용을 순서대로 치환
  result = result.replace(/\{[^}]*\}/g, (match) => {
    const inner = match.slice(1, -1); // {} 제거
    return inner.split(',')[0].trim(); // 첫 번째 요소만
  });
  // {}, [], () 추가
  // result = result.replace(/(\([^)]*\)|\{[^}]*\}|\[[^\]]*\])/g, (match) => {
  //   const inner = match.slice(1, -1); // 괄호 제거
  //   return inner.split(',')[0].trim(); // 첫 번째 요소만
  // });

  // 2️⃣ 전체를 콤마 기준으로 정리
  return result
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
    .join(',');
};
