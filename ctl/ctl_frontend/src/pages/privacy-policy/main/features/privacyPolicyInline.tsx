/**
 * @file 개인정보처리방침 인라인 MD 렌더
 * @description **굵게** 등 MD 인라인 마크다운을 React 노드로 변환
 */

/** **굵게** 인라인 마크다운 */
export const renderPrivacyPolicyInline = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <b key={`b-${index}`}>{part.slice(2, -2)}</b>;
    }
    return <span key={`t-${index}`}>{part}</span>;
  });
};
