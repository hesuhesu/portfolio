import { useAtom } from 'jotai';
import { FormProvider, useForm } from 'react-hook-form';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom } from '../../../../common/state';
import Address from './features/Address';
import BasicInfo from './features/BasicInfo';
import Contact from './features/Contact';
import Etc from './features/Etc';
import HavingHearingAid from './features/HavingHearingAid';
import Management from './features/Management';
import UsingHearingAid from './features/UsingHearingAid';
import { usePostCustomer } from './hooks/usePostCustomer';
import { usePostCustomerProfilePhotoCustomerId } from './hooks/usePostCustomerProfilePhotoCustomerId';
import { defaultPostCustomerApiForm, PostCustomerApiForm } from './interface';
import SameUserModal from './mod/SameUserModal';

export default function DetailLeft() {
  const [franchiseId, setFranchiseId] = useAtom(franchiseIdAtom);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: postCustomer } = usePostCustomer();
  const { mutate: postCustomerProfilePhotoCustomerId } =
    usePostCustomerProfilePhotoCustomerId();
  const form = useForm<PostCustomerApiForm>({
    defaultValues: defaultPostCustomerApiForm,
  });

  const handleGoToList = () => {
    handleModal({
      isOpen: true,
      title: '고객 등록',
      contents: '고객 정보 등록 중입니다. 목록으로 이동하시겠습니까?',
      type: 'warning',
      callback: () => {
        goToNavigation('customer/management', {}, true);
      },
    });
  };

  const onSubmit = (data: PostCustomerApiForm) => {
    handleModal({
      isOpen: true,
      title: '고객 등록',
      contents: '고객 정보를 등록하시겠습니까?',
      type: 'warning',
      callback: () => {
        console.log('등록할 데이터:', { ...data, franchiseId: franchiseId });
        postCustomer(
          {
            ...data,
            franchiseId: franchiseId,
            customerAddressList: data.customerAddressList.map(
              (addressData) => ({
                ...addressData,
                address:
                  addressData.address + '_' + addressData.addressDetail || '',
              }),
            ),
          },
          {
            onSuccess: (res: any) => {
              if (res?.data?.code === '0000') {
                // 사진이 없을 때
                postCustomerProfilePhotoCustomerId({
                  customerId: res?.data?.result,
                  file:
                    data?.profilePhoto instanceof File
                      ? data.profilePhoto
                      : null,
                });
                goToNavigation(
                  `customer/management/${res?.data?.result}`,
                  {},
                  true,
                );
              } else if (String(res?.data?.code) === 'E110002') {
                // 실패했을 때(중복 이름)
                handleModal({
                  isOpen: true,
                  noHeader: true,
                  className: 'my_modal',
                  modalSize: 'md',
                  contents: (
                    <SameUserModal list={res?.data?.data} data={data} />
                  ),
                  type: '',
                });
              }

              // console.log('res : ', res);
              // handleModal({
              //   isOpen: true,
              //   title: '등록 실패',
              //   contents: '등록에 실패했습니다.',
              //   type: 'error',
              // });
              return;
            },
            onError: (error) => {
              console.error('등록 중 오류 발생:', error);
              handleModal({
                isOpen: true,
                title: '등록 실패',
                contents: '등록에 실패했습니다.',
                type: 'error',
              });
            },
          },
        );
      },
    });
  };

  return (
    <FormProvider {...form}>
      <div className="custinq_sidebar">
        <div className="card mycard">
          <BasicInfo />
        </div>
        <div className="flex-center-between my-20px">
          <div className="w-90px">
            <button
              className="btn btn_md w-90px btn btn-light"
              type="button"
              onClick={handleGoToList}
            >
              목록
            </button>
          </div>
          <div className="d-flex align-items-center">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              type="button"
              onClick={form.handleSubmit(onSubmit)}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              type="button"
              onClick={handleGoToList}
            >
              취소
            </button>
          </div>
        </div>
        <Contact />
        <Address />
        <UsingHearingAid />
        <HavingHearingAid />
        <Management />
        <Etc />
      </div>
    </FormProvider>
  );
}
