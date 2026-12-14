import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePostCompany } from '../../../../../hooks/company/usePostCompany';
import {
  defaultPostCompanyApiForm,
  PostCompanyApiForm,
} from '../../../../../interface/company';

const RegisterCompanyModal = () => {
  const { handleModal, resetModal } = useModal();

  const { register, handleSubmit } = useForm<PostCompanyApiForm>({
    defaultValues: defaultPostCompanyApiForm,
  });

  const { mutate: postCompany } = usePostCompany(4);

  const handleCancel = () => resetModal(2);

  const onSubmit = (data: PostCompanyApiForm) => {
    if (!data.companyName || !data.ceoName || !data.bizNumber || !data.email) {
      handleModal({
        isOpen: true,
        contents: '모든 항목을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: `${data.companyName} 회사 등록을 신청하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        postCompany(data, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(2);
            }
          },
        });
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <input
          type='text'
          className='my_input mb-12px'
          placeholder='회사명을 입력해주세요.'
          {...register('companyName')}
        />
        <input
          type='text'
          className='my_input mb-12px'
          placeholder='대표자명을 입력해주세요.'
          {...register('ceoName')}
        />
        <input
          type='text'
          className='my_input mb-12px'
          placeholder='사업자등록번호를 입력해주세요.'
          {...register('bizNumber')}
        />
        <input
          type='text'
          className='my_input'
          placeholder='담당자 E-Mail을 입력해주세요.'
          {...register('email')}
        />
      </section>
      <footer className='modal_footer'>
        <div className='flex_end g-6px'>
          <TotalBtn btnText='취소' className='grey2' onClick={handleCancel} />
          <TotalBtn
            btnText='신청'
            className='color1'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </>
  );
};

export default RegisterCompanyModal;
