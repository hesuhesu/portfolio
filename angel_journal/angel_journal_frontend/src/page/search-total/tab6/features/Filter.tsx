import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import { schoolInfo } from '../../../../common/state';
import { GetStatisticsEventApiForm } from '../../../../interface/statistics';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatisticsEventApiForm) => void;
}) => {
  const school = useAtomValue(schoolInfo);

  const { register, handleSubmit, control } =
    useFormContext<GetStatisticsEventApiForm>();

  const schoolList = school?.mySchoolSubList?.map((item) => ({
    label:
      item === 'K'
        ? '유치원'
        : item === 'E'
          ? '초등학교'
          : item === 'M'
            ? '중학교'
            : item === 'H'
              ? '고등학교'
              : item === 'S'
                ? '특수학교'
                : '사업체',
    value: item,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>대상</span>
          <SelectBox
            control={control}
            className='filter_select w-150px'
            name='schoolSub'
            list={schoolList || []}
          />
        </div>
        <div className='filter_contents line'>
          <DynamicDatepicker />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>검색</span>
          {/* <SelectBoxPublish className='filter_select w-150px' /> */}
          <input
            type='text'
            className='my_input w-300px'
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
