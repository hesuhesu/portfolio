import { useFormContext } from 'react-hook-form';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { GetInquiryListApiForm } from '../../../../../interface/inquiry';

const Filter = () => {
  const { control } = useFormContext<GetInquiryListApiForm>();

  return (
    <>
      <section className='mo_filter_sec mb-14px'>
        <CustomSelectUc
          options={[
            { value: '1', label: '전체' },
            { value: '2', label: '완료' },
            { value: '3', label: '대기' },
          ]}
          control={control}
          name={'gubun'}
          className='w-106px'
        />
      </section>
    </>
  );
};

export default Filter;
