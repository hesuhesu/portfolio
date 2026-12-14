import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { GetDiaryLogStatusApiForm } from '../../../../interface/diary';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { SchoolSubGradeClassName } from '../../../../common/components/schoolSubGradeClassName/schoolSubGradeClassName';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetDiaryLogStatusApiForm) => void;
}) => {
  const { getValues, watch, setValue, register, handleSubmit } =
    useFormContext<GetDiaryLogStatusApiForm>();

  const handleToggle = (field: keyof GetDiaryLogStatusApiForm) => {
    const current = getValues(field);
    setValue(field, current === 'true' ? 'false' : 'true');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <SchoolSubGradeClassName />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>대상</span>

          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op1'
              checked={watch('hasStudent') === 'true'}
              onChange={() => handleToggle('hasStudent')}
            />
            <label htmlFor='op1' className='login_label'>
              학생
            </label>
          </div>
          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op2'
              checked={watch('hasToCare') === 'true'}
              onChange={() => handleToggle('hasToCare')}
            />
            <label htmlFor='op2' className='login_label'>
              요보호
            </label>
          </div>
          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op3'
              checked={watch('hasSpecial') === 'true'}
              onChange={() => handleToggle('hasSpecial')}
            />
            <label htmlFor='op3' className='login_label'>
              특수반
            </label>
          </div>
          <div className='checkbox_group'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op4'
              checked={watch('hasWorker') === 'true'}
              onChange={() => handleToggle('hasWorker')}
            />
            <label htmlFor='op4' className='login_label'>
              교직원
            </label>
          </div>
        </div>
        <div className='filter_contents'>
          <DynamicDatepicker />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>상세증상</span>
          <input
            type='text'
            className='my_input w-180px'
            placeholder='입력하세요'
            {...register('symptom')}
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>처치 및 처방/ 이름</span>
          <input
            type='text'
            className='my_input w-260px mr-10px'
            placeholder='입력하세요'
            {...register('treatment')}
          />
          <input
            type='text'
            className='my_input w-200px'
            placeholder='이름으로 검색'
            {...register('name')}
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>처치자</span>
          <input
            type='text'
            className='my_input w-200px'
            placeholder='처치자 입력'
            {...register('treater')}
          />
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
