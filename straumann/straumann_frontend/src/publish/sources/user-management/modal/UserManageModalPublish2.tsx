import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import UserManagePublish from '../UserManagePublish';

const UserManageModalPublish2 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='선택한 계정을 삭제하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={`선택한 계정의 비밀번호를\n초기화 하시겠습니까?`}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='해당 계정 정보를 수정하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='계정을 등록하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <CommonModalPublish
        title='사용자 계정 수정'
        className='m_md'
        children={
          <>
            <table className='my_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>분류</th>
                  <td className='t-left'>직원</td>
                </tr>
                <tr>
                  <th>직무</th>
                  <td className='t-left'>영업담당자</td>
                </tr>
                <tr>
                  <th>
                    아이디<span className='required'>*</span>
                  </th>
                  <td className='t-left'>a1256789</td>
                </tr>
                <tr>
                  <th>
                    담당자<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
              </tbody>
            </table>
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

      <CommonModalPublish
        title='사용자 계정 등록'
        className='m_md'
        children={
          <>
            <table className='my_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>분류</th>
                  <td className='t-left'>직원</td>
                </tr>
                <tr>
                  <th>직무</th>
                  <td className='t-left'>영업담당자</td>
                </tr>
                <tr>
                  <th>
                    아이디<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='아이디를 입력해 주세요.'
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    담당자<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='담당자를 입력해 주세요.'
                    />
                  </td>
                </tr>
              </tbody>
            </table>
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

      <UserManagePublish />
    </>
  );
};

export default UserManageModalPublish2;
