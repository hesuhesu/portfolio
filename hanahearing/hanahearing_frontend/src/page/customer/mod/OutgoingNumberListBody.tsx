import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import EmptyTr from '../../../common/component/EmptyTr';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { useModal } from '../../../common/hooks/useModal';
import { useDeleteSmsSenderNumbersFranchiseId } from '../../sms/management/hooks/useDeleteSmsSenderNumbersFranchiseId';
import { usePostSmsSenderNumbersListFranchiseIdSmsType } from '../../sms/management/hooks/usePostSmsSenderNumbersListFranchiseIdSmsType';
import OutgoingNumberAddBody from '../../sms/mod/OutgoingNumberAddBody';

const OutgoingNumberListBody = ({
  franchiseId,
  smsType,
  setSelectOutgoingNumber,
}: {
  franchiseId: number;
  smsType: string;
  setSelectOutgoingNumber?: (data: string) => void;
}) => {
  const [list, setList] = useState({
    limit: 10,
    pageNo: 1,
    franchiseId: franchiseId,
  });

  const [selectedIds, setSelectedIds] = useState<number[]>([]); // ✅ 선택 상태
  const { handleModal, resetModal } = useModal();
  const { mutate: deleteSmsSenderNumbersFranchiseId } =
    useDeleteSmsSenderNumbersFranchiseId();
  const { data: PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm } =
    usePostSmsSenderNumbersListFranchiseIdSmsType({
      data: list,
      smsType: smsType,
    });

  const handleCheckAll = () => {
    const allIds =
      PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm?.senderNumbersDataList?.map(
        (item: any) => item.senderNumbersId,
      ) ?? [];

    if (selectedIds.length === allIds.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }

    setSelectOutgoingNumber &&
      setSelectOutgoingNumber(
        selectedIds.length === allIds.length ? [] : allIds,
      );
  };

  const handleCheckOne = (id: number) => {
    const updated = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];

    setSelectedIds(updated);
  };

  const handleOutgoingNumberListDelete = () => {
    if (selectedIds.length === 0) {
      handleModal({
        isOpen: true,
        title: '발신번호 삭제',
        contents: '삭제할 발신번호를 선택해주세요.',
        type: 'error',
        depth: 3,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '발신번호 삭제',
      contents: '선택한 발신번호를 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        deleteSmsSenderNumbersFranchiseId({
          franchiseId,
          senderNumbersIdList: selectedIds,
        });
        setSelectedIds([]);
      },
      depth: 3,
    });
  };

  const handleOutgoingNumberListAdd = () => {
    handleModal({
      isOpen: true,
      title: '발신번호 추가',
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <OutgoingNumberAddBody franchiseId={franchiseId} smsType={smsType} />
      ),
      type: '',
      depth: 3,
    });
  };

  const handleOutgoingNumberDetail = (
    senderNumbersId: number,
    phoneNumber: string,
  ) => {
    // handleModal({
    //   isOpen: true,
    //   title: '발신번호 상세 조회',
    //   className: 'my_modal',
    //   modalSize: 'md',
    //   contents: (
    //     <OutgoingNumberDetailSearchBody
    //       franchiseId={franchiseId}
    //       senderNumbersId={senderNumbersId}
    //       phoneNumberProps={phoneNumber}
    //     />
    //   ),
    //   type: '',
    //   depth: 3,
    // });
    handleModal({
      isOpen: true,
      title: '발신번호 지정',
      contents: '해당 발신번호로 수정하시겠습니까?',
      type: 'warning',
      depth: 3,
      callback: () => {
        setSelectOutgoingNumber && setSelectOutgoingNumber(phoneNumber);
        handleModal({
          isOpen: true,
          title: '발신번호 지정 완료',
          contents: '발신번호 지정이 완료되었습니다.',
          type: 'confirm',
          depth: 4,
        });
        resetModal(2);
      },
    });
  };

  return (
    <>
      <Modal.Body>
        <div className="table_stats">기본 정보</div>

        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '120px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th className="text-center">
                  <input
                    type="checkbox"
                    onChange={handleCheckAll}
                    checked={
                      PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm
                        ?.senderNumbersDataList?.length > 0 &&
                      selectedIds.length ===
                        PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm
                          ?.senderNumbersDataList?.length
                    }
                  />
                </th>
                <th>No.</th>
                <th>센터명</th>
                <th>전화번호</th>
              </tr>
            </thead>
            <tbody>
              {PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm
                ?.senderNumbersDataList?.length > 0 ? (
                PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm?.senderNumbersDataList?.map(
                  (item: any, index: number) => (
                    <tr
                      className={
                        selectedIds.includes(item.senderNumbersId) ? 'grey' : ''
                      }
                      key={item.senderNumbersId}
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="text-center">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(item.senderNumbersId)}
                          onChange={() => handleCheckOne(item.senderNumbersId)}
                        />
                      </td>
                      <td
                        className="text-center"
                        onClick={() =>
                          handleOutgoingNumberDetail(
                            item.senderNumbersId,
                            item.phoneNumber,
                          )
                        }
                      >
                        {(list?.pageNo - 1) * 10 + index + 1}
                      </td>
                      <td
                        className="text-center"
                        onClick={() =>
                          handleOutgoingNumberDetail(
                            item.senderNumbersId,
                            item.phoneNumber,
                          )
                        }
                      >
                        {item.centerName}
                      </td>
                      <td
                        className="text-center"
                        onClick={() =>
                          handleOutgoingNumberDetail(
                            item.senderNumbersId,
                            item.phoneNumber,
                          )
                        }
                      >
                        {item.phoneNumber}
                      </td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
        <PaginationSub
          totalCount={
            PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm?.totalCount | 0
          }
          currentPage={list?.pageNo}
          onChangeCallback={(e) => setList({ ...list, pageNo: e })}
        />
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-light color-3 btn_sm w-115px"
          onClick={handleOutgoingNumberListAdd}
        >
          발신번호 추가
        </button>
        <button
          className="btn btn-danger w-115px btn_sm ms-5px"
          onClick={handleOutgoingNumberListDelete}
        >
          발신번호 삭제
        </button>
      </Modal.Footer>
    </>
  );
};

export default OutgoingNumberListBody;
