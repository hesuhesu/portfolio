import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import BasicInfo from './features/BasicInfo';
import UsingHearingAid from './features/UsingHearingAid';
import HavingHearingAid from './features/HavingHearingAid';
import ExperienceHearingAid from './features/ExperienceHearingAid';
import Management from './features/Management';
import Contact from './features/Contact';
import Address from './features/Address';
import Etc from './features/Etc';

import { useDeleteCustomerCustomerId } from './hooks/useDeleteCustomerCustomerId';
import { GetCustomerCustomerIdForm } from './interface';

const Default = ({
  setEditMode,
  getCustomerCustomerId,
  previewUrls,
}: {
  setEditMode: (editMode: boolean) => void;
  getCustomerCustomerId: GetCustomerCustomerIdForm;
  previewUrls: Record<number, string>;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteCustomerCustomerId } = useDeleteCustomerCustomerId();

  const handleGoToList = () => goToNavigation('customer/management', {}, true);

  const handleCustomerDelete = () => {
    handleModal({
      isOpen: true,
      title: '고객 삭제',
      contents: '고객을 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        deleteCustomerCustomerId(
          Number(getCustomerCustomerId?.customerInfo?.customerId),
        );
      },
    });
  };

  return (
    <div className="custinq_sidebar">
      <div className="card mycard">
        <BasicInfo
          data={getCustomerCustomerId}
          customerInfo={getCustomerCustomerId?.customerInfo}
          customerProfilePhoto={getCustomerCustomerId?.customerProfilePhoto}
          customerTermsAgreement={getCustomerCustomerId?.customerTermsAgreement}
          moAppCode={getCustomerCustomerId?.moAppCode}
        />
      </div>
      <div className="flex-center-between my-20px">
        <button
          className="btn btn_md w-90px btn btn-light"
          onClick={handleGoToList}
        >
          목록
        </button>
        <div className="d-flex align-items-center">
          <button
            className="btn btn_md btn-light color-2 w-60px"
            onClick={() => setEditMode(true)}
          >
            수정
          </button>
          <button
            className="btn btn_md btn-danger w-90px ms-5px px-0"
            onClick={handleCustomerDelete}
          >
            고객 삭제
          </button>
        </div>
      </div>

      <Contact
        customerPhoneNumberList={getCustomerCustomerId?.customerPhoneNumberList}
      />
      <Address
        customerAddressList={getCustomerCustomerId?.customerAddressList}
      />
      <UsingHearingAid
        customerId={Number(getCustomerCustomerId?.customerInfo?.customerId)}
        customerHearingAidList={getCustomerCustomerId?.customerHearingAidList}
        previewUrls={previewUrls}
      />
      <HavingHearingAid
        customerId={Number(getCustomerCustomerId?.customerInfo?.customerId)}
        customerHearingAidList={getCustomerCustomerId?.customerHearingAidList}
        customerExperienceHearingAidList={
          getCustomerCustomerId?.customerExperienceHearingAidList
        }
        previewUrls={previewUrls}
      />
      <ExperienceHearingAid
        customerId={Number(getCustomerCustomerId?.customerInfo?.customerId)}
        customerExperienceHearingAidList={
          getCustomerCustomerId?.customerExperienceHearingAidList
        }
        previewUrls={previewUrls}
      />
      <Management customerInfo={getCustomerCustomerId?.customerInfo} />
      <Etc
        customerExtraInfoList={getCustomerCustomerId?.customerExtraInfoList}
      />
    </div>
  );
};

export default Default;
