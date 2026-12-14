/**
 * @file 업체 지시사항 목록 필터
 * @description 기간 프리셋 · 날짜 범위 · 검색어
 */
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../../common/components/button/SearchFilterActions';
import DateRangePicker from '../../../../../common/components/datepicker/DateRangePicker';
import CustomSelectC from '../../../../../common/components/selectbox/CustomSelectC';
import dayjs from 'dayjs';
import type { GetSpecialsCompanyInstructionsApiForm } from '../../../../../interfaces/업체지시사항';

const PERIOD_FILTER_OPTIONS = [
  { value: '1', label: '1개월' },
  { value: '', label: '전체' },
];

const buildOneMonthRange = () => ({
  startDate: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

const Filter = ({
  onSubmit,
  onReset,
  searchParams,
}: {
  onSubmit: (data: GetSpecialsCompanyInstructionsApiForm) => void;
  onReset: () => void;
  searchParams: GetSpecialsCompanyInstructionsApiForm;
}) => {
  const { register, handleSubmit, setValue, watch } =
    useFormContext<GetSpecialsCompanyInstructionsApiForm>();

  const [periodPreset, setPeriodPreset] = useState('1');

  // DateRangePicker는 폼 값을 바로 반영 (검색 전에도 프리셋 선택 시 기간 표시)
  const startDate = watch('startDate');
  const endDate = watch('endDate');

  // URL 기간 값과 프리셋 동기화
  useEffect(() => {
    const range = buildOneMonthRange();
    if (
      searchParams.startDate === range.startDate &&
      searchParams.endDate === range.endDate
    ) {
      setPeriodPreset('1');
      return;
    }
    if (!searchParams.startDate && !searchParams.endDate) {
      setPeriodPreset('');
    }
  }, [searchParams.startDate, searchParams.endDate]);

  /** 기간 프리셋 — 1개월 선택 시 1달 전 ~ 오늘로 DateRange 갱신 */
  const handlePeriodSelect = (value: string) => {
    setPeriodPreset(value);

    if (value === '1') {
      const range = buildOneMonthRange();
      setValue('startDate', range.startDate);
      setValue('endDate', range.endDate);
      return;
    }

    setValue('startDate', '');
    setValue('endDate', '');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_sec mb-20px'>
        <CustomSelectC
          key={`company-instructions-period-${periodPreset}`}
          options={PERIOD_FILTER_OPTIONS}
          value={periodPreset}
          onSelect={handlePeriodSelect}
          className='w-160px'
          selectLabel='기간'
        />
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onChange={({ startDate: nextStart, endDate: nextEnd }) => {
            setValue('startDate', nextStart ?? '');
            setValue('endDate', nextEnd ?? '');
            setPeriodPreset('');
          }}
        />
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-240px'
            placeholder='내용/지시사항 ID/작성자'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;
