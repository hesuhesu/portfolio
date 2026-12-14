import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { SchoolSubGradeClassName } from '../../../../common/components/schoolSubGradeClassName/schoolSubGradeClassName';
import { GetUsageStatusStudentHealthConsultationApiForm } from '../../../../interface/usage-status';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetUsageStatusStudentHealthConsultationApiForm) => void;
}) => {
  const { handleSubmit, register } =
    useFormContext<GetUsageStatusStudentHealthConsultationApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <SchoolSubGradeClassName />
          <input
            type='text'
            className='my_input w-260px'
            placeholder='이름을 입력해주세요.'
            {...register('name')}
          />
        </div>
        {/* <div className='filter_contents line'>
          <span className='filter_text'>성별</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input type='radio' id='op1' name='options1' />
              <label htmlFor='op1'>사용</label>
            </div>
            <div className='radio_group'>
              <input type='radio' id='op2' name='options1' />
              <label htmlFor='op2'>미사용</label>
            </div>
          </div>
        </div> */}
        <div className='filter_contents'>
          <DynamicDatepicker />
          <TotalBtn
            btnText='검색'
            className='color2 w-70px filter_btn'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default Filter;
