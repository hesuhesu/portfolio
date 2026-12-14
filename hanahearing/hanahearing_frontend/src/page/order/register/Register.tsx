import { useEffect, useState } from 'react';
import {
  defaultPostOrdersApiForm1,
  OrdersItemReq,
  PostOrdersApiForm1,
} from '../interface/register';
import BasicInformation from './features/BasicInformation';
import OrderList from './features/OrderList';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import { useAtom, useAtomValue } from 'jotai';
import { useGetFranchiseUserIdFranchise } from '../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useOrderDraftManagement } from './hooks/useOrderDraftManagement';
import { useSearchParams } from 'react-router-dom';

const Register = () => {
  const jwt = useAtomValue(jwtInfo);
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [franchiseId, setFranchiseId] = useAtom(franchiseIdAtom);

  useEffect(() => {
    // URL의 f 파라미터 우선 적용
    const fParam = Number(searchParams.get('f'));
    if (fParam) {
      setFranchiseId(fParam);
    } else {
      const defaultId =
        franchiseId || getFranchiseUserIdFranchise?.[0]?.franchiseId;
      if (defaultId) {
        setFranchiseId(defaultId);
        setSearchParams({ f: String(defaultId) });
      }
    }
  }, [searchParams, getFranchiseUserIdFranchise]);

  const [basicInfo, setBasicInfo] = useState<PostOrdersApiForm1>({
    ...defaultPostOrdersApiForm1,
    franchiseId: franchiseId || getFranchiseUserIdFranchise?.[0]?.franchiseId,
    handlerName: String(jwt?.name),
  });

  const [orderList, setOrderList] = useState<OrdersItemReq[]>([]);

  const { draftChecked: draftFlowReady } = useOrderDraftManagement(
    franchiseId || 0,
    getFranchiseUserIdFranchise,
    setBasicInfo,
    setOrderList,
    true,
  );

  useEffect(() => {
    const fallbackId =
      franchiseId || getFranchiseUserIdFranchise?.[0]?.franchiseId;

    if (fallbackId) {
      setBasicInfo((prev) => ({
        ...prev,
        franchiseId: fallbackId,
      }));
    }
  }, [franchiseId, getFranchiseUserIdFranchise]);

  useEffect(() => {
    if (jwt) {
      setBasicInfo((prev) => ({
        ...prev,
        handlerName: String(jwt?.name),
      }));
    }
  }, [jwt]);

  return (
    <>
      <h3 className="page_title mb-20px">주문 등록</h3>
      <BasicInformation
        basicInfo={basicInfo}
        setBasicInfo={setBasicInfo}
        setOrderList={setOrderList}
      />
      <OrderList
        basicInfo={basicInfo}
        setBasicInfo={setBasicInfo}
        orderList={orderList}
        setOrderList={setOrderList}
        draftFlowReady={draftFlowReady}
      />
    </>
  );
};

export default Register;
