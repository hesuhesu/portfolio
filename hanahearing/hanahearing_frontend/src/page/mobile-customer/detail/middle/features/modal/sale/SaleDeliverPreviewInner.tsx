import { usePreviewDeliver } from '../../../hooks/usePreviewDeliver';
import Modal from 'react-bootstrap/Modal';
import React, { useState } from 'react';
import SignatureInner from '../../../../../../../common/component/modal/common/SignatureInner';
import usePostSaleDeliver from '../../../hooks/usePostSaleDeliver';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';
import { usePostSignature } from '../../../../../../../common/hooks/useSignature';

interface Props {
  saleId: number;
}

export default function SaleDeliverPreviewInner({ saleId }: Props) {
  const { handleModal } = useModal();

  const { data: deliverApiData } = usePreviewDeliver(saleId);
  const deliver = deliverApiData ?? [];

  const { mutate: postSignature } = usePostSignature();
  const { mutate: mutatePostSaleDeliver } = usePostSaleDeliver();

  const btnDeliver = () => {
    postSignature({
      callback: (signatureBase64, signatureBlob) => {
        const fd = new FormData();

        fd.append('saleId', String(saleId));
        fd.append('deliverSignature', signatureBlob, 'signature.png');

        mutatePostSaleDeliver(fd);
      },
    });

    // handleModal({
    //   isOpen: true,
    //   type: '',
    //   contents: (
    //     <SignatureInner
    //       callback={(signatureBase64, signatureBlob) => {
    //         const fd = new FormData();

    //         fd.append('saleId', String(saleId));
    //         fd.append('deliverSignature', signatureBlob, 'signature.png');

    //         mutatePostSaleDeliver(fd);
    //       }}
    //       depth={3}
    //     />
    //   ),
    //   title: '서명하기',
    //   className: 'modal_bill',
    //   modalSize: 'md',
    //   depth: 3,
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
            <LoadingWrapper isLoading={deliver.length === 0}>
              <div className="card-body">
                <img
                  src={`data:image/png;base64, ${deliver.at(page)}`}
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
