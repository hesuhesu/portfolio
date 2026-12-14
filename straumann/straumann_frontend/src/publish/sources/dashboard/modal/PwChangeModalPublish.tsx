import { useState } from 'react';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';

const PwChangeModalPublish = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [showPassword3, setShowPassword3] = useState(false);

  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='비밀번호를 변경하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <CommonModalPublish
        title='비밀번호 변경'
        className='w-370px'
        children={
          <>
            <div className='input_wrap mb-20px'>
              <p className='input_label f-15px'>
                현재 비밀번호<span className='required'>*</span>
              </p>
              <div className='input-group'>
                <input
                  className='my_input login pw'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='현재 비밀번호를 입력해 주세요.'
                />
                <span
                  className='pw_icon'
                  role='button'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <img
                    src={
                      showPassword
                        ? `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-closed-icon.svg`
                        : `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-open-icon.svg`
                    }
                    alt={showPassword ? 'Hide password' : 'Show password'}
                  />
                </span>
              </div>
            </div>
            <div className='input_wrap mb-20px'>
              <p className='input_label f-15px'>
                신규 비밀번호<span className='required'>*</span>
              </p>
              <div className='input-group'>
                <input
                  className='my_input login pw'
                  type={showPassword2 ? 'text' : 'password'}
                  placeholder='신규 비밀번호를 입력해 주세요.'
                />
                <span
                  className='pw_icon'
                  role='button'
                  onClick={() => setShowPassword2(!showPassword2)}
                >
                  <img
                    src={
                      showPassword2
                        ? `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-closed-icon.svg`
                        : `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-open-icon.svg`
                    }
                    alt={showPassword2 ? 'Hide password' : 'Show password'}
                  />
                </span>
              </div>
            </div>
            <div className='input_wrap mb-4px'>
              <p className='input_label f-15px'>
                비밀번호 확인<span className='required'>*</span>
              </p>
              <div className='input-group'>
                <input
                  className='my_input login pw'
                  type={showPassword3 ? 'text' : 'password'}
                  placeholder='신규 비밀번호를 다시 입력해 주세요.'
                />
                <span
                  className='pw_icon'
                  role='button'
                  onClick={() => setShowPassword3(!showPassword3)}
                >
                  <img
                    src={
                      showPassword3
                        ? `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-closed-icon.svg`
                        : `${
                            import.meta.env.VITE_URL_PATH
                          }/assets/icons/pw-open-icon.svg`
                    }
                    alt={showPassword3 ? 'Hide password' : 'Show password'}
                  />
                </span>
              </div>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <div className='flex_row_center g-8px'>
              <TotalBtnPublish btnText='취소' className='grey1' />
              <TotalBtnPublish btnText='저장' className='color1' />
            </div>
          </div>
        }
      />
    </>
  );
};

export default PwChangeModalPublish;
