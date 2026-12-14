import { CustomerExtraInfo } from '../interface';

const Etc = ({
  customerExtraInfoList,
}: {
  customerExtraInfoList: CustomerExtraInfo[];
}) => {
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">기타정보</div>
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
        {customerExtraInfoList?.length > 0 && (
          <div className="myaccordion_content light">
            <table className="table table-bordered my_table mw-unset mb-0">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                {customerExtraInfoList?.map((info, index) => (
                  <tr key={info.customerExtraInfoId}>
                    <th>기타 정보 {index + 1}</th>
                    <td>{info.infoValue}</td>
                  </tr>
                ))}
                {/* Example static row, can be removed or modified as needed */}
                {/* <tr>
                <th>기타정보1</th>
                <td>
                  아드님<span className="sep_line"></span>
                  010-1234-5678
                </td>
              </tr> */}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Etc;
