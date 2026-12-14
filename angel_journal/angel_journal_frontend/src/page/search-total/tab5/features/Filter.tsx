import { useAtomValue } from 'jotai';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import {
  GetStatisticsCategorySearchApiForm,
  GetStatisticsCategorySearchApiFormSelectedSymptoms,
} from '../../../../interface/statistics';
import { schoolInfo } from '../../../../common/state';
import { useFormContext } from 'react-hook-form';
import { usePopup } from '../../../home/main/hooks/usePopup';
import Select3Detail from '../popups/Select3Detail';
import Select3 from '../popups/Select3';
import { useEffect, useState } from 'react';

const Filter = ({
  onSubmit,
  rows,
  setRows,
}: {
  onSubmit: (data: GetStatisticsCategorySearchApiForm) => void;
  rows: GetStatisticsCategorySearchApiFormSelectedSymptoms[];
  setRows: React.Dispatch<
    React.SetStateAction<GetStatisticsCategorySearchApiFormSelectedSymptoms[]>
  >;
}) => {
  const school = useAtomValue(schoolInfo);

  const { popups, openPopup, closePopup } = usePopup();

  const { handleSubmit, register, control, setValue, watch } = useFormContext();
  useFormContext<GetStatisticsCategorySearchApiForm>();

  const schoolList = school?.mySchoolSubList?.map((item) => ({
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
  }));

  const [codeType, setCodeType] = useState<string>('');

  return (
    <>
      {popups.select3.show && popups.select3.position && (
        <Select3
          onClose={({
            mode,
            pos,
          }: {
            mode: number;
            pos: { x: number; y: number };
          }) => {
            if (mode === 2) {
              openPopup(
                'select3Detail',
                {
                  x: pos.x,
                  y: pos.y,
                },
                { ...rows },
              );
              return;
            }
            closePopup('select3');
          }}
          position={popups.select3.position}
          setCodeType={setCodeType}
        />
      )}
      {popups.select3Detail.show &&
        popups.select3Detail.position &&
        codeType && (
          <Select3Detail
            onClose={({
              mode,
              pos,
            }: {
              mode: number;
              pos: { x: number; y: number };
            }) => {
              // mode 1 => 이전으로 가기, mode 2 => 정상 선택
              if (mode === 1) {
                openPopup(
                  'select3',
                  {
                    x: pos.x,
                    y: pos.y,
                  },
                  { ...popups.select3Detail.data },
                );
                setCodeType('');
                return;
              }
              closePopup('select3Detail');
              setCodeType('');
            }}
            position={popups.select3Detail.position}
            data={codeType}
            setRows={setRows}
          />
        )}
      <form onSubmit={handleSubmit(onSubmit as any)}>
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBox
              control={control}
              className='filter_select w-150px'
              name='schoolSub'
              list={schoolList || []}
            />
          </div>
          {/*<div className='filter_contents line'>*/}
          {/*  <span className='filter_text'>성별</span>*/}
          {/*  <div className='radio_wrap'>*/}
          {/*    <div className='radio_group'>*/}
          {/*      <input*/}
          {/*        type='radio'*/}
          {/*        id='genderY'*/}
          {/*        value={'true'}*/}
          {/*        {...register('genderIncluded')}*/}
          {/*      />*/}
          {/*      <label htmlFor='genderY'>사용</label>*/}
          {/*    </div>*/}
          {/*    <div className='radio_group'>*/}
          {/*      <input*/}
          {/*        type='radio'*/}
          {/*        id='genderN'*/}
          {/*        value={'false'}*/}
          {/*        {...register('genderIncluded')}*/}
          {/*      />*/}
          {/*      <label htmlFor='genderN'>미사용</label>*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</div>*/}
          <div className='filter_contents line'>
            <span className='filter_text'>성별</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='gender_all'
                  checked={watch('genderRange') === 'ALL'}
                  onChange={() => setValue('genderRange', 'ALL')}
                />
                <label htmlFor='gender_all'>전체</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='gender_m'
                  checked={watch('genderRange') === 'M'}
                  onChange={() => setValue('genderRange', 'M')}
                />
                <label htmlFor='gender_m'>남</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='gender_f'
                  checked={watch('genderRange') === 'F'}
                  onChange={() => setValue('genderRange', 'F')}
                />
                <label htmlFor='gender_f'>여</label>
              </div>
            </div>
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>외부학생</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='externalStudentIncludedY'
                  value={'true'}
                  {...register('externalStudentIncluded')}
                />
                <label htmlFor='externalStudentIncludedY'>포함</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='externalStudentIncludedN'
                  value={'false'}
                  {...register('externalStudentIncluded')}
                />
                <label htmlFor='externalStudentIncludedN'>미포함</label>
              </div>
            </div>
          </div>
          <div className='filter_contents line'>
            <DynamicDatepicker />
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>계통 및 병명</span>
            {/* <SelectBoxPublish className='filter_select w-150px' /> */}
            <button
              className='health_select_btn'
              onClick={(e) =>
                openPopup('select3', {
                  x: e.clientX,
                  y: e.clientY,
                })
              }
            >
              <span>
                {rows?.length ? rows[0]?.symptomCategoryCodeName : '선택'}
              </span>
            </button>
            <TotalBtn
              btnText='검색'
              className='color2 w-70px filter_btn ml-5px'
              type='submit'
              onClick={handleSubmit(onSubmit as any)}
            />
          </div>
          <div className='filter_contents'>
            {rows?.map((item) => (
              <>
                <span key={item.oid}>{item.symptom}</span>
                <button
                  type='button'
                  className='delete_icon mlr-5px'
                  onClick={(e) => {
                    e.preventDefault();
                    setRows((prev) =>
                      prev.filter((row) => row.oid !== item.oid),
                    );
                  }}
                />
              </>
            ))}
          </div>
        </section>
      </form>
    </>
  );
};

export default Filter;
