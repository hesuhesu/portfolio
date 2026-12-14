import { useEffect, useRef, useState } from 'react';

const CODE_LENGTH = 6;

const VerificationCodeInput = ({
  onComplete,
  onChange,
  disabled = false,
}: {
  onComplete?: (code: string) => void;
  onChange?: (code: string) => void;
  disabled?: boolean;
}) => {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 숫자만 남기고 길이 제한
    const next = e.target.value.replace(/[^0-9]/g, '').slice(0, CODE_LENGTH);
    setValue(next);
    onChange?.(next);
    if (next.length === CODE_LENGTH) onComplete?.(next);
  };

  const digits = value.split('');
  // 지금 입력할 칸 (마지막까지 차면 마지막 칸을 활성으로)
  const activeIndex = Math.min(value.length, CODE_LENGTH - 1);

  useEffect(() => {
    const onScroll = () => {
      if (document.activeElement === inputRef.current) {
        inputRef.current?.blur();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="code_input" onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        className="code_input__field"
        value={value}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={CODE_LENGTH}
        autoComplete="one-time-code"
        disabled={disabled}
      />
      <div className="code_input__cells" aria-hidden="true">
        {Array.from({ length: CODE_LENGTH }).map((_, i) => {
          const active = focused && i === activeIndex;
          return (
            <div
              key={i}
              className={`code_cell${active ? ' active' : ''}${
                digits[i] ? ' filled' : ''
              }`}
            >
              {digits[i] ?? ''}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VerificationCodeInput;
