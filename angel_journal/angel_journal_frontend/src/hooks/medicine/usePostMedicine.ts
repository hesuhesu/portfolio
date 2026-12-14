import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMedicineApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';
import { PostMedicineApiForm } from '../../interface/medicine';

export const usePostMedicine = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMedicineApiForm) =>
      postMedicineApi({
        ...data,
        expireDate1: data?.expireDate1 ? data?.expireDate1 : null,
        expireDate2: data?.expireDate2 ? data?.expireDate2 : null,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // 등록된 학교 약품 목록 무효화
        qc.invalidateQueries({ queryKey: ['getMedicine'] });
        
        // 등록된 약품의 bang1004ItemOid 추출
        const registeredMedicine = res?.data?.result;
        const bang1004ItemOid = registeredMedicine?.bang1004ItemOid;
        
        if (bang1004ItemOid) {
          // getMedicineList 쿼리 캐시를 직접 업데이트
          qc.setQueriesData(
            { queryKey: ['getMedicineList'] },
            (oldData: any) => {
              if (!oldData) return oldData;
              
              // InfiniteQuery의 pages 구조 업데이트
              if (oldData.pages) {
                return {
                  ...oldData,
                  pages: oldData.pages.map((page: any) => ({
                    ...page,
                    data: {
                      ...page.data,
                      result: page.data?.result?.map((item: any) => {
                        // bang1004ItemOid가 일치하는 항목의 isRegistered를 true로 변경
                        if (String(item.oid) === String(bang1004ItemOid)) {
                          return {
                            ...item,
                            isRegistered: true,
                          };
                        }
                        return item;
                      }) ?? [],
                    },
                  })),
                };
              }
              
              return oldData;
            }
          );
        }
        
        handleModal({
          isOpen: true,
          contents: '의약품 사용 등록이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '의약품 사용 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '의약품 사용 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
