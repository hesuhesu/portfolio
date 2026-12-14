import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { getYearOptions } from '../../../../common/utils/getYearOptions';
import { GetExternalPersonListApiForm } from '../../../../interface/external-person';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetExternalPersonListApiForm) => void;
}) => {
  const { handleSubmit, control, register } =
    useFormContext<GetExternalPersonListApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>학년도</span>
          <SelectBox
            control={control}
            name='year'
            className='filter_select z-index-501'
            list={getYearOptions(6)}
          />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>구분</span>
          <SelectBox
            control={control}
            name='type'
            className='filter_select z-index-501'
            list={[
              { label: '전체', value: '' },
              { label: '외부학생', value: 'ES' },
              { label: '기타외부인', value: 'EP' },
            ]}
          />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>대상</span>
          <SelectBox
            control={control}
            name='target'
            className='filter_select z-index-501'
            list={[
              { label: '전체', value: '' },
              { label: '요보호', value: 'CARE' },
              { label: '특수반', value: 'SPECIAL' },
              { label: '건강상태', value: 'HEALTH_MEMO' },
              { label: '주의사항', value: 'CAUTION' },
            ]}
          />
        </div>
        <div className='filter_contents line'>
          <span className='filter_text'>이름</span>
          <input
            type='text'
            className='my_input w-170px'
            placeholder='이름을 입력해주세요.'
            {...register('name')}
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>상태</span>
          <input
            type='text'
            className='my_input w-170px'
            placeholder='건강상태, 주의사항'
            {...register('state')}
          />
          <TotalBtn
            btnText='검색'
            type='submit'
            className='color2 w-70px filter_btn'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default Filter;
