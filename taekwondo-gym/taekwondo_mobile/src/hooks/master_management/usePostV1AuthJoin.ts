import { useMutation } from '@tanstack/react-query';
import { postV1AuthJoinApi } from '../../api/master_management';
import { PostV1AuthJoinApiForm } from '../../interface/master_management';

export const usePostV1AuthJoin = () => {
  return useMutation({
    mutationFn: (data: PostV1AuthJoinApiForm) => postV1AuthJoinApi(data),
  });
};
