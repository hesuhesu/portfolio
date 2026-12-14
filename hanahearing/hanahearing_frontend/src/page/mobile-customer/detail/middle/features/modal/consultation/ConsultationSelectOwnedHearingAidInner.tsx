import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../../../../common/hooks/useModal';
import React from 'react';
import ConsultationInsertOwnedHearingAidInner from './ConsultationInsertOwnedHearingAidInner';
import useGetCustomerMiddleConsultationOwnedHearingAid from '../../../hooks/useGetCustomerMiddleConsultationOwnedHearingAid';
import EmptyTr from '../../../../../../../common/component/EmptyTr';
import { CustomerMiddleCardOwnedHearingAidInfoType } from '../../../interface';
import useCheckboxHandler from '../../../../../../../common/hooks/useCheckboxHandler';

interface Props {
  customerId: string;
  btnSelect: (data: CustomerMiddleCardOwnedHearingAidInfoType[]) => any;
  isMulti?: boolean;
  depth?: number;
}

export default function ConsultationSelectOwnedHearingAidInner({
  customerId,
  btnSelect,
  isMulti = true,
  depth = 2,
}: Props) {
  const { handleModal, resetModal } = useModal();

  // 보유 보청기 목록
  const { data: ownedHearingAidApiData } =
    useGetCustomerMiddleConsultationOwnedHearingAid(customerId);
  const ownedHearingAidList = ownedHearingAidApiData ?? [];

  // 보청기 선택 checkbox handler
  const { isAllCheck, clickAllCheck, isCheck, clickCheck, checkedItems } =
    useCheckboxHandler(ownedHearingAidList, 'customerHearingAidId', isMulti);

  // 새 보청기 등록 모달
  const btnInsertOwnedHearingAid = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ConsultationInsertOwnedHearingAidInner customerId={customerId} />
      ),
      title: '새 보청기 등록',
      className: 'my_modal',
      modalSize: 'md',
      depth,
    });
  };

  // 선택하기 취소
  const btnCancel = () => {
    resetModal(depth - 1);
  };

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">보청기 정보</div>
        {/* <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '110px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  {isMulti && (
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllCheck}
                      onClick={clickAllCheck}
                    />
                  )}
                </th>
                <th>제조사</th>
                <th>방향</th>
                <th>상품명</th>
                <th>시리얼번호</th>
              </tr>
            </thead>
            <tbody>
              {ownedHearingAidList.length === 0 ? (
                <EmptyTr />
              ) : (
                ownedHearingAidList.map(
                  (el: CustomerMiddleCardOwnedHearingAidInfoType) => (
                    <tr className="pointer" onClick={() => clickCheck(el)}>
                      <td className="text-center">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={isCheck(el)}
                          onClick={() => clickCheck(el)}
                        />
                      </td>
                      <td className="text-center">
                        {
                          (el.productDetailData as any)?.productDetailData
                            ?.manufacturerName
                        }
                      </td>
                      <td className="text-center">{el.side}</td>
                      <td className="text-center">
                        {
                          (el.productDetailData as any)?.productDetailData
                            ?.productName
                        }
                      </td>
                      <td className="text-center">{el.serialNumber}</td>
                    </tr>
                  ),
                )
              )}
            </tbody>
          </table>
        </div> */}

        <div className="form-check pd-0px mb-15px">
          {isMulti && (
            <input
              className="form-check-input"
              type="checkbox"
              checked={isAllCheck}
              onClick={clickAllCheck}
              id="all-checkbox"
            />
          )}
          <label className="form-check-label" htmlFor="all-checkbox">
            전체
          </label>
        </div>
        <table className="table table-bordered my_table mw-unset my_mobile_table border_b">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          {ownedHearingAidList.length === 0 ? (
            <tbody>
              <EmptyTr />
            </tbody>
          ) : (
            ownedHearingAidList.map(
              (el: CustomerMiddleCardOwnedHearingAidInfoType) => (
                <tbody onClick={() => clickCheck(el)} className="pointer">
                  <tr>
                    <th>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={isCheck(el)}
                        onClick={() => clickCheck(el)}
                      />
                    </th>
                    <td className="p-5px"></td>
                  </tr>
                  <tr>
                    <th>제조사</th>
                    <td className="p-5px">
                      {
                        (el.productDetailData as any)?.productDetailData
                          ?.manufacturerName
                      }
                    </td>
                  </tr>
                  <tr>
                    <th>방향</th>
                    <td className="p-5px">{el.side}</td>
                  </tr>
                  <tr>
                    <th>상품명</th>
                    <td className="p-5px">
                      {
                        (el.productDetailData as any)?.productDetailData
                          ?.productName
                      }
                    </td>
                  </tr>
                  <tr>
                    <th>시리얼번호</th>
                    <td className="p-5px">{el.serialNumber}</td>
                  </tr>
                </tbody>
              ),
            )
          )}
        </table>
      </Modal.Body>
      <Modal.Footer className="flex-center-between py-0">
        <button
          className="btn btn-primary color-2 btn_sm w-120px"
          onClick={btnInsertOwnedHearingAid}
        >
          새 보청기 등록
        </button>
        <div className="flex-center-end">
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            onClick={() => btnSelect(checkedItems as any)}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </>
  );
}
