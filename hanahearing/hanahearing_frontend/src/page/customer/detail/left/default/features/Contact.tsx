import { CustomerPhoneNumber } from '../interface';
import { formatPhoneNumber } from '../../../../../../common/utils/formatPhoneNumber';

const Contact = ({
  customerPhoneNumberList,
}: {
  customerPhoneNumberList: CustomerPhoneNumber[];
}) => {
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">연락처</div>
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
        {customerPhoneNumberList?.length > 0 && (
          <div className="myaccordion_content light">
            <table className="table table-bordered my_table mw-unset mb-0">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                {customerPhoneNumberList?.map((phone, index) => (
                  <tr key={phone.customerPhoneNumberId}>
                    <th className={phone.defaultFlag ? 'border-blue-left' : ''}>
                      {phone.phoneType}
                      {phone.defaultFlag && (
                        <span className="text-with-circle" />
                      )}
                    </th>
                    <td>{formatPhoneNumber(phone.number)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Contact;
