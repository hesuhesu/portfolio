import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gymInfo, jwtInfo, showToastAtom } from '../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { deleteV1GymInquiryList, postV1GymInquiryCreate } from '../../api/service_admin_management';
import {
  DeleteV1GymInquiryListReq,
  PostV1GymInquiryCreateReq,
} from '../../interface/service_admin_management';
import { useTranslation } from 'react-i18next';

export const usePostV1GymInquiry = (body: PostV1GymInquiryCreateReq, callback?: () => void) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  body = { ...body, gym_id: '' };

  return useMutation({
    mutationFn: () => postV1GymInquiryCreate(body),
    onSuccess: (res) => {
      if (res.status === 200) {
        qc.invalidateQueries({ queryKey: ['getV1GymInquiryList'] });
        showToast({ string: t('inquiryRegisterSuccess'), type: 0 });
        callback && callback();
        return;
      }

      showToast({ string: res.data?.data?.message, type: 1 });
    },
    onError: () => {},
  });
};
