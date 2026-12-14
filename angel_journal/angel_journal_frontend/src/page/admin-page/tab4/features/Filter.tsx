import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { GetOwnerUserAggregateSearchApiForm } from '../../../../interface/owner-user-aggregate';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetOwnerUserAggregateSearchApiForm) => void;
}) => {
  const { handleSubmit, watch, setValue } =
    useFormContext<GetOwnerUserAggregateSearchApiForm>();

  const useGender = watch('useGender');
  const term = watch('term');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>성별</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                id='gender_use'
                checked={useGender === 'true'}
                onChange={() => setValue('useGender', 'true')}
              />
              <label htmlFor='gender_use'>사용</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='gender_not_use'
                checked={useGender === 'false'}
                onChange={() => setValue('useGender', 'false')}
              />
              <label htmlFor='gender_not_use'>미사용</label>
            </div>
          </div>
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>기준</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                id='op3'
                checked={term === 'R'}
                onChange={() => setValue('term', 'R')}
              />
              <label htmlFor='op3'>실시간</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op4'
                checked={term === 'D'}
                onChange={() => setValue('term', 'D')}
              />
              <label htmlFor='op4'>일별</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op5'
                checked={term === 'M'}
                onChange={() => setValue('term', 'M')}
              />
              <label htmlFor='op5'>월별</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op6'
                checked={term === 'Y'}
                onChange={() => setValue('term', 'Y')}
              />
              <label htmlFor='op6'>학년도별</label>
            </div>
          </div>
        </div>
        <div className='filter_contents'>
          <DynamicDatepicker startDateName='fromDate' endDateName='toDate' />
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
