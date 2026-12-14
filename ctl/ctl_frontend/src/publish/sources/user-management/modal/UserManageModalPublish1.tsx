import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';

const UserManageModalPublish1 = () => {
  return (
    <>
      <CommonModalPublish
        title='사용자 추가'
        className='m_md'
        children={
          <>
            <div className='grid_2_wrap g-20px'>
              <label className='flex_col g-8px' htmlFor='userId'>
                <span className='grid_label'>아이디</span>
                <input
                  type='text'
                  id='userId'
                  name='userId'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='name'>
                <span className='grid_label'>이름</span>
                <input
                  type='text'
                  id='name'
                  name='name'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='department'>
                <span className='grid_label'>부서</span>
                <input
                  type='text'
                  id='department'
                  name='department'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='position'>
                <span className='grid_label'>직책</span>
                <input
                  type='text'
                  id='position'
                  name='position'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-8px'>
                <span className='grid_label'>상태</span>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '활성' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
              </div>
            </div>
          </>
        }
        footer={
          <div className='flex_row_center flex_end g-10px'>
            <TotalBtnPublish btnText='취소' className='lightgrey' />
            <TotalBtnPublish btnText='저장' className='color1' />
          </div>
        }
      />
    </>
  );
};

export default UserManageModalPublish1;
