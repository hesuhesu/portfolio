import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../common/hooks/useModal';
import { useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument } from '../management_detail/hooks/useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument';

export const OpenEarModal = ({
  franchiseId,
  ordersId,
  ordersItemId,
}: {
  franchiseId: number;
  ordersId: number;
  ordersItemId: number;
}) => {
  const { resetModal } = useModal();
  const { data: getOrdersFranchiseIdOrdersIdOrdersItemIdDocument } =
    useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument(
      franchiseId,
      ordersId,
      ordersItemId,
    );

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Body className="p-0">
        <div className="bg_modal_header bg3">
          <button
            type="button"
            className="btn-close btn_close_banner_wht"
            aria-label="Close"
            onClick={handleClose}
          ></button>
          <div className="banner_heading">오픈형/귀걸이형 주문서</div>
        </div>
      </Modal.Body>
      <Modal.Body>
        <div className="table_heading mb-15px">주문정보</div>
        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '30.89%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>주문서 작성일</th>
                <td colSpan={3}>
                  {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.orderDate}
                </td>
              </tr>
              <tr>
                <th>주문업체명</th>
                <td>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.orderCompanyName
                  }
                </td>
                <th>주문업체 연락처</th>
                <td>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.orderCompanyContact
                  }
                </td>
              </tr>
              <tr>
                <th>고객명</th>
                <td>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.customerName
                  }
                </td>
                <th>고객 생년월일</th>
                <td>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.customerBirthdate
                  }
                </td>
              </tr>
              <tr>
                <th>주문수량</th>
                <td>
                  {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.quantity}
                </td>
                <th></th>
                <td></td>
              </tr>
              <tr className="h-328px">
                <th>세부 선택</th>
                <td colSpan={7}>
                  <div>
                    <table className="table table-bordered my_table mw-unset table_inner">
                      <colgroup>
                        <col style={{ width: '114px' }} />
                        <col style={{ width: '100px' }} />
                        <col />
                        <col style={{ width: '100px' }} />
                        <col />
                        <col style={{ width: '100px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center" colSpan={7}>
                            세부 선택
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th className="h-42px text-center">제품명</th>
                          <td colSpan={6}>
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.productNameRight
                            }
                          </td>
                        </tr>
                        <tr>
                          <th className="h-42px text-center">색상</th>
                          <td colSpan={6}>
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.openColor
                            }
                          </td>
                        </tr>
                        <tr>
                          <th className="h-42px text-center">리시버</th>
                          <td colSpan={6} className="px-5px">
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.openReceiverOutput
                            }
                          </td>
                        </tr>
                        <tr>
                          <th className="h-42px text-center">돔</th>
                          <td colSpan={6} className="px-5px">
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.openShellType
                            }
                          </td>
                        </tr>
                        <tr>
                          <th className="h-42px text-center">충전기 타입</th>
                          <td colSpan={6}>
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.openBatteryType
                            }
                          </td>
                        </tr>
                        <tr>
                          <th className="h-42px text-center">이어몰드 제작</th>
                          <td colSpan={6}>
                            <div className="form-check ps-0">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="flexCheckDefault1"
                                checked={
                                  getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.openBteType
                                }
                              />
                              <span className="ms-8px">
                                * 해당 제품과 이어몰드를 함께 주문 시, 체크
                              </span>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </td>
              </tr>
              <tr>
                <th>주문배송(배송수단)</th>
                <td colSpan={3}>
                  <div className="d-flex gap-18px m-0">
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault51"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '택배'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault51"
                      >
                        택배
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked52"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '퀵서비스'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked52"
                      >
                        퀵서비스
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked53"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '고속/KTX'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked53"
                      >
                        고속/KTX
                      </label>
                    </div>
                    <div className="form-check ps-0 color-777">
                      *택배를 제외한 다른 배송수단은 유상배송입니다.
                    </div>
                  </div>
                </td>
              </tr>
              <tr className="h-85px">
                <th>기타 요청사항</th>
                <td colSpan={3}>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.additionalRequests
                  }
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <div className="table_heading mb-15px">첨부파일</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '50%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>파일명</th>
                <th>파일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>3D 스캔 파일</td>
                <td>
                  {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.commonFiles
                    ?.fileUrl ? (
                    <a
                      href={`${process.env.REACT_APP_SERVER_URL}/hanahearingFile/orders_item_document/${
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          .commonFiles.fileKey
                      }`}
                      download
                      rel="noopener noreferrer"
                      style={{
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        color: '#007bff',
                      }}
                    >
                      {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.commonFiles.fileOrgName
                        .split('/')
                        .pop()}
                    </a>
                  ) : (
                    '파일 없음'
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div> */}

        {/*
        <div className="table_heading mb-15px">첨부파일</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '50%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>파일명</th>
                <th>파일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>3D 스캔 파일</td>
                <td>
                  {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.commonFiles
                    ?.fileUrl ? (
                    <a
                      href={`${process.env.REACT_APP_SERVER_URL}/hanahearingFile/orders_item_document/${
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          .commonFiles.fileKey
                      }`}
                      download
                      rel="noopener noreferrer"
                      style={{
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        color: '#007bff',
                      }}
                    >
                      {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.commonFiles.fileOrgName
                        .split('/')
                        .pop()}
                    </a>
                  ) : (
                    '파일 없음'
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        * */}
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary btn_sm w-60px" onClick={handleClose}>
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default OpenEarModal;
