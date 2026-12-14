import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { getErrorMessage } from '../../common/utils/getErrorMessage';
import {  PostV1MyAdmUpdateApiForm } from '../../interface/account';
import { useModal } from '../../common/hooks/useModal';
import {  postV1MyAdmUpdateApi } from '../../api/account';
import { useTranslation } from 'react-i18next';

export const usePostV1MyAdmUpdate = (string?: string) => {

  const { t } = useTranslation();

  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1MyAdmUpdateApiForm) =>
      postV1MyAdmUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1MyAdmSelectAll'],
        });
        if (string) {
          showToast({
            string: string,
            type: 0,
          });
        }
        resetModal(1);
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
      // getErrorMessage(res?.data?.code);
    },
    onError: () => {
      showToast({
        string: t('unknownError'),
        type: 1,
      });
    },
  });
};
