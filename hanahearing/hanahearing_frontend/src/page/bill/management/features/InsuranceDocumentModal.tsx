import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';
import CustomerSearch from '../../../customer/mod/CustomerSearch';
import { useAtom, useAtomValue } from 'jotai';
import { franchiseIdAtom, franchiseNameAtom } from '../../../../common/state';
import { GetSmsCustomerListFranchiseIdFormItem } from '../../../sms/interface';
import { useEffect, useState } from 'react';
import {
  defaultInsuranceDocumentReq,
  InsuranceDocumentReq,
} from '../../interface/management';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { useForm } from 'react-hook-form';
import InputNumberUc from '../../../../common/component/fields/number/InputNumberUc';
import { usePostFittingOrderManagementDocuments } from '../../hooks/usePostFittingOrderManagementDocuments';
import useGetFittingOrderManagementCustomerId, {
  CustomerProductItem,
} from '../../hooks/useGetFittingOrderManagementCustomerId';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';

export default function InsuranceDocumentModal() {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [franchiseName] = useAtom(franchiseNameAtom);
  const { handleModal, resetModal } = useModal();
  const { register, handleSubmit, watch, setValue, control } =
    useForm<InsuranceDocumentReq>({
      defaultValues: defaultInsuranceDocumentReq,
    });
  const [selectCustomer, setSelectCustomer] = useState<
    GetSmsCustomerListFranchiseIdFormItem[]
  >([]);
  const { mutate: postFittingOrderManagementDocuments } =
    usePostFittingOrderManagementDocuments();
  const [customerId, setCustomerId] = useState<number | null>(
    selectCustomer[0]?.customerId ?? null,
  );

  const { data: productData = [] } = useGetFittingOrderManagementCustomerId(
    customerId ?? 0,
  );
  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <CustomerSearch
          franchiseId={franchiseId}
          selectCustomer={selectCustomer}
          setSelectCustomer={setSelectCustomer}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  useEffect(() => {
    if (selectCustomer.length === 1) {
      setCustomerId(selectCustomer[0].customerId);
      setValue(
        'isBeneficiary',
        selectCustomer[0].isBeneficiary !== null
          ? !!selectCustomer[0].isBeneficiary
          : null,
      );
    } else {
      setCustomerId(null);
      setValue('isBeneficiary', null);
    }
  }, [selectCustomer, setValue]);

  useEffect(() => {
    if (selectCustomer.length > 1) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '고객은 한 명만 선택해주세요.',
        type: 'warning',
        depth: 3,
      });
      setSelectCustomer([]);
    }
  }, [selectCustomer]);

  const handleSave = (formData: InsuranceDocumentReq) => {
    if (!selectCustomer[0]) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '고객을 선택해주세요.',
        type: 'warning',
        depth: 3,
      });
      return;
    }

    const dataToSend = {
      ...formData,
      customerId,
    };
    postFittingOrderManagementDocuments(dataToSend, {
      onSuccess: () => {
        resetModal(1);
      },
    });
  };

  const price = watch('price') ?? 0;
  const myCharge = watch('myCharge') ?? 0;

  useEffect(() => {
    const calculated = (price || 0) - (myCharge || 0);
    setValue('delegateAmount', calculated >= 0 ? calculated : 0);
  }, [price, myCharge, setValue]);

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">기본정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '30.89%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>이름</th>
                <td className="px-5px">
                  <div className="d-flex align-items-center justify-content-between">
                    <input
                      type="text"
                      className="form-control w-100"
                      disabled
                      value={
                        (selectCustomer[0]?.alias || selectCustomer[0]?.name) ??
                        ''
                      }
                    />
                    <button
                      className="btn btn-success color-2 w-117px btn_sm ms-5px"
                      onClick={handleAddCustomer}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_search.svg'
                        }
                        alt=""
                      />
                      고객 검색
                    </button>
                  </div>
                </td>
                <th>생년월일</th>
                <td>{selectCustomer[0]?.birth ?? ''}</td>
              </tr>
              <tr>
                <th>구매날짜</th>
                <td className="px-5px">
                  <div className="w-364px">
                    <SingleDatepicker
                      format={'date'}
                      value={watch('buyDt')}
                      disabled
                    />
                  </div>
                </td>
                <th>센터명</th>
                <td>{franchiseName}</td>
              </tr>
              <tr>
                <th>수급자 여부</th>
                <td className="px-5px">
                  <select
                    className="form-select"
                    {...register('isBeneficiary')}
                    value={
                      watch('isBeneficiary') === null
                        ? ''
                        : watch('isBeneficiary')
                          ? 'true'
                          : 'false'
                    }
                    onChange={(e) =>
                      setValue('isBeneficiary', e.target.value === 'true')
                    }
                  >
                    <option value="">선택</option>
                    <option value="true">예</option>
                    <option value="false">아니오</option>
                  </select>
                </td>
                <th>위임/본인</th>
                <td className="px-5px">
                  <select className="form-select" {...register('delegate')}>
                    <option value="">선택</option>
                    <option value="D">위임</option>
                    <option value="M">본인</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>제품</th>
                <td className="px-5px">
                  <select
                    className="form-select"
                    {...register('productId', { valueAsNumber: true })}
                    onChange={(e) => {
                      const selectedId = Number(e.target.value);
                      setValue('productId', selectedId);

                      const selectedProduct = productData?.find(
                        (item) => item.productId === selectedId,
                      );
                      if (selectedProduct) {
                        setValue('buyDt', selectedProduct.buyDt);
                        setValue('saleId', selectedProduct.saleId);
                        setValue(
                          'manufacturerId',
                          selectedProduct.manufacturerId,
                        );
                      }
                    }}
                  >
                    <option value={0}>선택</option>
                    {Array.isArray(productData) &&
                      productData.map((item: CustomerProductItem) => (
                        <option key={item.productId} value={item.productId}>
                          {item.productName}
                        </option>
                      ))}
                  </select>
                </td>
                <td colSpan={2} className="px-5px">
                  결제 상태와 관계없이 모든 상품이 노출됩니다
                </td>
              </tr>
              <tr>
                <th>금액</th>
                <td className="px-5px">
                  <InputNumberUc control={control} name={`price`} />
                </td>
                <th>본인부담금</th>
                <td className="px-5px">
                  <InputNumberUc control={control} name={`myCharge`} />
                </td>
              </tr>
              <tr>
                <th>위임액</th>
                <td className="px-5px">
                  <InputNumberUc
                    key={watch('delegateAmount')}
                    control={control}
                    name={`delegateAmount`}
                    disabled
                  />
                </td>
                <th>처방전</th>
                <td className="px-5px">
                  <select className="form-select" {...register('prescription')}>
                    <option value="">선택</option>
                    <option value="C">센터</option>
                    <option value="M">본인</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>검수확인서</th>
                <td className="px-5px">
                  <select className="form-select" {...register('inspection')}>
                    <option value="">선택</option>
                    <option value="C">센터</option>
                    <option value="M">의사</option>
                  </select>
                </td>
                <th>청구일</th>
                <td className="px-5px">
                  <SingleDatepicker
                    format={'date'}
                    value={watch('chargeDt') ?? undefined}
                    onChange={(date) => setValue('chargeDt', date)}
                  />
                </td>
              </tr>
              <tr>
                <th>신분증보유</th>
                <td className="px-5px">
                  <InputTextUc control={control} name={`hasIdCard`} />
                </td>
                <th>위임액 입금확인</th>
                <td className="px-5px">
                  <InputTextUc control={control} name={`delegateChecked`} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px"
          onClick={handleSubmit(handleSave)}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={() => resetModal(1)}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
}
