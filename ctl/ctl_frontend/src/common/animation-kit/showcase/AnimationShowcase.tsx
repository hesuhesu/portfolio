/**
 * @file animation-kit 효과·enter 쇼케이스 페이지
 * @route /publish/animation-showcase
 */
import { useMemo, useState } from 'react';
import FadeIn from '../components/FadeIn';
import MotionExclude from '../components/MotionExclude';
import MotionPage from '../components/MotionPage';
import Reveal from '../components/Reveal';
import Stagger from '../components/Stagger';
import { MOTION_EFFECT_CATEGORIES, MOTION_EFFECT_DEMOS } from '../effects';
import './animation-showcase.scss';

const DefaultSample = () => (
  <div className='animation-showcase__sample'>
    <span className='animation-showcase__sample-icon'>✦</span>
    <strong>샘플 카드</strong>
    <span>효과 미리보기</span>
  </div>
);

/** Enter 키트 — 컴포넌트별 독립 데모 (중첩 enter 방지) */
const EnterKitDemo = () => (
  <div className='animation-showcase__enter-kit-grid'>
    <article className='animation-showcase__enter-panel'>
      <h4>MotionPage</h4>
      <p className='animation-showcase__enter-desc'>제목 고정 + 본문만 enter</p>
      <MotionPage>
        <MotionExclude>
          <p className='animation-showcase__enter-fixed'>고정 제목</p>
        </MotionExclude>
        <div className='animation-showcase__enter-card'>본문 enter</div>
      </MotionPage>
    </article>

    <article className='animation-showcase__enter-panel'>
      <h4>FadeIn</h4>
      <p className='animation-showcase__enter-desc'>fade + slide up</p>
      <FadeIn>
        <div className='animation-showcase__enter-card'>FadeIn</div>
      </FadeIn>
    </article>

    <article className='animation-showcase__enter-panel'>
      <h4>Reveal</h4>
      <p className='animation-showcase__enter-desc'>CSS enter 1회</p>
      <Reveal lift>
        <div className='animation-showcase__enter-card'>Reveal</div>
      </Reveal>
    </article>

    <article className='animation-showcase__enter-panel'>
      <h4>Stagger</h4>
      <p className='animation-showcase__enter-desc'>순차 등장</p>
      <Stagger lift replayKey='showcase-enter'>
        <Stagger.Item index={0}>
          <div className='animation-showcase__enter-card'>0</div>
        </Stagger.Item>
        <Stagger.Item index={1}>
          <div className='animation-showcase__enter-card'>1</div>
        </Stagger.Item>
        <Stagger.Item index={2}>
          <div className='animation-showcase__enter-card'>2</div>
        </Stagger.Item>
      </Stagger>
    </article>
  </div>
);

const AnimationShowcase = () => {
  const [category, setCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    if (category === 'all') return MOTION_EFFECT_DEMOS;
    return MOTION_EFFECT_DEMOS.filter((d) => d.category === category);
  }, [category]);

  return (
    <div className='animation-showcase'>
      <header className='animation-showcase__header'>
        <p className='animation-showcase__eyebrow'>animation-kit</p>
        <h1>모션 효과 쇼케이스</h1>
        <p className='animation-showcase__lead'>
          총 {MOTION_EFFECT_DEMOS.length}종 데코레이션 + enter 키트. effect는
          자식을 감싸기만 하면 적용됩니다.
        </p>

        <div className='animation-showcase__filters' role='tablist'>
          <button
            type='button'
            className={category === 'all' ? 'is-active' : ''}
            onClick={() => setCategory('all')}
          >
            전체
          </button>
          {MOTION_EFFECT_CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              type='button'
              className={category === id ? 'is-active' : ''}
              onClick={() => setCategory(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <section className='animation-showcase__enter-kit'>
        <h2 className='animation-showcase__section-title'>Enter 키트</h2>
        <p className='animation-showcase__section-lead'>
          MotionPage · MotionExclude · FadeIn · Reveal · Stagger
        </p>
        <EnterKitDemo />
        <pre className='animation-showcase__code'>
          <code>{`<MotionPage>
  <MotionExclude><h3>고정</h3></MotionExclude>
  <List />
</MotionPage>`}</code>
        </pre>
      </section>

      <section key={category} className='animation-showcase__grid'>
        {filtered.map(
          ({
            id,
            title,
            description,
            Component,
            usage,
            sample,
            category: cat,
          }) => (
            <article key={id} className='animation-showcase__card'>
              <div className='animation-showcase__card-head'>
                <span className='animation-showcase__tag'>{cat}</span>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>

              <div className='animation-showcase__demo'>
                <Component>{sample ?? <DefaultSample />}</Component>
              </div>

              <pre className='animation-showcase__code'>
                <code>{usage}</code>
              </pre>
            </article>
          ),
        )}
      </section>

      <footer className='animation-showcase__footer'>
        <p>
          이식: <code>src/common/animation-kit/</code> 폴더 복사
        </p>
        <p className='animation-showcase__note'>
          prefers-reduced-motion 환경에서는 모든 효과가 자동 비활성화됩니다.
          등장(1회) 효과는 카테고리 탭 전환 시 다시 재생됩니다.
        </p>
      </footer>
    </div>
  );
};

export default AnimationShowcase;
