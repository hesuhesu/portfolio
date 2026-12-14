import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { GetOwnerTreatmentSearchApiForm } from '../../../../interface/owner-treatment';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetOwnerTreatmentSearchApiForm) => void;
}) => {
  const { handleSubmit, watch, setValue } =
    useFormContext<GetOwnerTreatmentSearchApiForm>();

  const category = watch('category');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>분류</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                id='op1'
                checked={category === 'ALL'}
                onChange={() => setValue('category', 'ALL')}
              />
              <label htmlFor='op1'>전체</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op2'
                checked={category === 'DRUG'}
                onChange={() => setValue('category', 'DRUG')}
              />
              <label htmlFor='op2'>의약품</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op3'
                checked={category === 'QUASI'}
                onChange={() => setValue('category', 'QUASI')}
              />
              <label htmlFor='op3'>의약외품</label>
            </div>
          </div>
        </div>
        <div className='filter_contents'>
          {/* <span className='filter_text'>기간</span> */}
          <DynamicDatepicker shortButton2={true} />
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
