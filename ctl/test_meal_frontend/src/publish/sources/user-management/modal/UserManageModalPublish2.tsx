import { useState } from 'react';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import DateSinglePicker from '../../../common/components/datepicker/DateSinglePicker';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const UserManageModalPublish2 = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'비밀번호를 초기화 하시겠습니까?'}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={
          '비밀번호가 초기화 되었습니다.\n비밀번호 변경은 좌측 하단 마이페이지에서 변경하실 수 있습니다.'
        }
        showTwoBtns
      />

      <CommonModalPublish
        title='마이페이지 수정'
        className='m_md'
        children={
          <>
            <div className='grid_2_wrap g-20px'>
              <label className='flex_col g-8px' htmlFor='name'>
                <span className='grid_label'>이름</span>
                <input
                  type='text'
                  id='name'
                  name='name'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='userId'>
                <span className='grid_label'>아이디</span>
                <input
                  type='text'
                  id='userId'
                  name='userId'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-8px'>
                <span className='grid_label'>직책</span>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '팀장' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
              </div>
              <div className='flex_col g-8px'>
                <span className='grid_label'>부서</span>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '플랫폼개발팀' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
              </div>
              <label className='flex_col g-8px' htmlFor='email'>
                <span className='grid_label'>이메일</span>
                <input
                  type='email'
                  id='email'
                  name='email'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='phone'>
                <span className='grid_label'>전화번호</span>
                <input
                  type='text'
                  id='phone'
                  name='phone'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-8px'>
                <p className='grid_label'>입사일</p>
                <DateSinglePicker inputClassName='single_date' disabled />
              </div>
              <label className='flex_col g-8px' htmlFor='lastAccess'>
                <span className='grid_label'>전화번호</span>
                <input
                  type='text'
                  id='lastAccess'
                  name='lastAccess'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-8px' htmlFor='password'>
                <span className='grid_label'>비밀번호</span>
                <div className='input-group'>
                  <input
                    id='password'
                    name='password'
                    className='my_input grid_input pw'
                    type={showPassword ? 'text' : 'password'}
                    autoComplete='current-password'
                  />
                  <span
                    className='pw_icon'
                    role='button'
                    tabIndex={0}
                    aria-label={
                      showPassword ? '비밀번호 숨기기' : '비밀번호 표시'
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <img
                      src={
                        showPassword
                          ? `${import.meta.env.VITE_BASE_URL}/assets/icons/pw-closed-icon.svg`
                          : `${import.meta.env.VITE_BASE_URL}/assets/icons/pw-open-icon.svg`
                      }
                      alt={showPassword ? 'Hide password' : 'Show password'}
                    />
                  </span>
                </div>
              </label>
              <div className='flex_col g-8px'>
                <p className='grid_label'>최근 접속</p>
                <DateSinglePicker inputClassName='single_date' disabled />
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

      <CommonModalPublish
        title='마이페이지'
        className='m_md'
        children={
          <>
            <div className='table_wrap table_border'>
              <table className='my_table col_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '31.3%' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '31.3%' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>이름</th>
                    <td>김이현</td>
                    <th>아이디</th>
                    <td>kim.leehyun</td>
                  </tr>
                  <tr>
                    <th>직책</th>
                    <td>팀장</td>
                    <th>부서</th>
                    <td>플랫폼개발팀</td>
                  </tr>
                  <tr>
                    <th>입사일</th>
                    <td>2000.10.10</td>
                    <th>전화번호</th>
                    <td>010-2514-5582</td>
                  </tr>
                  <tr>
                    <th>비밀번호</th>
                    <td>****</td>
                    <th>최근 접속</th>
                    <td>2026.05.29 09:42</td>
                  </tr>
                  <tr>
                    <th>이메일</th>
                    <td colSpan={3}>kim.leehyun@ctl.co.kr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        }
        footer={
          <div className='flex_row_between_center'>
            <TotalBtnPublish
              btnText='비밀번호 변경'
              className='line plr-12px'
            />
            <div className='flex_row_center g-10px'>
              <TotalBtnPublish btnText='취소' className='lightgrey' />
              <TotalBtnPublish btnText='수정' className='grey1' />
            </div>
          </div>
        }
      />
    </>
  );
};

export default UserManageModalPublish2;
