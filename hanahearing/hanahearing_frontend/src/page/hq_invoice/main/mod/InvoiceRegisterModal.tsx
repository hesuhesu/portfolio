import { Modal } from 'react-bootstrap';
import { usePostHqInvoice } from '../hooks/usePostHqInvoice';
import {
  defaultPostHqInvoiceApiForm,
  GetHqInvoiceApiForm,
  PostHqInvoiceApiForm,
} from '../interface';
import { useForm } from 'react-hook-form';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { useModal } from '../../../../common/hooks/useModal';
import React, { useEffect, useState } from 'react';
import InvManagementModalBody from '../../../order/mod/InvManagementModalBody';
import InputNumberC from '../../../../common/component/fields/number/InputNumberC';

/*
handleModal({
      isOpen: true,
      className: 'my_modal',
      noHeader: true,
      modalSize: 'md',
      contents: <InvoiceRegisterModal />,
      type: '',
    });
* */

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

interface SelectOne {
  manufacturerName: string;
  productName: string;
}

const InvoiceRegisterModal = ({
  data,
  getFranchise,
}: {
  data: GetHqInvoiceApiForm;
  getFranchise: ValuesForm[];
}) => {
  const { handleModal } = useModal();
  const { register, setValue, getValues, watch, handleSubmit } =
    useForm<PostHqInvoiceApiForm>({
      defaultValues: {
        ...defaultPostHqInvoiceApiForm,
        taxType: '2',
        franchiseId: Number(data?.franchiseId),
      },
    });
  const { mutate: postHqInvoice } = usePostHqInvoice();

  const [selectOne, setSelectOne] = useState<SelectOne | null>(null);

  useEffect(() => {
    if (!selectOne) return;
    setValue('brand', selectOne.manufacturerName);
    setValue('content', selectOne.productName);
  }, [selectOne]);

  const handleProduct = () => {
    // 상품 선택
    handleModal({
      isOpen: true,
      title: '상품 선택',
      modalSize: 'lg',
      className: 'my_modal w1200px',
      contents: (
        <InvManagementModalBody
          franchiseId={1}
          setSelectOne={setSelectOne}
          depth={2}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const onSubmit = (formData: PostHqInvoiceApiForm) => {
    postHqInvoice({
      ...formData,
      franchiseId: Number(formData.franchiseId),
      taxType: formData.taxType,
    });
  };

  return (
    <div>
      <Modal.Header closeButton>
        <Modal.Title>청구 등록</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">기본정보</div>
        <table className="table table-bordered my_table w-100 mw-unset">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>가맹점</th>
              <td className="px-5px">
                {/* {
                  getFranchise.find(
                    (item) => item.franchiseId === Number(data.franchiseId),
                  )?.centerName
                } */}
                <select
                  className="form-select w-100"
                  {...register('franchiseId')}
                >
                  {getFranchise?.map((item) => (
                    <option value={item.franchiseId}>{item.centerName}</option>
                  ))}
                </select>
              </td>
            </tr>
            <tr>
              <th>구분 / 일자</th>
              <td className="p-5px">
                <div className="my_bills_table_flex">
                  <select className="form-select w-133px" {...register('type')}>
                    <option value="1">주문</option>
                    <option value="2">수리</option>
                    <option value="3">기타</option>
                  </select>
                  <span>/</span>
                  <SingleDatepicker
                    className="form-control w-133px"
                    value={watch('invoiceDate')}
                    onChange={(date) => setValue('invoiceDate', date ?? '')}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>브랜드</th>
              <td className="p-5px">
                <input
                  type="text"
                  className="form-control"
                  {...register('brand')}
                />
              </td>
            </tr>
            <tr>
              <th>내용(모델명)</th>
              <td className="p-5px">
                <div className="my_bills_table_flex">
                  <input
                    type="text"
                    className="form-control"
                    {...register('content')}
                  />
                  <button
                    className="btn btn-success color-2 w-80px btn_sm ms-5px"
                    type="button"
                    onClick={handleProduct}
                  >
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                      }
                      alt=""
                    />
                    검색
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>수량</th>
              <td className="p-5px">
                <input
                  type="text"
                  className="form-control"
                  {...register('quantity')}
                />
              </td>
            </tr>
            <tr>
              <th>금액</th>
              <td className="p-5px">
                <InputNumberC
                  value={watch('amount')}
                  onChange={(value) => setValue('amount', value)}
                  textAlign={'text-start'}
                  allowNegative={false}
                  thousandSeparator
                />
              </td>
            </tr>
            <tr>
              <th>비고</th>
              <td className="p-5px">
                <input
                  type="text"
                  className="form-control"
                  {...register('remark')}
                />
              </td>
            </tr>
            <tr>
              <th rowSpan={2}>세금계산서</th>
              <td className="p-5px ps-10px">
                {/* {watch('taxType') === '1' && (
                  <span className="color-2">발행</span>
                )}
                {watch('taxType') === '2' && (

                )} */}
                <span className="color-3">미발행</span>
              </td>
            </tr>
            <tr>
              <td className="p-5px ps-10px">
                <div className="d-flex gap-20px">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      id="radioTaxZero"
                      value="2"
                      {...register('taxType')}
                    />
                    <label className="form-check-label" htmlFor="radioTaxZero">
                      영세
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      id="radioTax"
                      value="1"
                      {...register('taxType')}
                    />
                    <label className="form-check-label" htmlFor="radioTax">
                      과세
                    </label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>납부</th>
              <td className="p-5px">
                <div className="my_bills_table_flex">
                  <span className="pill_status color-3 h-30px">미완료</span>
                  {/* <span>2024.01.01</span> */}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 w-60px btn_sm"
          onClick={() => onSubmit(getValues())}
        >
          저장
        </button>
      </Modal.Footer>
    </div>
  );
};

export default InvoiceRegisterModal;
