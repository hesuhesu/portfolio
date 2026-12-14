/**
 * @file 개인정보처리방침 상단 요약 영역
 * @description MD 소개·시행일자·목차·관련 정책 링크 (본문 외 추가 UI 없음)
 * @see ../hooks/parsePrivacyPolicyMarkdown.ts
 */
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { scrollToPageAnchor } from '../../../../common/utils/scrollToPageAnchor';
import {
  buildPrivacyNavItems,
  type PrivacyPolicyDocument,
} from '../hooks/parsePrivacyPolicyMarkdown';
import { renderPrivacyPolicyInline } from './privacyPolicyInline';

interface PrivacyPolicyHeroProps {
  policyDocument: PrivacyPolicyDocument;
}

/** 개인정보처리방침 상단 히어로 */
const PrivacyPolicyHero = ({ policyDocument }: PrivacyPolicyHeroProps) => {
  const { goToNavigation } = useGoToNavigation();
  const navItems = buildPrivacyNavItems(policyDocument.sections);

  return (
    <section className='privacy-policy-main__hero'>
      <div className='privacy-policy-main__hero-intro'>
        {policyDocument.effectiveDate ? (
          <p className='privacy-policy-main__hero-date privacy-policy-main__hero-date--top'>
            <b>시행일자:</b> {policyDocument.effectiveDate}
          </p>
        ) : null}

        {policyDocument.introParagraphs.map((paragraph, index) => (
          <p
            key={`privacy-intro-${index}`}
            className='privacy-policy-main__hero-desc'
          >
            {renderPrivacyPolicyInline(paragraph)}
          </p>
        ))}
      </div>

      <nav
        className='privacy-policy-main__quick-nav'
        aria-label='개인정보처리방침 목차'
      >
        <span className='privacy-policy-main__quick-nav-label'>바로가기</span>
        <ul className='privacy-policy-main__quick-nav-list'>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type='button'
                className='privacy-policy-main__quick-nav-btn'
                onClick={() => scrollToPageAnchor(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className='privacy-policy-main__related-links'>
        <span className='privacy-policy-main__related-label'>관련 정책</span>
        <button
          type='button'
          className='privacy-policy-main__related-btn'
          onClick={() => goToNavigation('terms-of-service', {}, false)}
        >
          서비스 이용약관
        </button>
      </div>
    </section>
  );
};

export default PrivacyPolicyHero;
