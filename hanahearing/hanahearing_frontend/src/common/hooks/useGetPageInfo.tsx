// utils/getPageInfo.ts
import { PageInfo, pageInfoList } from '../utils/pageInfoList';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../state';
import { adjustRevenueLabelForStaff } from '../utils/revenueLabel';

export const useGetPageInfo = (pathname: string): PageInfo => {
  const jwt = useAtomValue(jwtInfo);
  const role = jwt?.role;

  const pageInfo = pageInfoList.find(
    (item) =>
      (pathname === item.path || pathname.startsWith(item.path + '/')) &&
      role &&
      (!item.role || item.role.includes(role)),
  ) || {
    path: pathname,
    b_title: '',
    b_text1: '',
    b_text2: '',
    b_text3: '',
  };

  return {
    ...pageInfo,
    b_title:
      adjustRevenueLabelForStaff({
        text: pageInfo.b_title,
        role,
        pathname,
      }) ?? '',
    b_text1:
      adjustRevenueLabelForStaff({
        text: pageInfo.b_text1,
        role,
        pathname,
      }) ?? '',
    b_text2:
      adjustRevenueLabelForStaff({
        text: pageInfo.b_text2,
        role,
        pathname,
      }) ?? '',
    b_text3:
      adjustRevenueLabelForStaff({
        text: pageInfo.b_text3,
        role,
        pathname,
      }) ?? '',
  };
};
