import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { GetOwnerAdminSettingsUserSearchApiForm } from '../../../../interface/owner-admin-settings';

const Filter = ({
  onSubmit,
  fetchRealUser,
}: {
  onSubmit: (data: GetOwnerAdminSettingsUserSearchApiForm) => void;
  fetchRealUser: any;
}) => {
  const { register, control, handleSubmit } =
    useFormContext<GetOwnerAdminSettingsUserSearchApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>검색어</span>
          {/* <SelectBox
            className='filter_select w-120px mr-10px z-index-501'
            list={[
              { label: '학교명', value: '학교명' },
              { label: '아이디', value: '아이디' },
              { label: '이름', value: '이름' },
              { label: '핸드폰번호', value: '핸드폰번호' },
              { label: '관리자 메모', value: '관리자 메모' },
            ]}
          /> */}
          <input
            type='text'
            className='my_input w-260px'
            placeholder='검색어를 입력해주세요.'
            {...register('keyword')}
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>사용 여부</span>
          <SelectBox
            control={control}
            name='dbsts'
            className='filter_select w-120px z-index-501'
            list={[
              { label: '전체', value: '' },
              { label: '사용 중', value: 'A' },
              { label: '사용 해지', value: 'D' },
            ]}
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
