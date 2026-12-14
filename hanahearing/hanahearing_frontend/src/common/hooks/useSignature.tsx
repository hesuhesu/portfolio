import { useMutation } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { postSignatureApi } from '../../api/common/signature';
import { jwtInfo } from '../state';
import { useModal } from './useModal';

export const usePostSignature = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: async ({
      callback,
    }: {
      callback: (signatureBase64: string, signatureBlob: Blob) => void;
    }) => {
      const base64 = await postSignatureApi(); // File 반환
      const blob = new Blob([base64], { type: 'image/png' }); // Blob 변환
      return { base64, callback, blob };
    },
    onSuccess: ({ base64, callback, blob }) => {
      callback(base64, blob); // 동적으로 전달된 callback 실행
    },
    onError: () => {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '서명 패드에 연결할 수 없습니다.',
        depth: 5,
      });
    },
  });
};
