import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postUserMyInfoApi } from '../../api/account/main';
import { useModal } from './useModal';
import { useAtom } from 'jotai';
import { jwtInfo } from '../state';
import { PostUserMyInfoApiForm } from '../types/user';

export const usePostUserMyInfo = ({ depth = 1 }: { depth: number }) => {
  const [jwt, setJwt] = useAtom(jwtInfo);
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PostUserMyInfoApiForm) => postUserMyInfoApi(data),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '0000') {
        setJwt(
          jwt
            ? {
                ...jwt,
                name: variable?.name,
                email: variable?.email,
                mobilePhone: variable?.mobilePhone,
              }
            : null,
        );
        resetModal(depth);
        handleModal({
          isOpen: true,
          title: '회원 정보 수정',
          contents: '회원 정보가 수정되었습니다!',
          type: 'confirm',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message ?? '회원 정보 수정에 실패했습니다..',
        type: 'error',
        depth: depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '회원 정보 수정에 실패했습니다..',
        type: 'error',
        depth: depth,
      });
    },
  });
};
