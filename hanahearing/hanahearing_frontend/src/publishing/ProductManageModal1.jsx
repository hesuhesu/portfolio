import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const ProductManageModal1 = () => {
  const [show, setShow] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal className="my_modal" size="lg" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>재고 관리</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal">
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    센터명
                  </label>
                  <select className="form-select w-300px">
                    <option>하나히어링 강남점</option>
                  </select>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    제조사
                  </label>
                  <select className="form-select w-150px">
                    <option>Signia</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    재고 구분
                  </label>
                  <select className="form-select w-150px">
                    <option>전체</option>
                  </select>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    검색어
                  </label>
                  <div className="flex-center-between w-100">
                    <input type="text" className="form-control w-300px" />
                    <button className="btn btn-success color-2 btn_sm w-80px">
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
              <thead>
                <tr>
                  <th rowSpan={2}>제조사</th>
                  <th rowSpan={2}>제품명</th>
                  <th rowSpan={2}>형태</th>
                  <th rowSpan={2}>R/배터리</th>
                  <th rowSpan={2}>색상</th>
                  <th rowSpan={2}>S.No</th>
                  <th rowSpan={2}>구분</th>
                  <th rowSpan={2}>상태</th>
                  <th colSpan={2}>T 및 대여</th>
                </tr>
                <tr>
                  <th>성함</th>
                  <th>기한</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr className={item == 0 ? 'grey' : ''}>
                    <td className="text-center">Signia</td>
                    <td>퓨어 C&G 5IX</td>
                    <td className="text-center">RIC</td>
                    <td className="text-center">R</td>
                    <td className="text-center">블랙</td>
                    <td className="text-center">PJJ6275</td>
                    <td className="text-center">상담용</td>
                    <td className="text-center">대기</td>
                    <td className="text-center">김동찬</td>
                    <td className="text-center">2024.10.04</td>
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
