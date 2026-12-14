import { useEffect } from 'react';
import Etc from './features/Etc';
import Address from './features/Address';
import Contact from './features/Contact';
import Management from './features/Management';
import HavingHearingAid from './features/HavingHearingAid';
import UsingHearingAid from './features/UsingHearingAid';
import {
  GetCustomerCustomerIdForm,
  PostCustomerCustomerIdApiForm,
} from './interface';
import { FormProvider, useForm } from 'react-hook-form';
import BasicInfo from './features/BasicInfo';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { usePostCustomerCustomerId } from './hooks/usePostCustomerCustomerId';
import dayjs from 'dayjs';
import { usePostCustomerProfilePhotoCustomerId } from '../../../register/left/hooks/usePostCustomerProfilePhotoCustomerId';
import { useQueryClient } from '@tanstack/react-query';
import ExperienceHearingAid from './features/ExperienceHearingAid';
import { useDeleteCustomerProfilePhotoCustomerId } from './hooks/useDeleteCustomerProfilePhotoCustomerId';
import CopyCustomerModal from './features/CopyCustomerModal';

const Modify = ({
  editMode,
  setEditMode,
  getCustomerCustomerId,
  previewUrls,
}: {
  editMode: boolean;
  setEditMode: (editMode: boolean) => void;
  getCustomerCustomerId: GetCustomerCustomerIdForm;
  previewUrls: Record<number, string>;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const qc = useQueryClient();
  const { mutate: postCustomerCustomerId } = usePostCustomerCustomerId();
  const { mutate: postCustomerProfilePhotoCustomerId } =
    usePostCustomerProfilePhotoCustomerId();
  const { mutate: deleteCustomerProfilePhotoCustomerId } =
    useDeleteCustomerProfilePhotoCustomerId();
  const form = useForm<PostCustomerCustomerIdApiForm>({
    defaultValues: {
      ...getCustomerCustomerId,
      customerType: getCustomerCustomerId?.customerInfo?.type,
      chargeUserId: getCustomerCustomerId?.customerInfo?.chargeUserId,
      name: getCustomerCustomerId?.customerInfo?.name || '',
      alias: getCustomerCustomerId?.customerInfo?.alias || '',
      birth: getCustomerCustomerId?.customerInfo?.birth
        ? dayjs(getCustomerCustomerId?.customerInfo?.birth).format('YYYY-MM-DD')
        : '',
      gender: getCustomerCustomerId?.customerInfo?.gender,
      disability:
        getCustomerCustomerId?.customerInfo?.disability !== undefined
          ? String(getCustomerCustomerId.customerInfo.disability)
          : '0',
      isBeneficiary: getCustomerCustomerId?.customerInfo?.isBeneficiary,
      isActive: getCustomerCustomerId?.customerInfo?.isActive,
      customerId: getCustomerCustomerId?.customerInfo?.customerId,
      franchiseId: getCustomerCustomerId?.customerInfo?.franchiseId,
      franchiseName: getCustomerCustomerId?.customerInfo?.franchiseName,
      email: getCustomerCustomerId?.customerInfo?.email,
      remarks: getCustomerCustomerId?.customerInfo?.remarks,
      referralSource: getCustomerCustomerId?.customerInfo?.referralSource,
      referralSourceDetail:
        getCustomerCustomerId?.customerInfo?.referralSourceDetail,
      chargeUserName: getCustomerCustomerId?.customerInfo?.chargeUserName,
      customerExperienceHearingAidList:
        getCustomerCustomerId?.customerExperienceHearingAidList,
    },
  });

  useEffect(() => {
    const fetchImage = async () => {
      const fileKey = getCustomerCustomerId?.customerProfilePhoto?.fileKey;
      if (fileKey) {
        const url = `${process.env.REACT_APP_FILE_SERVER_URL}/customer/${fileKey}`;
        try {
          const response = await fetch(url);
          const blob = await response.blob();

          // 확장자 추출 (SVG 대응)
          const extension = blob.type === 'image/svg+xml' ? 'svg' : 'jpg';
          const fileName = `profile.${extension}`;

          // Blob → File 변환
          const file = new File([blob], fileName, {
            type: blob.type || 'image/jpeg',
          });

          form.setValue('profilePhoto', file);
        } catch (error) {
          console.error('이미지 fetch 실패:', error);
        }
      }
    };
    fetchImage();
  }, [getCustomerCustomerId?.customerProfilePhoto?.fileKey]);

  const handleGoToList = () => goToNavigation('customer/management', {}, true);

  const onSubmit = (data: PostCustomerCustomerIdApiForm) => {
    handleModal({
      isOpen: true,
      title: '고객 등록',
      contents: '고객 정보를 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        console.log('등록할 데이터:', data);
        postCustomerCustomerId(
          {
            ...data,
            customerAddressList: data.customerAddressList.map(
              (addressData) => ({
                ...addressData,
                address:
                  addressData.address + '_' + addressData.addressDetail || '',
              }),
            ),
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                if (!data?.profilePhoto) {
                  deleteCustomerProfilePhotoCustomerId(
                    Number(data.customerId),
                    {
                      onSuccess: (res) => {
                        if (String(res?.data?.code) === '0000') {
                          qc.invalidateQueries({
                            queryKey: ['getCustomerCustomerId'],
                          });
                          setEditMode(false);
                        }
                      },
                    },
                  );
                  return;
                }
                postCustomerProfilePhotoCustomerId(
                  {
                    customerId: Number(data.customerId),
                    file: data.profilePhoto ?? null,
                  },
                  {
                    onSuccess: (res) => {
                      if (String(res?.data?.code) === '0000') {
                        qc.invalidateQueries({
                          queryKey: ['getCustomerCustomerId'],
                        });
                        setEditMode(false);
                        return;
                      }
                      handleModal({
                        isOpen: true,
                        title: '사진 등록',
                        contents: '사진 등록에 실패했습니다.',
                        type: 'error',
                      });
                    },
                  },
                );
              }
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
          <BasicInfo getCustomerCustomerId={getCustomerCustomerId} />
        </div>
        <div className="flex-center-between my-20px">
          <div className="w-90px">
            <button
              className="btn btn_md w-90px btn btn-light"
              onClick={handleGoToList}
            >
              목록
            </button>
          </div>
          <div className="d-flex align-items-center">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={form.handleSubmit(onSubmit)}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={() => setEditMode(false)}
            >
              취소
            </button>
          </div>
        </div>
        <Contact />
        <Address />
        <div
          className={editMode ? 'disable-div' : ''}
          style={{ marginTop: '20px', marginBottom: '20px' }}
        >
          <UsingHearingAid previewUrls={previewUrls} />
          <HavingHearingAid previewUrls={previewUrls} />
          <ExperienceHearingAid previewUrls={previewUrls} />
        </div>
        <Management />
        <Etc
          customerId={Number(getCustomerCustomerId?.customerInfo?.customerId)}
          data={getCustomerCustomerId}
          handleModal={handleModal}
        />
      </div>
    </FormProvider>
  );
};

export default Modify;
