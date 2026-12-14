import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePatchOwnerMedicineRequestOid } from '../../../../hooks/owner-medicine/usePatchOwnerMedicineRequestOid';
import {
  GetOwnerMedicineRequestForm,
  PatchOwnerMedicineRequestOidApiForm,
} from '../../../../interface/owner-medicine';

const RejectCreateModal = ({
  isOpen,
  onClose,
  data,
}: {
  isOpen: boolean;
  onClose: (mode: boolean) => void;
  data: GetOwnerMedicineRequestForm;
}) => {
  const { mutate: patchOwnerMedicineRequestOid } =
    usePatchOwnerMedicineRequestOid();

  const { register, handleSubmit } =
    useForm<PatchOwnerMedicineRequestOidApiForm>({
      defaultValues: {
        oid: data?.oid,
        memberOid: data?.memberOid,
        company: data?.company,
        name: data?.name,
        packageUnit: data?.packageUnit,
        state: 3,
        note: data?.note,
        link: data?.link,
      },
    });

  const onSubmit = (formData: PatchOwnerMedicineRequestOidApiForm) => {
    patchOwnerMedicineRequestOid(formData, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          onClose(true);
        }
      },
    });
  };

  return (
    <>
      <ReusableModal
        isOpen={isOpen}
        onClose={() => onClose(false)}
        width='520px'
      >
        <ModalHeader title='반려 사유' onClose={() => onClose(false)} />
        <div className='modal_body'>
          <div className='input_group'>
            <span>반려 사유 내용</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='반려 사유를 입력해주세요.'
                className='my_textarea mh-200px'
                {...register('note')}
              />
            </div>
          </div>
          <div className='flex_end g-10px'>
            <TotalBtn
              btnText='취소'
              className='line w-92px h-46px'
              onClick={() => onClose(false)}
            />
            <TotalBtn
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default RejectCreateModal;
