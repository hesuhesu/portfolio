import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq, PostOrdersApiForm1 } from '../../interface/register';
import { set } from 'react-hook-form';

export const useBasicInfoManagement = () => {
  const { handleModal } = useModal();

  const handleFranchiseChange = (
    nextId: number,
    tempFranchiseId: number,
    basicInfo: PostOrdersApiForm1,
    setTempFranchiseId: React.Dispatch<React.SetStateAction<number>>,
    setFranchiseId: (id: number) => void,
    setBasicInfo: React.Dispatch<React.SetStateAction<PostOrdersApiForm1>>,
    setValue: (name: keyof PostOrdersApiForm1, value: any) => void,
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
    setSearchParams: (params: Record<string, string>) => void,
  ) => {
    if (nextId === tempFranchiseId) return;

    handleModal({
      isOpen: true,
      title: '가맹점 변경',
      contents:
        '가맹점 변경 시 주문 목록에 있는 상품들이 전부 초기화 됩니다. 정말 변경하시겠습니까?',
      type: 'warning',
      callback: () => {
        setTempFranchiseId(nextId);
        setFranchiseId(nextId);
        setBasicInfo({
          ...basicInfo,
          franchiseId: nextId,
        });
        setValue('franchiseId', nextId);
        setSearchParams({ f: String(nextId) }); // URL 쿼리 갱신
        setOrderList([]);
      },
    });
  };

  return {
    handleFranchiseChange,
  };
};
