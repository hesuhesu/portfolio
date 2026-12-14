import { useSetAtom } from 'jotai/index';
import { franchiseIdAtom } from '../../../common/state';
import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import useGetReturnsDetail from './hooks/useGetReturnsDetail';
import { useEffect } from 'react';
import Detail from './features/Detail';
import List from './features/List';
import { defaultReturnsDetail } from '../interface';

export default function ReturnsDetail() {
  const setFranchiseId = useSetAtom(franchiseIdAtom);

  const { id } = useParams();
  const { goToNavigation } = useGoToNavigation();

  // 반품 상세 데이터
  const { data: getReturnsDetailApiData } = useGetReturnsDetail(
    Number(id ?? 0),
    () => goToNavigation(-1, {}, false),
  );
  const detail =
    getReturnsDetailApiData?.returnsDetailData ?? defaultReturnsDetail;
  const itemList = getReturnsDetailApiData?.returnsDetailItemList ?? [];

  // 헤더 가맹점 세팅
  useEffect(() => {
    if (detail) {
      setFranchiseId(detail.franchiseId);
    }
  }, [detail]);

  return (
    <>
      <h3 className="page_title mb-20px">R 조회</h3>

      <Detail detail={detail} />
      <List detail={detail} itemList={itemList} />
    </>
  );
}
