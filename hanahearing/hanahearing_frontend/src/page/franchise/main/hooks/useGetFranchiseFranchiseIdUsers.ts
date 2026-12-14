import { useQuery } from '@tanstack/react-query';
import { getFranchiseFranchiseIdUsersApi } from '../../../../api/franchise/main';

interface UseGetFranchiseSearchUserProps {
  limit: number;
  pageNo: number;
  selectFranchise: number | null;
  isDeleted: boolean | null;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}

export const useGetFranchiseFranchiseIdUsers = ({
  selectFranchise,
  limit = 10,
  pageNo = 1,
  isDeleted,
  sortBy = null,
  sortDir = null,
}: UseGetFranchiseSearchUserProps) => {
  return useQuery({
    queryKey: [
      'getFranchiseFranchiseIdUsers',
      selectFranchise,
      limit,
      pageNo,
      isDeleted,
      sortBy,
      sortDir,
    ],
    queryFn:
      selectFranchise !== null
        ? () =>
            getFranchiseFranchiseIdUsersApi(
              selectFranchise,
              limit,
              pageNo,
              isDeleted,
              sortBy,
              sortDir,
            )
        : undefined,
    enabled: selectFranchise !== null && selectFranchise !== undefined,
    select: (data) => data?.data?.result ?? [],
  });
};
