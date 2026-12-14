import EmptyTr from '../../../../common/component/EmptyTr';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { GetIncomingIncomingIdForm } from '../../interface/management';
import { usePutIncomingIncomingId } from '../hooks/usePutIncomingIncomingId';

const IncomingDetailInfo = ({
  data,
  setData,
  id,
}: {
  data?: GetIncomingIncomingIdForm;
  setData: React.Dispatch<React.SetStateAction<GetIncomingIncomingIdForm>>;
  id: string;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const { mutate: putIncomingIncomingId } = usePutIncomingIncomingId();
  const handleCancel = () => {
    goToNavigation(`incoming/detail/${id}`, {}, false);
  };

  const handleSave = () => {
    if (data) {
      putIncomingIncomingId(data);
    }
  };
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
                <th className="border-blue-bottom">
                  색상
                  <span className="text-with-circle" />
                </th>
                <th className="border-blue-bottom">
                  시리얼 번호
                  <span className="text-with-circle" />
                </th>
                <th className="border-blue-bottom">
                  비고
                  <span className="text-with-circle" />
                </th>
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
                    <td className="text-center px-5px">
                      <input
                        type="text"
                        className="form-control text-center px-5px"
                        value={item.color}
                        onChange={(e) => {
                          const updatedList = data.inventoryList.map(
                            (inv, i) =>
                              i === index
                                ? { ...inv, color: e.target.value }
                                : inv,
                          );
                          setData((prev) => ({
                            ...prev!,
                            inventoryList: updatedList,
                          }));
                        }}
                      />
                    </td>
                    <td className="text-center px-5px">
                      <input
                        type="text"
                        className="form-control text-center"
                        value={item.serialNumber}
                        onChange={(e) => {
                          const updatedList = data.inventoryList.map(
                            (inv, i) =>
                              i === index
                                ? { ...inv, serialNumber: e.target.value }
                                : inv,
                          );
                          setData((prev) => ({
                            ...prev!,
                            inventoryList: updatedList,
                          }));
                        }}
                      />
                    </td>
                    <td className="text-center px-5px">
                      <input
                        type="text"
                        className="form-control text-center"
                        value={item.remarks}
                        onChange={(e) => {
                          const updatedList = data.inventoryList.map(
                            (inv, i) =>
                              i === index
                                ? { ...inv, remarks: e.target.value }
                                : inv,
                          );
                          setData((prev) => ({
                            ...prev!,
                            inventoryList: updatedList,
                          }));
                        }}
                      />
                    </td>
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
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handleSave}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomingDetailInfo;
