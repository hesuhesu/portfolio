import { useFormContext } from 'react-hook-form';
import { PatchOwnerBannerApiForm } from '../../../../interface/banner';

const Filter = () => {
  const { setValue, watch } = useFormContext<PatchOwnerBannerApiForm>();

  const count = watch('count'); // 현재 count 값

  return (
    <section className='filter_wrap'>
      <div className='filter_contents'>
        <span className='filter_text'>사용 배너</span>

        <div className='radio_wrap'>
          <div className='radio_group'>
            <input
              type='radio'
              id='op1'
              name='options1'
              checked={Number(count) === 1}
              onChange={() => setValue('count', '1')}
            />
            <label htmlFor='op1'>1단 배너</label>
          </div>

          <div className='radio_group'>
            <input
              type='radio'
              id='op2'
              name='options1'
              checked={Number(count) === 2}
              onChange={() => setValue('count', '2')}
            />
            <label htmlFor='op2'>2단 배너</label>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Filter;
