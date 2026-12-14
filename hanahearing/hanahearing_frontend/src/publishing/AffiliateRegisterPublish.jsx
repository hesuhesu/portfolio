import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FilesTreePublish } from './common/FilesTreePublish';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import CustomDatepicker from './common/Datepicker';

export const AffiliateRegisterPublish = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Modal
        className="my_modal modal_600"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>바로빌 정보 등록</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px">바로빌 정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>바로빌 계정 ID</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>바로빌 담당자명</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      value={'홍길동'}
                    />
                  </td>
                </tr>
                <tr>
                  <th>사업자 번호</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>바로빌 운영서버 인증 키</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      value={'03A0AF1D-7EC4-4566-8F4E-03B1CAAFDC3D'}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
          </button>
        </Modal.Footer>
      </Modal>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'가맹점 관리'}
            b_text1={'가맹점관리'}
            b_text2={'가맹점 정보'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">가맹점 등록</h3>
              <div className="page_leftbar">
                <div className="page_left_container">
                  <div className="card mycard h-1536px">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-15px">
                        <h3 className="card_heading">가맹점 목록</h3>
                        <button className="btn btn-light color-3 w-54px btn_xs ms-20px">
                          추가
                        </button>
                      </div>

                      <FilesTreePublish
                        file={{
                          id: 1,
                          name: '전체',
                          open: true,
                          children: [
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                          ],
                        }}
                        depth={1}
                      />
                    </div>
                  </div>
                </div>
                <div className="page_right_container">
                  <Tabs
                    defaultActiveKey="매출입 현황"
                    className="my_tabs mb-20px"
                  >
                    <Tab eventKey="매출입 현황" title="매출입 현황">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="직원 정보" title="직원 정보">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="계약서 관리" title="계약서 관리">
                      <div className="tab-content"></div>
                    </Tab>
                  </Tabs>

                  <div className="card mycard mb-20px">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-15px">
                        <h3 className="card_heading">기본정보</h3>
                        <button
                          className="btn btn-primary color-2 w-125px btn_xs px-0"
                          onClick={handleShow}
                        >
                          바로빌 정보 등록
                        </button>
                      </div>
                      <div className="table_scroll">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col style={{ width: '33.7%' }} />
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>
                                센터명<span className="required">*</span>
                              </th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>구분</th>
                              <td className="px-5px">
                                <select className="form-select">
                                  <option></option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                대표자<span className="required">*</span>
                              </th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>
                                휴대전화<span className="required">*</span>
                              </th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>
                                이메일<span className="required">*</span>
                              </th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>사업자 등록번호</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>가맹점 갱신일자</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>가맹계약서 작성상태</th>
                              <td className="px-5px">
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr className="h-85px">
                              <th>주소</th>
                              <td colSpan={3}>
                                <div className="d-flex mb-8px">
                                  <input
                                    type="text"
                                    className="form-control w-135px"
                                  />
                                  <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
                                    주소찾기
                                  </button>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                  />
                                </div>
                                <input
                                  type="text"
                                  className="form-control w-100"
                                />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard mb-20px">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">
                        정보 공개서 등 열람일
                      </h3>
                      <div className="table_scroll">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col style={{ width: '33.7%' }} />
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>가맹계약서 열람일</th>
                              <td className="px-5px">
                                <CustomDatepicker
                                  type={'date'}
                                  className={'form-control date w-100'}
                                  name={'receiptDt'}
                                />
                              </td>
                              <th>정보공개서 열람일</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>가맹계약서 작성 가능일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                              <th>인근 가맹점 현황문서 열람일</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard mb-20px">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">CMS 등록</h3>
                      <div className="table_scroll">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col style={{ width: '33.7%' }} />
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>광고비</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>등록일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>로열티</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>등록일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>ERP관리비</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>등록일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>기타</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>등록일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th></th>
                              <td className="px-5px"></td>
                              <th>해지일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="card mycard mb-20px">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">비용 관리</h3>
                      <div className="table_scroll">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col style={{ width: '33.7%' }} />
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>계약이행보증금</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>3D도면</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>방음부스</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>청력검사기</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>360음향스피커</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                              <th>하이프로노아링크</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>3D스캐너</th>
                              <td className="px-5px">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control text-end me-3px"
                                    value={0}
                                  />
                                  <span className="td_unit">원</span>
                                </div>
                              </td>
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
                      <h3 className="card_heading mb-20px">자격증</h3>
                      <div className="table_scroll">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col style={{ width: '33.7%' }} />
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>자격증1</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>자격증2</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>수료증1</th>
                              <td className="px-5px">
                                <input type="text" className="form-control" />
                              </td>
                              <th>등록일자</th>
                              <td className="px-5px">
                                <input type="date" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="row gx-20px mb-20px">
                    <div className="col-6 d-flex align-items-stretch">
                      <div className="card mycard">
                        <div className="card-body">
                          <h3 className="card_heading mb-20px">수리장비</h3>
                          <div className="table_scroll">
                            <table className="table table-bordered my_table table_detail mw-unset">
                              <colgroup>
                                <col style={{ width: '200px' }} />
                                <col />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th>대금수령</th>
                                  <td className="px-5px">
                                    <select className="form-select">
                                      <option>선택</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <th>납품완료</th>
                                  <td className="px-5px">
                                    <select className="form-select">
                                      <option>선택</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <th>교육완료</th>
                                  <td className="px-5px">
                                    <select className="form-select">
                                      <option>선택</option>
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6 d-flex align-items-stretch">
                      <div className="card mycard">
                        <div className="card-body">
                          <h3 className="card_heading mb-20px">방음부스</h3>
                          <div className="table_scroll">
                            <table className="table table-bordered my_table table_detail mw-unset">
                              <colgroup>
                                <col style={{ width: '200px' }} />
                                <col />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th>대금수령</th>
                                  <td className="px-5px">
                                    <select className="form-select">
                                      <option>선택</option>
                                    </select>
                                  </td>
                                </tr>
                                <tr>
                                  <th>납품완료</th>
                                  <td className="px-5px">
                                    <select className="form-select">
                                      <option>선택</option>
                                    </select>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-3 w-90px btn_md">
                        저장
                      </button>
                      <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                        취소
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
