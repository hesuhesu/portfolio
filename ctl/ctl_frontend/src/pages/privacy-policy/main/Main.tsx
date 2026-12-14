/**
 * @file 개인정보처리방침 본문
 * @description privacy-policy.md 원본을 파싱해 표시 — 본문 수정은 md 파일 기준
 * @see ../privacy-policy.md
 */
import privacyPolicyMarkdown from '../privacy-policy.md?raw';
import PrivacyPolicyHero from './features/PrivacyPolicyHero';
import PrivacyPolicyMarkdownView from './features/PrivacyPolicyMarkdownView';
import { buildPrivacyPolicyDocument } from './hooks/parsePrivacyPolicyMarkdown';
import './styles/privacy-policy-main.scss';

const privacyPolicyDocument = buildPrivacyPolicyDocument(privacyPolicyMarkdown);

const Main = () => {
  return (
    <div className='privacy-policy-main'>
      <h3 className='title mb-26px'>개인정보 처리방침</h3>

      <PrivacyPolicyHero policyDocument={privacyPolicyDocument} />

      <section className='contents_sec'>
        <div className='contents_sec_main flex_col g-20px'>
          <PrivacyPolicyMarkdownView
            markdown={privacyPolicyMarkdown}
            document={privacyPolicyDocument}
          />
        </div>
      </section>
    </div>
  );
};

export default Main;
