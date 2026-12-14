import { useForm } from 'react-hook-form';
import {
  defaultRevenuesManagementDetail,
  RevenuesManagementDetailType,
} from '../../interface/management';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';
import React from 'react';
import InputSelectUc from '../../../../common/component/fields/select/InputSelectUc';
import InputNumberUc from '../../../../common/component/fields/number/InputNumberUc';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import InputTextareaUc from '../../../../common/component/fields/textarea/InputTextareaUc';

interface Props {
  toggleCreate: () => any;
  btnCreate: (data: RevenuesManagementDetailType) => any;
}

export default function DetailCreate({ toggleCreate, btnCreate }: Props) {
  const { control, watch, setValue } = useForm({
    defaultValues: defaultRevenuesManagementDetail,
  });
  const watchCreateData = watch();

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">매입 정보</h3>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '33.7%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>매입명</th>
                <td className="px-5px">
                  <InputTextUc control={control} name={'purchaseName'} />
                </td>
                <th>매입종류</th>
                <td className="px-5px">
                  <InputSelectUc control={control} name={'purchaseType'}>
                    <option value={''}>선택</option>
                    <option value={1}>인건비</option>
                    <option value={2}>임대료</option>
                    <option value={3}>운영비</option>
                    <option value={4}>기기 및 장비</option>
                    <option value={5}>마케팅 및 광고비</option>
                    <option value={6}>통신비</option>
                    <option value={7}>기타</option>
                    <option value={8}>세금 및 보험</option>
                    <option value={9}>상품</option>
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>금액(원)</th>
                <td className="px-5px">
                  <InputNumberUc control={control} name={'totalAmount'} />
                </td>
                <th>일자</th>
                <td className="px-5px">
                  <SingleDatepicker
                    format={'date'}
                    value={watchCreateData.occurredAt}
                    onChange={(date) => setValue('occurredAt', date)}
                  />
                </td>
              </tr>
              <tr className="h-85px">
                <th>메모</th>
                <td className="p-5px" colSpan={3}>
                  <InputTextareaUc
                    control={control}
                    name={'content'}
                    rows={3}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-12 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={() => btnCreate(watchCreateData)}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={toggleCreate}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
