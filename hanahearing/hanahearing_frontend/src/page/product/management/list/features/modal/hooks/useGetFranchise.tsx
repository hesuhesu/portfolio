import { useQuery } from '@tanstack/react-query';
import { useMemo, createElement } from 'react';
import { useAtomValue } from 'jotai';
import { getFranchiseApi } from '../../../../../../../api/franchise/main';
import { jwtInfo } from '../../../../../../../common/state';
import { useGetFranchiseUserIdFranchise } from '../../../../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { buildInventoryFranchiseList } from './buildInventoryFranchiseList';

/**
 * 재고 센터 선택용 가맹 목록.
 * 본부=전체, 직영(H/HH)=직영만, 가맹=소속만.
 */
export const useGetFranchise = () => {
  const jwt = useAtomValue(jwtInfo);

  const { data: rawFranchiseList } = useQuery({
    queryKey: ['getFranchise'],
    queryFn: getFranchiseApi,
    select: (data) => data?.data?.result ?? [],
  });

  const { data: myFranchiseList, isFetched: myFranchisesReady } =
    useGetFranchiseUserIdFranchise(Number(jwt?.userId));

  const franchiseList = useMemo(
    () =>
      buildInventoryFranchiseList({
        role: jwt?.role,
        allFranchises: rawFranchiseList,
        myFranchises: myFranchiseList,
        myFranchisesReady: jwt?.role === '1' || myFranchisesReady,
      }),
    [jwt?.role, rawFranchiseList, myFranchiseList, myFranchisesReady],
  );

  const franchiseOptionList = useMemo(
    () =>
      franchiseList.map((item) =>
        createElement(
          'option',
          { key: item.franchiseId, value: item.franchiseId },
          item.centerName,
        ),
      ),
    [franchiseList],
  );

  return { franchiseList, franchiseOptionList };
};
