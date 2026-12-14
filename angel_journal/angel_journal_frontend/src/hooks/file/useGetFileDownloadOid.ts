import { useMutation } from '@tanstack/react-query';
import { getFileDownloadOidApi } from '../../api/file';
import { useModal } from '../../common/hooks/useModal';

// 사람이 쓰기 편한 키워드를 MIME 타입으로 매핑
const mimeTypeMap: Record<string, string> = {
  pdf: 'application/pdf',
  excel: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  csv: 'text/csv',
  image: 'image/*',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  default: 'application/octet-stream',
};

export const useGetFileDownloadOid = ({
  depth = 2,
  fileType,
}: {
  depth?: number;
  fileType: keyof typeof mimeTypeMap;
}) => {
  const { handleModal } = useModal();
  const mimeType = mimeTypeMap[fileType] ?? mimeTypeMap.default;

  return useMutation({
    mutationFn: ({
      oid,
      fileDomain,
    }: {
      oid: number | null;
      fileDomain: string;
    }) => getFileDownloadOidApi({ oid, fileDomain }),
    onSuccess: (res: any) => {
      if (res?.status === 200) {
        // const blob = new Blob([res.data], { type: mimeType });
        const url = window.URL.createObjectURL(res.data);

        // const a = document.createElement('a');
        // a.href = url;

        // // 서버에서 filename 내려주면 그걸 사용하고,
        // // 없으면 기본 이름 사용
        // const disposition = res.headers['content-disposition'];
        // const fileName =
        //   disposition?.split('filename=')[1]?.replace(/"/g, '') ??
        //   `download.${fileType}`;

        // a.download = fileName;
        // a.click();

        // 정리
        // window.URL.revokeObjectURL(url);
        return url;
      } else {
        handleModal({
          isOpen: true,
          contents: '다운로드 실패',
          type: 'alert',
          depth,
        });
      }
    },
    // onError: () => {
    //   handleModal({
    //     isOpen: true,
    //     contents: '다운로드 실패',
    //     type: 'alert',
    //     depth,
    //   });
    // },
  });
};
