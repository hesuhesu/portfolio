import OrderInfo from './features/OrderInfo';
import IncomingDetailInfo from './features/IncomingDetailInfo';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { GetIncomingIncomingIdForm } from '../interface/management';
import { useGetFranchiseFranchiseIdAllUsers } from './hooks/useGetFranchiseFranchiseIdAllUsers';

const ModifyHQ = () => {
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const paramsData = location.state?.data;
  const [data, setData] = useState<GetIncomingIncomingIdForm>(paramsData);
  const { id } = useParams<{ id: string }>();
  const { data: getFranchiseFranchiseIdAllUsers } =
    useGetFranchiseFranchiseIdAllUsers(location.state?.data?.franchiseId);

  useEffect(() => {
    if (!paramsData) {
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '잘못된 접근입니다.',
            type: 'error',
          },
        },
        true,
      );
    }
  }, [paramsData, goToNavigation]);

  return (
    <>
      <h3 className="page_title mb-20px">입고 수정</h3>
      <OrderInfo
        data={data}
        setData={setData}
        getFranchiseFranchiseIdAllUsers={getFranchiseFranchiseIdAllUsers}
      />
      <IncomingDetailInfo data={data} setData={setData} id={id || ''} />
    </>
  );
};

export default ModifyHQ;
