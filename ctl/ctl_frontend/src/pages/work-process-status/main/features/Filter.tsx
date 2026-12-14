import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import DateRangePicker from '../../../../common/components/datepicker/DateRangePicker';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import { GetProgressApiForm } from '../../../../interfaces/업무진행현황';
import {
  WORK_PROGRESS_DEGREE_OPTIONS,
  WORK_PROGRESS_STATUS_OPTIONS,
} from '../hooks/workProgressFilterOptions';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetProgressApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit, control, watch, setValue } =
    useFormContext<GetProgressApiForm>();

  const startDate = watch('startDate');
  const endDate = watch('endDate');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_sec mb-20px'>
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onChange={({ startDate: nextStartDate, endDate: nextEndDate }) => {
            setValue('startDate', nextStartDate ?? '');
            setValue('endDate', nextEndDate ?? '');
          }}
        />
        <CustomSelectUc
          control={control}
          name='degree'
          options={WORK_PROGRESS_DEGREE_OPTIONS}
          className='w-200px'
          selectLabel='위험도 등급'
        />
        <CustomSelectUc
          control={control}
          name='status'
          options={WORK_PROGRESS_STATUS_OPTIONS}
          className='w-200px'
          selectLabel='상태'
        />
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-280px'
            placeholder='INV No./수입자명'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;
