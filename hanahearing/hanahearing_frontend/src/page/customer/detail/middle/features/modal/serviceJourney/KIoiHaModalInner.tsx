import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../../common/hooks/useModal';
import useKIoiHaState from './hooks/useKIoiHaState';
import {
  KIOI_HA_CHOICE_KEYS,
  KIOI_HA_QUESTION_ROWS,
} from './view/kioiHaViewModel';

// 스텝12 K-IOI-HA 설문 모달 본문 — k_ioi_ha_appendix1.jrxml 양식 기준으로 UI 구성
export default function KIoiHaModalInner({
  customerId,
}: {
  customerId: number;
}) {
  const { resetModal } = useModal();
  const {
    isLoading,
    isPending,
    answers,
    infoName,
    infoGender,
    infoBirth,
    infoDate,
    setAnswer,
    submit,
  } = useKIoiHaState(customerId);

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

            <div className="text-center mb-12px">
              <div className="f-18 fw-bold">□ APPENDICES □</div>
              <div className="f-16 fw-bold mt-4px">
                Appendix 1. Korean-International Outcome Inventory for Hearing
                Aids
              </div>
              <div className="f-16 fw-bold mt-2px">
                국제 표준 보청기 효과 지수
              </div>
            </div>

            <div className="mb-14px color-222 f-15">
              지난 2주 동안의 보청기 사용 결과를 문항별로 가장 가까운 항목 1개만
              선택해 주세요.
            </div>

            {/* STEP12 원본 PDF처럼 문항별 5점 보기/체크 칸을 가로 배치한다. */}
            <div className="d-flex flex-column gap-10px">
              {KIOI_HA_QUESTION_ROWS.map((row) => (
                <div key={row.no} className="table_scroll">
                  <table className="table table-bordered my_table table_detail mb-0">
                    <colgroup>
                      {KIOI_HA_CHOICE_KEYS.map((choice) => (
                        <col key={choice} style={{ minWidth: '120px' }} />
                      ))}
                    </colgroup>
                    <tbody>
                      <tr>
                        <td
                          colSpan={5}
                          className="f-15 p-8px"
                          style={{ lineHeight: 1.4 }}
                        >
                          {row.no}. {row.text}
                        </td>
                      </tr>
                      <tr>
                        {row.choices.map((choiceLabel, idx) => (
                          <td
                            key={`${row.no}-label-${idx + 1}`}
                            className="text-center p-6px f-13"
                            style={{ lineHeight: 1.25 }}
                          >
                            {choiceLabel}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        {KIOI_HA_CHOICE_KEYS.map((choice) => (
                          <td
                            key={`${row.no}-choice-${choice}`}
                            className="text-center align-middle p-0"
                          >
                            {/* 셀 전체 탭/클릭으로 선택 (작은 라디오만 노출되는 불편 완화) */}
                            <label
                              className="d-flex align-items-center justify-content-center w-100 m-0 cursor-pointer p-8px"
                              style={{ minHeight: '48px' }}
                            >
                              <input
                                type="radio"
                                className="form-check-input m-0"
                                name={`kioi-q-${row.no}`}
                                checked={answers[row.no] === String(choice)}
                                onChange={() =>
                                  setAnswer(row.no, String(choice))
                                }
                              />
                            </label>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-end">
        <button
          type="button"
          className="btn btn-primary"
          disabled={isPending || isLoading}
          onClick={() => submit(() => resetModal(1))}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
}
