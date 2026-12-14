import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { GetVendorFormList, PutVendorIdApiForm } from '../../../../../interface/vendor';
import {
  useExperienceDeleteVendorId,
  useExperiencePutVendorId,
} from '../../_local/worksiteLocalHooks';

const ExperienceModifyVendorModal = ({ item }: { item: GetVendorFormList }) => {
  const { handleModal, resetModal } = useModal();
  const { mutate: putVendorId } = useExperiencePutVendorId(3);
  const { mutate: deleteVendorId } = useExperienceDeleteVendorId(3);

  const { register, handleSubmit, getValues } = useForm<PutVendorIdApiForm>({
    defaultValues: { ...item, id: item.vendorId },
  });

  const onSubmit = (data: PutVendorIdApiForm) => {
    if (!data.vendorName?.trim() || !data.managerEmail?.trim()) {
      handleModal({
        isOpen: true,
        className: 'title_pr15 w-400px',
        title: '❗️필수 항목을 입력하세요.',
        contents: '필수 항목을 모두 입력해 주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: `${data.vendorName} 거래처를 수정하시겠습니까?`,
      type: 'select',
      depth: 2,
      callback: () => {
        putVendorId(getValues(), {
          onSuccess: (res: any) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(1);
            }
          },
        });
      },
    });
  };

  const handleDeleteVendor = () => {
    handleModal({
      isOpen: true,
      contents: '거래처를 삭제하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        deleteVendorId(item.vendorId, {
          onSuccess: (res: any) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(1);
            }
          },
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        <div className='flex-center'>
          <label className='modal_label w-106px mb-8px'>
            거래처명<span className='required'>*</span>
          </label>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='거래처명을 입력해 주세요.'
            {...register('vendorName')}
          />
        </div>
        <div className='flex-center'>
          <label className='modal_label w-106px mb-8px'>대표자명</label>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='대표자명을 입력해 주세요.'
            {...register('ceoName')}
          />
        </div>
        <div className='flex-center'>
          <label className='modal_label w-106px mb-8px'>담당자명</label>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='담당자명을 입력해 주세요.'
            {...register('managers')}
          />
        </div>
        <div className='flex-center'>
          <label className='modal_label w-106px mb-8px'>휴대폰</label>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='휴대폰 번호를 입력해 주세요.'
            {...register('managerPhone')}
          />
        </div>
        <div className='flex-center'>
          <label className='modal_label w-106px mb-8px'>
            이메일<span className='required'>*</span>
          </label>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='이메일을 입력해 주세요.'
            {...register('managerEmail')}
          />
        </div>
        <div className='flex-center align-items-start'>
          <label className='modal_label w-106px mb-8px'>비고</label>
          <div className='my_textarea_wrap' style={{ width: '100%' }}>
            <textarea
              className='my_textarea mod'
              placeholder='비고'
              style={{ minHeight: '100px' }}
              {...register('description')}
            ></textarea>
          </div>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_between'>
          <p className='ml-5px mt-5px'>
            <span className='required'>*</span>&nbsp;는&nbsp;
            <strong className='bold'>필수</strong>&nbsp;입력 항목입니다.
          </p>
          <div className='flex_end g-8px'>
            <TotalBtn
              btnText='삭제'
              className='red'
              onClick={handleDeleteVendor}
            />
            <TotalBtn
              btnText='수정하기'
              className='grey1'
              type='submit'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </footer>
    </form>
  );
};

export default ExperienceModifyVendorModal;
