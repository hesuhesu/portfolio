import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1StudentUpdateApi } from '../../api/student_management';
import { PostV1StudentUpdateApiForm } from '../../interface/student_management';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../common/state';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { getErrorMessage } from '../../common/utils/getErrorMessage';
import { useTranslation } from 'react-i18next';

export const usePostV1StudentUpdate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1StudentUpdateApiForm) => postV1StudentUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentSelectAll'],
        });
        showToast({
          string: t('traineeUpdateSuccess'),
          type: 0,
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {
      showToast({
        string: t('traineeUpdateFail'),
        type: 1,
      });
    },
  });
};
