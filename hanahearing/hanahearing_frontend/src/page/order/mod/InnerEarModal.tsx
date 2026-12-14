import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument } from '../management_detail/hooks/useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument';
import {
  INNER_EAR_FACEPLATE_COLOR_OPTIONS,
  INNER_EAR_GAIN_OPTIONS,
  INNER_EAR_SHELL_COLOR_OPTIONS,
} from '../constants/innerEarProductOptions';

const domain = process.env.REACT_APP_SERVER_URL;

const InnerEarModal = ({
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

  const handleClose = () => {
    resetModal(1);
  };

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
        <div className="bg_modal_header">
          <button
            type="button"
            className="btn-close btn_close_banner_wht"
            aria-label="Close"
            onClick={handleClose}
          ></button>
          <div className="banner_heading">귓속형 주문서</div>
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
                <th>보장구 신청여부</th>
                <td>
                  <div className="d-flex gap-18px">
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault1"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.isAssistanceApplied ===
                          'Y'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault1"
                      >
                        신청
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked2"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.isAssistanceApplied ===
                          'N'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked2"
                      >
                        미신청
                      </label>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>출고요청 일자</th>
                <td colSpan={3}>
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
              <tr className="h-184px">
                <th>피팅요청 값</th>
                <td colSpan={4}>
                  <div className="d-flex gap-18px mb-12px mt-10px">
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault3"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.hasHearingAidExperience ===
                          '유'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault3"
                      >
                        유
                      </label>
                    </div>
                    <div className="form-check ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked4"
                        checked={
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.hasHearingAidExperience ===
                          '무'
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked4"
                      >
                        무
                      </label>
                    </div>
                    <div className="form-check ps-0 color-777">
                      *보청기 사용 경험 여부
                    </div>
                  </div>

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
                <th>
                  주문제품
                  <br />및<br />
                  옵션사항
                </th>
                <td colSpan={4}>
                  <div className="flex-center-between gap-15px">
                    {/* <div className="w-50">
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={2}>
                              Rt
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="text-center">제품명</th>
                            <td>
                              {
                                getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.productNameRight
                              }
                            </td>
                          </tr>

                          <tr>
                            <th className="text-center">쉘 형태</th>
                            <td className="h-70px">
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault11"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellType ===
                                      'IIC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault11"
                                  >
                                    IIC
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked12"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellType ===
                                      'CIC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked12"
                                  >
                                    CIC
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked13"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellType ===
                                      'ITC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked13"
                                  >
                                    ITC
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault14"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellType ===
                                      'ITE Half'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault14"
                                  >
                                    ITE Half
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked15"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellType ===
                                      'ITE Full'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked15"
                                  >
                                    ITE Full
                                  </label>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th className="text-center">출력(이득)</th>
                            <td>
                              <div className="d-flex gap-18px">
                                {INNER_EAR_GAIN_OPTIONS.map((value) => {
                                  const isChecked =
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryRight ===
                                    value;
                                  return (
                                    <div
                                      className="form-check ps-0"
                                      key={value}
                                    >
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={`flexCheck-${value}`}
                                        checked={isChecked}
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor={`flexCheck-${value}`}
                                      >
                                        {value}
                                      </label>
                                    </div>
                                  );
                                })}
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div> */}
                    <div className="w-100">
                      <table className="table table-bordered my_table mw-unset table_inner">
                        <colgroup>
                          <col style={{ width: '114px' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center" colSpan={4}>
                              제품 정보
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th className="text-center">제품명</th>
                            <td colSpan={3}>
                              {
                                getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.productNameLeft
                              }
                            </td>
                          </tr>
                          <tr className="h-70px">
                            <th className="text-center">쉘 형태</th>
                            <td>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault21"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryOutput ===
                                      'IIC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault21"
                                  >
                                    IIC
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked22"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryOutput ===
                                      'CIC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked22"
                                  >
                                    CIC
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked23"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryOutput ===
                                      'ITC'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked23"
                                  >
                                    ITC
                                  </label>
                                </div>
                              </div>
                              <div className="d-flex gap-18px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault24"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryOutput ===
                                      'ITE Half'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault24"
                                  >
                                    ITE Half
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked25"
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryOutput ===
                                      'ITE Full'
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked25"
                                  >
                                    ITE Full
                                  </label>
                                </div>
                              </div>
                            </td>
                            <th className="text-center">출력(이득)</th>
                            <td>
                              <div className="d-flex gap-18px">
                                {INNER_EAR_GAIN_OPTIONS.map((value) => {
                                  const isChecked =
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.batteryLeft ===
                                    value;
                                  return (
                                    <div
                                      className="form-check ps-0"
                                      key={value}
                                    >
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={`flexCheck-${value}`}
                                        checked={isChecked}
                                      />
                                      <label
                                        className="form-check-label"
                                        htmlFor={`flexCheck-${value}`}
                                      >
                                        {value}
                                      </label>
                                    </div>
                                  );
                                })}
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
                        <col style={{ width: '190px' }} />
                        <col style={{ width: '105px' }} />
                        <col style={{ width: '105px' }} />
                        <col style={{ width: '105px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center" colSpan={2}>
                            Vent
                          </th>
                          <th className="text-center">Vent 길이</th>
                          <th className="text-center">쉘 색상</th>
                          <th className="text-center">면판 색상</th>
                          <th className="text-center">손잡이</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th className="text-center">R</th>
                          <td className="px-5px">
                            <div className="d-flex align-items-center">
                              {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.isVentManufacturerRecommended ===
                              'Y' ? (
                                <input
                                  className="form-control"
                                  value={''}
                                  disabled
                                />
                              ) : (
                                <input
                                  type="text"
                                  className="form-control"
                                  value={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventRight
                                  }
                                />
                              )}
                              <span className="ms-8px">mm</span>
                            </div>
                          </td>
                          <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                            <div className="d-flex flex-column gap-10px mt-10px">
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckChecked32"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventLength ===
                                    'Med'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked32"
                                >
                                  Med
                                </label>
                              </div>
                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault31"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventLength ===
                                    'Short'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault31"
                                >
                                  Short
                                </label>
                              </div>

                              <div className="form-check p-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckChecked33"
                                  checked={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventLength ===
                                    'Long'
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked33"
                                >
                                  Long
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-center" rowSpan={3}>
                            <div className="d-flex flex-column gap-8px">
                              {INNER_EAR_SHELL_COLOR_OPTIONS.map((value) => (
                                <div className="form-check p-0" key={value}>
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id={`innerEarViewShell_${value}`}
                                    checked={
                                      getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.shellColor ===
                                      value
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`innerEarViewShell_${value}`}
                                  >
                                    {value}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </td>
                          <td className="text-center" rowSpan={3}>
                            <div className="d-flex flex-column gap-8px">
                              {INNER_EAR_FACEPLATE_COLOR_OPTIONS.map(
                                (value) => (
                                  <div className="form-check p-0" key={value}>
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id={`innerEarViewFaceplate_${value}`}
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.faceplateColor ===
                                        value
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor={`innerEarViewFaceplate_${value}`}
                                    >
                                      {value}
                                    </label>
                                  </div>
                                ),
                              )}
                            </div>
                          </td>
                          <td rowSpan={3} style={{ verticalAlign: 'top' }}>
                            <div className="flex-start-between mt-10px">
                              <div className="w-50">
                                <div className="d-flex flex-column gap-10px">
                                  <div className="form-check p-0">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckDefault44"
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleType ===
                                        '보통'
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexCheckDefault44"
                                    >
                                      보통
                                    </label>
                                  </div>
                                  <div className="form-check p-0">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckDefault41"
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleType ===
                                        '짧게'
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexCheckDefault41"
                                    >
                                      짧게
                                    </label>
                                  </div>

                                  <div className="form-check p-0">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked43"
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleType ===
                                        '없음'
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexCheckChecked43"
                                    >
                                      없음
                                    </label>
                                  </div>
                                </div>
                              </div>
                              <div className="w-50">
                                <div className="d-flex flex-column gap-10px">
                                  <div className="form-check p-0">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked45"
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleType ===
                                        '고리형'
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexCheckChecked45"
                                    >
                                      고리형
                                    </label>
                                  </div>
                                  <div className="form-check p-0">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexCheckChecked42"
                                      checked={
                                        getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.handleType ===
                                        '길게'
                                      }
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexCheckChecked42"
                                    >
                                      길게
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th className="text-center">L</th>
                          <td className="px-5px">
                            <div className="d-flex align-items-center">
                              {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.isVentManufacturerRecommended ===
                              'Y' ? (
                                <input
                                  className="form-control"
                                  value={''}
                                  disabled
                                />
                              ) : (
                                <input
                                  type="text"
                                  className="form-control"
                                  value={
                                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.ventLeft
                                  }
                                />
                              )}
                              <span className="ms-8px">mm</span>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td colSpan={2}>
                            <div className="d-flex gap-18px">
                              <div className="form-check ps-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault46"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault46"
                                >
                                  제조사 권장
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-15px">
                    <table className="table table-bordered my_table mw-unset table_inner">
                      <colgroup>
                        <col style={{ width: '114px' }} />
                        <col style={{ width: '36.2%' }} />
                        <col style={{ width: '114px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th className="text-center">옵션선택</th>
                          <td>
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.optionChoice
                            }
                          </td>
                          <th className="text-center">왁스가드</th>
                          <td>
                            {
                              getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.waxGuard
                            }
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </td>
              </tr>
              {/* <tr>
                <th>악세사리</th>
                <td colSpan={3}>
                  {
                    getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.accessories
                  }
                </td>
              </tr> */}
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
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.commonFiles;
                        const fileExtension = file?.fileOrgName
                          ?.split('.')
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
                              {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                                ?.commonFiles?.fileOrgName || '파일명 없음'}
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
                          getOrdersFranchiseIdOrdersIdOrdersItemIdDocument?.rightFiles;
                        const fileExtension = file?.fileOrgName
                          ?.split('.')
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
                              {getOrdersFranchiseIdOrdersIdOrdersItemIdDocument
                                ?.rightFiles?.fileOrgName || '파일명 없음'}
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
        <button className="btn btn-primary btn_sm w-60px" onClick={handleClose}>
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default InnerEarModal;
