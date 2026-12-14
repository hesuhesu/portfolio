import { useState } from 'react';
import TypingText from './TypingText';

interface TypingParagraphProps {
  lines: string[];
  speed?: number;
  onComplete?: () => void;
}

const TypingParagraph = ({
  lines,
  speed,
  onComplete,
}: TypingParagraphProps) => {
  const [currentLine, setCurrentLine] = useState<number>(0);

  const handleLineComplete = () => {
    setCurrentLine((prev) => {
      const next = prev + 1;

      if (next === lines.length) {
        onComplete?.();
      }

      return next;
    });
  };

  return (
    <>
      {lines.map((line, index) => (
        <span key={index}>
          {index < currentLine && (
            <>
              {line}
              <br />
            </>
          )}

          {index === currentLine && (
            <>
              <TypingText
                text={line}
                speed={speed}
                onComplete={handleLineComplete}
              />
              <br />
            </>
          )}
        </span>
      ))}
    </>
  );
};

export default TypingParagraph;
