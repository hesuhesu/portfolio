const ScrollButton = () => {
  const getScrollContainer = (): HTMLElement => {
    return (
      document.querySelector<HTMLElement>('.content_wrapper') ||
      document.documentElement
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
    // backgroundColor: '#1d9da6',
    color: '#FFF',
    border: 'none',
    width: '100%',
    height: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
  };

  const hoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.1)';
  };

  const removeHoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1)';
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '145px',
        right: '15px',
        display: 'flex',
        flexDirection: 'column',
        // gap: '10px',
        justifyContent: 'space-between',
        width: '36px',
        height: '71px',
        borderRadius: '16px',
        backgroundColor: '#F4F4F4',
        border: '1px solid #eee',
        boxShadow: '0px 0px 4px 0px #0000003D',
        overflow: 'hidden',
        zIndex: 9998,
      }}
    >
      {/* 위 버튼 */}
      <button
        onClick={scrollToTop}
        aria-label='Scroll to top'
        // style={buttonStyle}
        onMouseOver={hoverEffect}
        onMouseOut={removeHoverEffect}
        type='button'
        style={{
          ...buttonStyle,
          borderBottom: '1px solid #eee',
        }}
      >
        <span
          // style={{
          //   display: 'block',
          //   width: '12px',
          //   height: '12px',
          //   borderLeft: '3px solid white',
          //   borderBottom: '3px solid white',
          //   transform: 'rotate(135deg)',
          // }}
          className='scroll-btn up'
        />
      </button>

      {/* 아래 버튼 */}
      <button
        onClick={scrollToBottom}
        aria-label='Scroll to bottom'
        style={buttonStyle}
        onMouseOver={hoverEffect}
        onMouseOut={removeHoverEffect}
        type='button'
      >
        <span
          // style={{
          //   display: 'block',
          //   width: '12px',
          //   height: '12px',
          //   borderLeft: '3px solid white',
          //   borderBottom: '3px solid white',
          //   transform: 'rotate(-45deg)', // 아래 방향
          // }}
          className='scroll-btn down'
        />
      </button>
    </div>
  );
};

export default ScrollButton;
