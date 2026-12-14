const SPINNER_MESSAGE = '잠시만 기다려 주세요';

interface SpinnerProps {
  fullscreen?: boolean;
  /** false면 스피너만 표시 (라우트 fallback 등) */
  showMessage?: boolean;
}

const Spinner = ({ fullscreen = false, showMessage = true }: SpinnerProps) => {
  return (
    <div className={fullscreen ? 'spinner-overlay' : 'spinner-inline'}>
      <div className='spinner-content' role='status' aria-live='polite'>
        <div className='spinner-circle' aria-hidden='true' />
        {showMessage && (
          <p className='spinner-message'>
            {SPINNER_MESSAGE.split('').map((char, index) => (
              <span key={`${char}-${index}`} className='spinner-message__char'>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
};

export default Spinner;
