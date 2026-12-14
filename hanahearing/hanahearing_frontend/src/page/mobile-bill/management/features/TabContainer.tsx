import { Tab, Tabs } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';
import { useFormContext } from 'react-hook-form';
import { FittingOrderManagementSearchFilterForm } from '../../interface/management';

const TabContainer = ({
  searchParams,
  setSearchParams,
  listMode,
}: {
  searchParams: FittingOrderManagementSearchFilterForm;
  setSearchParams: (data: FittingOrderManagementSearchFilterForm) => void;
  listMode: number;
}) => {
  const { handleModal } = useModal();
  const { setValue } = useFormContext<FittingOrderManagementSearchFilterForm>();

  return (
    <div className="d-flex align-items-center justify-content-between">
      <Tabs
        activeKey={searchParams.status}
        className="my_tabs mb-20px"
        onSelect={(k) => {
          if (listMode !== 1) {
            handleModal({
              isOpen: true,
              title: '내용 수정',
              contents: '내용 수정 중에는 탭을 변경할 수 없습니다.',
              type: 'error',
            });
            return;
          }
          if (k) {
            setValue('status', Number(k));
            setSearchParams({ ...searchParams, status: Number(k) });
          }
        }}
      >
        <Tab eventKey={0} title="전체"></Tab>
        <Tab eventKey={1} title="완료"></Tab>
        <Tab eventKey={2} title="미완료"></Tab>
      </Tabs>
    </div>
  );
};

export default TabContainer;
