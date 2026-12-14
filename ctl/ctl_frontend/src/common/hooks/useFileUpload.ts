import { postMaterialExcelListApi } from '../../api/material';

type UploadApiFn = (data: any) => Promise<any>;

export const uploadApiMap: Record<string, UploadApiFn> = {
  postMaterialExcelListApi,
  // postStudentExcelApi,
  // postXXXUploadApi ...
};

import { useMutation } from '@tanstack/react-query';
import { useModal } from './useModal';

export const useFileUpload = ({
  api,
  depth = 2,
  successMessage = '업로드가 완료되었습니다.',
}: {
  api: keyof typeof uploadApiMap;
  depth?: number;
  successMessage?: string;
}) => {
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: any) => {
      if (!data.file) {
        throw new Error('파일이 없습니다.');
      }

      const apiFn = uploadApiMap[api];
      if (!apiFn) {
        throw new Error(`API ${api} not found`);
      }

      const formData = new FormData();
      formData.append('file', data.file);

      if (Array.isArray(data.siteIds)) {
        formData.append('siteId', data.siteIds.join(','));
      }

      return apiFn(formData);
    },

    // <BasicModalPublish
    //     modalTitle={
    //       <>
    //         <span className='excel' />
    //         업로드가 완료되었습니다.
    //       </>
    //     }
    //     modalText={
    //       <>
    //         결과지를 확인하세요.
    //         <br />
    //         (등록실패 : 0,000 건)
    //       </>
    //     }
    //   />

    onSuccess: (res) => {
      if (res?.status === 200) {
        // handleModal({
        //   isOpen: true,
        //   title: '업로드 완료',

        //   contents: res?.data?.result ?? '',
        //   type: 'alert',
        //   depth,
        // });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '업로드에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: (error: any) => {
      handleModal({
        isOpen: true,
        contents: '시스템 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
