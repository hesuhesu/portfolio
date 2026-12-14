import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import UserManagePublish from '../UserManagePublish';

const UserManageModalPublish4 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='등록한 파일을 업로드 하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <CommonModalPublish
        title='마스터 파일 등록'
        className='m_md'
        children={
          <>
            <table className='my_table col_table mb-12px'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>마스터 파일</th>
                  <td>
                    <div className='flex_row_center g-6px'>
                      <input
                        type='text'
                        className='my_input file'
                        placeholder='파일을 업로드 해주세요.'
                        readOnly
                      />
                      <TotalBtnPublish
                        btnText='첨부파일'
                        className='color2 file w-70px h-34px'
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className='guide_wrap'>
              <h5 className='guide_title'>확인</h5>
              <ul className='guide_list'>
                <li>Customer Master 엑셀 파일을 업로드 할 수 있습니다.</li>
                <li>
                  업로드 한 파일은 사이트 내 사용자 계정 데이터에 반영됩니다.
                </li>
              </ul>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='파일 업로드' className='color1 upload' />
          </div>
        }
      />

      <UserManagePublish />
    </>
  );
};

export default UserManageModalPublish4;
