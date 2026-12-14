import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../common/hooks/useModal';
import RegisterAidModal from './RegisterAidModal';

const SelectAidModal = () => {
  const { handleModal } = useModal();

  return (
    <>
      {/* md * */}
      {/** my_modal modal_600 */}
      <Modal.Header closeButton>
        <Modal.Title>보청기 선택</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_heading mb-15px">보청기 정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '110px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id=""
                  />
                </th>
                <th>제조사</th>
                <th>방향</th>
                <th>상품명</th>
                <th>시리얼번호</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(() => (
                <tr>
                  <td className="text-center">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id=""
                    />
                  </td>
                  <td className="text-center">Signia</td>
                  <td className="text-center">Lt</td>
                  <td className="text-center">Signia Horizon 1AX RIC</td>
                  <td className="text-center">J3E3892</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer className="flex-center-between py-0">
        <button className="btn btn-primary color-2 btn_sm w-120px">
          새 보청기 등록
        </button>
        <div className="flex-center-end">
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </div>
      </Modal.Footer>
    </>
  );
};

export default SelectAidModal;
