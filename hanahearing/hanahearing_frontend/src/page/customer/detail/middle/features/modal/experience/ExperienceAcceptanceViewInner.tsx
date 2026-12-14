import { Modal } from 'react-bootstrap';
import React from 'react';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { ExperienceResSchemaType } from '../../../../../../experience/interface';
import usePrintExperienceAcceptance from '../../../hooks/usePrintExperienceAcceptance';
import ExperienceAcceptancePreviewInner from './ExperienceAcceptancePreviewInner';

type PropsType = {
  data: ExperienceResSchemaType;
};

export default function ExperienceAcceptanceViewInner({ data }: PropsType) {
  const { handleModal, resetModal } = useModal();

  const { mutate } = usePrintExperienceAcceptance();
  const btnPrint = () => {
    mutate({
      experienceId: data.experienceId,
      customerName: data.customerName,
    });
  };

  // PDF 미리보기 — 동의정보 조회 모달 위에 2중 모달
  const btnPreview = () => {
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal modal_bill_spec',
      modalSize: 'xl',
      title: 'T 동의정보',
      depth: 2,
      contents: (
        <ExperienceAcceptancePreviewInner experienceId={data.experienceId} />
      ),
    });
  };

  return (
    <>
      <Modal.Body>
        <div className="table_stats">기본 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>성명</th>
              <td>{data.experienceAcceptance?.name}</td>
              <th>생년월일</th>
              <td>{data.experienceAcceptance?.birth}</td>
            </tr>
            <tr>
              <th>주소</th>
              <td colSpan={3}>{data.experienceAcceptance?.address}</td>
            </tr>
            <tr>
              <th>체험 기간</th>
              <td>
                {data.experienceAcceptance?.experienceStartAt}
                {data.experienceAcceptance?.experienceEndAt && ' ~ '}
                {data.experienceAcceptance?.experienceEndAt}
              </td>
              <th>사용자 연락처</th>
              <td>{data.experienceAcceptance?.userTel}</td>
            </tr>
            <tr>
              <th>가족 연락처</th>
              <td>{data.experienceAcceptance?.familyTel}</td>
              <th>가족 관계</th>
              <td>{data.experienceAcceptance?.familyType}</td>
            </tr>
            <tr>
              <th>보청기모델명(R)</th>
              <td>{data.experienceAcceptance?.hearingAidModelRight}</td>
              <th>시리얼번호</th>
              <td>{data.experienceAcceptance?.hearingAidModelRightSerial}</td>
            </tr>
            <tr>
              <th>보청기모델명(L)</th>
              <td>{data.experienceAcceptance?.hearingAidModelLeft}</td>
              <th>시리얼번호</th>
              <td>{data.experienceAcceptance?.hearingAidModelLeftSerial}</td>
            </tr>
          </tbody>
        </table>

        <div className="table_stats mt-15px">법정대리인 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>성명</th>
              <td>{data.experienceAcceptance?.agentName}</td>
              <th>서명</th>
              <td>
                <div className="d-flex justify-content-between align-items-center">
                  {data.fileList
                    .map((el) => el.fileType)
                    .includes('ACCEPTANCE_AGENT_SIG') ? (
                    <span className="text-primary">서명완료</span>
                  ) : (
                    <span className="text-danger">서명필요</span>
                  )}
                </div>
              </td>
            </tr>
            <tr>
              <th>연락처</th>
              <td>{data.experienceAcceptance?.agentTel}</td>
              <th>사용자와의 관계</th>
              <td>{data.experienceAcceptance?.agentType}</td>
            </tr>
          </tbody>
        </table>

        <div className="table_stats mt-15px">동의자 정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col width="150px" />
            <col width="230px" />
            <col width="150px" />
            <col width="230px" />
          </colgroup>
          <tbody>
            <tr>
              <th>동의자</th>
              <td>{data.experienceAcceptance?.consenter}</td>
              <th>서명</th>
              <td>
                <div className="d-flex justify-content-between align-items-center">
                  {data.fileList
                    .map((el) => el.fileType)
                    .includes('ACCEPTANCE_SIG') ? (
                    <span className="text-primary">서명완료</span>
                  ) : (
                    <span className="text-danger">서명필요</span>
                  )}
                </div>
              </td>
            </tr>
            <tr>
              <th>작성일자</th>
              <td>{data.experienceAcceptance?.writtenAt}</td>
              <th></th>
              <td></td>
            </tr>
          </tbody>
        </table>
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div className="d-flex">
            <button
              className="btn btn-primary btn_sm w-110px"
              onClick={btnPreview}
            >
              PDF 미리보기
            </button>
            <button
              className="btn btn-warning btn_sm w-110px ms-5px"
              onClick={btnPrint}
            >
              PDF 다운로드
            </button>
          </div>
          <button
            className="btn btn-primary btn_sm w-60px"
            onClick={() => resetModal(1)}
          >
            닫기
          </button>
        </div>
      </Modal.Footer>
    </>
  );
}
