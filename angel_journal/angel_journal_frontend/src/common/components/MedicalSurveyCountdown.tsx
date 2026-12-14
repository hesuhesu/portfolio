import { useEffect, useState } from 'react';

interface Props {
  onFinish: () => void;
  seconds?: number;
}

const MedicalSurveyCountdown = ({ onFinish, seconds = 10 }: Props) => {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div style={{ whiteSpace: 'pre-line' }}>
      문진표를 작성한 순서대로 처치가 이루어지니.
      {'\n'}'내 이름' 이 불릴 때까지 조용히 기다려 주세요.
      {'\n\n'}
      {time}초 후 자동 이동합니다.
    </div>
  );
};

export default MedicalSurveyCountdown;
