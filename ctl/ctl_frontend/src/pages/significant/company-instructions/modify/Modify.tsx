/**
 * @file 업체 지시사항 수정
 */
import { FormProvider } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useCompanyInstructionModify } from './hooks/useCompanyInstructionModify';
import Table from './features/Table';

const Modify = () => {
  const {
    item,
    isReady,
    form,
    handleSubmit,
    handleCancel,
    handleBack,
    isPending,
  } = useCompanyInstructionModify();

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title back mb-26px'>
            <button
              className='back_btn'
              aria-label='상세로 돌아가기'
              type='button'
              onClick={handleBack}
            />
            업체 지시사항 수정
          </h3>
        </MotionExclude>
        <Table
          item={item}
          isReady={isReady}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isPending={isPending}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default Modify;
