import type { GetSmsCustomerListFranchiseIdFormItem } from '../../../../../../page/sms/interface';

/** 고객 검색 입력 + AI 후보 라디오 목록. */
export const CustomerRow = ({
  selectedCustomerName,
  customerOptions,
  requestId,
  resolvedCustomerId,
  onOpenSearch,
  onSelectCustomer,
}: {
  selectedCustomerName: string;
  customerOptions: GetSmsCustomerListFranchiseIdFormItem[];
  requestId: number | undefined;
  resolvedCustomerId: number | null;
  onOpenSearch: () => void;
  onSelectCustomer: (customer: GetSmsCustomerListFranchiseIdFormItem) => void;
}) => (
  <>
    <tr>
      <th rowSpan={customerOptions.length > 0 ? 2 : 1}>고객</th>
      <td className="p-4px">
        <form className="frm_row">
          <input
            type="text"
            className="form-control"
            placeholder="고객명을 선택해주세요."
            readOnly
            value={selectedCustomerName}
            onClick={onOpenSearch}
          />
          <button
            type="button"
            className="btn btn-success color-2 w-80px btn_sm ms-10px"
            onClick={onOpenSearch}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
              alt=""
            />
            검색
          </button>
        </form>
      </td>
    </tr>
    {customerOptions.length > 0 && (
      <tr>
        <td className="p-4px">
          {/* 고객 후보는 최대 3개 높이만 노출하고 나머지는 스크롤로 확인 */}
          <div
            className="table_scroll pe-4px"
            style={{ maxHeight: '126px', overflowY: 'auto' }}
          >
            <table className="table table-bordered my_table mw-unset w-100 mb-0">
              <tbody>
                {customerOptions.map((customer) => {
                  const customerId = Number(customer.customerId ?? 0);
                  const isSelected = resolvedCustomerId === customerId;
                  const radioId = `ai-candidate-${requestId ?? 'none'}-${customerId}`;
                  return (
                    <tr key={String(customerId)}>
                      <td className="p-4px">
                        <div className="frm_row gap-10px">
                          <input
                            type="text"
                            className="form-control"
                            value={customer.defaultNumber ?? ''}
                            readOnly
                          />
                          <input
                            type="text"
                            className="form-control w-100px"
                            value={customer.name ?? ''}
                            readOnly
                          />
                          <div className="form-check">
                            <input
                              type="radio"
                              name={`ai-candidate-${requestId ?? 'none'}`}
                              id={radioId}
                              className="form-check-input"
                              checked={isSelected}
                              onChange={() => onSelectCustomer(customer)}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={radioId}
                            >
                              선택
                            </label>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </td>
      </tr>
    )}
  </>
);
