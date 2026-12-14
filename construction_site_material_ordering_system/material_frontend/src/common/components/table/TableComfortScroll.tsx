/**
 * @file 대용량 테이블 — 세로 스크롤 보조 버튼
 * @description 목록이 한 화면에 다 보이면 우측 스크롤 버튼을 숨김
 */
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type TableComfortScrollProps = {
  className?: string;
  children: ReactNode;
  /** 한 번에 스크롤할 픽셀 (▲·▼ 버튼) */
  stepPx?: number;
};

const SCROLL_EDGE = 4;

/** table_wrap 내부 스크롤 — 위/아래/끝 보조 버튼 */
const TableComfortScroll = forwardRef<HTMLDivElement, TableComfortScrollProps>(
  ({ className = '', children, stepPx = 360 }, ref) => {
    const innerRef = useRef<HTMLDivElement | null>(null);
    const [atTop, setAtTop] = useState(true);
    const [atBottom, setAtBottom] = useState(true);
    /** 내용이 viewport보다 커서 세로 스크롤이 필요한지 */
    const [canScroll, setCanScroll] = useState(false);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const updateScrollState = useCallback(() => {
      const el = innerRef.current;
      if (!el) return;
      const { scrollTop, scrollHeight, clientHeight } = el;
      const needsScroll = scrollHeight > clientHeight + SCROLL_EDGE;
      setCanScroll(needsScroll);
      // 스크롤 불필요 시 atTop·atBottom 모두 true
      setAtTop(!needsScroll || scrollTop <= SCROLL_EDGE);
      setAtBottom(
        !needsScroll ||
          scrollTop + clientHeight >= scrollHeight - SCROLL_EDGE,
      );
    }, []);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;

      updateScrollState();
      el.addEventListener('scroll', updateScrollState, { passive: true });

      // wrap 크기 변화 + 내부 테이블 높이 변화 모두 감지
      const ro = new ResizeObserver(() => updateScrollState());
      ro.observe(el);
      const content = el.firstElementChild;
      if (content) ro.observe(content);

      return () => {
        el.removeEventListener('scroll', updateScrollState);
        ro.disconnect();
      };
    }, [updateScrollState, children]);

    const scrollBy = (delta: number) => {
      innerRef.current?.scrollBy({ top: delta, behavior: 'smooth' });
    };

    const scrollToTop = () => {
      innerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToBottom = () => {
      const el = innerRef.current;
      if (!el) return;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    };

    return (
      <div className='table-comfort-scroll-host'>
        <div
          ref={setRefs}
          className={`table_wrap ${className}`.trim()}
        >
          {children}
        </div>
        {canScroll && (
          <div className='table-comfort-scroll-rail' aria-hidden={false}>
            <button
              type='button'
              className='table-comfort-scroll-btn'
              onClick={scrollToTop}
              disabled={atTop}
              aria-label='목록 맨 위로'
              title='목록 맨 위로'
            >
              ↑
            </button>
            <button
              type='button'
              className='table-comfort-scroll-btn'
              onClick={() => scrollBy(-stepPx)}
              disabled={atTop}
              aria-label='위로 스크롤'
              title='위로 스크롤'
            >
              ▲
            </button>
            <button
              type='button'
              className='table-comfort-scroll-btn'
              onClick={() => scrollBy(stepPx)}
              disabled={atBottom}
              aria-label='아래로 스크롤'
              title='아래로 스크롤'
            >
              ▼
            </button>
            <button
              type='button'
              className='table-comfort-scroll-btn'
              onClick={scrollToBottom}
              disabled={atBottom}
              aria-label='목록 끝으로'
              title='목록 끝으로'
            >
              ⤓
            </button>
          </div>
        )}
      </div>
    );
  },
);

TableComfortScroll.displayName = 'TableComfortScroll';

export default TableComfortScroll;
