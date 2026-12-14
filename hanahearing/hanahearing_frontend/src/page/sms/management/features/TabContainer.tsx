import { Tab, Tabs } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';
import ManagementModalBody from '../../mod/ManagementModalBody';
import { GetSmsScheduledApiForm } from '../../interface/index';
import { useFormContext } from 'react-hook-form';
import OutgoingNumberListBody from '../../mod/OutgoingNumberListBody';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import { useEffect, useState } from 'react';

const TabContainer = ({
  searchParams,
  onTypeChange,
}: {
  searchParams: GetSmsScheduledApiForm;
  onTypeChange: (type: string) => void;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const { setValue } = useFormContext<GetSmsScheduledApiForm>();
  const [activeType, setActiveType] = useState(searchParams.type);

  useEffect(() => {
    setActiveType(searchParams.type);
  }, [searchParams.type]);

  const handleReservationSetup = () => {
    if (searchParams?.franchiseId === null) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '가맹점을 선택해 주세요!',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '예약 설정',
      contents: <ManagementModalBody searchParams={searchParams} />,
      modalSize: 'md',
      type: '',
      className: 'my_modal',
    });
  };

  const handleOutgoingNumberList = () => {
    handleModal({
      isOpen: true,
      title: '발신번호 목록 조회',
      className: 'my_modal',
      modalSize: 'lg',
      contents: (
        <OutgoingNumberListBody
          franchiseId={Number(franchiseId)}
          smsType={searchParams?.type}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  return (
    <div className="d-flex align-items-center justify-content-between">
      <Tabs
        activeKey={activeType}
        className="my_tabs mb-20px"
        onSelect={(k) => {
          if (k) {
            setActiveType(k);
            setValue('type', k);
            onTypeChange(k);
          }
        }}
      >
        <Tab eventKey="R" title="예약 확인"></Tab>
        <Tab eventKey="D" title="하루 사용 확인"></Tab>
        <Tab eventKey="C" title="기기 점검 안내"></Tab>
        <Tab eventKey="W" title="보증 만료 안내"></Tab>
        <Tab eventKey="N" title="신규 상담 예약"></Tab>
        <Tab eventKey="B" title="생일 문자"></Tab>
        <Tab eventKey="S" title="만족도 조사"></Tab>
        <Tab eventKey="E" title="T 기간 만료 안내"></Tab>
      </Tabs>

      <div className="col-2 d-flex align-items-center justify-content-end">
        <button
          className="btn btn-warning color-2 w-120px btn_md ms-5px"
          onClick={handleOutgoingNumberList}
        >
          발신번호 관리
        </button>
        <button
          className="btn btn-dark w-90px btn_md ms-5px"
          onClick={handleReservationSetup}
          disabled={searchParams?.franchiseId === null}
        >
          예약 설정
        </button>
      </div>
    </div>
  );
};

export default TabContainer;
