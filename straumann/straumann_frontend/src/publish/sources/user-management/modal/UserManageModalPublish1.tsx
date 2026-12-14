import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import UserManagePublish from '../UserManagePublish';

const UserManageModalPublish1 = () => {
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
                  <td className='t-left'>고객</td>
                </tr>
                <tr>
                  <th>
                    거래처 코드<span className='required'>*</span>
                  </th>
                  <td className='t-left'>987654</td>
                </tr>
                <tr>
                  <th>
                    거래처명<span className='required'>*</span>
                  </th>
                  <td className='t-left'>(주)스트라우만</td>
                </tr>
                <tr>
                  <th>
                    대표자<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
                <tr>
                  <th>
                    담당자<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
                <tr>
                  <th>
                    연락처<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
                <tr>
                  <th>
                    메일 주소<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input type='email' className='my_input' />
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
                  <td className='t-left'>고객</td>
                </tr>
                <tr>
                  <th>
                    거래처 코드<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='거래처 코드를 입력해 주세요.'
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    거래처명<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='거래처명을 입력해 주세요.'
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    대표자<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='대표자를 입력해 주세요.'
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
                <tr>
                  <th>
                    연락처<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='연락처를 입력해 주세요.'
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    메일 주소<span className='required'>*</span>
                  </th>
                  <td className='t-left'>
                    <input
                      type='email'
                      className='my_input'
                      placeholder='메일 주소를 입력해 주세요.'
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

export default UserManageModalPublish1;
