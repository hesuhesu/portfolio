/**
 * @file 메인 대시보드 진행중인 업무 필터
 * @description 등급 · 승인상태 · 긴급여부 · 기간 · B/L No.
 */
import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import DateRangePicker from '../../../../common/components/datepicker/DateRangePicker';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import type { GetDashboardWorksApiForm } from '../../../../interfaces/대시보드';
import {
  DASHBOARD_WORKS_DEGREE_OPTIONS,
  DASHBOARD_WORKS_EMERGENCY_OPTIONS,
  DASHBOARD_WORKS_STATUS_OPTIONS,
} from '../hooks/dashboardWorksFilterOptions';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetDashboardWorksApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit, control, watch, setValue } =
    useFormContext<GetDashboardWorksApiForm>();

  const startDate = watch('startDate');
  const endDate = watch('endDate');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_sec mb-20px'>
        <CustomSelectUc
          control={control}
          name='degree'
          options={DASHBOARD_WORKS_DEGREE_OPTIONS}
          className='w-160px'
          selectLabel='등급'
        />
        <CustomSelectUc
          control={control}
          name='status'
          options={DASHBOARD_WORKS_STATUS_OPTIONS}
          className='w-186px'
          selectLabel='승인상태'
        />
        <CustomSelectUc
          control={control}
          name='isEmergency'
          options={DASHBOARD_WORKS_EMERGENCY_OPTIONS}
          className='w-186px'
          selectLabel='긴급여부'
        />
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
            className='my_input w-240px'
            placeholder='B/L No.'
            {...register('billOfLandingNumber')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;
