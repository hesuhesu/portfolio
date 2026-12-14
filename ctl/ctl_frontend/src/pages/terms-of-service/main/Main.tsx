/**
 * @file 서비스 이용약관 본문
 * @description 요약 카드·목차·표·조항 섹션으로 구성된 약관 페이지 (v1.1)
 * @see hooks/termsOfServiceContent.ts — 정적 콘텐츠
 */
import TermsArticleSection from './features/TermsArticleSection';
import TermsHero from './features/TermsHero';
import TermsInfoTable from './features/TermsInfoTable';
import {
  REVISION_HISTORY_COLUMNS,
  REVISION_HISTORY_ROWS,
  TERMS_SECTIONS,
  TERMS_SUPPLEMENT_TEXT,
} from './hooks/termsOfServiceContent';
import './styles/terms-of-service-main.scss';

const Main = () => {
  return (
    <div className='terms-of-service-main'>
      <h3 className='title mb-26px'>서비스 이용약관</h3>

      <TermsHero />

      <section className='contents_sec'>
        <div className='contents_sec_main flex_col g-20px'>
          {TERMS_SECTIONS.map((section) => (
            <TermsArticleSection
              key={section.id}
              id={section.id}
              number={section.number}
              title={section.title}
              paragraphs={section.paragraphs}
            >
              {section.table ? (
                <TermsInfoTable
                  caption={section.table.caption}
                  columns={section.table.columns}
                  rows={section.table.rows}
                />
              ) : null}
            </TermsArticleSection>
          ))}

          <TermsInfoTable
            caption='[부록] 약관 개정 이력'
            columns={REVISION_HISTORY_COLUMNS}
            rows={REVISION_HISTORY_ROWS}
          />

          <div
            id='terms-supplement'
            className='terms-of-service-main__supplement'
          >
            <p className='terms-of-service-main__supplement-title'>부칙</p>
            <p className='terms-of-service-main__supplement-text'>
              {TERMS_SUPPLEMENT_TEXT[0]}
              <br />
              {TERMS_SUPPLEMENT_TEXT[1]}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Main;
