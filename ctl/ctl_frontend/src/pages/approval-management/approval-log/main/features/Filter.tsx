/**
 * @file 승인 로그 목록 필터
 * @description 기간 · 검색어(B/L·Invoice·요청자·승인자)
 */
import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../../common/components/button/SearchFilterActions';
import DateRangePicker from '../../../../../common/components/datepicker/DateRangePicker';
import type { GetCriticalLogApiForm } from '../../../../../interfaces/요청로그관련';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetCriticalLogApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit, watch, setValue } =
    useFormContext<GetCriticalLogApiForm>();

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
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-280px'
            placeholder='B/L No./Invoice No./요청자/승인자'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;
