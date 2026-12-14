import { useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { regionInfo } from '../../../../common/state';
import { TARGET_OPTIONS } from '../../../../common/types';
import { GetOwnerMedicineSearchApiForm } from '../../../../interface/owner-medicine';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetOwnerMedicineSearchApiForm) => void;
}) => {
  const regionAtom = useAtomValue(regionInfo);
  const { register, handleSubmit, watch, setValue, control } =
    useFormContext<GetOwnerMedicineSearchApiForm>();
  const targets = watch('targets') || [];
  const gender = watch('gender');
  const region = watch('region');

  useEffect(() => {
    if (region !== '') setValue('regionKeyword', '');
  }, [region]);

  const regionOptions = useMemo(() => {
    const options = [{ label: '전체', value: '' }];
    if (regionAtom && Array.isArray(regionAtom)) {
      regionAtom.forEach((item: any) => {
        options.push({
          label: item.codeValue || item.code,
          value: item.code,
        });
      });
    }
    return options;
  }, [regionAtom]);

  const handleTargetChange = (value: string, checked: boolean) => {
    if (checked) {
      setValue('targets', [...targets, value]);
    } else {
      setValue(
        'targets',
        targets.filter((t) => t !== value),
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>대상</span>
          {TARGET_OPTIONS.map((opt) => (
            <div key={opt.value} className='checkbox_group mr-15px'>
              <input
                type='checkbox'
                className='my_checkbox'
                id={`target_${opt.value}`}
                checked={targets.includes(opt.value)}
                onChange={(e) =>
                  handleTargetChange(opt.value, e.target.checked)
                }
              />
              <label htmlFor={`target_${opt.value}`} className='login_label'>
                {opt.label}
              </label>
            </div>
          ))}
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>성별</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                id='gender_use'
                checked={watch('useGender')}
                onChange={() => setValue('useGender', true)}
              />
              <label htmlFor='gender_use'>사용</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='gender_not_use'
                checked={!watch('useGender')}
                onChange={() => setValue('useGender', false)}
              />
              <label htmlFor='gender_not_use'>미사용</label>
            </div>
          </div>
        </div>
        {/*<div className='filter_contents line'>*/}
        {/*  <span className='filter_text'>성별</span>*/}
        {/*  <div className='radio_wrap'>*/}
        {/*    <div className='radio_group'>*/}
        {/*      <input*/}
        {/*        type='radio'*/}
        {/*        id='gender_all'*/}
        {/*        checked={gender === 'ALL'}*/}
        {/*        onChange={() => setValue('gender', 'ALL')}*/}
        {/*      />*/}
        {/*      <label htmlFor='gender_all'>전체</label>*/}
        {/*    </div>*/}
        {/*    <div className='radio_group'>*/}
        {/*      <input*/}
        {/*        type='radio'*/}
        {/*        id='gender_m'*/}
        {/*        checked={gender === 'M'}*/}
        {/*        onChange={() => setValue('gender', 'M')}*/}
        {/*      />*/}
        {/*      <label htmlFor='gender_m'>남</label>*/}
        {/*    </div>*/}
        {/*    <div className='radio_group'>*/}
        {/*      <input*/}
        {/*        type='radio'*/}
        {/*        id='gender_f'*/}
        {/*        checked={gender === 'F'}*/}
        {/*        onChange={() => setValue('gender', 'F')}*/}
        {/*      />*/}
        {/*      <label htmlFor='gender_f'>여</label>*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</div>*/}
        <div className='filter_contents line'>
          <span className='filter_text'>약품</span>
          <SelectBox className='filter_select w-120px mr-10px' />
          <input
            type='text'
            className='my_input w-200px'
            placeholder='검색어를 입력해주세요.'
          />
        </div>
        {/* 지역 선택 */}
        <div className='filter_contents'>
          <span className='filter_text'>지역</span>
          <SelectBox
            control={control}
            name='region'
            list={regionOptions}
            className='filter_select w-120px mr-10px z-index-501'
          />
          <input
            type='text'
            className='my_input w-200px'
            placeholder='검색어를 입력해주세요.'
            {...register('regionKeyword')}
            disabled={region !== ''}
          />
        </div>
        <div className='filter_contents'>
          <DynamicDatepicker />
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
