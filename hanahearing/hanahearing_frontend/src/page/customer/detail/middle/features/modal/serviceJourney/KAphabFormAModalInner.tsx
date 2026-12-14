import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../../common/hooks/useModal';
import useKAphabFormAState from './hooks/useKAphabFormAState';
import {
  KAPHAB_CHOICE_KEYS,
  KAPHAB_QUESTION_ROWS,
  KAPHAB_SCALE_GUIDE,
} from './view/kaphabFormAViewModel';

// 스텝2 K-APHAB 설문 모달 본문 — k_phab_q_appendix2_form_a.jrxml 양식 기준으로 UI 구성
export default function KAphabFormAModalInner({
  customerId,
}: {
  customerId: number;
}) {
  const { resetModal } = useModal();
  const {
    isLoading,
    isPending,
    wearing,
    answers,
    infoName,
    infoGender,
    infoBirth,
    infoDate,
    setWearing,
    setAnswer,
    submit,
  } = useKAphabFormAState(customerId);

  return (
    <>
      <Modal.Body>
        {isLoading ? (
          <p className="color-555 mb-0">불러오는 중…</p>
        ) : (
          <>
            <div className="table_scroll mb-20px">
              <table className="table table-bordered my_table table_detail mb-0">
                <tbody>
                  <tr>
                    <th style={{ width: '110px' }}>성명</th>
                    <td style={{ width: '250px' }}>{infoName}</td>
                    <th style={{ width: '110px' }}>성별</th>
                    <td>{infoGender}</td>
                  </tr>
                  <tr>
                    <th>생년월일</th>
                    <td>{infoBirth}</td>
                    <th>날짜</th>
                    <td>{infoDate}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="d-flex align-items-center mb-15px gap-20px">
              <div className="form-check d-flex align-items-center">
                <input
                  id="kaphab-device-off"
                  className="form-check-input me-6px"
                  type="radio"
                  name="kaphab-device"
                  checked={wearing === 'false'}
                  onChange={() => setWearing('false')}
                />
                <label className="form-check-label" htmlFor="kaphab-device-off">
                  보청기 미착용
                </label>
              </div>
              <div className="form-check d-flex align-items-center">
                <input
                  id="kaphab-device-on"
                  className="form-check-input me-6px"
                  type="radio"
                  name="kaphab-device"
                  checked={wearing === 'true'}
                  onChange={() => setWearing('true')}
                />
                <label className="form-check-label" htmlFor="kaphab-device-on">
                  보청기 착용
                </label>
              </div>
            </div>

            <div className="table_scroll mb-20px">
              <table className="table table-bordered my_table table_detail mb-0">
                <tbody>
                  <tr>
                    <td colSpan={7} className="small">
                      아래 문항을 읽고 본인의 일상생활의 경험과 가장 유사하다고
                      생각되는 곳에 선택해 주세요. 답변은 7개로 나누어져
                      있습니다.
                    </td>
                  </tr>
                  <tr>
                    {KAPHAB_SCALE_GUIDE.map((guide) => (
                      <td
                        key={guide.value}
                        className="text-center align-middle"
                      >
                        <div className="fw-bold">{guide.value}</div>
                        <div className="small">{guide.percent}</div>
                        <div className="small">{guide.label}</div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table_scroll">
              <table className="table table-bordered my_table table_detail mb-0">
                <thead>
                  <tr>
                    <th style={{ width: '60px' }}>번호</th>
                    <th>문항</th>
                    {KAPHAB_CHOICE_KEYS.map((choice) => (
                      <th
                        key={choice}
                        className="text-center"
                        style={{ width: '44px' }}
                      >
                        {choice}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {KAPHAB_QUESTION_ROWS.map((row) => (
                    <tr key={row.no}>
                      <td className="text-center">{row.label ?? row.no}</td>
                      <td>{row.text}</td>
                      {KAPHAB_CHOICE_KEYS.map((choice) => (
                        <td key={choice} className="text-center">
                          <input
                            type="radio"
                            className="form-check-input"
                            name={`q-${row.no}`}
                            checked={answers[row.no] === String(choice)}
                            onChange={() => setAnswer(row.no, String(choice))}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small text-muted mt-10px mb-0">r: reverse</p>
          </>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-end">
        <button
          type="button"
          className="btn btn-primary"
          disabled={isPending || isLoading}
          // 저장 값은 PDF 미존재 시 미리보기 훅의 재저장 생성 단계에서도 그대로 사용된다.
          onClick={() => submit(() => resetModal(1))}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
}
