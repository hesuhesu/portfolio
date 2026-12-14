import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostCustomerMerge } from '../hooks/usePostCustomerMerge';
import {
  GetCustomerMergeFranchiseIdForm,
  GetCustomerMergeFranchiseIdFormItem,
} from '../interface';
import EmptyTr from '../../../../common/component/EmptyTr';
import { useAtomValue } from 'jotai';
import { franchiseNameAtom } from '../../../../common/state';
import { useEffect, useState } from 'react';

const List = ({
  getCustomerMergeFranchiseId,
}: {
  getCustomerMergeFranchiseId: GetCustomerMergeFranchiseIdForm;
}) => {
  const franchiseName = useAtomValue(franchiseNameAtom);
  const { handleModal, resetModal } = useModal();
  const { mutate: postCustomerMerge } = usePostCustomerMerge('처리되었습니다.');

  const [mergeSelection, setMergeSelection] = useState<{
    [groupKey: string]: {
      selectedCustomerIds: number[];
      representativeId: number | null;
    };
  }>({});

  useEffect(() => {
    if (!franchiseName) return;
    setMergeSelection({});
  }, [franchiseName]);

  const handleCheckboxChange = (
    groupKey: string,
    customerId: number,
    isChecked: boolean,
  ) => {
    setMergeSelection((prev) => {
      const current = prev[groupKey] || {
        selectedCustomerIds: [],
        representativeId: null,
      };

      // 유효 고객이면 체크 해제 막음
      if (!isChecked && current.representativeId === customerId) {
        return prev; // 상태 그대로 유지 (해제 못 함)
      }

      const newSelected = isChecked
        ? [...current.selectedCustomerIds, customerId]
        : current.selectedCustomerIds.filter((id) => id !== customerId);

      return {
        ...prev,
        [groupKey]: {
          ...current,
          selectedCustomerIds: newSelected,
        },
      };
    });
  };

  const handleRadioChange = (groupKey: string, customerId: number) => {
    setMergeSelection((prev) => {
      const prevSelected = prev[groupKey]?.selectedCustomerIds || [];
      const isAlreadySelected = prevSelected.includes(customerId);
      const newSelected = isAlreadySelected
        ? prevSelected
        : [...prevSelected, customerId];

      return {
        ...prev,
        [groupKey]: {
          selectedCustomerIds: newSelected,
          representativeId: customerId,
        },
      };
    });
  };

  const handleDetail = (customerId: number) => {
    window.open(
      `${process.env.REACT_APP_URL_PATH}/customer/management/${customerId}`,
      '_blank',
    );
  };

  const handleMerge = (item: GetCustomerMergeFranchiseIdFormItem) => {
    const groupKey = item.groupKey;
    const selected = mergeSelection[groupKey];

    if (
      !selected ||
      selected.selectedCustomerIds.length === 0 ||
      selected.representativeId == null
    ) {
      handleModal({
        isOpen: true,
        title: '경고',
        modalSize: 'md',
        contents: '병합할 고객을 선택해주세요.',
        type: 'error',
        depth: 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      modalSize: 'md',
      title: '경고',
      contents: (
        <>
          이 동작은 되돌릴 수 없습니다.
          <br />
          중복고객정보를 병합하시겠습니까?
        </>
      ),
      type: 'warning',
      depth: 1,
      callback: () => {
        postCustomerMerge({
          representativeId: selected.representativeId,
          list: selected.selectedCustomerIds,
        });
        setMergeSelection({});
      },
    });
  };

  return (
    <>
      {getCustomerMergeFranchiseId?.result?.length > 0 ? (
        getCustomerMergeFranchiseId?.result?.map((item, index) => {
          const groupKey = item.groupKey;
          const selection = mergeSelection[groupKey] || {
            selectedCustomerIds: [],
            representativeId: null,
          };

          return (
            <div className="card mycard mb-20px" key={index}>
              <div className="card-body">
                <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                <div className="table_stats">
                  중복정보 [<span>{item.groupKey}</span>]
                </div>
                <table className="table table-bordered my_table">
                  <colgroup>
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '330px' }} />
                    <col style={{ width: '330px' }} />
                    <col style={{ width: '330px' }} />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>병합고객선택</th>
                      <th>유효고객선택</th>
                      <th>이름</th>
                      <th>등록일</th>
                      {/* <th>연락처</th> */}
                      <th>연락처</th>
                      <th>action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item?.customers?.length > 0 ? (
                      item.customers.map((customer, idx) => (
                        <tr key={idx}>
                          <td className="text-center">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={selection?.selectedCustomerIds?.includes(
                                customer.customerId,
                              )}
                              readOnly={
                                selection?.representativeId ===
                                customer.customerId
                              }
                              onChange={(e) =>
                                handleCheckboxChange(
                                  groupKey,
                                  customer.customerId,
                                  e.target.checked,
                                )
                              }
                            />
                          </td>
                          <td className="text-center">
                            <input
                              className="form-check-input"
                              type="radio"
                              name={`representative-${groupKey}`}
                              checked={
                                selection?.representativeId ===
                                customer.customerId
                              }
                              onChange={() =>
                                handleRadioChange(groupKey, customer.customerId)
                              }
                            />
                          </td>
                          <td className="text-center">
                            <div className="flex-center-center">
                              {customer.customerAlias || customer.customerName}
                              {/* <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                                수정
                              </button> */}
                            </div>
                          </td>
                          <td className="text-center">{customer.createdAt}</td>
                          {/* <td className="text-center">
                            {customer.chargeName ?? '-'}
                          </td> */}
                          <td className="text-center">
                            {customer.phoneNumber ?? '-'}
                          </td>
                          <td className="text-center">
                            <button
                              className="btn btn-success w-80px btn_sm m-auto"
                              onClick={() => handleDetail(customer.customerId)}
                            >
                              고객정보
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <EmptyTr />
                    )}
                    <tr className="sum">
                      <td className="text-center" colSpan={5}>
                        중복 고객{' '}
                        <span style={{ color: '#0446ff' }}>
                          {item?.customers?.length}
                        </span>{' '}
                        명
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-primary color-3 w-80px btn_sm m-auto"
                          onClick={() => handleMerge(item)}
                        >
                          병합하기
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          );
        })
      ) : (
        <EmptyTr />
      )}

      <div className="row mt-25px">
        <div className="col-12">
          <PaginationMain
            totalCount={getCustomerMergeFranchiseId?.totalCount}
            limit={5}
          />
        </div>
      </div>
    </>
  );
};

export default List;
