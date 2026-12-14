import { useFormContext } from 'react-hook-form';
import { OrdersItemDocumentReq } from '../../interface/register';

const SendProductModal = () => {
  const { register, setValue, watch } = useFormContext<OrdersItemDocumentReq>();

  return (
    <>
      <tr>
        <th>주문배송(배송수단)</th>
        <td colSpan={3}>
          <div className="d-flex gap-18px mb-12px mt-10px">
            <div className="form-check ps-0">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault81"
                checked={watch('deliveryMethod') === '택배'}
                onChange={() => setValue('deliveryMethod', '택배')}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault81">
                택배
              </label>
            </div>
            <div className="form-check ps-0">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckChecked82"
                checked={watch('deliveryMethod') === '퀵서비스'}
                onChange={() => setValue('deliveryMethod', '퀵서비스')}
              />
              <label className="form-check-label" htmlFor="flexCheckChecked82">
                퀵서비스
              </label>
            </div>
            <div className="form-check ps-0">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckChecked83"
                checked={watch('deliveryMethod') === '고속/KTX'}
                onChange={() => setValue('deliveryMethod', '고속/KTX')}
              />
              <label className="form-check-label" htmlFor="flexCheckChecked83">
                고속/KTX
              </label>
            </div>
            <div className="form-check ps-0 color-777">
              *택배를 제외한 다른 배송수단은 유상배송입니다.
            </div>
          </div>
        </td>
      </tr>
      <tr className="h-85px">
        <th>기타 요청사항</th>
        <td className="px-5px" colSpan={3}>
          <textarea
            className="form-control h-74px"
            {...register('additionalRequests')}
          />
        </td>
      </tr>
    </>
  );
};

export default SendProductModal;
