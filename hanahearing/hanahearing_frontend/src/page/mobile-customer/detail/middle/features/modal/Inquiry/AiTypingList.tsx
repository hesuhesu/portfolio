import React, { useEffect, useState } from 'react';

interface Props {
  items: { brandModel: string; aiExplanation: string }[];
}

const AiTypingList = ({ items }: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [displayedContent, setDisplayedContent] = useState('');
  const [typingTitle, setTypingTitle] = useState(true);
  const [currentChar, setCurrentChar] = useState(0);

  // ✅ 이모지별 정보
  const emojiInfo = [
    `👤 작성자: ${items?.customerAge} / ${items?.customerGender} / ${items?.examDate}`,
    `🌟 주 내용: ${items?.mainComplaint}`,
    `📈 청력 소견: ${items?.hearingFindings}`,
    `🔎 과거 착용 경험 여부: ${items?.previousExperience}`,
    `🏠 직업 또는 생활환경: ${items?.occupationEnvironment}`,
    `💬 기타 특이사항: ${items?.specialNotes}`,
  ];

  // 🔹 items가 바뀌면 상태 초기화
  useEffect(() => {
    setCurrentIndex(0);
    setDisplayedTitle('');
    setDisplayedContent('');
    setTypingTitle(true);
    setCurrentChar(0);
  }, [items]);

  useEffect(() => {
    if (currentIndex >= items?.detailList?.length) return;

    const currentItem = items?.detailList?.[currentIndex];
    const text = typingTitle
      ? currentItem.brandModel
      : currentItem.aiExplanation;

    const interval = setInterval(() => {
      if (currentChar < text.length) {
        if (typingTitle) setDisplayedTitle(text.slice(0, currentChar + 1));
        else setDisplayedContent(text.slice(0, currentChar + 1));
        setCurrentChar((prev) => prev + 1);
      } else {
        clearInterval(interval);
        if (typingTitle) {
          setTypingTitle(false);
          setCurrentChar(0);
        } else {
          setCurrentIndex((prev) => prev + 1);
          setDisplayedTitle('');
          setDisplayedContent('');
          setTypingTitle(true);
          setCurrentChar(0);
        }
      }
    }, 15);

    return () => clearInterval(interval);
  }, [currentChar, typingTitle, currentIndex, items]);

  return (
    <>
      {/* ✅ 하나의 회색 배경 영역으로 합치고 줄바꿈 */}
      <div
        className="emoji_info_wrap"
        style={{
          backgroundColor: '#f0f0f0',
          padding: '12px',
          borderRadius: '6px',
          marginBottom: '16px',
          lineHeight: '1.6',
          fontSize: '14px',
        }}
      >
        {emojiInfo.map((text, idx) => (
          <span className="emoji_info_text" key={idx}>
            {text}
            <br />
          </span>
        ))}
      </div>

      {items?.detailList
        ?.slice(0, currentIndex + 1)
        .map((item: any, idx: number) => (
          <div key={idx} className="ai_content_wrap completed">
            <div className="ai_heading_title">
              <span
                className={`ai_heading_text ${idx === currentIndex ? 'visible' : 'visible'}`}
              >
                {idx === currentIndex ? displayedTitle : item.brandModel}
              </span>
            </div>
            <div className="my_ai_textarea my_ai_textfield">
              {(idx === currentIndex ? displayedContent : item.aiExplanation)
                .split('\n')
                .map((line: any, i: number) => (
                  <React.Fragment key={i}>
                    {line}
                    {i <
                      (idx === currentIndex
                        ? displayedContent
                        : item.aiExplanation
                      ).split('\n').length -
                        1 && <br />}
                  </React.Fragment>
                ))}
            </div>
          </div>
        ))}
    </>
  );
};

export default AiTypingList;
