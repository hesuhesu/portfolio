import { useFormContext } from 'react-hook-form';
import { OrdersItemDocumentReq } from '../../interface/register';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { useState } from 'react';

type PropsType = {
  handleQuantityChange: (delta: number) => any;
  quantity: number;
};

export const OpenEarRegisterModal = ({
  handleQuantityChange,
  quantity,
}: PropsType) => {
  const { register, getValues, setValue, watch } =
    useFormContext<OrdersItemDocumentReq>();

  const [qty, setQty] = useState<number>(quantity);

  return (
    <>
      <tr>
        <th>주문서 작성일</th>
        <td colSpan={3} className="px-5px">
          <SingleDatepicker
            value={getValues('orderDate')}
            onChange={(date) => setValue('orderDate', date)}
          />
        </td>
      </tr>
      <tr>
        <th>주문업체명</th>
        <td className="px-5px">
          <input
            type="text"
            className="form-control"
            {...register('orderCompanyName')}
          />
        </td>
        <th>주문업체 연락처</th>
        <td className="px-5px">
          <input
            type="text"
            className="form-control"
            {...register('orderCompanyContact')}
          />
        </td>
      </tr>
      <tr>
        <th>고객명</th>
        <td className="px-5px">
          <input
            type="text"
            className="form-control"
            {...register('customerName')}
          />
        </td>
        <th>고객 생년월일</th>
        <td className="px-5px">
          <SingleDatepicker
            value={getValues('customerBirthdate')}
            onChange={(date) => setValue('customerBirthdate', date)}
          />
        </td>
      </tr>
      <tr>
        <th>주문수량</th>
        <td className="px-5px">
          <div className="input-group input_controller w-105px">
            <span
              className="input-group-text"
              onClick={(e) => {
                handleQuantityChange(-1);
                setQty(qty === 1 ? 1 : qty - 1);
              }}
              style={{
                cursor: 'pointer',
              }}
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_minus.svg'}
                alt="감소"
              />
            </span>
            <input type="text" className="form-control" value={qty} readOnly />
            <span
              className="input-group-text"
              onClick={(e) => {
                handleQuantityChange(1);
                setQty(qty + 1);
              }}
              style={{
                cursor: 'pointer',
              }}
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_plus.svg'}
                alt="증가"
              />
            </span>
          </div>
        </td>
        <th></th>
        <td></td>
      </tr>
      <tr className="h-328px">
        <th>세부 선택</th>
        <td colSpan={7}>
          <div>
            <table className="table table-bordered my_table mw-unset table_inner">
              <colgroup>
                <col className="wd-114px" />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center" colSpan={7}>
                    세부 선택
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="h-42px text-center">제품명</th>
                  <td colSpan={6} className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('productNameRight')}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <th className="h-42px text-center">색상</th>
                  <td colSpan={6} className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('openColor')}
                    />
                  </td>
                </tr>
                <tr>
                  {/** 114 * 100 */}
                  <th className="wd-100px h-85px text-center">리시버</th>
                  <td colSpan={6} className="px-5px">
                    <textarea
                      className="form-control h-74px"
                      {...register('openReceiverOutput')}
                    />
                  </td>
                </tr>
                <tr>
                  <th className="h-85px text-center">돔</th>
                  <td colSpan={6} className="px-5px">
                    <textarea
                      className="form-control h-74px"
                      {...register('openShellType')}
                    />
                  </td>
                </tr>
                <tr>
                  <th className="h-42px text-center">충전기 타입</th>
                  <td colSpan={6} className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('openBatteryType')}
                    />
                  </td>
                </tr>
                <tr>
                  <th className="h-42px text-center">이어몰드 제작</th>
                  <td colSpan={6}>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault1"
                        {...register('openBteType')}
                      />
                      <span className="ms-8px">
                        * 해당 제품과 이어몰드를 함께 주문 시, 체크
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </td>
      </tr>
    </>
  );
};
