import { Modal } from 'react-bootstrap';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import EmptyTr from '../../../common/component/EmptyTr';
import {
  defaultGetSmsCustomerListFranchiseIdApiForm,
  GetSmsCustomerListFranchiseIdApiForm,
  GetSmsCustomerListFranchiseIdFormItem,
} from '../../sms/interface/index';
import { useModal } from '../../../common/hooks/useModal';
import { useGetSmsCustomerListFranchiseId } from '../../customer/management/hooks/useGetSmsCustomerListFranchiseId';

const ScheduleCustomerSearch = ({
  franchiseId,
  selectCustomerId,
  setSelectCustomer,
  onConfirmCustomer,
  modalResetDepth = 2,
  footerButtonLabel = '추가',
}: {
  franchiseId: number | null;
  selectCustomerId?: number | null;
  setSelectCustomer?: (
    customer: GetSmsCustomerListFranchiseIdFormItem | null,
  ) => void;
  /** 지정 시 `setSelectCustomer` 대신 호출 후 모달만 닫음 (재고관리 E2E 등) */
  onConfirmCustomer?: (customer: GetSmsCustomerListFranchiseIdFormItem) => void;
  modalResetDepth?: number;
  footerButtonLabel?: string;
}) => {
  const { handleModal, resetModal } = useModal();
  const [selectedCustomer, setSelectedCustomer] =
    useState<GetSmsCustomerListFranchiseIdFormItem | null>(null);

  const [searchParams, setSearchParams] =
    useState<GetSmsCustomerListFranchiseIdApiForm>({
      ...defaultGetSmsCustomerListFranchiseIdApiForm,
      franchiseId: franchiseId,
    });
  let { data: getSmsCustomerListFranchiseId } =
    useGetSmsCustomerListFranchiseId(searchParams);

  useEffect(() => {
    if (
      selectCustomerId != null &&
      selectCustomerId !== 0 &&
      getSmsCustomerListFranchiseId?.list &&
      getSmsCustomerListFranchiseId.list.length > 0
    ) {
      const foundCustomer = getSmsCustomerListFranchiseId.list.find(
        (item: any) => item.customerId === Number(selectCustomerId),
      );
      setSelectedCustomer(foundCustomer ?? null);
    } else if (selectCustomerId === null || selectCustomerId === 0) {
      setSelectedCustomer(null);
    }
  }, [selectCustomerId, getSmsCustomerListFranchiseId]);

  const { register, handleSubmit } =
    useForm<GetSmsCustomerListFranchiseIdApiForm>({
      defaultValues: searchParams,
    });

  // 고객 선택/해제 핸들러
  const handleSelectCustomer = (
    item: GetSmsCustomerListFranchiseIdFormItem,
  ) => {
    setSelectedCustomer((prev) =>
      prev?.customerId === item.customerId ? null : item,
    );
  };

  // 선택 여부 확인
  const isSelected = (customerId: number) =>
    selectedCustomer?.customerId === customerId;

  const onSubmit = (data: GetSmsCustomerListFranchiseIdApiForm) => {
    setSearchParams(data);
  };

  const handleAddCustomer = () => {
    if (!selectedCustomer) {
      handleModal({
        isOpen: true,
        title: '고객 선택',
        contents: '추가할 고객을 선택해주세요.',
        depth: 3,
        type: 'error',
      });
      return;
    }
    if (onConfirmCustomer) {
      onConfirmCustomer(selectedCustomer);
      resetModal(modalResetDepth);
      return;
    }
    setSelectCustomer?.(selectedCustomer);
    resetModal(modalResetDepth);
  };

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>고객 검색</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form
          className="filter_wrap filter_modal mh-unset"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-100 "
                  placeholder={'고객명/고객번호'}
                  {...register('nameKeyword')}
                />
                <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
              </div>
            </div>
          </div>
        </form>
        <div className="divider_modal" />
        <div className="table_stats">
          검색 결과 <span>{getSmsCustomerListFranchiseId?.totalCount}</span>건
        </div>
        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '140px' }} />
              <col style={{ width: '110px' }} />
            </colgroup>
            <thead>
              <tr>
                <th></th>
                <th>No.</th>
                <th>고객명</th>
                <th>휴대폰 번호</th>
                <th>생년월일</th>
              </tr>
            </thead>
            <tbody>
              {getSmsCustomerListFranchiseId?.list?.length > 0 ? (
                getSmsCustomerListFranchiseId.list.map(
                  (
                    item: GetSmsCustomerListFranchiseIdFormItem,
                    index: number,
                  ) => {
                    const checked = isSelected(item.customerId);
                    return (
                      <tr
                        className={`pointer ${checked ? 'table-active' : ''}`}
                        key={item.customerId}
                        onClick={() => handleSelectCustomer(item)}
                      >
                        <td
                          className="text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleSelectCustomer(item)}
                          />
                        </td>
                        <td className="text-center">
                          {(searchParams?.pageNo - 1) * 10 + index + 1}
                        </td>
                        <td className="text-center">
                          {item.alias || item.name}
                        </td>
                        <td className="text-center">
                          {item.defaultNumber ?? '-'}
                        </td>
                        <td className="text-center">{item.birth}</td>
                      </tr>
                    );
                  },
                )
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
        <div className="row mt-15px">
          <div className="col-12">
            <PaginationSub
              totalCount={getSmsCustomerListFranchiseId?.totalCount ?? 0}
              currentPage={searchParams?.pageNo ?? 1}
              onChangeCallback={(newPageNo) =>
                setSearchParams((prev) => ({
                  ...prev,
                  pageNo: newPageNo,
                }))
              }
            />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-light color-3 w-60px btn_sm"
          onClick={handleAddCustomer}
        >
          {footerButtonLabel}
        </button>
      </Modal.Footer>
    </>
  );
};

export default ScheduleCustomerSearch;
