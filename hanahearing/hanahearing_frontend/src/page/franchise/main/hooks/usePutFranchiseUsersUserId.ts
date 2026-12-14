import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFranchiseUsersUserIdApi } from '../../../../api/franchise/main';
import { FranchiseUserForm } from '../../interface/main';

interface List {
  selectFranchise: number | null;
  limit: number;
  pageNo: number;
  isDeleted: boolean | null;
}

export const usePutFranchiseUsersUserId = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FranchiseUserForm) => putFranchiseUsersUserIdApi(data),
  });
};
