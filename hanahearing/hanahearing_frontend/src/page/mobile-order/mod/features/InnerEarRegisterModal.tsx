import { useFormContext } from 'react-hook-form';
import { OrdersItemDocumentReq } from '../../interface/register';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { htrSizes } from '../../../../common/utils/htrSizes';
import {
  INNER_EAR_FACEPLATE_COLOR_OPTIONS,
  INNER_EAR_GAIN_OPTIONS,
  INNER_EAR_SHELL_COLOR_OPTIONS,
} from '../../../order/constants/innerEarProductOptions';

const InnerEarRegisterModal = () => {
  const { register, getValues, setValue, watch } =
    useFormContext<OrdersItemDocumentReq>();

  return (
    <>
      <tr>
        <th>주문서 작성일</th>
        <td className="px-5px">
          <SingleDatepicker
            value={getValues('orderDate')}
            onChange={(date) => setValue('orderDate', date)}
          />
        </td>
        <th>보조금 신청여부</th>
        <td>
          <div className="d-flex gap-18px">
            <div className="form-check ps-0">
              <input
                type="checkbox"
                id="flexCheckDefault1"
                className="form-check-input"
                checked={watch('isAssistanceApplied') === 'Y'}
                onChange={() => setValue('isAssistanceApplied', 'Y')}
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                신청
              </label>
            </div>
            <div className="form-check ps-0">
              <input
                type="checkbox"
                id="flexCheckChecked2"
                className="form-check-input"
                checked={watch('isAssistanceApplied') === 'N'}
                onChange={() => setValue('isAssistanceApplied', 'N')}
              />
              <label className="form-check-label" htmlFor="flexCheckChecked2">
                미신청
              </label>
            </div>
          </div>
        </td>
      </tr>
      <tr>
        <th>출고요청 일자</th>
        <td className="px-5px">
          {/* <input
                    type="date"
                    className="form-control w-314px"
                    value="2024-12-01"
                  /> */}
          <SingleDatepicker
            value={getValues('deliveryRequestDate')}
            onChange={(date) => setValue('deliveryRequestDate', date)}
          />
        </td>
        <th></th>
        <td></td>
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
        <td className="px-5px" colSpan={3}>
          <SingleDatepicker
            value={getValues('customerBirthdate')}
            onChange={(date) => setValue('customerBirthdate', date)}
          />
        </td>
      </tr>
      <tr className="h-184px">
        <th>피팅요청 값</th>
        <td colSpan={4}>
          <div className="d-flex gap-18px mb-12px mt-10px">
            <div className="form-check ps-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="flexCheckHasExperience"
                checked={watch('hasHearingAidExperience') === '유'}
                onChange={() => setValue('hasHearingAidExperience', '유')}
              />
              <label
                className="form-check-label"
                htmlFor="flexCheckHasExperience"
              >
                유
              </label>
            </div>
            <div className="form-check ps-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="flexCheckNoExperience"
                checked={watch('hasHearingAidExperience') === '무'}
                onChange={() => setValue('hasHearingAidExperience', '무')}
              />
              <label
                className="form-check-label"
                htmlFor="flexCheckNoExperience"
              >
                무
              </label>
            </div>
            <div className="form-check ps-0 color-777">
              *보청기 사용 경험 여부
            </div>
          </div>

          <table className="table table-bordered my_table mw-unset table_inner">
            <colgroup>
              <col style={{ width: '13.78%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-center">청각검사표</th>
                <th className="text-center">125</th>
                <th className="text-center">250</th>
                <th className="text-center">500</th>
                <th className="text-center">1K</th>
                <th className="text-center">1.5K</th>
                <th className="text-center">2K</th>
                <th className="text-center">3K</th>
                <th className="text-center">4K</th>
                <th className="text-center">6K</th>
                <th className="text-center">8k</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="text-center">R</th>
                {htrSizes.map((size) => (
                  <td key={size} className="text-center px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(`htr${size}` as keyof OrdersItemDocumentReq)}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <th className="text-center">L</th>
                {htrSizes.map((size) => (
                  <td key={size} className="text-center px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(`htl${size}` as keyof OrdersItemDocumentReq)}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
      <tr className="h-470px">
        <th>
          주문제품
          <br />및<br />
          옵션사항
        </th>
        <td colSpan={4}>
          <div className="flex-center-between gap-15px">
            {/* <div className="w-50">
              <table className="table table-bordered my_table mw-unset table_inner">
                <colgroup>
                  <col style={{ width: '114px' }} />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th className="text-center" colSpan={2}>
                      Rt
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="text-center">제품명</th>
                    <td className="px-5px">
                      <input
                        type="text"
                        className="form-control"
                        {...register('productNameRight')}
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th className="text-center">쉘 형태</th>
                    <td className="h-70px">
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault3"
                            checked={watch('shellType') === 'IIC'}
                            onChange={() => setValue('shellType', 'IIC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault3"
                          >
                            IIC
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked4"
                            checked={watch('shellType') === 'CIC'}
                            onChange={() => setValue('shellType', 'CIC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked4"
                          >
                            CIC
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked5"
                            checked={watch('shellType') === 'ITC'}
                            onChange={() => setValue('shellType', 'ITC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked5"
                          >
                            ITC
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault6"
                            checked={watch('shellType') === 'ITE Half'}
                            onChange={() => setValue('shellType', 'ITE Half')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault6"
                          >
                            ITE Half
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked7"
                            checked={watch('shellType') === 'ITE Full'}
                            onChange={() => setValue('shellType', 'ITE Full')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked7"
                          >
                            ITE Full
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="text-center">출력(이득)</th>
                    <td>
                      <div className="d-flex flex-wrap gap-18px">
                        {INNER_EAR_GAIN_OPTIONS.map((value) => (
                          <div className="form-check ps-0" key={value}>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id={`innerEarGainRight_${value}`}
                              checked={watch('batteryRight') === value}
                              onChange={() => setValue('batteryRight', value)}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`innerEarGainRight_${value}`}
                            >
                              {value}
                            </label>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div> */}
            <div className="w-100">
              <table className="table table-bordered my_table mw-unset table_inner">
                <colgroup>
                  <col style={{ width: '114px' }} />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th className="text-center" colSpan={4}>
                      제품 정보
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="text-center">제품명</th>
                    <td className="px-5px" colSpan={3}>
                      <input
                        type="text"
                        className="form-control"
                        {...register('productNameLeft')}
                        disabled
                      />
                    </td>
                  </tr>
                  <tr className="h-70px">
                    <th className="text-center">쉘 형태</th>
                    <td>
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault14"
                            checked={watch('batteryOutput') === 'IIC'}
                            onChange={() => setValue('batteryOutput', 'IIC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault14"
                          >
                            IIC
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked15"
                            checked={watch('batteryOutput') === 'CIC'}
                            onChange={() => setValue('batteryOutput', 'CIC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked15"
                          >
                            CIC
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked16"
                            checked={watch('batteryOutput') === 'ITC'}
                            onChange={() => setValue('batteryOutput', 'ITC')}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked16"
                          >
                            ITC
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault17"
                            checked={watch('batteryOutput') === 'ITE Half'}
                            onChange={() =>
                              setValue('batteryOutput', 'ITE Half')
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault17"
                          >
                            ITE Half
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked18"
                            checked={watch('batteryOutput') === 'ITE Full'}
                            onChange={() =>
                              setValue('batteryOutput', 'ITE Full')
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked18"
                          >
                            ITE Full
                          </label>
                        </div>
                      </div>
                    </td>
                    <th className="text-center">출력(이득)</th>
                    <td>
                      <div className="d-flex flex-wrap gap-18px">
                        {INNER_EAR_GAIN_OPTIONS.map((value) => (
                          <div className="form-check ps-0" key={value}>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id={`innerEarGainLeft_${value}`}
                              checked={watch('batteryLeft') === value}
                              onChange={() => setValue('batteryLeft', value)}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`innerEarGainLeft_${value}`}
                            >
                              {value}
                            </label>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-15px">
            <table className="table table-bordered my_table mw-unset table_inner">
              <colgroup>
                <col style={{ width: '114px' }} />
                <col style={{ width: '190px' }} />
                <col style={{ width: '105px' }} />
                <col style={{ width: '105px' }} />
                <col style={{ width: '105px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center" colSpan={2}>
                    Vent
                  </th>
                  <th className="text-center">Vent 길이</th>
                  <th className="text-center">쉘 색상</th>
                  <th className="text-center">면판 색상</th>
                  <th className="text-center">손잡이</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="text-center">R</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      {getValues('isVentManufacturerRecommended') === 'Y' ? (
                        <input className="form-control" value={''} disabled />
                      ) : (
                        <input
                          type="text"
                          className="form-control"
                          {...register('ventRight')}
                        />
                      )}
                      <span className="ms-8px">mm</span>
                    </div>
                  </td>
                  <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                    <div className="d-flex flex-column gap-10px mt-10px">
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked51"
                          checked={watch('ventLength') === 'Med'}
                          onChange={() => setValue('ventLength', 'Med')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked51"
                        >
                          Med
                        </label>
                      </div>
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault50"
                          checked={watch('ventLength') === 'Short'}
                          onChange={() => setValue('ventLength', 'Short')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault50"
                        >
                          Short
                        </label>
                      </div>
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked52"
                          checked={watch('ventLength') === 'Long'}
                          onChange={() => setValue('ventLength', 'Long')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked52"
                        >
                          Long
                        </label>
                      </div>
                    </div>
                  </td>
                  <td rowSpan={3}>
                    <div className="d-flex flex-column gap-8px">
                      {INNER_EAR_SHELL_COLOR_OPTIONS.map((value) => (
                        <div className="form-check p-0" key={value}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id={`innerEarShellColor_${value}`}
                            checked={watch('shellColor') === value}
                            onChange={() => setValue('shellColor', value)}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`innerEarShellColor_${value}`}
                          >
                            {value}
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-5px" rowSpan={3}>
                    <div className="d-flex flex-column gap-8px">
                      {INNER_EAR_FACEPLATE_COLOR_OPTIONS.map((value) => (
                        <div className="form-check p-0" key={value}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id={`innerEarFaceplateColor_${value}`}
                            checked={watch('faceplateColor') === value}
                            onChange={() => setValue('faceplateColor', value)}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`innerEarFaceplateColor_${value}`}
                          >
                            {value}
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                    <div className="flex-start-between mt-10px">
                      <div className="w-50">
                        <div className="d-flex flex-column gap-10px">
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckDefault71"
                              checked={watch('handleType') === '보통'}
                              onChange={() => setValue('handleType', '보통')}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckDefault71"
                            >
                              보통
                            </label>
                          </div>
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckDefault61"
                              checked={watch('handleType') === '짧게'}
                              onChange={() => setValue('handleType', '짧게')}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckDefault61"
                            >
                              짧게
                            </label>
                          </div>
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckChecked63"
                              checked={watch('handleType') === '없음'}
                              onChange={() => setValue('handleType', '없음')}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckChecked63"
                            >
                              없음
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="w-50">
                        <div className="d-flex flex-column gap-10px">
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckChecked72"
                              checked={watch('handleType') === '고리형'}
                              onChange={() => setValue('handleType', '고리형')}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckChecked72"
                            >
                              고리형
                            </label>
                          </div>
                          <div className="form-check p-0">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id="flexCheckChecked62"
                              checked={watch('handleType') === '길게'}
                              onChange={() => setValue('handleType', '길게')}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="flexCheckChecked62"
                            >
                              길게
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th className="text-center">L</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      {getValues('isVentManufacturerRecommended') === 'Y' ? (
                        <input className="form-control" value={''} disabled />
                      ) : (
                        <input
                          type="text"
                          className="form-control"
                          {...register('ventLeft')}
                        />
                      )}
                      <span className="ms-8px">mm</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <div className="d-flex gap-18px">
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="flexCheckDefault80"
                          checked={
                            watch('isVentManufacturerRecommended') === 'Y'
                          }
                          onChange={(e) => {
                            setValue(
                              'isVentManufacturerRecommended',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault80"
                        >
                          제조사 권장
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-15px">
            <table className="table table-bordered my_table mw-unset table_inner">
              <colgroup>
                <col style={{ width: '114px' }} />
                <col style={{ width: '36.2%' }} />
                <col style={{ width: '114px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th className="text-center">옵션선택</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('optionChoice')}
                    />
                  </td>
                  <th className="text-center">왁스가드</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('waxGuard')}
                    />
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

export default InnerEarRegisterModal;
