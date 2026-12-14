/**
 * @file 서비스 이용약관 상단 요약 영역
 * @description 서비스 개요·요약 카드·빠른 이동·관련 정책 링크
 */
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { scrollToPageAnchor } from '../../../../common/utils/scrollToPageAnchor';
import {
  TERMS_EFFECTIVE_DATE,
  TERMS_INTRO_PARAGRAPHS,
  TERMS_NAV_ITEMS,
  TERMS_SUMMARY_CARDS,
  TERMS_VERSION_LABEL,
} from '../hooks/termsOfServiceContent';

const TermsHero = () => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <section className='terms-of-service-main__hero'>
      <div className='terms-of-service-main__hero-intro'>
        {TERMS_INTRO_PARAGRAPHS.map((paragraph, index) => (
          <p
            key={`terms-intro-${index}`}
            className='terms-of-service-main__hero-desc'
          >
            {paragraph}
          </p>
        ))}
        <p className='terms-of-service-main__hero-date'>
          시행일자 : {TERMS_EFFECTIVE_DATE} ({TERMS_VERSION_LABEL})
        </p>
      </div>

      <ul className='terms-of-service-main__summary-grid'>
        {TERMS_SUMMARY_CARDS.map((card) => (
          <li key={card.label} className='terms-of-service-main__summary-card'>
            <span className='terms-of-service-main__summary-label'>
              {card.label}
            </span>
            <strong className='terms-of-service-main__summary-value'>
              {card.value}
            </strong>
            <span className='terms-of-service-main__summary-desc'>
              {card.desc}
            </span>
          </li>
        ))}
      </ul>

      <nav className='terms-of-service-main__quick-nav' aria-label='약관 목차'>
        <span className='terms-of-service-main__quick-nav-label'>바로가기</span>
        <ul className='terms-of-service-main__quick-nav-list'>
          {TERMS_NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type='button'
                className='terms-of-service-main__quick-nav-btn'
                onClick={() => scrollToPageAnchor(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className='terms-of-service-main__related-links'>
        <span className='terms-of-service-main__related-label'>관련 정책</span>
        <button
          type='button'
          className='terms-of-service-main__related-btn'
          onClick={() => goToNavigation('privacy-policy', {}, false)}
        >
          개인정보 처리방침
        </button>
      </div>
    </section>
  );
};

export default TermsHero;
