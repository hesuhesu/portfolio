/**
 * @file MotionOutlet — Outlet enter 제외 여부 판별
 */
import { isValidElement, type ReactElement } from 'react';

export type MotionExcludeMarkable = {
  motionKitExclude?: boolean;
};

/** useOutlet() 결과가 MotionExclude(또는 page HOC)인지 */
export const isMotionExcludedOutlet = (
  outlet: ReactElement | null,
): boolean => {
  if (!outlet || !isValidElement(outlet)) return false;

  const type = outlet.type as MotionExcludeMarkable;

  return type?.motionKitExclude === true;
};
