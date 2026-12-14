import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';

const VendorsModalPublish1 = () => {
  return (
    <>
      <CommonModalPublish
        title='업체 수정'
        className='m_md'
        children={
          <>
            <div className='grid_2_wrap g-20px'>
              <label className='flex_col g-8px' htmlFor='companyName'>
                <span className='grid_label'>업체명</span>
                <input
                  type='text'
                  id='companyName'
                  name='companyName'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='code'>
                <span className='grid_label'>코드</span>
                <input
                  type='text'
                  id='code'
                  name='code'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='businessNumber'>
                <span className='grid_label'>사업자번호</span>
                <input
                  type='text'
                  id='businessNumber'
                  name='businessNumber'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='manager'>
                <span className='grid_label'>담당자</span>
                <input
                  type='text'
                  id='manager'
                  name='manager'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='phone'>
                <span className='grid_label'>연락처</span>
                <input
                  type='text'
                  id='phone'
                  name='phone'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='email'>
                <span className='grid_label'>이메일</span>
                <input
                  type='email'
                  id='email'
                  name='email'
                  className='my_input grid_input'
                />
              </label>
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

      <CommonModalPublish
        title='업체 등록'
        className='m_md'
        children={
          <>
            <div className='grid_2_wrap g-20px'>
              <label className='flex_col g-8px' htmlFor='companyName'>
                <span className='grid_label'>업체명</span>
                <input
                  type='text'
                  id='companyName'
                  name='companyName'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='code'>
                <span className='grid_label'>코드</span>
                <input
                  type='text'
                  id='code'
                  name='code'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='businessNumber'>
                <span className='grid_label'>사업자번호</span>
                <input
                  type='text'
                  id='businessNumber'
                  name='businessNumber'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='manager'>
                <span className='grid_label'>담당자</span>
                <input
                  type='text'
                  id='manager'
                  name='manager'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='phone'>
                <span className='grid_label'>연락처</span>
                <input
                  type='text'
                  id='phone'
                  name='phone'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='email'>
                <span className='grid_label'>이메일</span>
                <input
                  type='email'
                  id='email'
                  name='email'
                  className='my_input grid_input'
                />
              </label>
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

export default VendorsModalPublish1;
