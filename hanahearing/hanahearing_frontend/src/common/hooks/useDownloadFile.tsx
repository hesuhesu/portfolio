import { useMutation } from '@tanstack/react-query';
import { downloadFileApi } from '../../api/common/file';
import { useModal } from './useModal';
import generateFile from '../utils/generateFile';

export default function useDownloadFile() {
  const { handleModal } = useModal();

  const { mutate } = useMutation({
    mutationFn: ({
      domain,
      key,
      fileName,
    }: {
      domain: string;
      key: string;
      fileName: string;
    }) => downloadFileApi(domain, key),
    onSuccess: (res, variables) => {
      generateFile(res.data, variables.fileName);
    },
    onError: (e) => {
      handleModal({
        isOpen: true,
        contents: '파일을 다운로드 할 수 없습니다.',
        type: 'alert',
      });
    },
  });

  const downloadFile = (domain: string, key: string, fileName: string) => {
    mutate({ domain, key, fileName });
  };

  return { downloadFile };
}
