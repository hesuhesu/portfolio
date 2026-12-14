import { useFormContext } from 'react-hook-form';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { GetSiteV2ApiForm } from '../../../../../interface/site';
import { jwtInfo } from '../../../../../common/state';
import { useAtomValue } from 'jotai';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetSiteV2ApiForm) => void;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { control, handleSubmit, register } =
    useFormContext<GetSiteV2ApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section
        className={`main_filter mb-16px ${jwt?.hasCompany === false ? 'disable-layer' : ''}`}
      >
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
            placeholder='현장명/ 현장코드/ 대표 관리자'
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
