import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { get, useFormContext } from 'react-hook-form';
import Select from 'react-select';
import { month, semester } from '../../types';
import { schoolInfo } from '../../state';
import { useAtomValue } from 'jotai';
import {
  defaultGetSchoolSchoolOidClassApiForm,
  defaultGetSchoolSchoolOidGradeApiForm,
  GetSchoolSchoolOidClassApiForm,
  GetSchoolSchoolOidGradeApiForm,
} from '../../../interface/school';
import { useGetSchoolSchoolOidGrade } from '../../../hooks/school/useGetSchoolSchoolOidGrade';
import { useGetSchoolSchoolOidClass } from '../../../hooks/school/useGetSchoolSchoolOidClass';
import { yearChanging } from '../../utils/yearChanging';

interface Option {
  value: string;
  label: string;
}

export const SchoolSubGradeClassName = ({
  name = '학교급',
  filterClassName = 'filter_select w-120px mr-10px',
  filterDisabled = false,
  filterPlaceHolder = '선택',
  filterMaxHeight,
  filterName = 'schoolSub',
  filter2ClassName = 'filter_select w-120px mr-10px',
  filter2PlaceHolder = '학년',
  filter2MaxHeight,
  filter2Name = 'grade',
  filter3ClassName = 'filter_select w-120px mr-10px',
  filter3PlaceHolder = '반',
  filter3MaxHeight,
  filter3Name = 'className',
}: {
  name?: string;
  filterClassName?: string;
  filterDisabled?: boolean;
  filterMaxHeight?: number;
  filterPlaceHolder?: string;
  filterName?: string;
  filter2ClassName?: string;
  filter2MaxHeight?: number;
  filter2PlaceHolder?: string;
  filter2Name?: string;
  filter3ClassName?: string;
  filter3MaxHeight?: number;
  filter3PlaceHolder?: string;
  filter3Name?: string;
}) => {
  const school = useAtomValue(schoolInfo);

  const { watch, setValue } = useFormContext();

  const filterValue = watch(filterName);
  const filter2Value = watch(filter2Name);
  const filter3Value = watch(filter3Name);

  // 학년 데이터
  const [gradeSearchParams, setGradeSearchParams] =
    useState<GetSchoolSchoolOidGradeApiForm>({
      ...defaultGetSchoolSchoolOidGradeApiForm,
      schoolOid: school?.oid ?? null,
      schoolType: school?.type ?? '',
      year:
        yearChanging(dayjs().format('YYYY-MM-DD')) ??
        yearChanging(dayjs().format('YYYY-MM-DD')),
    });
  const { data: getSchoolSchoolOidGrade } =
    useGetSchoolSchoolOidGrade(gradeSearchParams);
  // 반 데이터
  const [classNameSearchParams, setClassNameSearchParams] =
    useState<GetSchoolSchoolOidClassApiForm>({
      ...defaultGetSchoolSchoolOidClassApiForm,
      schoolOid: school?.oid ?? null,
      schoolType: school?.type ?? '',
      schoolSub: filterValue ?? '',
      year:
        yearChanging(dayjs().format('YYYY-MM-DD')) ??
        yearChanging(dayjs().format('YYYY-MM-DD')),
    });
  const { data: getSchoolSchoolOidClass } = useGetSchoolSchoolOidClass(
    classNameSearchParams,
  );

  useEffect(() => {
    if (filterValue === undefined) return;

    setValue(filter2Name, '');
    setValue(filter3Name, '');

    setGradeSearchParams((prev) => ({
      ...prev,
      schoolSub: filterValue,
    }));
  }, [filterValue]);

  useEffect(() => {
    if (filter2Value === undefined) return;

    setValue(filter3Name, '');

    setClassNameSearchParams((prev) => ({
      ...prev,
      schoolSub: filterValue ?? '',
      grade: filter2Value,
    }));
  }, [filter2Value]);

  useEffect(() => {
    if (!school) return;

    setValue(filterName, '');
    setValue(filter2Name, '');
    setValue(filter3Name, '');

    setGradeSearchParams((prev) => ({
      ...prev,
      schoolOid: school.oid,
      schoolType: school.type,
      schoolSub: '',
    }));

    setClassNameSearchParams((prev) => ({
      ...prev,
      schoolOid: school.oid,
      schoolType: school.type,
      schoolSub: '',
      grade: '',
    }));
  }, [school]);

  const mySchoolList =
    school?.mySchoolSubList?.map((item) => ({
      label:
        item === 'K'
          ? '유치원'
          : item === 'E'
            ? '초등학교'
            : item === 'M'
              ? '중학교'
              : item === 'H'
                ? '고등학교'
                : item === 'S'
                  ? '특수학교'
                  : '사업체',
      value: item,
    })) || [];
  mySchoolList.unshift({ label: '선택', value: '' });

  const gradeOptions =
    getSchoolSchoolOidGrade?.map((item: string) => ({
      label: `${item}학년`,
      value: item,
    })) || [];
  gradeOptions.unshift({ label: '학년', value: '' });

  const classNameOptions =
    getSchoolSchoolOidClass?.map((item: string) => ({
      label: `${item}반`,
      value: item,
    })) || [];
  classNameOptions.unshift({ label: '반', value: '' });

  return (
    <>
      <span className='filter_text'>{name}</span>
      <Select
        classNamePrefix='my_custom_select'
        className={` ${filterClassName} z-index-501`}
        isClearable={false}
        isSearchable={false}
        options={mySchoolList}
        isDisabled={filterDisabled}
        placeholder={filterPlaceHolder}
        value={
          mySchoolList
            ? mySchoolList.find((opt) => opt.value === filterValue)
            : null
        }
        onChange={(option) =>
          setValue(filterName, (option as Option)?.value ?? '')
        }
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
        className={` ${filter2ClassName} z-index-501`}
        isClearable={false}
        isSearchable={false}
        options={gradeOptions}
        isDisabled={filterValue === ''}
        placeholder={filter2PlaceHolder}
        value={
          filter2Value === ''
            ? null
            : gradeOptions.find((opt: Option) => opt.value === filter2Value) ||
              null
        }
        onChange={(option) =>
          setValue(filter2Name, (option as Option)?.value ?? '')
        }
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

      <Select
        classNamePrefix='my_custom_select'
        className={` ${filter3ClassName} z-index-501`}
        isClearable={false}
        isSearchable={false}
        options={classNameOptions}
        isDisabled={!filter2Value}
        placeholder={filter3PlaceHolder}
        value={
          filter3Value === ''
            ? null
            : classNameOptions.find(
                (opt: Option) => opt.value === filter3Value,
              ) || null
        }
        onChange={(option) =>
          setValue(filter3Name, (option as Option)?.value ?? '')
        }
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
            maxHeight: `${filter3MaxHeight}px`,
            overflowY: 'auto',
          }),
        }}
        menuPortalTarget={document.body}
        menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
        menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
      />
    </>
  );
};
