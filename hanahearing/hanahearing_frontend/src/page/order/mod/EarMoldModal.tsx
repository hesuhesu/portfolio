import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument } from '../management_detail/hooks/useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument';

const domain = process.env.REACT_APP_SERVER_URL;

const EarMoldModal = ({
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

  const handleDownload = async (fileKey: string, fileName: string) => {
    try {
      const response = await fetch(
        `${domain}/hanahearingFile/orders_item_document/${fileKey}`,
        { method: 'GET' },
      );

      if (!response.ok) throw new Error('파일 다운로드 실패');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName; // 다운로드 시 저장할 파일명
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert('다운로드 중 오류가 발생했습니다.');
    }
  };

  return (
    <>
      <Modal.Body className="p-0">
        <div className="bg_modal_header bg2">
          <button
            type="button"
            className="btn-close btn_close_banner_wht"
            aria-label="Close"
            onClick={handleClose}
          ></button>
          <div className="banner_heading">이어몰드 주문서</div>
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
                <td>
                  {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.orderDate}
                </td>
                <th>출고요청 일자</th>
                <td>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryRequestDate
                  }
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
              <tr className="h-156px">
                <th>고객정보</th>
                <td colSpan={4}>
                  <table className="table table-bordered my_table mw-unset table_inner">
                    <colgroup>
                      <col style={{ width: '13.78%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                      <col style={{ width: '8.62%' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th className="text-center">청각검사표</th>
                        <th className="text-center">125</th>
                        <th className="text-center">250</th>
                        <th className="text-center">500</th>
                        <th className="text-center">1K</th>
                        <th className="text-center">1.5K</th>
                        <th className="text-center">2K</th>
                        <th className="text-center">3K</th>
                        <th className="text-center">4K</th>
                        <th className="text-center">6K</th>
                        <th className="text-center">8k</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th className="text-center">R</th>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr125
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr250
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr500
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr1000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr1500
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr2000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr3000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr4000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr6000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htr8000
                          }
                        </td>
                      </tr>
                      <tr>
                        <th className="text-center">L</th>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl125
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl250
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl500
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl1000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl1500
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl2000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl3000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl4000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl6000
                          }
                        </td>
                        <td className="text-center">
                          {
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.htl8000
                          }
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
              <tr className="h-470px">
                <th>세부 선택</th>
                <td colSpan={4}>
                  <div className="flex-start-between gap-15px">
                    <div className="w-50">
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col style={{ width: '146px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={3}>
                              RIC용 옵션
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="text-center">쉘 형태</th>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault4"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType1 ===
                                      '하드'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault4"
                                  >
                                    하드
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked5"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType1 ===
                                      '소프트'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked5"
                                  >
                                    소프트
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault1"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType2 ===
                                      'Canal'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault1"
                                  >
                                    Canal
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked2"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType2 ===
                                      'Half Shell'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked2"
                                  >
                                    Half Shell
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked3"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType2 ===
                                      'Full Shell'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked2"
                                  >
                                    Full Shell
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          {/* <tr>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault6"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType2 ===
                                      'Canal Lock'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault6"
                                  >
                                    Canal Lock
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked7"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricShellType2 ===
                                      'Skeleton'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked7"
                                  >
                                    Skeleton
                                  </label>
                                </div>
                              </div>
                              <div className="text-danger">* 하드 Only</div>
                            </td>
                          </tr> */}
                          <tr>
                            <th className="text-center">커널 길이</th>
                            <td colSpan={2}>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault8"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricKernelLength ===
                                      '짧게'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault8"
                                  >
                                    짧게
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked9"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricKernelLength ===
                                      '중간'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked9"
                                  >
                                    중간
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked9"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricKernelLength ===
                                      '길게'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked9"
                                  >
                                    길게
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th className="text-center">코팅 종류</th>
                            <td colSpan={2}>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault11"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricCoatingType ===
                                      '일반 코팅'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault11"
                                  >
                                    일반 코팅
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked12"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricCoatingType ===
                                      '무광 코팅'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked12"
                                  >
                                    무광 코팅
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th className="text-center h-40px" rowSpan={2}>
                              리시버
                            </th>
                            <th>오른쪽</th>
                            <th>왼쪽</th>
                          </tr>
                          <tr className="h-74px">
                            <td>
                              {/* 오른쪽은 ricReceiver2 만 표시 */}
                              {
                                getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricReceiver2
                              }
                            </td>
                            <td>
                              {/* 왼쪽은 ricReceiver 만 표시. 기존 행은 이 값만 있다 */}
                              {
                                getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricReceiver
                              }
                            </td>
                          </tr>
                          <tr>
                            <th className="text-center">귀지방지</th>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault21"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricWaxGuard ===
                                      '왁스가드'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault21"
                                  >
                                    왁스가드
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked22"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricWaxGuard ===
                                      '스피링 가드'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked22"
                                  >
                                    스피링 가드
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault23"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ricWaxGuard ===
                                      'ERT (튜브 연장'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault23"
                                  >
                                    ERT (튜브 연장
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="w-50">
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={2}>
                              BTE용 옵션
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="text-center">쉘 형태</th>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault34"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType1 ===
                                      '하드'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault34"
                                  >
                                    하드
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked35"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType1 ===
                                      '소프트'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked35"
                                  >
                                    소프트
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault31"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType2 ===
                                      'Canal'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault31"
                                  >
                                    Canal
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked32"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType2 ===
                                      'Half Shell'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked32"
                                  >
                                    Half Shell
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked33"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType2 ===
                                      'Full Shell'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked33"
                                  >
                                    Full Shell
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          {/* <tr>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault41"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType2 ===
                                      'Canal Lock'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault41"
                                  >
                                    Canal Lock
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked42"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteShellType2 ===
                                      'Skeleton'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked42"
                                  >
                                    Skeleton
                                  </label>
                                </div>
                              </div>
                              <div className="text-danger">* 하드 Only</div>
                            </td>
                          </tr> */}
                          <tr>
                            <th className="text-center">튜브 종류</th>
                            <td className="h-128px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault51"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteTubeType ===
                                      '일반 튜브'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault51"
                                  >
                                    일반 튜브
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked52"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteTubeType ===
                                      '엘보우'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked52"
                                  >
                                    엘보우{' '}
                                    <span className="text-danger">
                                      (하드만)
                                    </span>
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault53"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.bteTubeType ===
                                      '파워슬림튜브'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault53"
                                  >
                                    파워슬림튜브 [ 0 1 2 3 ]
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-15px">
                    <table className="table table-bordered my_table mw-unset table_inner">
                      <colgroup>
                        <col style={{ width: '114px' }} />
                        <col style={{ width: '300px' }} />
                        <col style={{ width: '114px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center" colSpan={4}>
                            공통선택 (소프트 몰드는 벤트, 손잡이 불가)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th className="h-207px" rowSpan={2}>
                            벤트 종류
                          </th>
                          <td rowSpan={2}>
                            <div className="d-flex flex-column gap-10px">
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault61"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventType ===
                                    '일반형(스탠다드)'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault61"
                                >
                                  일반형(스탠다드)
                                </label>
                              </div>
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckChecked62"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventType ===
                                    '레귤러'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked62"
                                >
                                  레귤러
                                </label>
                              </div>
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckChecked63"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventType ===
                                    'IROS'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked63"
                                >
                                  IROS
                                </label>
                              </div>
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckChecked64"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventType ===
                                    '트렌치'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked64"
                                >
                                  트렌치
                                </label>
                              </div>
                            </div>
                          </td>
                          <th>벤트 종류</th>
                          <td>
                            <div className="d-flex gap-18px mb-10px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault65"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventSize ===
                                    'AOV(최적음향 벤트, 청력도 필수)'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault65"
                                >
                                  AOV(최적음향 벤트, 청력도 필수)
                                </label>
                              </div>
                            </div>
                            <div className="d-flex gap-18px mb-10px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault66"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventSize ===
                                    '없음'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault66"
                                >
                                  없음
                                </label>
                              </div>
                            </div>

                            {/* 이 부분 논의 필요 * */}
                            <div className="d-flex gap-18px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault71"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventR !==
                                    ''
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault71"
                                >
                                  R: &nbsp; &nbsp; &nbsp;{' '}
                                  {
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventR
                                  }{' '}
                                  mm
                                </label>
                              </div>
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault72"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventL !==
                                    ''
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault72"
                                >
                                  L: &nbsp;&nbsp;&nbsp;{' '}
                                  {
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventL
                                  }{' '}
                                  mm
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th className="h-98px">손잡이 길이</th>
                          <td>
                            <div className="d-flex gap-18px mb-10px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault81"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleLength ===
                                    'U 형태'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault81"
                                >
                                  U 형태
                                </label>
                              </div>
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault82"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleLength ===
                                    '짧게'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault82"
                                >
                                  짧게
                                </label>
                              </div>
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault83"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleLength ===
                                    '중간'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault83"
                                >
                                  중간
                                </label>
                              </div>
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault84"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleLength ===
                                    '길게'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault84"
                                >
                                  길게
                                </label>
                              </div>
                            </div>
                            <div className="d-flex gap-18px mb-10px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault85"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleLength ===
                                    '없음'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault85"
                                >
                                  없음
                                </label>
                              </div>
                            </div>
                            <div className="frm_row">
                              <label
                                htmlFor=""
                                className="form-label frm_label"
                              >
                                길이 요청
                              </label>
                              <input
                                type="text"
                                className="form-control w-150px me-5px"
                                value={
                                  getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.directHandleLength
                                }
                                disabled={true}
                              />
                              mm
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
                        id="flexCheckDefault91"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '택배'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault91"
                      >
                        택배
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked92"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '퀵서비스'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked92"
                      >
                        퀵서비스
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked93"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.deliveryMethod ===
                          '고속/KTX'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked93"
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

        <div className="table_heading mb-15px">첨부파일</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '50%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>L 귓본 스캔파일</th>
                <th>R 귓본 스캔파일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-5px">
                  <div
                    className="border rounded d-flex align-items-center justify-content-center pointer"
                    style={{
                      width: '100%',
                      height: '300px',
                      backgroundColor: '#f8f9fa',
                      overflow: 'hidden',
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      if (
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          ?.commonFiles?.fileKey &&
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          ?.commonFiles?.fileOrgName
                      ) {
                        handleDownload(
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                            .commonFiles.fileKey,
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.commonFiles.fileOrgName
                            .split('/')
                            .pop() || 'downloaded_file',
                        );
                      }
                    }}
                  >
                    {/* {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                      ?.commonFiles?.fileUrl ? (
                      <a
                        onClick={(e) => {
                          e.preventDefault();
                          handleDownload(
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                              .commonFiles.fileKey,
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.commonFiles.fileOrgName
                              .split('/')
                              .pop() || 'downloaded_file',
                          );
                        }}
                        style={{
                          display: 'block',
                          width: '100%',
                          height: '100%',
                          textAlign: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <img
                          src={`${domain}/hanahearingFile/orders_item_document/${
                            getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                              .commonFiles.fileKey
                          }`}
                          alt="uploaded"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </a>
                    ) : (
                      <span style={{ color: '#6c757d' }}>이미지 없음</span>
                    )} */}
                    {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                      ?.commonFiles?.fileUrl ? (
                      (() => {
                        const file =
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.commonFiles;
                        const fileExtension = file.fileOrgName
                          .split('.')
                          .pop()
                          ?.toLowerCase();
                        const imageExtensions = [
                          'jpg',
                          'jpeg',
                          'png',
                          'gif',
                          'bmp',
                          'webp',
                        ];

                        const isImage = fileExtension
                          ? imageExtensions.includes(fileExtension)
                          : false;

                        if (isImage) {
                          return (
                            <a
                              style={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                textAlign: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <img
                                src={`${domain}/hanahearingFile/orders_item_document/${file.fileKey}`}
                                alt="uploaded"
                                style={{
                                  maxWidth: '100%',
                                  maxHeight: '100%',
                                  objectFit: 'contain',
                                }}
                              />
                            </a>
                          );
                        } else {
                          return (
                            <span style={{ color: '#555555' }}>
                              {file.fileOrgName}
                            </span>
                          );
                        }
                      })()
                    ) : (
                      <span style={{ color: '#6c757d' }}>이미지 없음</span>
                    )}
                  </div>
                </td>
                <td className="px-5px">
                  <div
                    className="border rounded d-flex align-items-center justify-content-center pointer"
                    style={{
                      width: '100%',
                      height: '300px',
                      backgroundColor: '#f8f9fa',
                      overflow: 'hidden',
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      if (
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          ?.rightFiles?.fileKey &&
                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                          ?.rightFiles?.fileOrgName
                      ) {
                        handleDownload(
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                            .rightFiles.fileKey,
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.rightFiles.fileOrgName
                            .split('/')
                            .pop() || 'downloaded_file',
                        );
                      }
                    }}
                  >
                    {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                      ?.rightFiles?.fileUrl ? (
                      (() => {
                        const file =
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument.rightFiles;
                        const fileExtension = file.fileOrgName
                          .split('.')
                          .pop()
                          ?.toLowerCase();
                        const imageExtensions = [
                          'jpg',
                          'jpeg',
                          'png',
                          'gif',
                          'bmp',
                          'webp',
                        ];

                        const isImage = fileExtension
                          ? imageExtensions.includes(fileExtension)
                          : false;

                        if (isImage) {
                          return (
                            <a
                              style={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                textAlign: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <img
                                src={`${domain}/hanahearingFile/orders_item_document/${file.fileKey}`}
                                alt="uploaded"
                                style={{
                                  maxWidth: '100%',
                                  maxHeight: '100%',
                                  objectFit: 'contain',
                                }}
                              />
                            </a>
                          );
                        } else {
                          return (
                            <span style={{ color: '#555555' }}>
                              {file.fileOrgName}
                            </span>
                          );
                        }
                      })()
                    ) : (
                      <span style={{ color: '#6c757d' }}>이미지 없음</span>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn_sm w-60px btn-light color-4 ms-5px"
          onClick={handleClose}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default EarMoldModal;
