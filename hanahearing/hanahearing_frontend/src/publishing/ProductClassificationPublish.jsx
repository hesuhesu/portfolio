import { FilesTreePublish } from './common/FilesTreePublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const ProductClassificationPublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);

  return (
    <>
      <Modal
        className="modal_alert"
        show={show3}
        onHide={handleClose3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
            alt=""
          />
          <p className="p_malert">삭제되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={handleClose3}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_x.svg'}
            alt=""
          />
          <p className="p_malert">취소되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={handleClose2}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal className="modal_alert" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>경고</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">삭제하시겠습니까?</p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow2();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow3();
            }}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>

      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품분류</h3>
              <div className="page_leftbar">
                <div className="page_left_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-15px">
                        <h3 className="card_heading">상품분류</h3>
                        <button className="btn btn-light color-3 w-54px btn_xs ms-20px">
                          추가
                        </button>
                      </div>

                      <FilesTreePublish
                        file={{
                          id: 1,
                          name: '상품분류',
                          open: true,
                          children: [
                            {
                              id: 2,
                              name: '보청기',
                              children: [
                                {
                                  id: 3,
                                  name: 'Starkey',
                                  children: [
                                    {
                                      id: 4,
                                      name: 'Starkey-a',
                                      children: [],
                                    },
                                    {
                                      id: 5,
                                      name: 'Starkey-b',
                                      children: [],
                                    },
                                    {
                                      id: 6,
                                      name: 'Starkey-c',
                                      children: [],
                                    },
                                  ],
                                },
                                {
                                  id: 2,
                                  name: 'Beltone',
                                  children: [
                                    {
                                      id: 3,
                                      name: 'Beltone1',
                                      children: [],
                                    },
                                    {
                                      id: 3,
                                      name: 'Beltone-a',
                                      children: [
                                        {
                                          id: 3,
                                          name: 'Beltone-a-1',
                                          children: [],
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  id: 2,
                                  name: 'WIDEX',
                                  children: [],
                                },
                              ],
                            },
                            {
                              id: 2,
                              name: '배터리',
                              children: [
                                {
                                  id: 2,
                                  name: '배터리-a',
                                  children: [],
                                },
                                {
                                  id: 2,
                                  name: '배터리-b',
                                  children: [],
                                },
                                {
                                  id: 2,
                                  name: '배터리-c',
                                  children: [],
                                },
                              ],
                            },
                          ],
                        }}
                        depth={1}
                      />
                    </div>
                  </div>
                </div>
                <div className="page_right_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">
                        상품분류 상세 정보
                      </h3>
                      <div className="table_scroll mb-25px">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>분류명</th>
                              <td>보청기</td>
                            </tr>
                            <tr>
                              <th>분류코드</th>
                              <td>A21301</td>
                            </tr>
                            <tr>
                              <th>상위분류</th>
                              <td>상위 분류 없음</td>
                            </tr>
                            <tr>
                              <th>생성일</th>
                              <td>2024.01.10</td>
                            </tr>
                            <tr>
                              <th>수정일</th>
                              <td>2024.01.20</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="row mt-25px">
                        <div className="col-12 d-flex align-items-center justify-content-end">
                          <button className="btn btn-light color-2 w-90px btn_md">
                            수정
                          </button>
                          <button
                            className="btn btn-danger w-90px btn_md ms-5px"
                            onClick={handleShow}
                          >
                            삭제
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
