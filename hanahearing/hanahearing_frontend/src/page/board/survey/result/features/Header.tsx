import { useEffect, useState } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePutSurveySurveyIdStatus } from '../../hooks/usePutSurveySurveyIdStatus';
import { GetSurveySurveyIdForm } from '../../interface';
import EditorView from '../../../../../common/component/editor/EditorView';

const Header = ({
  getSurveySurveyId,
}: {
  getSurveySurveyId: GetSurveySurveyIdForm;
}) => {
  const { handleModal } = useModal();
  const { mutate: patchSurveySurveyIdStatus } = usePutSurveySurveyIdStatus();
  const [status, setStatus] = useState<number>(
    Number(getSurveySurveyId?.status),
  );

  useEffect(() => {
    if (getSurveySurveyId?.status !== undefined) {
      setStatus(Number(getSurveySurveyId.status));
    }
  }, [getSurveySurveyId?.status]);

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = Number(e.target.value);

    if (newStatus === status) {
      return;
    }

    patchSurveySurveyIdStatus(
      {
        surveyId: Number(getSurveySurveyId?.surveyId),
        status: newStatus,
      },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000') {
            setStatus(newStatus); // 성공했을 때만 상태 업데이트
            handleModal({
              isOpen: true,
              title: '상태 변경',
              contents: '설문지 상태 변경에 성공하였습니다!',
              type: 'confirm',
            });
          } else {
            // 강제로 select 값을 원래 상태로 되돌림 (강제 렌더)
            setStatus((prev) => prev); // 사실상 noop이지만, 혹시 모를 rerender 유도
            handleModal({
              isOpen: true,
              title: '상태 변경',
              contents: '설문지 상태 변경에 실패하였습니다.',
              type: 'error',
            });
          }
        },
        onError: () => {
          // 강제로 select 값을 원래 상태로 되돌림
          setStatus((prev) => prev);
          handleModal({
            isOpen: true,
            title: '상태 변경',
            contents: '설문지 상태 변경에 실패하였습니다.',
            type: 'error',
          });
        },
      },
    );
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading2 mb-20px">{getSurveySurveyId?.title}</h3>
          <div className="divider"></div>
          <EditorView
            content={getSurveySurveyId?.description ?? ''}
            minHeight={100}
            maxHeight={300}
          />
        </div>
      </div>
      <div className="flex-center-between my-15px h-40px">
        <div className="table_stats m-0">
          응답 <span>{getSurveySurveyId?.questionList?.length}</span>건
        </div>
        {/* <button className="btn btn-primary w-90px btn_md px-0">
          응답 결과
        </button> */}
        <div className="frm_row">
          <label htmlFor="" className="form-label frm_label w-90px">
            설문 상태 :
          </label>
          <select
            className="form-select w-160px"
            value={status}
            onChange={handleStatusChange}
          >
            <option value={0}>대기중</option>
            <option value={1}>진행중</option>
            <option value={2}>완료</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default Header;
