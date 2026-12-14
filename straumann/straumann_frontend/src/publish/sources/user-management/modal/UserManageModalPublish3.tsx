import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import PaginationPublish from '../../../common/components/pagination/PaginationPublish';
import UserManagePublish from '../UserManagePublish';

const UserManageModalPublish3 = () => {
  return (
    <>
      <CommonModalPublish
        title='담당 거래처 목록'
        className='m_md'
        children={
          <>
            <article className='modal_user_info mb-15px'>
              <div className='u_info_wrap'>
                아이디<span>a123456</span>
              </div>
              <div className='u_info_wrap'>
                이름<span>최영업</span>
              </div>
            </article>
            <p className='total mb-10px'>
              검색기록 <b className='point'>20</b>건
            </p>

            <table className='my_table web mb-5px'>
              <colgroup>
                <col style={{ width: '32%' }} />
                <col style={{ width: '40%' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>거래처 코드</th>
                  <th>거래처명</th>
                  <th>담당자</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr key={item}>
                    <td>123456</td>
                    <td className='t-left'>(주)스트라우만</td>
                    <td>김고객</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        }
        footer={
          <div className='contents_bottom_wrap'>
            <PaginationPublish />

            <div className='web-bottom_btns_wrap right'>
              <TotalBtnPublish className='color1' btnText='확인' />
            </div>
          </div>
        }
      />

      <UserManagePublish />
    </>
  );
};

export default UserManageModalPublish3;
