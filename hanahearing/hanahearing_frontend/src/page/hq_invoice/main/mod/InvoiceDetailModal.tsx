import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { useBase64 } from '../../../../common/hooks/useBase64';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import InvManagementModalBody from '../../../order/mod/InvManagementModalBody';
import { useGetHqInvoiceHqInvoiceId } from '../hooks/useGetHqInvoiceHqInvoiceId';
import { usePostHqInvoiceHqInvoiceId } from '../hooks/usePostHqInvoiceHqInvoiceId';
import { usePostHqInvoiceTaxReIssueHqInvoiceId } from '../hooks/usePostHqInvoiceTaxReIssueHqInvoiceId';
import {
  defaultPostHqInvoiceHqInvoiceIdApiForm,
  PostHqInvoiceHqInvoiceIdApiForm,
} from '../interface';
import InputNumberC from '../../../../common/component/fields/number/InputNumberC';
import { franchiseIdAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai/index';
import { usePostHqInvoicePayAvailableFlag } from '../hooks/usePostHqInvoicePayAvailableFlag';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';

// className="my_modal" size="md"

interface SelectOne {
  manufacturerName: string;
  productName: string;
}

const InvoiceDetailModal = ({ hqInvoiceId }: { hqInvoiceId: number }) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { encode } = useBase64();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();

  const { data: getHqInvoiceHqInvoiceId } = useGetHqInvoiceHqInvoiceId(
    // 청구서 상세 조회
    hqInvoiceId,
  );
  const isModifyUnavailable =
    getHqInvoiceHqInvoiceId?.paidFlag || getHqInvoiceHqInvoiceId?.issuedFlag;

  const { mutate: postHqInvoiceHqInvoiceId } = usePostHqInvoiceHqInvoiceId(); // 청구서 수정
  const { mutate: postHqInvoiceTaxReIssueHqInvoiceId } =
    usePostHqInvoiceTaxReIssueHqInvoiceId();
  const { mutate: postHqInvoicePayAvailableFlag } =
    usePostHqInvoicePayAvailableFlag();

  const [selectOne, setSelectOne] = useState<SelectOne | null>(null);

  const { register, setValue, watch, reset, handleSubmit, control } =
    useForm<PostHqInvoiceHqInvoiceIdApiForm>({
      defaultValues: defaultPostHqInvoiceHqInvoiceIdApiForm,
    });

  useEffect(() => {
    if (getHqInvoiceHqInvoiceId) {
      reset({
        ...getHqInvoiceHqInvoiceId,
        taxType: String(getHqInvoiceHqInvoiceId.taxType),
      });
    }
  }, [getHqInvoiceHqInvoiceId]);

  useEffect(() => {
    if (!selectOne) return;
    setValue('brand', selectOne.manufacturerName);
    setValue('content', selectOne.productName);
  }, [selectOne]);

  const handleProduct = () => {
    franchiseId &&
      handleModal({
        isOpen: true,
        title: '상품 선택',
        modalSize: 'lg',
        className: 'my_modal w1200px',
        contents: (
          <InvManagementModalBody
            franchiseId={franchiseId}
            setSelectOne={setSelectOne}
            depth={2}
          />
        ),
        type: '',
        depth: 2,
      });
  };

  const handleGoToDetailPage = (type: string) => {
    if (type === 'order') {
      goToNavigation(
        `order/detail/search/${encode(getHqInvoiceHqInvoiceId?.franchiseId)}/${encode(getHqInvoiceHqInvoiceId?.ordersId)}`,
        {},
        true,
      );
    } else if (type === 'repair') {
      goToNavigation(
        `repair/management/detail/${getHqInvoiceHqInvoiceId?.repairId}`,
        {},
        true,
      );
    }
  };

  // 세금계산서 재발행
  const handleTaxReIssue = (formData: PostHqInvoiceHqInvoiceIdApiForm) => {
    // interface 형식은 동일하지만 선언 interface 는 다름
    postHqInvoiceTaxReIssueHqInvoiceId({
      ...formData,
      taxType: Number(formData.taxType),
    });
  };

  // 청구서 수정
  const onSubmit = (formData: PostHqInvoiceHqInvoiceIdApiForm) => {
    !isModifyUnavailable &&
      postHqInvoiceHqInvoiceId({
        ...formData,
        taxType: Number(formData.taxType),
        quantity:
          (formData.quantity ?? 0) < 0 || formData.amount < 0
            ? -Math.abs(formData.quantity ?? 0)
            : Math.abs(formData.quantity ?? 0),
        amount: Math.abs(formData.amount),
      });
  };

  const btnPayAvailableFlag = () => {
    console.log();
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '납부 허용 처리 하시겠습니까?',
      callback: () =>
        postHqInvoicePayAvailableFlag({
          hqInvoiceIdList: [watch('hqInvoiceId')],
        }),
      depth: 2,
    });
  };

  return (
    <div>
      <Modal.Header closeButton>
        <Modal.Title>청구 상세</Modal.Title>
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
              <td className="p-5px ps-10px">
                {getHqInvoiceHqInvoiceId?.centerName}
              </td>
            </tr>
            <tr>
              <th>구분 / 일자</th>
              <td
                className={`${isModifyUnavailable ? '' : 'my_bills_table_flex px-5px'}`}
              >
                {isModifyUnavailable ? (
                  watch('type') === '1' ? (
                    '주문'
                  ) : watch('type') === '2' ? (
                    '수리'
                  ) : watch('type') === '3' ? (
                    '기타'
                  ) : (
                    ''
                  )
                ) : (
                  <select
                    className="form-select w-133px"
                    {...register('type')}
                    disabled={isModifyUnavailable}
                  >
                    <option value="1">주문</option>
                    <option value="2">수리</option>
                    <option value="3">기타</option>
                  </select>
                )}
                <span> / </span>
                {isModifyUnavailable ? (
                  watch('invoiceDate')
                ) : (
                  <SingleDatepicker
                    className="form-control w-133px"
                    value={watch('invoiceDate')}
                    onChange={(date) => setValue('invoiceDate', date ?? '')}
                  />
                )}
              </td>
            </tr>
            <tr>
              <th>브랜드</th>
              <td className={`${isModifyUnavailable ? '' : 'p-5px'}`}>
                {isModifyUnavailable ? (
                  watch('brand')
                ) : (
                  <input
                    type="text"
                    className="form-control"
                    {...register('brand')}
                  />
                )}
              </td>
            </tr>
            <tr>
              <th>내용(모델명)</th>
              <td className={`${isModifyUnavailable ? '' : 'p-5px'}`}>
                <div className="my_bills_table_flex">
                  {isModifyUnavailable ? (
                    watch('content')
                  ) : (
                    <input
                      type="text"
                      className="form-control"
                      {...register('content')}
                      disabled={isModifyUnavailable}
                    />
                  )}
                  {!isModifyUnavailable && (
                    <button
                      className="btn btn-success color-2 w-80px btn_sm ms-5px"
                      type="button"
                      onClick={handleProduct}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_search.svg'
                        }
                        alt=""
                      />
                      검색
                    </button>
                  )}
                </div>
              </td>
            </tr>
            <tr>
              <th>수량</th>
              <td className={`${isModifyUnavailable ? '' : 'p-5px'}`}>
                {isModifyUnavailable ? (
                  <DisplayNumber value={watch('quantity')} />
                ) : (
                  <InputNumberC
                    value={watch('quantity')}
                    onChange={(value) => setValue('quantity', value)}
                    textAlign={'text-start'}
                  />
                )}
              </td>
            </tr>
            <tr>
              <th>금액</th>
              <td className={`${isModifyUnavailable ? '' : 'p-5px'}`}>
                {isModifyUnavailable ? (
                  <DisplayNumber value={watch('amount')} />
                ) : (
                  <InputNumberC
                    value={watch('amount')}
                    onChange={(value) => setValue('amount', value)}
                    textAlign={'text-start'}
                    allowNegative={false}
                    thousandSeparator
                  />
                )}
              </td>
            </tr>
            <tr>
              <th>비고</th>
              <td className="p-5px">
                {isModifyUnavailable ? (
                  watch('remark')
                ) : (
                  <input
                    type="text"
                    className="form-control"
                    {...register('remark')}
                  />
                )}
              </td>
            </tr>
            <tr>
              <th rowSpan={2}>세금계산서</th>
              <td className="p-5px ps-10px">
                {getHqInvoiceHqInvoiceId?.issuedFlag ? (
                  <>
                    <span className="color-2">발행</span>
                    <span className="my_height_line">|</span>
                    <span>
                      {getHqInvoiceHqInvoiceId?.issuedAt
                        ? dayjs(getHqInvoiceHqInvoiceId?.issuedAt).format(
                            'YYYY.MM.DD',
                          )
                        : '-'}
                    </span>
                  </>
                ) : (
                  <span className="color-3">미발행</span>
                )}
              </td>
            </tr>
            <tr>
              <td className="p-5px ps-10px">
                <div className="my_bills_table_flex_between">
                  <div className="d-flex gap-20px">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        id="radioTaxZero"
                        value="2"
                        {...register('taxType')}
                        disabled={isModifyUnavailable}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="radioTaxZero"
                      >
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
                        disabled={isModifyUnavailable}
                      />
                      <label className="form-check-label" htmlFor="radioTax">
                        과세
                      </label>
                    </div>
                  </div>
                  {/* <button
                    className="btn btn-primary w-63px h-30px btn_md ms-5px"
                    onClick={handleSubmit(handleTaxReIssue)}
                    type="button"
                  >
                    재발행
                  </button> */}
                  {/* <button
                    className="btn btn-light color-4 w-75px h-30px btn_md"
                    type="button"
                  >
                    발행취소
                  </button> */}
                </div>
              </td>
            </tr>
            <tr>
              <th>납부</th>
              <td className="p-5px">
                <div className="my_bills_table_flex">
                  {getHqInvoiceHqInvoiceId?.paidFlag ? (
                    <>
                      <span className="pill_status color-2 h-30px">완료</span>
                      <span className="my_height_line">|</span>
                      <span>
                        {getHqInvoiceHqInvoiceId?.paidAt
                          ? dayjs(getHqInvoiceHqInvoiceId?.paidAt).format(
                              'YYYY.MM.DD',
                            )
                          : '-'}
                      </span>
                    </>
                  ) : (
                    <span className="pill_status color-3 h-30px">미완료</span>
                  )}
                  {/** <span className="pill_status color-1 h-30px">완료</span> */}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer
        className={`flex-center-${getHqInvoiceHqInvoiceId?.ordersId || getHqInvoiceHqInvoiceId?.repairId ? 'between' : 'end'} py-0`}
      >
        {getHqInvoiceHqInvoiceId?.ordersId && (
          <button
            className="btn btn-light btn_sm w-120px"
            type="button"
            onClick={() => handleGoToDetailPage('order')}
          >
            상세 페이지로
          </button>
        )}
        {getHqInvoiceHqInvoiceId?.repairId && (
          <button
            className="btn btn-light btn_sm w-120px"
            type="button"
            onClick={() => handleGoToDetailPage('repair')}
          >
            상세 페이지로
          </button>
        )}
        <div className="flex-center-end">
          {!getHqInvoiceHqInvoiceId?.payAvailableFlag && (
            <button
              className="btn btn-primary color-1 w-80px btn_sm"
              onClick={btnPayAvailableFlag}
            >
              납부 허용
            </button>
          )}
          {!isModifyUnavailable && (
            <button
              className="btn btn-primary color-3 w-60px btn_sm ms-1"
              onClick={() => onSubmit(watch())}
            >
              저장
            </button>
          )}
        </div>
      </Modal.Footer>
    </div>
  );
};

export default InvoiceDetailModal;
