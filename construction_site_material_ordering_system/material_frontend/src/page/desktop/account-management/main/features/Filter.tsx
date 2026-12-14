import { useFormContext } from 'react-hook-form';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { GetAdmAccountApiForm } from '../../../../../interface/adm';

const Filter = () => {
  const { control } = useFormContext<GetAdmAccountApiForm>();

  return (
    <>
      <section className='main_filter mb-16px'>
        <CustomSelectUc
          control={control}
          name='gubun'
          options={[
            { value: '', label: '전체' },
            { value: '1', label: '대기' },
            { value: '2', label: '승인' },
            { value: '3', label: '거절' },
          ]}
          className='w-106px'
        />
      </section>
    </>
  );
};

export default Filter;
