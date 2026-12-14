/**
 * @file MotionPage — effect 컴포넌트 판별
 */
import { isValidElement, type ReactNode } from 'react';

export type MotionEffectMarkable = {
  motionKitEffect?: boolean;
};

/** BounceIn 등 motion-effect — MotionEnter 와 분리해 자체 CSS 애니메이션 유지 */
export const isMotionEffectElement = (child: ReactNode): boolean => {
  if (!isValidElement(child)) return false;

  const type = child.type as MotionEffectMarkable;
  return type?.motionKitEffect === true;
};
