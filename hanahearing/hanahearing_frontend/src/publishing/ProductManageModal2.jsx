import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const ProductManageModal2 = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal className="my_modal" size="md" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>재고 상세</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading_modal">기본정보</div>
          <div className="mb-20px">
            <table className="table table-bordered my_table mb-20px w-100 mw-unset">
              <colgroup>
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '25%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>구분</th>
                  <th>상태</th>
                  <th>입고날짜</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">PJJ6275</td>
                  <td className="p-4px">
                    <select className="form-select">
                      <option>일반</option>
                    </select>
                  </td>
                  <td className="p-4px">
                    <select className="form-select">
                      <option>대기</option>
                    </select>
                  </td>
                  <td className="text-center">2024.02.01</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="table_heading_modal">재고이력</div>

          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '14.9%' }} />
                <col style={{ width: '24.5%' }} />
                <col style={{ width: '24.5%' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>구분</th>
                  <th>상태</th>
                  <th>변경일시</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr>
                    <td className="text-center">{item + 1}</td>
                    <td className="text-center">체험중</td>
                    <td className="text-center">회수</td>
                    <td className="text-center">2024.01.01 22:01:02</td>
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
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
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
