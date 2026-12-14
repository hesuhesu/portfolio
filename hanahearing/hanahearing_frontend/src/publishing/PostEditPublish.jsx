import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const PostEditPublish = () => {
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
          <HeaderPublish location={true} />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">1:1 문의</h3>
              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">게시물 상세 조회</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '37.5%' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>
                            제목<span className="required">*</span>
                          </th>
                          <td>2024 사내 업무 시스템 변경</td>
                          <th>조회수</th>
                          <td>1</td>
                        </tr>
                        <tr>
                          <th>
                            작성자<span className="required">*</span>
                          </th>
                          <td>강지라</td>
                          <th>작성일시</th>
                          <td>2024.02.01 13:01:25</td>
                        </tr>
                        <tr className="h-340px">
                          <th>
                            내용<span className="required">*</span>
                          </th>
                          <td className="valign-top py-10px" colSpan={3}>
                            회사 자료 첨부합니다. 확인하세요.
                          </td>
                        </tr>
                        <tr>
                          <th>첨부파일</th>
                          <td colSpan={3}>
                            <div className="d-flex gap-15px">
                              <a className="nav-link d-flex">
                                거래 매뉴얼.hwp
                                <button className="btn btn-default p-0 ms-5px">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/icon_btn_del_file.svg'
                                    }
                                  />
                                </button>
                              </a>
                              <a className="nav-link d-flex">
                                회사로고.png
                                <button className="btn btn-default p-0 ms-5px">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/icon_btn_del_file.svg'
                                    }
                                  />
                                </button>
                              </a>
                              <a className="nav-link d-flex">
                                품의 매뉴얼.hwp
                                <button className="btn btn-default p-0 ms-5px">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/icon_btn_del_file.svg'
                                    }
                                  />
                                </button>
                              </a>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-20px">
                    <div className="col-md-6 col-12">
                      <button className="btn btn-light btn_md w-90px">
                        목록
                      </button>
                    </div>
                    <div className="col-md-6 col-12 d-flex align-items-center justify-content-end">
                      <button className="btn btn-light color-2 btn_md w-90px">
                        수정
                      </button>
                      <button
                        className="btn btn-danger btn_md w-90px ms-5px"
                        onClick={handleShow}
                      >
                        삭제
                      </button>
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
