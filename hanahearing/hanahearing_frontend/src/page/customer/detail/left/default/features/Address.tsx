import { CustomerAddress } from '../interface';

const Address = ({
  customerAddressList,
}: {
  customerAddressList: CustomerAddress[];
}) => {
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">주소</div>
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
        {customerAddressList?.length > 0 && (
          <div className="myaccordion_content light">
            <table className="table table-bordered my_table mw-unset mb-0">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
                <col />
              </colgroup>
              <tbody>
                {customerAddressList?.map((address, index) => {
                  return (
                    <>
                      <tr key={address.customerAddressId}>
                        <th
                          className={
                            address.defaultFlag ? 'border-blue-left' : ''
                          }
                        >
                          {address.addressType}
                          {address.defaultFlag && (
                            <span className="text-with-circle" />
                          )}
                        </th>
                        <td>
                          <div className="d-flex align-items-center px-5px">
                            <div
                              className="form-check"
                              style={{ marginBottom: '0', paddingLeft: '0' }}
                            >
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id={`flexRadioCheckDefault${index + 2}_1`}
                                checked={address.mailReceivableFlag}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`flexRadioCheckDefault${index + 2}_1`}
                              >
                                우편물 수신
                              </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>우편주소</th>
                        <td>{address.zipcode}</td>
                      </tr>
                      <tr>
                        <th>상세주소</th>
                        <td>{address.address?.replace('_', ' ') ?? ''}</td>
                      </tr>
                    </>
                  );
                })}
                {/* <tr>
                <th rowSpan={4}>주소1</th>
                <td>
                  <div className="d-flex align-items-center">
                    <div>집</div>
                    <div className="form-check ms-35px">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexRadioCheckDefault2"
                        checked
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault2"
                      >
                        우편물 수신
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td>78865</td>
              </tr>
              <tr>
                <td>
                  서울특별시 금천구 가산디지털1로
                  <br />
                  150
                </td>
              </tr>
              <tr>
                <td>D동 1908호</td>
              </tr> */}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Address;
