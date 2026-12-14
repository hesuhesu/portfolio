import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';

export const TaxInvoiceDetailsPublish = () => {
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
          <div className="d-flex gap-15px mb-20px">
            <div className="w-50">
              <h3 className="card_heading mb-20px">공급자</h3>
              <table className="table table-bordered my_table table_detail mw-unset">
                <colgroup>
                  <col style={{ width: '130px' }} />
                  <col style={{ width: '24.8%' }} />
                  <col style={{ width: '130px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>등록번호</th>
                    <td>11111</td>
                    <th>종사업장번호</th>
                    <td>111111</td>
                  </tr>
                  <tr>
                    <th>상호</th>
                    <td>상호</td>
                    <th>번호</th>
                    <td>1111</td>
                  </tr>
                  <tr>
                    <th>주소</th>
                    <td colSpan={3}>서울 강남구 테헤란로 111 ,준경타워 8층</td>
                  </tr>
                  <tr>
                    <th>업태</th>
                    <td>업태</td>
                    <th>종목</th>
                    <td>종목</td>
                  </tr>
                  <tr>
                    <th>이메일</th>
                    <td colSpan={3}>test@naver.com</td>
                  </tr>
                  <tr>
                    <th>담당자</th>
                    <td colSpan={3}>홍길동</td>
                  </tr>
                  <tr>
                    <th>연락처</th>
                    <td colSpan={3}>010-1234-5678</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-50">
              <h3 className="card_heading mb-20px">공급 받는자</h3>
              <table className="table table-bordered my_table table_detail mw-unset">
                <colgroup>
                  <col style={{ width: '130px' }} />
                  <col style={{ width: '24.8%' }} />
                  <col style={{ width: '130px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>등록번호</th>
                    <td>11111</td>
                    <th>종사업장번호</th>
                    <td>111111</td>
                  </tr>
                  <tr>
                    <th>상호</th>
                    <td>상호</td>
                    <th>번호</th>
                    <td>1111</td>
                  </tr>
                  <tr>
                    <th>주소</th>
                    <td colSpan={3}>서울 강남구 테헤란로 111 ,준경타워 8층</td>
                  </tr>
                  <tr>
                    <th>업태</th>
                    <td>업태</td>
                    <th>종목</th>
                    <td>종목</td>
                  </tr>
                  <tr>
                    <th>이메일</th>
                    <td colSpan={3}>test@naver.com</td>
                  </tr>
                  <tr>
                    <th>담당자</th>
                    <td colSpan={3}>홍길동</td>
                  </tr>
                  <tr>
                    <th>연락처</th>
                    <td colSpan={3}>010-1234-5678</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <table className="table table-bordered my_table mw-unset mb-20px">
            <colgroup>
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>작성일자</th>
                <th>공급가액(원)</th>
                <th>세액(원)</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-center">2025.01.08</td>
                <td className="text-end">218,000</td>
                <td className="text-end">21,800</td>
                <td>비고내용</td>
              </tr>
            </tbody>
          </table>

          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
              <col style={{ width: '90px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '119px' }} />
              <col style={{ width: '119px' }} />
              <col style={{ width: '119px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>날짜</th>
                <th>품목</th>
                <th>규격</th>
                <th>수량</th>
                <th>단가(원)</th>
                <th>공급가액(원)</th>
                <th>세액(원)</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-center">2025.01.08</td>
                <td>Starkey 3 Series 100</td>
                <td className="text-center"></td>
                <td className="text-center">1</td>
                <td className="text-end">50,000</td>
                <td className="text-end">218,000</td>
                <td className="text-end">21,800</td>
                <td>비고내용</td>
              </tr>
              <tr>
                <td className="text-center">2025.01.08</td>
                <td>Starkey 3 Series 100</td>
                <td className="text-center"></td>
                <td className="text-center">1</td>
                <td className="text-end">50,000</td>
                <td className="text-end">218,000</td>
                <td className="text-end">21,800</td>
                <td>비고내용</td>
              </tr>
              <tr className="sum">
                <td colSpan={5} className="text-center f-15 f-semibold">
                  합계
                </td>
                <td className="text-end">218,000</td>
                <td className="text-end">21,800</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-2 btn_sm w-60px">
            확인
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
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
            location={false}
            breadcrumb={true}
            b_title={'세금계산서 발급조회'}
            b_text1={'세금계산서 발급조회'}
            b_text2={''}
            b_text3={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">세금계산서 발급조회</h3>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
