import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { GetCommunityQnaListApiForm } from '../../../../interface/community';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetCommunityQnaListApiForm) => void;
}) => {
  const { control, register, handleSubmit, watch, setValue } =
    useFormContext<GetCommunityQnaListApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>설정</span>
          <SelectBox
            control={control}
            name='searchType'
            className='filter_select w-200px z-index-501'
            list={[
              { label: '제목+내용+댓글', value: 'ALL' },
              { label: '제목', value: 'TITLE' },
              { label: '내용', value: 'CONTENT' },
              { label: '댓글', value: 'REPLY' },
              { label: '제목+내용', value: 'TITLE_CONTENT' },
            ]}
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>검색어</span>
          <input
            type='text'
            className='my_input w-300px mr-20px'
            placeholder='검색어를 입력하세요.'
            {...register('keyword')}
          />
          <div className='checkbox_group mr-10px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='op1'
              checked={watch('showMyPostsOnly') === 'true'}
              onChange={(e) => {
                const isChecked = e.target.checked;
                const value = isChecked ? 'true' : 'false';
                setValue('showMyPostsOnly', value);
              }}
            />
            <label htmlFor='op1' className='login_label'>
              내 문의글 보기
            </label>
          </div>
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
