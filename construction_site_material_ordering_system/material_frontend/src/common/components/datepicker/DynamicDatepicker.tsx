import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import Select from 'react-select';
import { month, semester } from '../../types';
import TotalBtn from '../basic/TotalBtn';
import SingleDatepicker from './SingleDatepicker';

interface Option {
  value: string;
  label: string;
}

const filter = [
  { label: '월별', value: 'month' },
  { label: '학기별', value: 'semester' },
  { label: '학년도별', value: 'year' },
];

export const DynamicDatepicker = ({
  name = '기간',
  filterClassName = 'filter_select w-120px mr-10px',
  filterPlaceHolder = '선택',
  filterMaxHeight,
  filterDisabled = false,
  filter2ClassName = 'filter_select w-120px mr-10px',
  filter2PlaceHolder = '선택',
  filter2MaxHeight,
  startDateName = 'startDate',
  endDateName = 'endDate',
  format = 'date',
  dateDisabled = false,
  date2Disabled = false,
  shortButton = false,
  shortButton2 = false,
}: {
  name?: string;
  filterClassName?: string;
  filterDisabled?: boolean;
  filterMaxHeight?: number;
  filterPlaceHolder?: string;
  filter2ClassName?: string;
  filter2MaxHeight?: number;
  filter2PlaceHolder?: string;
  startDateName?: string;
  endDateName?: string;
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  dateDisabled?: boolean;
  date2Disabled?: boolean;
  shortButton?: boolean;
  shortButton2?: boolean;
}) => {
  const { watch, setValue } = useFormContext();

  const [filterType, setFilterType] = useState<string>('');
  const [filterValue, setFilterValue] = useState<string>('');

  useEffect(() => {
    const today = dayjs();
    const year = today.year();
    const monthNum = today.month() + 1; // dayjs 는 0부터 시작하므로 +1

    if (filterType === 'month') {
      setValue(startDateName, dayjs().startOf('month').format('YYYY-MM-DD'));
      setValue(endDateName, dayjs().endOf('month').format('YYYY-MM-DD'));
      setFilterValue(dayjs().format('MM'));
    } else if (filterType === 'semester') {
      // 1학기: 3~8월
      if (monthNum >= 3 && monthNum <= 8) {
        setFilterValue('1');
        setValue(
          startDateName,
          dayjs(`${year}-03-01`).startOf('day').format('YYYY-MM-DD'),
        );
        setValue(
          endDateName,
          dayjs(new Date(year, 7, 0)) // 8월 마지막
            .endOf('day')
            .format('YYYY-MM-DD'),
        );
      }
      // 2학기: 9~12월 → 올해(9~12) 시작, 내년 2월 종료
      else if (monthNum >= 9 && monthNum <= 12) {
        setFilterValue('2');
        setValue(
          startDateName,
          dayjs(`${year}-09-01`).startOf('day').format('YYYY-MM-DD'),
        );
        setValue(
          endDateName,
          dayjs(new Date(year + 1, 2, 0)) // 다음 해 2월 마지막
            .endOf('day')
            .format('YYYY-MM-DD'),
        );
      }
      // 1~2월 → 작년 2학기
      else if (monthNum === 1 || monthNum === 2) {
        setFilterValue('2');
        setValue(
          startDateName,
          dayjs(`${year - 1}-09-01`)
            .startOf('day')
            .format('YYYY-MM-DD'),
        );
        setValue(
          endDateName,
          dayjs(new Date(year, 2, 0)) // 올해 2월 마지막
            .endOf('day')
            .format('YYYY-MM-DD'),
        );
      }
    } else if (filterType === 'year') {
      const year = dayjs().year();
      setFilterValue(String(year));

      setValue(
        startDateName,
        dayjs(`${year}-03-01`).startOf('day').format('YYYY-MM-DD'),
      );
      setValue(
        endDateName,
        dayjs(new Date(year + 1, 2, 0)) // 다음 해 2월 마지막
          .endOf('day')
          .format('YYYY-MM-DD'),
      );
    }
  }, [filterType]);

  useEffect(() => {
    const year = dayjs().year();

    if (filterType === 'month' && filterValue) {
      const month = parseInt(filterValue, 10);
      setValue(
        startDateName,
        dayjs(`${year}-${month}-01`).startOf('month').format('YYYY-MM-DD'),
      );
      setValue(
        endDateName,
        dayjs(`${year}-${month}-01`).endOf('month').format('YYYY-MM-DD'),
      );
    } else if (filterType === 'semester' && filterValue) {
      // 1학기
      if (filterValue === '1') {
        setValue(
          startDateName,
          dayjs(`${year}-03-01`).startOf('day').format('YYYY-MM-DD'),
        );
        setValue(
          endDateName,
          dayjs(new Date(year, 7, 0)) // 8월 마지막
            .endOf('day')
            .format('YYYY-MM-DD'),
        );
      }

      // 2학기
      else if (filterValue === '2') {
        setValue(
          startDateName,
          dayjs(`${year}-09-01`).startOf('day').format('YYYY-MM-DD'),
        );
        setValue(
          endDateName,
          dayjs(new Date(year + 1, 2, 0)) // 다음 해 2월 마지막
            .endOf('day')
            .format('YYYY-MM-DD'),
        );
      }
    } else if (filterType === 'year' && filterValue) {
      const yearVal = parseInt(filterValue, 10);

      setValue(
        startDateName,
        dayjs(`${yearVal}-03-01`).startOf('day').format('YYYY-MM-DD'),
      );
      setValue(
        endDateName,
        dayjs(new Date(yearVal + 1, 2, 0)) // 다음 해 2월 마지막
          .endOf('day')
          .format('YYYY-MM-DD'),
      );
    }
  }, [filterValue]);

  return (
    <>
      <div className='filter_contents'>
        <span className='filter_text'>{name}</span>
        <Select
          classNamePrefix='my_custom_select'
          className={` ${filterClassName} z-index-501`}
          isClearable={false}
          isSearchable={false}
          options={filter}
          isDisabled={filterDisabled}
          placeholder={filterPlaceHolder}
          value={filter ? filter.find((opt) => opt.value === filterType) : null}
          onChange={(option) => setFilterType((option as Option)?.value ?? '')}
          components={{
            DropdownIndicator: () => (
              <svg
                width='18'
                height='18'
                viewBox='0 0 18 18'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                style={{ width: '18px', marginRight: '13px' }}
              >
                <path
                  d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                  stroke='#666666'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            ),
            IndicatorSeparator: () => null,
          }}
          styles={{
            menuList: (provided) => ({
              ...provided,
              maxHeight: `${filterMaxHeight}px`,
              overflowY: 'auto',
            }),
          }}
          menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
          menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
        />

        <Select
          classNamePrefix='my_custom_select'
          className={` ${filter2ClassName} z-index-501`}
          isClearable={false}
          isSearchable={false}
          options={
            filterType === 'month'
              ? month
              : filterType === 'semester'
                ? semester
                : [
                    { label: '2025', value: '2025' },
                    { label: '2024', value: '2024' },
                    { label: '2023', value: '2023' },
                    { label: '2022', value: '2022' },
                    { label: '2021', value: '2021' },
                  ]
          }
          isDisabled={filterType === ''}
          placeholder={filter2PlaceHolder}
          value={
            (filterType === 'month'
              ? month
              : filterType === 'semester'
                ? semester
                : [
                    { label: '2025', value: '2025' },
                    { label: '2024', value: '2024' },
                    { label: '2023', value: '2023' },
                    { label: '2022', value: '2022' },
                    { label: '2021', value: '2021' },
                  ]
            ).find((opt) => opt.value === filterValue) ?? null
          }
          onChange={(option) => setFilterValue((option as Option)?.value ?? '')}
          components={{
            DropdownIndicator: () => (
              <svg
                width='18'
                height='18'
                viewBox='0 0 18 18'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                style={{ width: '18px', marginRight: '13px' }}
              >
                <path
                  d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                  stroke='#666666'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            ),
            IndicatorSeparator: () => null,
          }}
          styles={{
            menuList: (provided) => ({
              ...provided,
              maxHeight: `${filter2MaxHeight}px`,
              overflowY: 'auto',
            }),
          }}
          menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
          menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
        />
        <div className='input_btn_group g-5px'>
          <div className='flex_row'>
            <div className='input_date_group'>
              <span className='date_icon' />

              <SingleDatepicker
                className='my_input w-150px h-44px custom-input-form'
                placeholder='날짜 선택'
                value={watch(startDateName)}
                onChange={(date) =>
                  setValue(startDateName, dayjs(date).format('YYYY-MM-DD'))
                }
                format={format}
                disabled={dateDisabled}
              />
            </div>
          </div>
          <span className=''>-</span>
          <div className='flex_row'>
            <div className='input_date_group'>
              <span className='date_icon' />
              <SingleDatepicker
                className='my_input w-150px h-44px custom-input-form'
                placeholder='날짜 선택'
                value={watch(endDateName)}
                onChange={(date) =>
                  setValue(endDateName, dayjs(date).format('YYYY-MM-DD'))
                }
                format={format}
                disabled={date2Disabled}
              />
            </div>
          </div>
        </div>
      </div>
      {shortButton && (
        <>
          <TotalBtn
            btnText='1주일'
            className='line w-70px h-44px filter_btn'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(7, 'day').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
          <TotalBtn
            btnText='1개월'
            className='line w-70px h-44px filter_btn me-8px'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
          <TotalBtn
            btnText='3개월'
            className='line w-70px h-44px filter_btn me-8px'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
        </>
      )}
      {shortButton2 && (
        <>
          <TotalBtn
            btnText='1주일'
            className='line w-70px h-44px filter_btn'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(7, 'day').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
          <TotalBtn
            btnText='1개월'
            className='line w-70px h-44px filter_btn me-8px'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
          <TotalBtn
            btnText='3개월'
            className='line w-70px h-44px filter_btn me-8px'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
          <TotalBtn
            btnText='12개월'
            className='line w-70px h-44px filter_btn me-8px'
            onClick={() => {
              setValue(
                startDateName,
                dayjs().subtract(12, 'month').format('YYYY-MM-DD'),
              );
              setValue(endDateName, dayjs().format('YYYY-MM-DD'));
            }}
          />
        </>
      )}
    </>
  );
};
