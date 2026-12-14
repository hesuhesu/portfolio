import { useQuery } from '@tanstack/react-query';
import { getFileApi } from '../../api/file';
import { GetFileApiForm } from '../../interface/file';

export const useGetFile = (data: GetFileApiForm) => {
  return useQuery({
    queryKey: ['getFile', data],
    queryFn: () => getFileApi(data),
    enabled: !!data.fileDomain && !!data.fileType && !!data.parentDomainOid,
    select: (data) => data?.data?.result ?? [],
  });
};
