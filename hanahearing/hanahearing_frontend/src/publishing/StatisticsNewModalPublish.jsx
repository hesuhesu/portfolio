import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const StatisticsNewModalPublish = () => {
  const [showModal1, setShowModal1] = useState(true);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);

  return (
    <>
      <Modal
        className="my_modal modal_560"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>청구 상세</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">채널 목록</div>
          <div className="channel_list_wrap">
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <li className="channel_item">채널 {i + 1}</li>
              ))}
            </ul>
            <button className="btn btn-light color-3 btn_md channel_list_btn">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/channel_mov.svg'}
                className=""
              />
            </button>
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <li className="channel_item">플랫폼 {i + 1}</li>
              ))}
            </ul>
          </div>

          <div className="table_heading mt-20px mb-15px color-000 f-15">
            이름변경/삭제
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '150px' }} />
                <col />
                <col style={{ width: '80px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>현재명</th>
                  <th>수정명</th>
                  <th>수정적용</th>
                  <th>삭제</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">채널</td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td>
                    <button className="btn btn-light color-2 w-75p btn_xs m-auto">
                      적용
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-danger color-4 w-75p btn_xs m-auto">
                      삭제
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="text-center">플랫폼</td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <td>
                    <button className="btn btn-light color-2 w-75p btn_xs m-auto">
                      적용
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-danger color-4 w-75p btn_xs m-auto">
                      삭제
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="mod_footer_c">
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
