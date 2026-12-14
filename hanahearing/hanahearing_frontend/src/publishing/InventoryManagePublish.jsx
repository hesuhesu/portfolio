import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const InventoryManagePublish = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal
        className="my_modal w1200px"
        size="lg"
        show={show}
        onHide={handleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>재고 관리</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal">
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    보청기
                  </label>
                  <select className="form-select w-150px">
                    <option>전체</option>
                  </select>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    제조사
                  </label>
                  <div className="w-100 d-flex align-items-center">
                    <select className="form-select w-150px">
                      <option>Signia</option>
                    </select>
                    <div className="form-check ms-20px">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault1"
                        checked
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault1"
                      >
                        프로모션 진행 상품만 보기
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    브랜드
                  </label>
                  <select className="form-select w-150px">
                    <option>전체</option>
                  </select>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    타입
                  </label>
                  <select className="form-select w-150px">
                    <option>타입</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    출력
                  </label>
                  <select className="form-select w-150px">
                    <option>출력</option>
                  </select>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    검색어
                  </label>
                  <div className="flex-center-between w-100">
                    <input
                      type="text"
                      className="form-control w-339px"
                      placeholder="상품명"
                    />
                    <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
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
          </div>

          <div className="divider_modal" />

          <div className="table_stats">
            검색 결과 <span>18</span>건
          </div>

          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col />
                <col style={{ width: '200px' }} />
                <col style={{ width: '75px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '75px' }} />
                <col style={{ width: '75px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>모델명</th>
                  <th>형태</th>
                  <th>채널</th>
                  <th>출력</th>
                  <th>배터리</th>
                  <th>보증</th>
                  <th>소비자가격(원)</th>
                  <th>프로모션</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr className={item == 0 ? 'grey' : ''}>
                    <td>Signia Horizon 1AX RIC</td>
                    <td className="text-center">BTE</td>
                    <td className="text-center">48ch</td>
                    <td className="text-center">139/79</td>
                    <td className="text-center">13A</td>
                    <td className="text-center">24개월</td>
                    <td className="text-end">3,800,000</td>
                    <td className="text-center">
                      <span className="pill_status color-4">진행중</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination-container mt-15px">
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
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                  className=""
                />
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                  alt="Last Page"
                  className=""
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-success color-2 btn_sm w-60px">
            선택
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
              <h3 className="page_title mb-20px">상품조회</h3>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
