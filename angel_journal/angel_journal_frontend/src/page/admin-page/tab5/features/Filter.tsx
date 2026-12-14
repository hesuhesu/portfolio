import { useAtomValue } from 'jotai';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { GetOwnerSymptomSearchApiForm } from '../../../../interface/owner-symptom';
import { regionInfo } from '../../../../common/state';
import { useFormContext } from 'react-hook-form';
import { useEffect, useMemo } from 'react';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetOwnerSymptomSearchApiForm) => void;
}) => {
  const regionAtom = useAtomValue(regionInfo);
  const { register, handleSubmit, watch, setValue, control } =
    useFormContext<GetOwnerSymptomSearchApiForm>();

  const useGender = watch('useGender');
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

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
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
        <div className='filter_contents line'>
          <span className='filter_text mr-20px'>성별</span>
          <div className='radio_wrap'>
            <div className='radio_group'>
              <input
                type='radio'
                id='op1'
                checked={useGender === 'true'}
                onChange={() => setValue('useGender', 'true')}
              />
              <label htmlFor='op1'>사용</label>
            </div>
            <div className='radio_group'>
              <input
                type='radio'
                id='op2'
                checked={useGender === 'false'}
                onChange={() => setValue('useGender', 'false')}
              />
              <label htmlFor='op2'>미사용</label>
            </div>
          </div>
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
