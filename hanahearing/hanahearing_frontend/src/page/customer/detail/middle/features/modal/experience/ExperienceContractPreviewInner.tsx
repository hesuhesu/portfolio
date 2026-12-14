import Modal from 'react-bootstrap/Modal';
import React, { useState } from 'react';
import { usePreviewExperienceContract } from '../../../hooks/usePreviewExperienceContract';
import { useModal } from '../../../../../../../common/hooks/useModal';
import ExperienceDeliverPreviewInner from './ExperienceDeliverPreviewInner';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';

interface Props {
  experienceId: number;
}

export default function ExperienceContractPreviewInner({
  experienceId,
}: Props) {
  const { handleModal } = useModal();

  const { data: contractApiData } = usePreviewExperienceContract(experienceId);
  const contract = contractApiData ?? [];

  const btnNext = () => {
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal modal_bill_spec',
      modalSize: 'xl',
      title: '인도완료증',
      depth: 2,
      contents: <ExperienceDeliverPreviewInner experienceId={experienceId} />,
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
