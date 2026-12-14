import { useEffect, useState } from 'react';

const ScrollButton = () => {
  const [isCanvasActive, setIsCanvasActive] = useState<boolean | null>(null);

  const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  useEffect(() => {
    const checkCanvasActive = () => {
      // "show" 클래스를 가진 offcanvas가 존재하면 true
      const activeCanvas = document.querySelector(
        '.my_canvas_call.canvas1.offcanvas.offcanvas-bottom.show',
      );

      setIsCanvasActive(!!activeCanvas);
    };

    // 초기 체크
    checkCanvasActive();

    // DOM 변경 감지 (offcanvas 표시/숨김 감시)
    const observer = new MutationObserver(() => {
      checkCanvasActive();
    });

    observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  const getScrollContainer = (): HTMLElement => {
    return (
      document.querySelector<HTMLElement>(
        mobile ? '.mobile_content_wrapper' : '.content_wrapper',
      ) || document.documentElement
    );
  };

  const scrollToTop = () => {
    const container = getScrollContainer();
    container.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    const container = getScrollContainer();
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: '#1c2e5e',
    color: '#FFF',
    border: 'none',
    borderRadius: '50%',
    width: mobile ? '40px' : '50px',
    height: mobile ? '40px' : '50px',
    cursor: 'pointer',
    boxShadow: '0 6px 12px rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
  };

  const hoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.1)';
    target.style.boxShadow = '0 8px 16px rgba(0,0,0,0.3)';
  };

  const removeHoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1)';
    target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.2)';
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: isCanvasActive && !mobile ? '120px' : !mobile ? '20px' : '10px', // ✅ canvas 활성화 시 왼쪽으로 이동
        display: 'flex',
        flexDirection: 'column',
        gap: mobile ? '5px' : '10px',
        zIndex: 1050,
        transition: 'right 0.3s ease',
      }}
    >
      {/* 위 버튼 */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        style={buttonStyle}
        onMouseOver={hoverEffect}
        onMouseOut={removeHoverEffect}
        type="button"
      >
        <span
          style={{
            display: 'block',
            width: '12px',
            height: '12px',
            borderLeft: '3px solid white',
            borderBottom: '3px solid white',
            transform: 'rotate(135deg)',
          }}
        />
      </button>

      {/* 아래 버튼 */}
      <button
        onClick={scrollToBottom}
        aria-label="Scroll to bottom"
        style={buttonStyle}
        onMouseOver={hoverEffect}
        onMouseOut={removeHoverEffect}
        type="button"
      >
        <span
          style={{
            display: 'block',
            width: '12px',
            height: '12px',
            borderLeft: '3px solid white',
            borderBottom: '3px solid white',
            transform: 'rotate(-45deg)',
          }}
        />
      </button>
    </div>
  );
};

export default ScrollButton;
