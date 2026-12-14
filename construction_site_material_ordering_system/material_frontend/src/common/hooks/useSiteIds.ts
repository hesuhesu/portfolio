import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';

export const useSiteIds = () => {
  const jwt = useAtomValue(jwtInfo);

  return jwt?.sites?.list?.map((site) => site.siteId) ?? [];
};
