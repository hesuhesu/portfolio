/** 체험 대시보드 카드용 — HTTP 없이 localStorage만 쓰며, 이 스토어 구독으로만 리렌더 */
let version = 0;
const listeners = new Set<() => void>();

export const subscribeExpDashboard = (onStoreChange: () => void) => {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
};

export const bumpExpDashboard = () => {
  version += 1;
  listeners.forEach((l) => l());
};

export const getExpDashboardVersion = () => version;
