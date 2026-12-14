import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { TARGET_OPTIONS } from '../../../../common/types';
import { useGetCommcode } from '../../../../hooks/commcode/useGetCommcode';
import { GetOwnerRoomSearchApiForm } from '../../../../interface/owner-room';

interface FilterProps {
  onSubmit: (data: GetOwnerRoomSearchApiForm) => void;
}

const Filter = ({ onSubmit }: FilterProps) => {
  const { register, handleSubmit, watch, setValue, control } =
    useFormContext<GetOwnerRoomSearchApiForm>();
  const targets = watch('targets') || [];
  const region = watch('region');
  const gender = watch('gender');

  // 지역 목록 조회
  const { data: regionData } = useGetCommcode('REGION');
  const regionOptions = useMemo(() => {
    const options = [{ label: '전체', value: '' }];
    if (regionData && Array.isArray(regionData)) {
      regionData.forEach((item: any) => {
        options.push({
          label: item.codeValue || item.code,
          value: item.code,
        });
      });
    }
    return options;
  }, [regionData]);

  useEffect(() => {
    if (region !== '') setValue('regionKeyword', '');
  }, [region]);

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
    <section className='filter_wrap'>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* 대상 체크박스 */}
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

        {/* 성별 라디오 */}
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

        {/* 기간 선택 */}
        <div className='filter_contents'>
          <DynamicDatepicker
            format='date'
            startDateName='startDate'
            endDateName='endDate'
          />
          <TotalBtn
            btnText='검색'
            type='submit'
            className='color2 w-70px filter_btn'
          />
        </div>
      </form>
    </section>
  );
};

export default Filter;
