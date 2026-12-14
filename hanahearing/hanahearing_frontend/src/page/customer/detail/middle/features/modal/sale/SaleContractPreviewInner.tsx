import Modal from 'react-bootstrap/Modal';
import React, { useState } from 'react';
import { usePreviewContract } from '../../../hooks/usePreviewContract';
import { useModal } from '../../../../../../../common/hooks/useModal';
import SaleDeliverPreviewInner from './SaleDeliverPreviewInner';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';

interface Props {
  saleId: number;
  /** false면 인도완료증 미리보기에서 서명 버튼 숨김(여정 스텝7 전달·이미 서명된 건) */
  allowSign?: boolean;
}

export default function SaleContractPreviewInner({
  saleId,
  allowSign = true,
}: Props) {
  const { handleModal } = useModal();

  const { data: contractApiData } = usePreviewContract(saleId);
  const contract = contractApiData ?? [];

  const btnNext = () => {
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal modal_bill_spec',
      modalSize: 'xl',
      title: '인도완료증',
      depth: 2,
      contents: (
        <SaleDeliverPreviewInner saleId={saleId} allowSign={allowSign} />
      ),
    });
  };

  const [page, setPage] = useState<number>(0);
  const btnPage = (i: number) => {
    setPage(page + i);
  };

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={contract.length === 0}>
              <div className="card-body">
                <img
                  src={`data:image/png;base64, ${contract.at(page)}`}
                  alt=""
                  width={'100%'}
                />
              </div>
            </LoadingWrapper>
          </div>
        </Modal.Body>
      </div>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div className="d-flex">
            <button
              className="btn btn-primary btn_sm w-60px"
              onClick={() => btnPage(-1)}
              disabled={page === 0}
            >
              이전장
            </button>
            <button
              className="btn btn-primary btn_sm w-60px ms-5px"
              onClick={() => btnPage(1)}
              disabled={page === contract.length - 1}
            >
              다음장
            </button>
          </div>
          <button className="btn btn-primary btn_sm w-90px" onClick={btnNext}>
            인도완료증
          </button>
        </div>
      </Modal.Footer>
    </>
  );
}
