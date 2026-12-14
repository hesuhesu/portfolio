/**
 * @file 업체 지시사항 등록
 */
import { FormProvider } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useCompanyInstructionRegister } from './hooks/useCompanyInstructionRegister';
import Table from './features/Table';

const Register = () => {
  const { form, handleSubmit, handleCancel, isPending } =
    useCompanyInstructionRegister();

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title back mb-26px'>
            <button
              className='back_btn'
              aria-label='목록으로 돌아가기'
              type='button'
              onClick={handleCancel}
            />
            업체 지시사항 등록
          </h3>
        </MotionExclude>
        <Table onSubmit={handleSubmit} onCancel={handleCancel} isPending={isPending} />
      </MotionPage>
    </FormProvider>
  );
};

export default Register;
