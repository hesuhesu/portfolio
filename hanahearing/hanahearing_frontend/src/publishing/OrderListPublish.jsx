import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const OrderListPublish = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal
        className="my_modal"
        size="lg"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>재고 관리</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal mh-unset">
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    주문번호
                  </label>
                  <input type="text" className="form-control w-300px" />
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <div className="flex-center-end w-100">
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
                <col style={{ width: '70px' }} />
                <col style={{ width: '244px' }} />
                <col style={{ width: '243px' }} />
                <col style={{ width: '246px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>주문번호</th>
                  <th>주문 일시</th>
                  <th>고객명</th>
                  <th>담당자</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr>
                    <td className="text-center">{item + 1}</td>
                    <td className="text-center">A110-0101</td>
                    <td className="text-center">2024.10.04 11:20:02</td>
                    <td className="text-center">강지라</td>
                    <td className="text-center">김동찬</td>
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
