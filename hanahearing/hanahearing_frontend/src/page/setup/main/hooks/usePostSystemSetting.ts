import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSystemSettingApi } from '../../../../api/setup/main';
import { PostSystemSettingApiForm } from '../../interface/main';

export const usePostSystemSetting = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: PostSystemSettingApiForm) => postSystemSettingApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['getSystemSetting'] });
    },
  });
};
