/**
 * @file 서비스 이용약관 조항 섹션
 * @description 조 번호·제목·본문·하위 표 슬롯
 */
import type { ReactNode } from 'react';

interface TermsArticleSectionProps {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  children?: ReactNode;
}

/** 약관 단일 조항 블록 */
const TermsArticleSection = ({
  id,
  number,
  title,
  paragraphs,
  children,
}: TermsArticleSectionProps) => (
  <article id={id} className='terms-of-service-main__article'>
    <header className='terms-of-service-main__article-head'>
      <span className='terms-of-service-main__article-number'>{number}</span>
      <h4 className='terms-of-service-main__article-title'>{title}</h4>
    </header>
    <div className='terms-of-service-main__article-body'>
      {paragraphs?.map((paragraph, index) => (
        <p key={`${id}-p-${index}`} className='terms-of-service-main__paragraph'>
          {paragraph}
        </p>
      ))}
      {children}
    </div>
  </article>
);

export default TermsArticleSection;
