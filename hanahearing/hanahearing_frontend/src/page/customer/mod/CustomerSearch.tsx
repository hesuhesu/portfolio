import { Modal } from 'react-bootstrap';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import EmptyTr from '../../../common/component/EmptyTr';
import { useGetSmsCustomerListFranchiseId } from '../management/hooks/useGetSmsCustomerListFranchiseId';
import {
  defaultGetSmsCustomerListFranchiseIdApiForm,
  GetSmsCustomerListFranchiseIdApiForm,
  GetSmsCustomerListFranchiseIdFormItem,
} from '../../sms/interface/index';
import { useModal } from '../../../common/hooks/useModal';

const CustomerSearch = ({
  franchiseId,
  selectCustomer,
  setSelectCustomer,
}: {
  franchiseId: number | null;
  selectCustomer: GetSmsCustomerListFranchiseIdFormItem[];
  setSelectCustomer: React.Dispatch<
    React.SetStateAction<GetSmsCustomerListFranchiseIdFormItem[]>
  >;
}) => {
  const { handleModal, resetModal } = useModal();
  const [select, setSelect] =
    useState<GetSmsCustomerListFranchiseIdFormItem[]>(selectCustomer);
  const [searchParams, setSearchParams] =
    useState<GetSmsCustomerListFranchiseIdApiForm>({
      ...defaultGetSmsCustomerListFranchiseIdApiForm,
      franchiseId: franchiseId,
    });
  const { data: getSmsCustomerListFranchiseId } =
    useGetSmsCustomerListFranchiseId(searchParams);
  const { register, handleSubmit } =
    useForm<GetSmsCustomerListFranchiseIdApiForm>({
      defaultValues: searchParams,
    });

  // 고객 선택/해제 핸들러
  const handleSelectCustomer = (
    item: GetSmsCustomerListFranchiseIdFormItem,
  ) => {
    const exists = select.some((c) => c.customerId === item.customerId);
    if (exists) {
      setSelect(select.filter((c) => c.customerId !== item.customerId));
    } else {
      setSelect([...select, item]);
    }
  };

  // 현재 페이지의 전체 선택 여부
  const isAllSelected = () => {
    const currentList = getSmsCustomerListFranchiseId?.list ?? [];
    return (
      currentList.length > 0 &&
      currentList.every((item: GetSmsCustomerListFranchiseIdFormItem) =>
        select.some((s) => s.customerId === item.customerId),
      )
    );
  };

  // 현재 페이지의 전체 선택/해제 핸들러
  const handleToggleAll = () => {
    const currentList = getSmsCustomerListFranchiseId?.list ?? [];
    const isAll = isAllSelected();

    if (isAll) {
      // 현재 페이지 고객들을 select에서 제거
      setSelect((prev) =>
        prev.filter(
          (selected) =>
            !currentList.some(
              (item: GetSmsCustomerListFranchiseIdFormItem) =>
                item.customerId === selected.customerId,
            ),
        ),
      );
    } else {
      // 현재 페이지 고객 중 아직 선택되지 않은 고객을 추가
      const newSelections = currentList.filter(
        (item: GetSmsCustomerListFranchiseIdFormItem) =>
          !select.some((selected) => selected.customerId === item.customerId),
      );
      setSelect((prev) => [...prev, ...newSelections]);
    }
  };

  // 선택 여부 확인
  const isSelected = (customerId: number) =>
    select?.some((c) => c.customerId === customerId);

  const onSubmit = (data: GetSmsCustomerListFranchiseIdApiForm) => {
    setSearchParams(data);
  };

  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      title: '고객 선택',

      contents: '해당 고객을 추가하시겠습니까?',
      callback: () => {
        resetModal(3);
        resetModal(2);
        setSelectCustomer(select);
      },
      depth: 3,
      type: 'warning',
    });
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
                <th>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={isAllSelected()}
                    onChange={handleToggleAll}
                  />
                </th>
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
          추가
        </button>
      </Modal.Footer>
    </>
  );
};

export default CustomerSearch;
