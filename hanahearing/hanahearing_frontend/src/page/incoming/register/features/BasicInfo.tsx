import { useForm } from 'react-hook-form';
import {
  defaultPostIncomingApiForm,
  PostIncomingApiForm,
} from '../../interface/management';
import { useEffect } from 'react';

interface Data {
  ordersId: number;
  orderCode: string;
  chargeName: string;
  customerName: string;
  ordersAt: string;
}

const BasicInfo = ({
  handleOrderListSearch,
  incomingId,
  registerParams,
  setRegisterParams,
}: {
  handleOrderListSearch: () => void;
  incomingId: Data | null;
  registerParams: PostIncomingApiForm;
  setRegisterParams: React.Dispatch<React.SetStateAction<PostIncomingApiForm>>;
}) => {
  const { register, setValue } = useForm<PostIncomingApiForm>({
    defaultValues: defaultPostIncomingApiForm,
  });

  useEffect(() => {
    setValue('ordersNumber', incomingId?.orderCode || '');
    setValue('ordersAt', incomingId?.ordersAt || '');
    setRegisterParams({
      ...registerParams,
      ordersNumber: incomingId?.orderCode || '',
      ordersAt: incomingId?.ordersAt || '',
      ordersId: incomingId?.ordersId || 0,
    });
  }, [incomingId]);

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">기본정보</h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>입고번호</th>
                <td className="px-5px">
                  <input type="text" className="form-control" disabled />
                </td>
                <th>입고일자</th>
                <td className="px-5px">
                  <input
                    type="date"
                    className="form-control"
                    {...register('incomingDate')}
                    disabled
                  />
                </td>
              </tr>
              <tr>
                <th>담당자</th>
                <td className="px-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('userName')}
                    disabled
                  />
                </td>
                <th>주문서</th>
                <td>
                  <span
                    className="pill_status color-5 pointer"
                    onClick={handleOrderListSearch}
                  >
                    주문목록 불러오기
                  </span>
                </td>
              </tr>
              <tr>
                <th>주문번호</th>
                <td className="px-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('ordersNumber')}
                    disabled
                  />
                </td>
                <th>주문일시</th>
                <td className="px-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('ordersAt')}
                    disabled
                  />
                </td>
              </tr>
              <tr>
                <th className="border-blue-left">
                  비고
                  <span className="text-with-circle" />
                </th>
                <td className="px-5px" colSpan={3}>
                  <input
                    type="text"
                    className="form-control"
                    {...register('remark')}
                    onChange={(e) =>
                      setRegisterParams({
                        ...registerParams,
                        remark: e.target.value,
                      })
                    }
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;
