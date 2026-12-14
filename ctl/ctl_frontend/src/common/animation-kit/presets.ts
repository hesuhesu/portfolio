/**
 * @file animation-kit 프리셋
 * @description 다른 프로젝트 이식 시 이 파일만 조정하면 전체 톤이 맞춰짐
 */

/** 등장(enter) 전용 — exit·깜빡임 없음 */
export const MOTION_ENTER = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
  /** initial opacity — 0에 가까울수록 깜빡임 큼 */
  fromOpacity: 0.97,
  fromY: 6,
} as const;

export const MOTION_STAGGER = {
  stepMs: 16,
  maxItems: 60,
} as const;
