import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import { postCustomerProfilePhotoCustomerIdApi } from '../../../../../api/customer';
import { franchiseIdAtom } from '../../../../../common/state';
import { useAtomValue } from 'jotai';
import { PostCustomerApiForm } from '../interface';
import { usePostCustomer } from '../hooks/usePostCustomer';
import { usePostCustomerProfilePhotoCustomerId } from '../hooks/usePostCustomerProfilePhotoCustomerId';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

interface SameUserType {
  customerId: number;
  name: string;
  phoneNumber: string;
}

const SameUserModal = ({
  list,
  data,
}: {
  list: SameUserType[];
  data: PostCustomerApiForm;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);

  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [selectedChargeFranchise, setSelectedChargeFranchise] =
    useState<SameUserType | null>(null);
  const { mutate: postCustomer } = usePostCustomer();
  const { mutate: postCustomerProfilePhotoCustomerId } =
    usePostCustomerProfilePhotoCustomerId();

  const handleSelectChargeUser = () => {
    handleModal({
      isOpen: true,
      title: '담당자 선택',
      modalSize: 'md',
      contents: `동일 이름 또는 연락처의 고객이 이미 존재합니다. 정말 생성하시겠습니까?`,
      type: 'warning',
      depth: 2,
      callback: () => {
        postCustomer(
          { ...data, franchiseId: franchiseId, forceInsert: true },
          {
            onSuccess: (res: any) => {
              if (res?.data?.code === '0000') {
                postCustomerProfilePhotoCustomerId({
                  customerId: res?.data?.result,
                  file:
                    data?.profilePhoto instanceof File
                      ? data.profilePhoto
                      : null,
                });
                goToNavigation('customer/management', {}, true);
              }
            },
          },
        );
        resetModal(2);
        resetModal(1);
      },
    });
  };

  const handleNavigationCustomerDetail = (item: SameUserType) => {
    handleModal({
      isOpen: true,
      title: '고객 정보 이동',
      contents: `선택한 고객의 상세 정보로 이동하시겠습니까? \n 이름 : "${item.name}"\n 전화번호 : "${item.phoneNumber}"`,
      type: 'warning',
      depth: 2,
      callback: () => {
        goToNavigation(`customer/management/${item.customerId}`, {}, true);
        resetModal(2);
        resetModal(1);
      },
    });
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>중복 인원 리스트</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_heading mb-15px table_stats px-5px">
          중복 인원 : <span>{list?.length ?? 0}</span>명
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
              {list?.length > 0 ? (
                list.map((item: SameUserType) => (
                  <tr
                    key={item.customerId}
                    className="text-center"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleNavigationCustomerDetail(item)}
                  >
                    <td>{item.name}</td>
                    <td>{item.phoneNumber}</td>
                    <td>기존 고객</td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer className="flex-center py-0">
        <div className="flex-center-end">
          <button
            className="btn btn-primary color-3 btn_sm w-90px"
            onClick={handleSelectChargeUser}
          >
            생성하기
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

export default SameUserModal;
