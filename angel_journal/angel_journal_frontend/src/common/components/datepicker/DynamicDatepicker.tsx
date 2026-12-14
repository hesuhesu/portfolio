import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import Select from 'react-select';
import { month, semester } from '../../types';
import SingleDatepicker from './SingleDatepicker';
import TotalBtn from '../basic/TotalBtn';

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
    if (!filterType) return;

    const today = dayjs();
    const baseYear = getBaseYear();

    if (filterType === 'month') {
      const month = today.month() + 1;
      const year = month >= 3 ? baseYear : baseYear + 1;

      setFilterValue(String(month).padStart(2, '0'));

      setValue(
        startDateName,
        dayjs(`${year}-${month}-01`).startOf('month').format('YYYY-MM-DD'),
      );
      setValue(
        endDateName,
        dayjs(`${year}-${month}-01`).endOf('month').format('YYYY-MM-DD'),
      );
    }

    if (filterType === 'semester') {
      // 현재가 속한 학기 자동 선택
      if (today.month() + 1 >= 3 && today.month() + 1 <= 8) {
        setFilterValue('1');
        setValue(startDateName, `${baseYear}-03-01`);
        setValue(
          endDateName,
          dayjs(new Date(baseYear, 8, 0)).format('YYYY-MM-DD'),
        );
      } else {
        setFilterValue('2');
        setValue(startDateName, `${baseYear}-09-01`);
        setValue(
          endDateName,
          dayjs(new Date(baseYear + 1, 2, 0)).format('YYYY-MM-DD'),
        );
      }
    }

    if (filterType === 'year') {
      setFilterValue(String(baseYear));
      setValue(startDateName, `${baseYear}-03-01`);
      setValue(
        endDateName,
        dayjs(new Date(baseYear + 1, 2, 0)).format('YYYY-MM-DD'),
      );
    }
  }, [filterType]);

  useEffect(() => {
    if (!filterType || !filterValue) return;

    const baseYear = getBaseYear();

    if (filterType === 'month') {
      const month = Number(filterValue);
      const baseYear = getBaseYear(); // 2025

      const year =
        month >= 3
          ? baseYear // 3~12월 → 학년도 시작 연도
          : baseYear + 1; // 1~2월 → 다음 해

      setValue(
        startDateName,
        dayjs(`${year}-${month}-01`).startOf('month').format('YYYY-MM-DD'),
      );
      setValue(
        endDateName,
        dayjs(`${year}-${month}-01`).endOf('month').format('YYYY-MM-DD'),
      );
    }

    if (filterType === 'semester') {
      if (filterValue === '1') {
        setValue(startDateName, `${baseYear}-03-01`);
        setValue(
          endDateName,
          dayjs(new Date(baseYear, 8, 0)).format('YYYY-MM-DD'),
        );
      }

      if (filterValue === '2') {
        setValue(startDateName, `${baseYear}-09-01`);
        setValue(
          endDateName,
          dayjs(new Date(baseYear + 1, 2, 0)).format('YYYY-MM-DD'),
        );
      }
    }

    if (filterType === 'year') {
      const year = Number(filterValue);

      setValue(startDateName, `${year}-03-01`);
      setValue(
        endDateName,
        dayjs(new Date(year + 1, 2, 0)).format('YYYY-MM-DD'),
      );
    }
  }, [filterValue]);

  const getYearOptions = () => {
    const today = dayjs();
    const year = today.year();

    // 3월 1일 이전이면 기준 연도는 작년
    const baseYear = today.isBefore(dayjs(`${year}-03-01`)) ? year - 1 : year;

    return Array.from({ length: 6 }, (_, i) => {
      const y = baseYear - i;
      return {
        label: String(y),
        value: String(y),
      };
    });
  };

  const getBaseYear = () => {
    const today = dayjs();
    const year = today.year();

    // 3월 1일 이전이면 전년도 학년도
    return today.isBefore(dayjs(`${year}-03-01`)) ? year - 1 : year;
  };

  const yearOptions = getYearOptions();

  return (
    <>
      <div className='filter_contents'>
        <span className='filter_text'>{name}</span>
        <Select
          classNamePrefix='my_custom_select'
          className={` ${filterClassName}`}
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
            menuPortal: (provided) => ({
              ...provided,
              zIndex: 99999,
            }),
            menuList: (provided) => ({
              ...provided,
              maxHeight: `${filterMaxHeight}px`,
              overflowY: 'auto',
            }),
          }}
          menuPortalTarget={document.body}
          menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
          menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
        />

        <Select
          classNamePrefix='my_custom_select'
          className={` ${filter2ClassName}`}
          isClearable={false}
          isSearchable={false}
          options={
            filterType === 'month'
              ? month
              : filterType === 'semester'
                ? semester
                : yearOptions
          }
          isDisabled={filterType === ''}
          placeholder={filter2PlaceHolder}
          value={
            (filterType === 'month'
              ? month
              : filterType === 'semester'
                ? semester
                : yearOptions
            ).find((opt) => opt.value === filterValue) ?? null
          }
          onChange={(option) => setFilterValue((option as Option)?.value ?? '')}
          noOptionsMessage={() => ''}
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
            menuPortal: (provided) => ({
              ...provided,
              zIndex: 99999,
            }),
            menuList: (provided) => ({
              ...provided,
              maxHeight: `${filter2MaxHeight}px`,
              overflowY: 'auto',
            }),
          }}
          menuPortalTarget={document.body}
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
