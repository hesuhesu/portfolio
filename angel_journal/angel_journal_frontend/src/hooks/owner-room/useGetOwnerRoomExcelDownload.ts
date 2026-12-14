import { useQuery } from '@tanstack/react-query';
import { getOwnerRoomExcelDownloadApi } from '../../api/owner-room';
import { GetOwnerRoomSearchApiForm } from '../../interface/owner-room';
import { useModal } from '../../common/hooks/useModal';
import { useEffect, useRef } from 'react';

export const useGetOwnerRoomExcelDownload = (
  data: GetOwnerRoomSearchApiForm,
  enabled: boolean = false, // 버튼 클릭 시에만 true로 변경
  depth: number = 2,
) => {
  const { handleModal } = useModal();
  const downloadTriggered = useRef(false);

  const query = useQuery({
    queryKey: ['getOwnerRoomExcelDownload', data],
    queryFn: () => getOwnerRoomExcelDownloadApi(data),
    enabled:
      enabled && data.targets.length > 0 && !!data.startDate && !!data.endDate,
    staleTime: 0, // 매번 새로 요청
    gcTime: 0, // 캐시하지 않음
  });

  useEffect(() => {
    if (query.data && !downloadTriggered.current) {
      downloadTriggered.current = true;

      if (query.data?.status === 200) {
        const blob = new Blob([query.data.data], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `보건실이용현황_${new Date().getTime()}.xlsx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        handleModal({
          isOpen: true,
          contents: '다운로드가 완료되었습니다.',
          type: 'alert',
          depth,
        });
      } else {
        handleModal({
          isOpen: true,
          contents: '엑셀 다운로드에 실패했습니다.',
          type: 'alert',
          depth,
        });
      }
    }
  }, [query.data, handleModal, depth]);

  // enabled가 false로 바뀌면 downloadTriggered 리셋
  useEffect(() => {
    if (!enabled) {
      downloadTriggered.current = false;
    }
  }, [enabled]);

  return query;
};
