import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { GetStatisticsWaitSearchApiForm } from '../../../../interface/statistics';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatisticsWaitSearchApiForm) => void;
}) => {
  const { handleSubmit } = useFormContext<GetStatisticsWaitSearchApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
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
