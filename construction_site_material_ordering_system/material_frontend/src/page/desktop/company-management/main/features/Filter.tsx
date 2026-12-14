import { useFormContext } from 'react-hook-form';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { GetAdmCompanyApiForm } from '../../../../../interface/adm';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetAdmCompanyApiForm) => void;
}) => {
  const { register, handleSubmit, control } =
    useFormContext<GetAdmCompanyApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='main_filter mb-16px'>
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
            placeholder='회사명/회사코드/대표자'
            {...register('keyword')}
          />
          <button
            className='search-btn-icon'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default Filter;
