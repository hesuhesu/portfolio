import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import useGetSaleDetail from './hooks/useGetSaleDetail';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import React, { useEffect } from 'react';
import { franchiseIdAtom } from '../../../common/state';
import { useSetAtom } from 'jotai';
import Basic from './features/Basic';
import ItemDataList from './features/ItemDataList';
import PayData from './features/PayData';

export default function SalesDetail() {
  const setFranchiseId = useSetAtom(franchiseIdAtom);

  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const experienceIdRaw = searchParams.get('experienceId');
  const experienceIdNum =
    experienceIdRaw != null && experienceIdRaw !== ''
      ? Number(experienceIdRaw)
      : null;
  const experienceId =
    experienceIdNum != null &&
    !Number.isNaN(experienceIdNum) &&
    experienceIdNum > 0
      ? experienceIdNum
      : null;

  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();
  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      location.search ??
      '') as string
  ).trim();
  const goToList = () => {
    goToNavigation(`sales/management${returnSearch}`, {}, false);
  };

  // 판매 상세 데이터 (?experienceId= 체험을 동일 DTO로 조회)
  const { data: getSaleDetailApiData } = useGetSaleDetail(
    Number(id ?? 0),
    experienceId,
    goToList,
  );
  const basicData = getSaleDetailApiData?.basicData;
  const itemDataList = getSaleDetailApiData?.itemDataList;
  const payData = getSaleDetailApiData?.payData;
  const detailSource = getSaleDetailApiData?.detailSource ?? 'SALE';

  // 헤더 가맹점 세팅
  useEffect(() => {
    if (basicData) {
      setFranchiseId(Number(basicData.franchiseId));
    }
  }, [basicData]);

  return (
    <>
      <h3 className="page_title mb-20px">판매조회</h3>

      {basicData && <Basic basicData={basicData} />}
      {itemDataList && <ItemDataList itemDataList={itemDataList} />}
      {basicData && payData && (
        <PayData
          payData={payData}
          basicData={basicData}
          goToList={goToList}
          detailSource={detailSource}
        />
      )}
    </>
  );
}
