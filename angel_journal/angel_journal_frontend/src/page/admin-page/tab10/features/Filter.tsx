import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { GetOwnerMedicineRequestApiForm } from '../../../../interface/owner-medicine';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetOwnerMedicineRequestApiForm) => void;
}) => {
  const { register, handleSubmit, watch, setValue, control } =
    useFormContext<GetOwnerMedicineRequestApiForm>();

  const state = watch('state');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <DynamicDatepicker name='요청일자' />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>검색</span>
          <input
            type='text'
            className='my_input w-300px'
            placeholder='검색어를 입력해주세요.'
            {...register('keyword')}
          />
        </div>

        <div className='filter_contents'>
          <span className='filter_text'>진행사항</span>

          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op1'
              checked={state === '0'}
              onChange={() => {
                if (state === '0') {
                  setValue('state', '');
                } else {
                  setValue('state', '0');
                }
              }}
            />
            <label htmlFor='op1' className='login_label'>
              접수
            </label>
          </div>
          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op2'
              checked={state === '1'}
              onChange={() => {
                if (state === '1') {
                  setValue('state', '');
                } else {
                  setValue('state', '1');
                }
              }}
            />
            <label htmlFor='op2' className='login_label'>
              진행
            </label>
          </div>
          <div className='checkbox_group mr-15px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op3'
              checked={state === '2'}
              onChange={() => {
                if (state === '2') {
                  setValue('state', '');
                } else {
                  setValue('state', '2');
                }
              }}
            />
            <label htmlFor='op3' className='login_label'>
              승인
            </label>
          </div>
          <div className='checkbox_group mr-10px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op4'
              checked={state === '3'}
              onChange={() => {
                if (state === '3') {
                  setValue('state', '');
                } else {
                  setValue('state', '3');
                }
              }}
            />
            <label htmlFor='op4' className='login_label'>
              반려
            </label>
          </div>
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
