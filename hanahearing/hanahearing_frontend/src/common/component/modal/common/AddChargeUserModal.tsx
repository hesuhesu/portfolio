import { Modal } from 'react-bootstrap';
import { useState } from 'react';
import {
  defaultGetCustomerChargeFranchiseIdApiForm,
  GetCustomerChargeFranchiseIdApiForm,
  GetCustomerChargeFranchiseIdFormItem,
} from '../../../../page/customer/register/left/interface';
import { useGetCustomerChargeFranchiseId } from '../../../../page/customer/register/left/hooks/useGetCustomerChargeFranchiseId';
import { useModal } from '../../../hooks/useModal';
import PaginationSub from '../../pagination/PaginationSub';
import EmptyTr from '../../EmptyTr';

/** @param franchiseId - 가맹점 id */
/** @param select - setState */
/** @param depth - 공통 모달의 depth, depth 가 1일 때 2,3 으로 사용할 수 있으니 넣음 */

/**
 사용 예시(복붙 후 사용)

 handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <AddChargeUserModal
          franchiseId={franchiseId}
          select={setSelectChargeUser}
          depth={1}
        />
      ),
      type: '',
      depth: 1,
    });

 */

const AddChargeUserModal = ({
  franchiseId,
  select,
  depth = 1,
}: {
  franchiseId: number | null;
  select: React.Dispatch<
    React.SetStateAction<GetCustomerChargeFranchiseIdFormItem | null>
  >;
  depth: number;
}) => {
  const { handleModal, resetModal } = useModal();
  const [searchParams, setSearchParams] =
    useState<GetCustomerChargeFranchiseIdApiForm>({
      ...defaultGetCustomerChargeFranchiseIdApiForm,
      franchiseId: franchiseId || null,
    });
  const { data: getCustomerChargeFranchiseId } =
    useGetCustomerChargeFranchiseId(searchParams);

  // 선택된 ID 저장
  const [selectedChargeFranchise, setSelectedChargeFranchise] =
    useState<GetCustomerChargeFranchiseIdFormItem | null>(null);

  const handleSelectChargeUser = () => {
    handleModal({
      isOpen: true,
      title: '담당자 선택',
      modalSize: 'md',
      contents: `담당자로 ${selectedChargeFranchise?.name}(${selectedChargeFranchise?.mobilePhone}) 님을 선택하시겠습니까?`,
      type: 'warning',
      depth: depth + 1,
      callback: () => {
        select(selectedChargeFranchise);
        resetModal(depth + 1);
        resetModal(depth);
      },
    });
  };

  const handleClose = () => resetModal(depth);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>담당자 선택</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_heading mb-15px table_stats px-5px">
          <span>{getCustomerChargeFranchiseId?.totalCount ?? 0}</span>명
        </div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '120px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>이름</th>
                <th>폰 번호</th>
                <th>역할</th>
              </tr>
            </thead>
            <tbody>
              {getCustomerChargeFranchiseId?.list?.length > 0 ? (
                getCustomerChargeFranchiseId.list.map((item: any) => (
                  <tr
                    key={item.id}
                    className={`text-center ${
                      selectedChargeFranchise === item ? 'table-active' : ''
                    }`}
                    onClick={() => setSelectedChargeFranchise(item)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td className="text-center">{item.name}</td>
                    <td className="text-center">{item.mobilePhone}</td>
                    <td className="text-center">
                      {item.role === '1'
                        ? '본부'
                        : item.role === '2'
                          ? '가맹점주'
                          : item.role === '3'
                            ? '가맹점 직원'
                            : item.role === '4'
                              ? '제조사용'
                              : ''}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
        <PaginationSub
          totalCount={getCustomerChargeFranchiseId?.totalCount || 0}
          onChangeCallback={(pageNo) => {
            setSearchParams({ ...searchParams, pageNo });
            setSelectedChargeFranchise(null); // ✅ 페이지 전환 시 선택 초기화
          }}
          currentPage={searchParams.pageNo}
        />
      </Modal.Body>
      <Modal.Footer className="flex-center py-0">
        <div className="flex-center-end">
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            disabled={selectedChargeFranchise === null}
            onClick={handleSelectChargeUser}
          >
            선택
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={handleClose}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </>
  );
};

export default AddChargeUserModal;
