import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import EmptyTr from '../../../../../common/component/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePatchCallHistoryCallHistoryIdPhoneNumber } from '../hooks/usePatchCallHistoryCallHistoryIdPhoneNumber';

const SelectCustomer = ({ data }: { data: any }) => {
  const [select, setSelect] = useState<any | null>(null);
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: patchCallHistoryCallHistoryIdPhoneNumber } =
    usePatchCallHistoryCallHistoryIdPhoneNumber(); // 통화기록 - 고객전화 연결

  const handleNavigationCustomerDetail = () => {
    if (!select) {
      handleModal({
        isOpen: true,
        title: '고객 정보 이동',
        contents: `고객을 선택해주세요.`,
        type: 'error',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '고객 정보 이동',
      contents: `선택한 고객의 상세 정보로 이동하시겠습니까? \n 이름 : "${select?.customerInfo?.name}"\n 전화번호 : "${select?.number}"`,
      type: 'warning',
      depth: 2,
      callback: () => {
        patchCallHistoryCallHistoryIdPhoneNumber(
          { ...data, customerPhoneNumberId: select?.customerPhoneNumberId },
          {
            onSuccess: (res: any) => {
              if (String(res?.data?.code) === '0000') {
                goToNavigation(
                  `customer/management/${select?.customerInfo?.customerId}`,
                  {},
                  true,
                );
                return;
              }
            },
          },
        );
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
          중복 인원 : <span>{data?.phoneNumberInfo?.length ?? 0}</span>명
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
                <th>관계</th>
              </tr>
            </thead>
            <tbody>
              {data?.phoneNumberInfo?.length > 0 ? (
                data?.phoneNumberInfo?.map((item: any) => (
                  <tr
                    key={item.customerId}
                    className={select === item ? 'grey' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelect(item)}
                  >
                    <td className="text-center">{item?.customerInfo?.name}</td>
                    <td className="text-center">{item?.number}</td>
                    <td
                      className={`text-center ${item?.defaultFlag ? 'blue-font' : ''}`}
                    >
                      {item?.phoneType ? item?.phoneType : '-'}
                    </td>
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
            onClick={handleNavigationCustomerDetail}
          >
            이동하기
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

export default SelectCustomer;
