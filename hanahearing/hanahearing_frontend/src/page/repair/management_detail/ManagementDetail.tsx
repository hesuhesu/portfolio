import { useParams } from 'react-router-dom';
import BasicInfo from './features/BasicInfo';
import RepairHistory from './features/RepairHistory';
import RepairDetailInfo from './features/RepairDetailInfo';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import useGetRepairId from './hooks/useGetRepairId';

const ManagementDetail = () => {
  const { id } = useParams();
  const { goToNavigation } = useGoToNavigation();
  const { data: getRepairId } = useGetRepairId(Number(id ?? 0), () =>
    goToNavigation(-1, {}, false),
  );

  return (
    <>
      <h3 className="page_title mb-20px">수리조회</h3>

      <BasicInfo getRepairId={getRepairId} />
      <RepairHistory getRepairId={getRepairId} />
      <RepairDetailInfo getRepairId={getRepairId} />
    </>
  );
};

export default ManagementDetail;
