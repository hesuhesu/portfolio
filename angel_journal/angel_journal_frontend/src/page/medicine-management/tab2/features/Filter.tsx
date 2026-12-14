import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { GetMedicineStockApiForm } from '../../../../interface/medicine';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetMedicineStockApiForm) => void;
}) => {
  const { register, setValue, watch, control, handleSubmit } =
    useFormContext<GetMedicineStockApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <DynamicDatepicker />
        </div>
        <div className='filter_contents'>
          {/* <span className='filter_text'>기간</span>
          <SelectBox
            className='filter_select w-120px mr-10px'
            list={[
              { label: '약품명', value: 'MEDICINE' },
              { label: '증상', value: 'SYMPTOM' },
              { label: '비고', value: 'MEMO' },
            ]}
          />
          <SelectBox className='filter_select w-120px mr-10px' />
          <div className='input_btn_group g-5px'>
            <div className='flex_row'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-150px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  value={watch('startDate')}
                  onChange={(date) => setValue('startDate', date)}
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
                  value={watch('endDate')}
                  onChange={(date) => setValue('endDate', date)}
                />
              </div>
            </div>
          </div> */}
          <span className='filter_text'>검색</span>
          <SelectBox
            control={control}
            name='type'
            className='filter_select w-140px z-index-501'
            list={[
              { label: '약품명', value: 'MEDICINE' },
              { label: '증상', value: 'SYMPTOM' },
              { label: '비고', value: 'MEMO' },
            ]}
          />
          <input
            type='text'
            className='my_input w-230px me-10px'
            placeholder='검색어를 입력해주세요.'
            {...register('keyword')}
          />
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
