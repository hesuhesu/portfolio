import Modal from 'react-bootstrap/Modal';
import React, { useState } from 'react';
import SignatureInner from '../../../../../../../common/component/modal/common/SignatureInner';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { usePreviewRepairReceipt } from '../../../hooks/usePreviewContract';
import usePostRepairReceipt from '../../../hooks/usePostRepairReceipt';
import { usePostSignature } from '../../../../../../../common/hooks/useSignature';

interface Props {
  repairId: number;
}

export default function RepairPreviewReceiptInner({ repairId }: Props) {
  const { handleModal } = useModal();

  const { data: receiptApiData } = usePreviewRepairReceipt(repairId);
  const deliver = receiptApiData ?? [];

  const { mutate: postSignature } = usePostSignature();
  const { mutate: mutatePostRepairReceipt } = usePostRepairReceipt();

  const btnDeliver = () => {
    postSignature({
      callback: (signatureBase64, signatureBlob) => {
        const fd = new FormData();

        fd.append('repairId', String(repairId));
        fd.append('receiptSignature', signatureBlob, 'signature.png');

        mutatePostRepairReceipt(fd);
      },
    });

    // handleModal({
    //   isOpen: true,
    //   type: '',
    //   contents: (
    //     <SignatureInner
    //       callback={(signatureBase64, signatureBlob) => {
    //         const fd = new FormData();

    //         fd.append('repairId', String(repairId));
    //         fd.append('receiptSignature', signatureBlob, 'signature.png');

    //         mutatePostRepairReceipt(fd);
    //       }}
    //       depth={2}
    //     />
    //   ),
    //   title: '서명하기',
    //   className: 'modal_bill',
    //   depth: 2,
    //   modalSize: 'md',
    // });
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
            <div className="card-body">
              <table className="table table_bill w-100 mb-0">
                <tbody>
                  {/*{deliver?.map((item) => (*/}
                  {/*  <img*/}
                  {/*    src={`data:image/png;base64, ${item}`}*/}
                  {/*    alt=""*/}
                  {/*    width={'100%'}*/}
                  {/*  />*/}
                  {/*))}*/}
                  <img
                    src={`data:image/png;base64, ${deliver.at(page)}`}
                    alt=""
                    width={'100%'}
                  />
                </tbody>
              </table>
            </div>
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
              disabled={page === deliver.length - 1}
            >
              다음장
            </button>
          </div>
          <button
            className="btn btn-primary btn_sm w-80px"
            onClick={btnDeliver}
          >
            서명하기
          </button>
        </div>
      </Modal.Footer>
    </>
  );
}
