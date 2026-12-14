import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export const MergeDuplicateCustomersPublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  return (
    <>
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
          <p className="p_malert">
            이 동작은 되돌릴 수 없습니다.
            <br />
            중복고객정보를 병합하시겠습니까?
          </p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow2();
            }}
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
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
            alt=""
          />
          <p className="p_malert">처리되었습니다.</p>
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
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'중복고객 병합'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">중복고객 병합</h3>

              <div className="filter_wrap">
                <div className="row">
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        검색어
                      </label>
                      <input type="text" className="form-control w-300px" />
                    </div>
                  </div>
                  <div className="col-md-8 col-12">
                    <div className="frm_row d-flex justify-content-end">
                      <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                  <div className="table_stats">고객정보</div>
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>병합고객선택</th>
                        <th>유효고객선택</th>
                        <th>이름</th>
                        <th>날짜</th>
                        <th>이름</th>
                        <th>action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr className="sum">
                        <td className="text-center" colspan="5">
                          중복 고객 2명
                        </td>
                        <td className="text-center">
                          <button
                            className="btn btn-primary color-3 w-80px btn_sm m-auto"
                            onClick={handleShow}
                          >
                            병합하기
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                  <div className="table_stats">고객정보</div>
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>병합고객선택</th>
                        <th>유효고객선택</th>
                        <th>이름</th>
                        <th>날짜</th>
                        <th>이름</th>
                        <th>action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr className="sum">
                        <td className="text-center" colspan="5">
                          중복 고객 2명
                        </td>
                        <td className="text-center"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                  <div className="table_stats">고객정보</div>
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>병합고객선택</th>
                        <th>유효고객선택</th>
                        <th>이름</th>
                        <th>날짜</th>
                        <th>이름</th>
                        <th>action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr className="sum">
                        <td className="text-center" colspan="5">
                          중복 고객 2명
                        </td>
                        <td className="text-center"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                  <div className="table_stats">고객정보</div>
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>병합고객선택</th>
                        <th>유효고객선택</th>
                        <th>이름</th>
                        <th>날짜</th>
                        <th>이름</th>
                        <th>action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr className="sum">
                        <td className="text-center" colspan="5">
                          중복 고객 2명
                        </td>
                        <td className="text-center"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">중복고객 병합 목록</h3>
                  <div className="table_stats">고객정보</div>
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col style={{ width: '330px' }} />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>병합고객선택</th>
                        <th>유효고객선택</th>
                        <th>이름</th>
                        <th>날짜</th>
                        <th>이름</th>
                        <th>action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id=""
                            checked
                          />
                        </td>
                        <td className="text-center">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id=""
                          />
                        </td>
                        <td className="text-center">
                          <div className="flex-center-center">
                            강금순
                            <button className="btn btn-light color-2 w-54px btn_xs ms-15px">
                              수정
                            </button>
                          </div>
                        </td>
                        <td className="text-center">2022.02.02</td>
                        <td className="">홍길동 - 하나히어링 강남점</td>
                        <td className="text-center">
                          <button className="btn btn-success w-80px btn_sm m-auto">
                            고객정보
                          </button>
                        </td>
                      </tr>
                      <tr className="sum">
                        <td className="text-center" colspan="5">
                          중복 고객 2명
                        </td>
                        <td className="text-center"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="row mt-25px">
                <div className="col-12">
                  <div className="pagination-container">
                    <ul>
                      <li className="pg_nav disabled">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/pg_first_disabled.png'
                          }
                          alt="First Page"
                          className=""
                        />
                      </li>
                      <li className="pg_nav disabled">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/pg_prev_disabled.png'
                          }
                          alt="Previous Page"
                          className=""
                        />
                      </li>
                      <li className="active">1</li>
                      <li className="">2</li>
                      <li className="">3</li>
                      <li className="">4</li>
                      <li className="">5</li>
                      <li className="pg_nav">
                        <img
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/pg_next.png'
                          }
                          alt="Next Page"
                          className=""
                        />
                      </li>
                      <li className="pg_nav">
                        <img
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/pg_last.png'
                          }
                          alt="Last Page"
                          className=""
                        />
                      </li>
                    </ul>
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
