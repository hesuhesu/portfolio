import Modal from 'react-bootstrap/Modal';
import React, { useState } from 'react';
import { usePreviewExperienceAcceptance } from '../../../hooks/usePreviewExperienceAcceptance';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';

interface Props {
  experienceId: number;
}

/** T 동의정보 PDF 미리보기(다중 페이지) */
export default function ExperienceAcceptancePreviewInner({
  experienceId,
}: Props) {
  const { data: acceptanceApiData } =
    usePreviewExperienceAcceptance(experienceId);
  const acceptance = acceptanceApiData ?? [];

  const [page, setPage] = useState<number>(0);
  const btnPage = (i: number) => {
    setPage((prev) => prev + i);
  };

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={acceptance.length === 0}>
              <div className="card-body">
                <img
                  src={`data:image/png;base64, ${acceptance.at(page)}`}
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
              disabled={page === acceptance.length - 1}
            >
              다음장
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}
