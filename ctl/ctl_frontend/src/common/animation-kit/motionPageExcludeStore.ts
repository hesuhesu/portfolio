/**
 * @file MotionPage — MotionOutlet 중첩 라우트 등록
 * @description leaf 페이지가 Outlet enter 제외를 요청할 때 사용 (구독 없음, getSnapshot 만)
 */

let excludeCount = 0;

export const motionPageExcludeStore = {
  getSnapshot() {
    return excludeCount > 0;
  },
  register() {
    excludeCount += 1;
  },
  unregister() {
    excludeCount = Math.max(0, excludeCount - 1);
  },
};
