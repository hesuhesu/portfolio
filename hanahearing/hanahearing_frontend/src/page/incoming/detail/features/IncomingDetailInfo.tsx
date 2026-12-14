import EmptyTr from '../../../../common/component/EmptyTr';
import { useNavigate } from 'react-router-dom';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { GetIncomingIncomingIdForm } from '../../interface/management';
import { usePutIncomingIncomingIdCancel } from '../hooks/usePutIncomingIncomingIdCancel';

const IncomingDetailInfo = ({
  data,
  id,
}: {
  data?: GetIncomingIncomingIdForm;
  id: string;
}) => {
  const { handleModal } = useModal();
  const navigate = useNavigate();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: putIncomingIncomingIdCancel } =
    usePutIncomingIncomingIdCancel();

  const handleModify = () => {
    goToNavigation(
      `incoming/modify/${id}`,
      {
        data: data,
      },
      false,
    );
  };

  const handleIncomingCancel = () => {
    handleModal({
      isOpen: true,
      modalSize: 'md',
      title: '입고 취소',
      className: 'my_modal',
      contents: '입고 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        putIncomingIncomingIdCancel(Number(id));
      },
    });
  };

  // 상세 진입 직전 화면으로 복귀해 검색/페이지 상태를 그대로 유지한다.
  const handleBack = () => navigate(-1);

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">입고 상세 정보</h3>
        <div className="table_stats">
          검색 결과 <span>{data?.inventoryList?.length}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '340px' }} />
              {/*<col style={{ width: '120px' }} />*/}
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>입고 구분</th>
                <th>상품코드</th>
                <th>제조사</th>
                <th>상품명</th>
                {/*<th>방향</th>*/}
                <th>색상</th>
                <th>시리얼 번호</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {(data?.inventoryList?.length ?? 0 > 0) ? (
                data?.inventoryList?.map((item, index) => (
                  <tr>
                    <td className="text-center">{index + 1}</td>
                    <td className="text-center">
                      {item.inventoryType === '1'
                        ? '일반'
                        : item.inventoryType === '2'
                          ? 'T 전용'
                          : item.inventoryType === '3'
                            ? '상담용'
                            : '대여용'}
                    </td>
                    <td className="text-center">{item.productCode}</td>
                    <td className="text-center">{item.manufacturerName}</td>
                    <td className="text-center">{item.productName}​</td>
                    {/*<td className="text-center">{item.earSide}</td>*/}
                    <td className="text-center">{item.color}</td>
                    <td className="text-center">{item.serialNumber}​</td>
                    <td className="text-center">{item.remarks}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4"></div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-light color-2 w-90px btn_md"
              onClick={handleModify}
            >
              수정
            </button>
            <button
              className="btn btn-primary color-2 w-90px btn_md ms-5px"
              onClick={handleIncomingCancel}
            >
              입고 취소
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleBack}
            >
              돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomingDetailInfo;
