import { useQueries } from '@tanstack/react-query';
import {  PostV1StudentResultSelectSaveFormInfoPostFileList } from '../../interface/student_audit_management';
import { getV1StudentResultBdgAuditFileViewApi } from '../../api/student_audit_management';

export const useGetV1StudentResultBdgAuditFileView = (fileList: PostV1StudentResultSelectSaveFormInfoPostFileList[]) => {
  return useQueries({
    queries: (fileList ?? []).map((file) => ({
      queryKey: ['getV1StudentResultBdgAuditFileView', file.FILE_ID],
      queryFn: async () => {
        const res = await getV1StudentResultBdgAuditFileViewApi(file.FILE_ID);

        if (!(res instanceof Blob) || res.size === 0) {
          throw new Error(`❌ 잘못된 파일 Blob (file_id: ${file.FILE_ID})`);
        }

        return {
          file,
          url: URL.createObjectURL(res),
        };
      },
      meta: { file_id: file.FILE_ID, file_type: file.FILE_TYPE },
      staleTime: 1000 * 60 * 5, // 5분 캐싱
    })),
  });
};
