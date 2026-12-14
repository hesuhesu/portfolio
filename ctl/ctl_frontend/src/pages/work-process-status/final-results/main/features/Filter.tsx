/**
 * @file 최종 결과지 목록 필터
 * @description 생성일 기간 · Invoice No. 검색
 */
import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../../common/components/button/SearchFilterActions';
import DateRangePicker from '../../../../../common/components/datepicker/DateRangePicker';
import type { GetResultsApiForm } from '../../../../../interfaces/최종결과지';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetResultsApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit, watch, setValue } =
    useFormContext<GetResultsApiForm>();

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
            placeholder='Invoice No.'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;
