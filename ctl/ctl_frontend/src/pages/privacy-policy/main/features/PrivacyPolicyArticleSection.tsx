/**
 * @file 개인정보처리방침 조항 섹션
 * @description 조 번호·제목·MD 파싱 본문(소제목·목록·표)
 * @see ../hooks/parsePrivacyPolicyMarkdown.ts
 */
import type { PrivacyPolicySection } from '../hooks/parsePrivacyPolicyMarkdown';
import PrivacyPolicyInfoTable from './PrivacyPolicyInfoTable';
import { renderPrivacyPolicyInline } from './privacyPolicyInline';

interface PrivacyPolicyArticleSectionProps {
  section: PrivacyPolicySection;
}

/** 개인정보처리방침 단일 조항 블록 */
const PrivacyPolicyArticleSection = ({
  section,
}: PrivacyPolicyArticleSectionProps) => (
  <article id={section.id} className='privacy-policy-main__article'>
    <header className='privacy-policy-main__article-head'>
      <span className='privacy-policy-main__article-number'>
        {section.number}
      </span>
      <h4 className='privacy-policy-main__article-title'>{section.title}</h4>
    </header>

    <div className='privacy-policy-main__article-body'>
      {section.blocks.map((block, index) => {
        switch (block.kind) {
          case 'subTitle':
            return (
              <h5
                key={`${section.id}-sub-${index}`}
                className='privacy-policy-main__sub-title'
              >
                {renderPrivacyPolicyInline(block.text)}
              </h5>
            );

          case 'subSubTitle':
            return (
              <h6
                key={`${section.id}-subsub-${index}`}
                className='privacy-policy-main__sub-sub-title'
              >
                {renderPrivacyPolicyInline(block.text)}
              </h6>
            );

          case 'paragraph':
            return (
              <p
                key={`${section.id}-p-${index}`}
                className='privacy-policy-main__paragraph'
              >
                {renderPrivacyPolicyInline(block.text)}
              </p>
            );

          case 'list':
            return (
              <ul
                key={`${section.id}-list-${index}`}
                className='privacy-policy-main__list'
              >
                {block.items.map((item, itemIndex) => (
                  <li key={`${section.id}-li-${itemIndex}`}>
                    {renderPrivacyPolicyInline(item)}
                  </li>
                ))}
              </ul>
            );

          case 'table':
            return (
              <PrivacyPolicyInfoTable
                key={`${section.id}-table-${index}`}
                headers={block.headers}
                rows={block.rows}
              />
            );

          default:
            return null;
        }
      })}
    </div>
  </article>
);

export default PrivacyPolicyArticleSection;
