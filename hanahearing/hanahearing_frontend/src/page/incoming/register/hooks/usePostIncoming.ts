import { useMutation } from '@tanstack/react-query';
import {
  postIncomingApi,
  postIncomingHqApi,
} from '../../../../api/incoming/management';
import { PostIncomingApiForm } from '../../interface/management';
import { useModal } from '../../../../common/hooks/useModal';

/** @param hq true면 POST /api/incoming/hq (본부 입고 등록) */
export const usePostIncoming = (hq = false) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostIncomingApiForm) =>
      hq ? postIncomingHqApi(data) : postIncomingApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          modalSize: 'md',
          title: '입고 등록',
          contents: '입고 정보가 성공적으로 등록되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '입고 등록',
        contents: res?.data?.message ?? '입고 정보 등록에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '입고 등록',
        contents: '입고 정보 등록에 실패하였습니다.',
        type: 'error',
      });
    },
  });
};
