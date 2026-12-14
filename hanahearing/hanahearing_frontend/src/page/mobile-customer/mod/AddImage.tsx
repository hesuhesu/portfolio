import { Modal } from 'react-bootstrap';
import SingleDatepicker from '../../../common/component/datepicker/SingleDatepicker';

const AddImage = () => {
  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>문자 사진 첨부</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">기본정보</div>
        <table className="table table-bordered my_table w-100 mw-unset">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>이름</th>
              <td className="p-5px">
                <input type="text" className="form-control" />
              </td>
            </tr>
            <tr>
              <th>생년월일</th>
              <td className="p-5px">
                <SingleDatepicker />
              </td>
            </tr>
            <tr>
              <th>연락처</th>
              <td className="p-5px">
                <input
                  type="text"
                  className="form-control"
                  value={'010-1234-5678'}
                />
              </td>
            </tr>
            <tr>
              <th>성별</th>
              <td className="p-5px">
                <div className="d-flex gap-20px">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      value=""
                      id="flexRadioCheckDefault1"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexRadioCheckDefault1"
                    >
                      남성
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      value=""
                      id="flexRadioCheckDefault2"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexRadioCheckDefault2"
                    >
                      여성
                    </label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>상담목적</th>
              <td className="p-5px">
                <div className="d-flex gap-20px">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      value=""
                      id="flexRadioCheckDefault3"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexRadioCheckDefault3"
                    >
                      전화상담
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      value=""
                      id="flexRadioCheckDefault4"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexRadioCheckDefault4"
                    >
                      방문상담
                    </label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>가입경로</th>
              <td className="p-5px">
                <select className="form-select">
                  <option>선택</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>장애정도</th>
              <td className="p-5px">
                <select className="form-select">
                  <option>선택</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>상세 내용</th>
              <td className="px-5px">
                <textarea className="form-control h-74px"></textarea>
              </td>
            </tr>
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary color-3 w-60px btn_sm">저장</button>
        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default AddImage;
