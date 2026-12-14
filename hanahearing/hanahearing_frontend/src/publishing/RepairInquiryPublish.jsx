import { useState } from 'react';
import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { Modal } from 'react-bootstrap';

export const RepairInquiryPublish = () => {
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
              <h3 className="page_title mb-20px">수리조회</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">기본정보</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>고객번호</th>
                          <td>A110-0101</td>
                          <th>고객명</th>
                          <td>강지라</td>
                        </tr>
                        <tr>
                          <th>고객명</th>
                          <td>2025.10.04</td>
                          <th>휴대폰 번호</th>
                          <td>010-1234-5678</td>
                        </tr>
                        <tr>
                          <th>수리비용</th>
                          <td className="text-end">85,000원</td>
                          <th>담당자 명</th>
                          <td>홍길동</td>
                        </tr>
                        <tr>
                          <th>결제 상태</th>
                          <td>결제 전</td>
                          <th></th>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">판매목록</h3>
                    {/* <button className="btn btn_xs w-80px btn-light color-3 px-0">상품 추가</button> */}
                  </div>
                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '110px' }} />
                        <col style={{ width: '175px' }} />
                        <col />
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '111px' }} />
                        <col style={{ width: '111px' }} />
                        <col style={{ width: '111px' }} />
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '120px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>분류</th>
                          <th>제조사</th>
                          <th>제품명</th>
                          <th>시리얼 번호</th>
                          <th>종류</th>
                          <th>구분1</th>
                          <th>구분2</th>
                          <th>수리비용</th>
                          <th>인도예정일</th>
                          <th>상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3, 4].map((item) => (
                          <tr>
                            <td className="text-center">{item}</td>
                            <td className="text-center">보청기</td>
                            <td className="text-center">Starkey</td>
                            <td>Starkey 3 Series 1</td>
                            <td className="text-center">SK0025</td>
                            <td className="text-center">귀속형</td>
                            <td className="text-center">자사 수리</td>
                            <td className="text-center">유상</td>
                            <td className="text-end">150,000</td>
                            <td className="text-center">2025.10.11</td>
                            <td className="text-center">
                              <span className="pill_status color-1">
                                수리접수
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">
                      상세내용 - Starkey 3 Series 1
                    </h3>
                    {/* <button className="btn btn_xs w-80px btn-light color-3 px-0">상품 추가</button> */}
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '25%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>제품증상</th>
                          <th>쉘 제재작</th>
                          <th>수리내용</th>
                          <th>참고</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="h-247px">
                          <td className="valign-top">
                            <div className="py-10px">
                              - 작동안됨
                              <br />
                              <br />
                              - 배터리 소모 많음
                              <br />
                              <br />
                              - 소리약함(출력약함)
                              <br />
                              <br />
                              - 하우징 불량
                              <br />
                              <br />
                              - 피팅 불량
                              <br />
                              <br />
                              - 통증- 피드백 발생
                              <br />
                            </div>
                          </td>
                          <td className="valign-top">
                            <div className="py-10px">
                              - 컬러 : 레드
                              <br />
                              <br />
                              - 방향 교체 : 그대로
                              <br />
                              <br />- 제조사별 기본옵션들 추가 : Two Vent(1.4mm)
                            </div>
                          </td>
                          <td className="valign-top">
                            <div className="py-10px">불량한 부분 확인 필요</div>
                          </td>
                          <td className="valign-top">
                            <div className="py-10px">불량한 부분 확인 필요</div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="d-flex align-items-start justify-content-between mt-20px">
                    <div className="w-100 d-flex align-items-center">
                      <button className="btn btn-light color-3 w-90px btn_md">
                        목록
                      </button>
                      <button className="btn btn-success color-2 w-80px btn_md ms-5px">
                        고객정보
                      </button>
                    </div>
                    <div className="w-100 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-3 w-125px btn_md">
                        인도완료증 출력
                      </button>
                      <button className="btn btn-success color-4 w-100px btn_md ms-5px">
                        접수증 출력
                      </button>
                      <button className="btn btn-primary color-3 w-90px btn_md ms-5px">
                        결제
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
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
