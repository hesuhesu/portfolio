import React, { useCallback, useState } from 'react';
import { NoticeChecker } from '../notice/NoticeChecker';
import { SurveyPromptChecker } from './SurveyPromptChecker';

/** 공지 처리 완료 후에만 설문 안내 체커를 마운트해 모달이 겹치지 않게 함 */
export const PostLoginModalGate: React.FC = () => {
  const [noticeFlowDone, setNoticeFlowDone] = useState(false);
  const onNoticeGateComplete = useCallback(() => {
    setNoticeFlowDone(true);
  }, []);

  return (
    <>
      <NoticeChecker onGateComplete={onNoticeGateComplete} />
      {noticeFlowDone ? <SurveyPromptChecker /> : null}
    </>
  );
};
