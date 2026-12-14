import { useQuery } from '@tanstack/react-query';
import { getReturnsDetailApi } from '../../../../api/returns';
import { DefaultResType } from '../../../../common/types/response';
import { ReturnsDetailMapType } from '../../interface';
import { useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';

export default function useGetReturnsDetail(
  param: number,
  errorCallback = () => {},
  enabled?: boolean,
) {
  const { handleModal } = useModal();

  const result = useQuery<
    DefaultResType<ReturnsDetailMapType>,
    Error,
    ReturnsDetailMapType
  >({
    queryFn: () => getReturnsDetailApi(param),
    queryKey: ['getReturnsDetail', param],
    select: (res) => res.data.result,
    enabled: enabled ?? param !== 0,
  });

  const { error } = result;

  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        contents: (error as any).data.message,
        type: 'alert',
        closeAction: () => errorCallback(),
      });
    }
  }, [error]);

  return result;
}
