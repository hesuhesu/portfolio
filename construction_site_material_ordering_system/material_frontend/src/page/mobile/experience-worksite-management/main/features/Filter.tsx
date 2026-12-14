import { useFormContext } from 'react-hook-form';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { GetSiteV2ApiForm } from '../../../../../interface/site';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetSiteV2ApiForm) => void;
}) => {
  const { control, handleSubmit, register } =
    useFormContext<GetSiteV2ApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='mo_filter_sec mb-16px'>
        <div className='flex_row_center g-10px'>
          <CustomSelectUc
            control={control}
            name='gubun'
            options={[
              { value: '', label: '전체' },
              { value: '1', label: '활성' },
              { value: '2', label: '비활성' },
            ]}
            className='w-106px'
          />
          <div className='sc_input_wrap w-260px'>
            <input
              type='text'
              className='my_input search_input'
              placeholder='현장명/현장코드/대표 관리자'
              {...register('keyword')}
            />
            <button
              className='search-btn-icon'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </section>
    </form>
  );
};
export default Filter;
