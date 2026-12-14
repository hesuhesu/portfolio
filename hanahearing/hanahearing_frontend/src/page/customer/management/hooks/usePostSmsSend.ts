import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { PostSmsSendApiForm } from '../../../sms/interface/index';
import { postSmsSendApi } from '../../../../api/sms/sms';

export const usePostSmsSend = (successCallback?: () => any) => {
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({
      data,
      image1,
      image2,
      image3,
    }: {
      data: PostSmsSendApiForm;
      image1: Blob | File | null;
      image2: Blob | File | null;
      image3: Blob | File | null;
    }) => postSmsSendApi(data, image1, image2, image3),
    onSuccess: (response: any) => {
      const data = response.data;

      if (data.result_code === '1') {
        resetModal(2);
        resetModal(1);
        handleModal({
          isOpen: true,
          modalSize: 'md',
          title: '문자 발송',
          contents: `문자 발송 완료되었습니다. ${response?.data?.success_cnt}건 완료 ${response?.data?.error_cnt}건 실패`,
          type: 'confirm',
        });

        successCallback && successCallback();
      } else {
        resetModal(2);
        resetModal(1);

        let msg = '문자 발송에 실패했습니다.';
        if (data.result_code === '-101') {
          msg += ' 관리자에게 문의해주십시오.(-101)';
        } else if (data.result_code === '-102') {
          msg += ' 관리자에게 문의해주십시오.(-102)';
        } else {
          msg += data.message ? ` ${data.message}(${data.result_code})` : '';
        }

        handleModal({
          isOpen: true,
          modalSize: 'md',
          title: '문자 발송',
          contents: msg,
          type: 'error',
        });
      }
    },
    onError: () => {
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '문자 발송',
        contents: '문자 발송에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
