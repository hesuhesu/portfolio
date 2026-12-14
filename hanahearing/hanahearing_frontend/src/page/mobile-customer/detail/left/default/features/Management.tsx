import { CustomerInfo } from '../interface';

const Management = ({ customerInfo }: { customerInfo: CustomerInfo }) => {
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">관리</div>
          <div className="myaccordion_toolbar">
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        <div className="myaccordion_content light">
          <table className="table table-bordered my_table mw-unset mb-0">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>이메일</th>
                <td>{customerInfo?.email ?? '-'}</td>
              </tr>
              <tr>
                <th>참고사항</th>
                <td>{customerInfo?.remarks}</td>
              </tr>
              <tr>
                <th>가입경로</th>
                <td>{customerInfo?.referralSourceDetail ?? '-'}</td>
              </tr>
              <tr>
                <th>담당매장</th>
                <td>{customerInfo?.franchiseName ?? '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Management;
