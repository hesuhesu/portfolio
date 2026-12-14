/**
 * @file reveal 게이트 훅
 * @description active·replayKey 기준으로 등장 애니메이션 1회 트리거 — 로딩 중 깜빡임 방지
 */
import { useEffect, useState } from 'react';
import { useMotionExcluded } from '../components/MotionExclude';

/**
 * @param active false면 애니메이션 미실행(콘텐츠는 그대로 표시)
 * @param replayKey 필터·월 변경 등 — 바뀔 때만 등장 애니메이션 재생
 */
export const useRevealGate = (active: boolean, replayKey?: string | number) => {
  const motionExcluded = useMotionExcluded();
  const [revealed, setRevealed] = useState(motionExcluded);

  // replayKey 변경 시에만 리셋 — isLoading 토글만으로는 리셋하지 않음(깜빡임 방지)
  useEffect(() => {
    if (motionExcluded) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
  }, [replayKey, motionExcluded]);

  useEffect(() => {
    if (motionExcluded || !active) return;

    const frameId = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frameId);
  }, [active, replayKey, motionExcluded]);

  return motionExcluded || revealed;
};
