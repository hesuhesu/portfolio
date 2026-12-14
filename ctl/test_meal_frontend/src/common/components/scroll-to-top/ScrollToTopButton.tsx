import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import './scroll-to-top-button.scss';

const DETAIL_PATH_SNIPPETS = [
  'analysis-report/detail',
  'project-management/detail',
] as const;

const SCROLL_CONTAINER_SELECTOR = '.private_wrap main';

const isDetailPath = (pathname: string) =>
  DETAIL_PATH_SNIPPETS.some((snippet) => pathname.includes(snippet));

const ScrollToTopButton = () => {
  const { pathname } = useLocation();
  const isDetailRoute = isDetailPath(pathname);

  const getScrollContainer = useCallback(
    () => document.querySelector<HTMLElement>(SCROLL_CONTAINER_SELECTOR),
    [],
  );

  const scrollToTop = useCallback(() => {
    const container = getScrollContainer();
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [getScrollContainer]);

  const scrollToBottom = useCallback(() => {
    const container = getScrollContainer();
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
      return;
    }
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  }, [getScrollContainer]);

  if (!isDetailRoute) {
    return null;
  }

  return (
    <div className='detail-scroll-fab'>
      <button
        type='button'
        className='detail-scroll-fab__btn'
        aria-label='맨 위로 이동'
        title='맨 위로'
        onClick={scrollToTop}
      >
        <span className='detail-scroll-fab__btn__icon' aria-hidden />
      </button>
      <button
        type='button'
        className='detail-scroll-fab__btn'
        aria-label='맨 아래로 이동'
        title='맨 아래로'
        onClick={scrollToBottom}
      >
        <span
          className='detail-scroll-fab__btn__icon detail-scroll-fab__btn__icon--down'
          aria-hidden
        />
      </button>
    </div>
  );
};

export default ScrollToTopButton;
