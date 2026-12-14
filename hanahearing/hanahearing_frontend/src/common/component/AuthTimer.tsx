import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { useModal } from '../hooks/useModal';

interface TimerProps {
  errors: any;
}

export interface TimerRef {
  startTimer: () => void;
}

const Timer = forwardRef<TimerRef, TimerProps>(({ errors }, ref) => {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);
  const { handleModal } = useModal();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useImperativeHandle(ref, () => ({
    startTimer: () => {
      setTimeLeft(180); // 3분 초기화
      setIsExpired(false);
      handleModal({
        isOpen: true,
        contents: '인증번호가 발송되었습니다.',
        title: '인증번호 발송',
        type: 'next',
      });
    },
  }));

  useEffect(() => {
    if (timeLeft === null) return;

    if (timeLeft <= 0) {
      setIsExpired(true);
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timerRef.current!);
          setIsExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const min = String(Math.floor(seconds / 60)).padStart(2, '0');
    const sec = String(seconds % 60).padStart(2, '0');
    return `${min}분 ${sec}초 남음`;
  };

  return (
    <small className="form-text text-danger f-14 f-regular">
      {errors.authNumber ? errors.authNumber.message : '\u00A0'}
      {timeLeft !== null && (
        <span className="text_timeleft ms-1">
          {isExpired
            ? '인증 시간이 만료되었습니다!'
            : `인증완료까지 ${formatTime(timeLeft)}`}
        </span>
      )}
    </small>
  );
});

export default Timer;
