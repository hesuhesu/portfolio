/**
 * @file 개인정보처리방침 조항 목록
 * @description MD 파싱 결과를 이용약관과 동일한 조항 카드로 렌더
 * @see ../hooks/parsePrivacyPolicyMarkdown.ts
 */
import {
  buildPrivacyPolicyDocument,
  type PrivacyPolicyDocument,
} from '../hooks/parsePrivacyPolicyMarkdown';
import PrivacyPolicyArticleSection from './PrivacyPolicyArticleSection';

interface PrivacyPolicyMarkdownViewProps {
  markdown: string;
  document?: PrivacyPolicyDocument;
}

/** MD 본문 — 조항 섹션 목록 */
const PrivacyPolicyMarkdownView = ({
  markdown,
  document: documentProp,
}: PrivacyPolicyMarkdownViewProps) => {
  const document = documentProp ?? buildPrivacyPolicyDocument(markdown);

  return (
    <>
      {document.sections.map((section) => (
        <PrivacyPolicyArticleSection key={section.id} section={section} />
      ))}
    </>
  );
};

export default PrivacyPolicyMarkdownView;
