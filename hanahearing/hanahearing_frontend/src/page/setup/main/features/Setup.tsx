import { GetSystemSettingApiForm } from '../../interface/main';

const Setup = ({
  getSystemSetting,
  setSelectTab1Mode,
}: {
  getSystemSetting: GetSystemSettingApiForm;
  setSelectTab1Mode: (mode: number) => void;
}) => {
  const handleModify = () => setSelectTab1Mode(2);
  return (
    <div className="tab-content">
      <div className="card mycard">
        <div className="card-body">
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '305px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>세금계산서 발행일자(예치금)</th>
                  <td>매월 {getSystemSetting?.taxInvoiceIssueDay}일</td>
                </tr>
                {/* <tr>
                  <th>건강보험공단 팩스 번호</th>
                  <td>{getSystemSetting?.healthInsuranceFax}</td>
                </tr> */}
                <tr>
                  <th>카드 수수료</th>
                  <td>{getSystemSetting?.cardFeeRate}%</td>
                </tr>
                <tr>
                  <th>청구서 발행일자(세금계산서 발행일자-후입금)</th>
                  <td>매월 {getSystemSetting?.billIssueDay}일</td>
                </tr>
                <tr>
                  <th>월간 거래명세서 발행일자</th>
                  <td>매월 {getSystemSetting?.monthlyTransactionIssueDay}일</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex-center-end">
            <button
              className="btn btn-light color-2 w-90px btn_md"
              onClick={handleModify}
            >
              수정
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Setup;
